import { useState } from 'react'

function BookReader({ book, onBack, onContinue }) {
    const [currentPage, setCurrentPage] = useState(-1) // -1は表紙

    const totalPages = book.pages.length

    const goToPrevPage = () => {
        if (currentPage > -1) {
            setCurrentPage(prev => prev - 1)
        }
    }

    const goToNextPage = () => {
        if (currentPage < totalPages - 1) {
            setCurrentPage(prev => prev + 1)
        }
    }

    // ストーリーテキスト生成
    const generateStoryText = (answers) => {
        if (!answers || answers.length === 0) return ''

        return answers
            .filter(a => a.answer?.trim())
            .map(a => {
                switch (a.category) {
                    case 'name':
                        return `このこの なまえは「${a.answer}」。`
                    case 'feeling':
                        return `いまは ${a.answer} きもち。`
                    case 'action':
                        return `${a.answer}ところ。`
                    case 'reason':
                        return `それは、${a.answer}から。`
                    case 'place':
                        return `ばしょは ${a.answer}。`
                    case 'friend':
                        return `${a.answer}`
                    case 'wish':
                        return `${a.answer}と おもっている。`
                    default:
                        return a.answer
                }
            })
            .join(' ')
    }

    const currentPageData = currentPage >= 0 ? book.pages[currentPage] : null
    const isLastPage = currentPage >= totalPages - 1

    return (
        <div className="reader">
            <header className="header" style={{ background: 'transparent' }}>
                <button className="header__back-btn" onClick={onBack}>
                    ← もどる
                </button>
                <h1 className="header__title" style={{ color: 'white' }}>
                    📖 {book.title}
                </h1>
                <div style={{ width: 80 }} />
            </header>

            <div className="reader__content">
                <div className="reader__book">
                    {currentPage === -1 ? (
                        // 表紙
                        <div className="reader__page reader__cover">
                            <div className="reader__cover-title">{book.title}</div>
                            <div className="reader__cover-author">
                                さく・え: わたし
                            </div>
                            {book.pages.length > 0 && (
                                <img
                                    src={book.pages[0].imageData}
                                    alt="表紙"
                                    className="reader__image"
                                    style={{ marginTop: 'var(--spacing-lg)' }}
                                />
                            )}
                        </div>
                    ) : (
                        // 本文ページ
                        <div className="reader__page">
                            <img
                                src={currentPageData.imageData}
                                alt={`${currentPage + 1}ページ目`}
                                className="reader__image"
                            />
                            <p className="reader__text">
                                {generateStoryText(currentPageData.answers)}
                            </p>
                        </div>
                    )}
                </div>
            </div>

            <div className="reader__nav">
                <button
                    className="reader__nav-btn"
                    onClick={goToPrevPage}
                    disabled={currentPage <= -1}
                >
                    ◀
                </button>

                <div className="reader__nav-center">
                    <span className="reader__page-indicator">
                        {currentPage === -1 ? 'ひょうし' : `${currentPage + 1} / ${totalPages}`}
                    </span>
                    {isLastPage && onContinue && (
                        <button
                            className="reader__continue-btn"
                            onClick={onContinue}
                        >
                            ✏️ つづきをかく
                        </button>
                    )}
                </div>

                <button
                    className="reader__nav-btn"
                    onClick={goToNextPage}
                    disabled={currentPage >= totalPages - 1}
                >
                    ▶
                </button>
            </div>
        </div>
    )
}

export default BookReader
