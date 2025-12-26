import { useState, useRef, useEffect, useCallback } from 'react'
import './App.css'
import DrawingCanvas from './components/DrawingCanvas'
import QuestionCard from './components/QuestionCard'
import StoryPage from './components/StoryPage'
import BookGallery from './components/BookGallery'
import BookReader from './components/BookReader'
import { getAllBooks, saveBook, deleteBook, createNewBook, addPageToBook, createNewPage } from './utils/storage'
import { getQuestionsForPage } from './utils/questions'

// 画面状態
const SCREENS = {
  GALLERY: 'gallery',
  DRAWING: 'drawing',
  QUESTIONS: 'questions',
  PREVIEW: 'preview',
  READING: 'reading'
}

function App() {
  // 画面状態
  const [currentScreen, setCurrentScreen] = useState(SCREENS.GALLERY)

  // 絵本データ
  const [books, setBooks] = useState([])
  const [currentBook, setCurrentBook] = useState(null)
  const [readingBook, setReadingBook] = useState(null)

  // 現在のページデータ
  const [currentDrawing, setCurrentDrawing] = useState(null)
  const [currentQuestions, setCurrentQuestions] = useState([])
  const [currentAnswers, setCurrentAnswers] = useState({})

  // 初期化
  useEffect(() => {
    setBooks(getAllBooks())
  }, [])

  // 新しい絵本を開始
  const handleStartNewBook = () => {
    const newBook = createNewBook()
    setCurrentBook(newBook)
    setCurrentQuestions(getQuestionsForPage(0))
    setCurrentAnswers({})
    setCurrentScreen(SCREENS.DRAWING)
  }

  // 既存の絵本に続きを描く
  const handleContinueBook = (book) => {
    setCurrentBook(book)
    setCurrentQuestions(getQuestionsForPage(book.pages.length))
    setCurrentAnswers({})
    setReadingBook(null)
    setCurrentScreen(SCREENS.DRAWING)
  }

  // 絵を描き終わった
  const handleDrawingComplete = (imageData) => {
    setCurrentDrawing(imageData)
    setCurrentScreen(SCREENS.QUESTIONS)
  }

  // 質問に回答した
  const handleAnswerSubmit = (answers) => {
    setCurrentAnswers(answers)
    setCurrentScreen(SCREENS.PREVIEW)
  }

  // ページを保存して次へ
  const handleSavePage = (continueDrawing = false) => {
    const newPage = createNewPage(currentDrawing, currentAnswers)
    const updatedBook = addPageToBook(currentBook, newPage)
    setCurrentBook(updatedBook)

    if (continueDrawing) {
      // 次のページへ
      setCurrentDrawing(null)
      setCurrentQuestions(getQuestionsForPage(updatedBook.pages.length))
      setCurrentAnswers({})
      setCurrentScreen(SCREENS.DRAWING)
    } else {
      // 絵本を保存してギャラリーに戻る
      saveBook(updatedBook)
      setBooks(getAllBooks())
      setCurrentBook(null)
      setCurrentDrawing(null)
      setCurrentAnswers({})
      setCurrentScreen(SCREENS.GALLERY)
    }
  }

  // 絵本を開いて読む
  const handleOpenBook = (book) => {
    setReadingBook(book)
    setCurrentScreen(SCREENS.READING)
  }

  // 絵本を削除
  const handleDeleteBook = (bookId) => {
    deleteBook(bookId)
    setBooks(getAllBooks())
  }

  // ギャラリーに戻る
  const handleBackToGallery = () => {
    setReadingBook(null)
    setCurrentBook(null)
    setCurrentDrawing(null)
    setCurrentAnswers({})
    setCurrentScreen(SCREENS.GALLERY)
  }

  // 描画画面に戻る
  const handleBackToDrawing = () => {
    setCurrentScreen(SCREENS.DRAWING)
  }

  return (
    <div className="app">
      {currentScreen === SCREENS.GALLERY && (
        <BookGallery
          books={books}
          onStartNew={handleStartNewBook}
          onOpenBook={handleOpenBook}
          onDeleteBook={handleDeleteBook}
          onContinueBook={handleContinueBook}
        />
      )}

      {currentScreen === SCREENS.DRAWING && (
        <DrawingCanvas
          onComplete={handleDrawingComplete}
          onBack={handleBackToGallery}
        />
      )}

      {currentScreen === SCREENS.QUESTIONS && (
        <QuestionCard
          questions={currentQuestions}
          onSubmit={handleAnswerSubmit}
          onBack={handleBackToDrawing}
          drawingPreview={currentDrawing}
        />
      )}

      {currentScreen === SCREENS.PREVIEW && (
        <StoryPage
          imageData={currentDrawing}
          answers={currentAnswers}
          pageNumber={(currentBook?.pages?.length || 0) + 1}
          onContinue={() => handleSavePage(true)}
          onFinish={() => handleSavePage(false)}
          onBack={() => setCurrentScreen(SCREENS.QUESTIONS)}
        />
      )}

      {currentScreen === SCREENS.READING && readingBook && (
        <BookReader
          book={readingBook}
          onBack={handleBackToGallery}
          onContinue={() => handleContinueBook(readingBook)}
        />
      )}
    </div>
  )
}

export default App
