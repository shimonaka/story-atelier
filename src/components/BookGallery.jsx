function BookGallery({ books, onStartNew, onOpenBook, onDeleteBook, onContinueBook }) {
    return (
        <div className="gallery">
            <header className="header">
                <div style={{ width: 80 }} />
                <h1 className="header__title">
                    📚 おはなしアトリエ
                </h1>
                <div style={{ width: 80 }} />
            </header>

            <div className="gallery__content">
                {books.length === 0 ? (
                    <div className="gallery__empty">
                        <div className="gallery__empty-icon">📖</div>
                        <p className="gallery__empty-text">
                            まだ えほんが ないよ<br />
                            あたらしい えほんを つくろう！
                        </p>
                        <button
                            className="btn btn--primary btn--large"
                            onClick={onStartNew}
                        >
                            🎨 えをかく
                        </button>
                    </div>
                ) : (
                    <div className="gallery__books">
                        {books.map(book => (
                            <div
                                key={book.id}
                                className="book-card"
                            >
                                <div
                                    className="book-card__cover"
                                    onClick={() => onOpenBook(book)}
                                >
                                    {book.pages.length > 0 ? (
                                        <img
                                            src={book.pages[0].imageData}
                                            alt={book.title}
                                        />
                                    ) : (
                                        <span className="book-card__cover-placeholder">📖</span>
                                    )}
                                </div>
                                <div className="book-card__info">
                                    <div className="book-card__title">{book.title}</div>
                                    <div className="book-card__pages">{book.pages.length}ページ</div>
                                </div>
                                <div className="book-card__actions">
                                    <button
                                        className="book-card__action-btn book-card__action-btn--continue"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            onContinueBook(book)
                                        }}
                                        title="つづきをかく"
                                    >
                                        ✏️
                                    </button>
                                    <button
                                        className="book-card__action-btn book-card__action-btn--delete"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            if (window.confirm('このえほんを けしてもいい？')) {
                                                onDeleteBook(book.id)
                                            }
                                        }}
                                        title="けす"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {books.length > 0 && (
                <button
                    className="gallery__new-btn"
                    onClick={onStartNew}
                >
                    ＋
                </button>
            )}
        </div>
    )
}

export default BookGallery
