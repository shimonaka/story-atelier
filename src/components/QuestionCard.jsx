import { useState, useCallback } from 'react'

function QuestionCard({ questions, onSubmit, onBack, drawingPreview }) {
    const [answers, setAnswers] = useState({})
    const [isListening, setIsListening] = useState(null)

    // 回答を更新
    const handleAnswerChange = (questionId, value) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: value
        }))
    }

    // 音声入力
    const startVoiceInput = useCallback((questionId) => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

        if (!SpeechRecognition) {
            alert('このブラウザは音声入力に対応していません')
            return
        }

        const recognition = new SpeechRecognition()
        recognition.lang = 'ja-JP'
        recognition.interimResults = false
        recognition.continuous = false

        recognition.onstart = () => {
            setIsListening(questionId)
        }

        recognition.onresult = (event) => {
            const text = event.results[0][0].transcript
            handleAnswerChange(questionId, text)
        }

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error)
            setIsListening(null)
        }

        recognition.onend = () => {
            setIsListening(null)
        }

        recognition.start()
    }, [])

    // 送信
    const handleSubmit = () => {
        // 質問と回答をマッピング
        const answersWithQuestions = questions.map(q => ({
            question: q.text,
            answer: answers[q.id] || '',
            category: q.category,
            emoji: q.emoji
        }))
        onSubmit(answersWithQuestions)
    }

    // すべての質問に回答したか
    const allAnswered = questions.every(q => answers[q.id]?.trim())

    return (
        <div className="questions">
            <header className="header">
                <button className="header__back-btn" onClick={onBack}>
                    ← もどる
                </button>
                <h1 className="header__title">
                    💭 おしえて！
                </h1>
                <div style={{ width: 80 }} />
            </header>

            <div className="questions__content">
                {drawingPreview && (
                    <div className="questions__drawing-preview">
                        <img src={drawingPreview} alt="描いた絵" />
                    </div>
                )}

                {questions.map((question, index) => (
                    <div
                        key={question.id}
                        className="question-item"
                        style={{ animationDelay: `${index * 0.2}s` }}
                    >
                        <div className="question-item__header">
                            <span className="question-item__emoji">{question.emoji}</span>
                            <span className="question-item__text">{question.text}</span>
                        </div>

                        <div className="question-item__input-container">
                            <input
                                type="text"
                                className="question-item__input"
                                placeholder="ここにこたえをかいてね..."
                                value={answers[question.id] || ''}
                                onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                            />
                            <button
                                className={`question-item__mic-btn ${isListening === question.id ? 'question-item__mic-btn--listening' : ''}`}
                                onClick={() => startVoiceInput(question.id)}
                                disabled={isListening !== null}
                            >
                                🎤
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <button
                className="btn btn--primary btn--large questions__submit"
                onClick={handleSubmit}
                disabled={!allAnswered}
                style={{ opacity: allAnswered ? 1 : 0.5 }}
            >
                つぎへ →
            </button>
        </div>
    )
}

export default QuestionCard
