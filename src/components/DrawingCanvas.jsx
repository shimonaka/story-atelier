import { useRef, useState, useEffect, useCallback } from 'react'

// ペンの色
const COLORS = [
    { name: 'red', value: '#FF6B6B' },
    { name: 'orange', value: '#FFA94D' },
    { name: 'yellow', value: '#FFE066' },
    { name: 'green', value: '#69DB7C' },
    { name: 'blue', value: '#74C0FC' },
    { name: 'purple', value: '#DA77F2' },
    { name: 'pink', value: '#F783AC' },
    { name: 'brown', value: '#A0522D' },
    { name: 'black', value: '#495057' },
    { name: 'white', value: '#FFFFFF' }
]

// ペンのサイズ
const SIZES = [
    { name: 'small', value: 4 },
    { name: 'medium', value: 8 },
    { name: 'large', value: 16 }
]

function DrawingCanvas({ onComplete, onBack }) {
    const canvasRef = useRef(null)
    const [isDrawing, setIsDrawing] = useState(false)
    const [currentColor, setCurrentColor] = useState(COLORS[8].value) // 黒
    const [currentSize, setCurrentSize] = useState(SIZES[1].value) // 中
    const [isEraser, setIsEraser] = useState(false)
    const [history, setHistory] = useState([])
    const [historyIndex, setHistoryIndex] = useState(-1)
    const lastPos = useRef({ x: 0, y: 0 })

    // キャンバスサイズ設定
    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const container = canvas.parentElement
        const size = Math.min(container.clientWidth - 32, container.clientHeight - 32, 600)

        canvas.width = size
        canvas.height = size

        // 白背景で初期化
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        // 初期状態を履歴に保存
        saveToHistory()
    }, [])

    // 履歴に保存
    const saveToHistory = useCallback(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const imageData = canvas.toDataURL('image/png')
        setHistory(prev => {
            const newHistory = prev.slice(0, historyIndex + 1)
            return [...newHistory, imageData]
        })
        setHistoryIndex(prev => prev + 1)
    }, [historyIndex])

    // 座標取得
    const getPos = (e) => {
        const canvas = canvasRef.current
        const rect = canvas.getBoundingClientRect()
        const scaleX = canvas.width / rect.width
        const scaleY = canvas.height / rect.height

        if (e.touches) {
            return {
                x: (e.touches[0].clientX - rect.left) * scaleX,
                y: (e.touches[0].clientY - rect.top) * scaleY
            }
        }
        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY
        }
    }

    // 描画開始
    const startDrawing = (e) => {
        e.preventDefault()
        const pos = getPos(e)
        lastPos.current = pos
        setIsDrawing(true)

        // 点を描く
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        ctx.beginPath()
        ctx.arc(pos.x, pos.y, currentSize / 2, 0, Math.PI * 2)
        ctx.fillStyle = isEraser ? '#FFFFFF' : currentColor
        ctx.fill()
    }

    // 描画中
    const draw = (e) => {
        if (!isDrawing) return
        e.preventDefault()

        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        const pos = getPos(e)

        ctx.beginPath()
        ctx.moveTo(lastPos.current.x, lastPos.current.y)
        ctx.lineTo(pos.x, pos.y)
        ctx.strokeStyle = isEraser ? '#FFFFFF' : currentColor
        ctx.lineWidth = currentSize
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.stroke()

        lastPos.current = pos
    }

    // 描画終了
    const endDrawing = () => {
        if (isDrawing) {
            setIsDrawing(false)
            saveToHistory()
        }
    }

    // 取り消し
    const undo = () => {
        if (historyIndex > 0) {
            const canvas = canvasRef.current
            const ctx = canvas.getContext('2d')
            const img = new Image()
            img.onload = () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height)
                ctx.drawImage(img, 0, 0)
            }
            img.src = history[historyIndex - 1]
            setHistoryIndex(prev => prev - 1)
        }
    }

    // やり直し
    const redo = () => {
        if (historyIndex < history.length - 1) {
            const canvas = canvasRef.current
            const ctx = canvas.getContext('2d')
            const img = new Image()
            img.onload = () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height)
                ctx.drawImage(img, 0, 0)
            }
            img.src = history[historyIndex + 1]
            setHistoryIndex(prev => prev + 1)
        }
    }

    // 全消去
    const clearCanvas = () => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        saveToHistory()
    }

    // 完成
    const handleComplete = () => {
        const canvas = canvasRef.current
        const imageData = canvas.toDataURL('image/png')
        onComplete(imageData)
    }

    return (
        <div className="drawing">
            <header className="header">
                <button className="header__back-btn" onClick={onBack}>
                    ← もどる
                </button>
                <h1 className="header__title">
                    🎨 おえかき
                </h1>
                <div style={{ width: 80 }} />
            </header>

            <div className="drawing__canvas-container">
                <canvas
                    ref={canvasRef}
                    className="drawing__canvas"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={endDrawing}
                    onMouseLeave={endDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={endDrawing}
                />
            </div>

            <div className="drawing__toolbar">
                <div className="drawing__colors">
                    {COLORS.map(color => (
                        <button
                            key={color.name}
                            className={`drawing__color ${currentColor === color.value && !isEraser ? 'drawing__color--active' : ''}`}
                            style={{
                                backgroundColor: color.value,
                                border: color.value === '#FFFFFF' ? '2px solid #ddd' : 'none'
                            }}
                            onClick={() => {
                                setCurrentColor(color.value)
                                setIsEraser(false)
                            }}
                        />
                    ))}
                </div>

                <div className="drawing__tools">
                    <button
                        className={`drawing__tool ${isEraser ? 'drawing__tool--active' : ''}`}
                        onClick={() => setIsEraser(!isEraser)}
                        title="けしゴム"
                    >
                        🧹
                    </button>
                    <button
                        className="drawing__tool"
                        onClick={undo}
                        disabled={historyIndex <= 0}
                        title="もどす"
                    >
                        ↩️
                    </button>
                    <button
                        className="drawing__tool"
                        onClick={redo}
                        disabled={historyIndex >= history.length - 1}
                        title="やりなおす"
                    >
                        ↪️
                    </button>
                    <button
                        className="drawing__tool"
                        onClick={clearCanvas}
                        title="ぜんぶけす"
                    >
                        🗑️
                    </button>
                </div>

                <div className="drawing__sizes">
                    {SIZES.map(size => (
                        <button
                            key={size.name}
                            className={`drawing__size ${currentSize === size.value ? 'drawing__size--active' : ''}`}
                            onClick={() => setCurrentSize(size.value)}
                        >
                            <span
                                className="drawing__size-dot"
                                style={{
                                    width: size.value / 2 + 4,
                                    height: size.value / 2 + 4
                                }}
                            />
                        </button>
                    ))}
                </div>

                <button
                    className="btn btn--primary drawing__complete-btn"
                    onClick={handleComplete}
                >
                    できた！ ✨
                </button>
            </div>
        </div>
    )
}

export default DrawingCanvas
