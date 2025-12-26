function StoryPage({ imageData, answers, pageNumber, onContinue, onFinish, onBack }) {
    // 回答からストーリーテキストを生成
    const generateStoryText = () => {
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

    const storyText = generateStoryText()

    return (
        <div className="story-page">
            <header className="header">
                <button className="header__back-btn" onClick={onBack}>
                    ← もどる
                </button>
                <h1 className="header__title">
                    📖 できあがり！
                </h1>
                <div style={{ width: 80 }} />
            </header>

            <div className="story-page__content">
                <div className="story-page__frame">
                    <div className="story-page__image-container">
                        <img
                            src={imageData}
                            alt={`ページ ${pageNumber}`}
                            className="story-page__image"
                        />
                    </div>

                    <div className="story-page__text">
                        <p className="story-page__answer">
                            {storyText}
                        </p>
                        <p className="story-page__page-number">
                            — {pageNumber}ページめ —
                        </p>
                    </div>
                </div>
            </div>

            <div className="story-page__actions">
                <button
                    className="btn btn--accent"
                    onClick={onContinue}
                >
                    🎨 つぎのページをかく
                </button>
                <button
                    className="btn btn--primary"
                    onClick={onFinish}
                >
                    ✨ えほんをかんせいさせる
                </button>
            </div>
        </div>
    )
}

export default StoryPage
