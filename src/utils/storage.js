// LocalStorage操作ユーティリティ
const STORAGE_KEY = 'ohanashi_atelier_books';

// すべての絵本を取得
export function getAllBooks() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Failed to load books:', error);
        return [];
    }
}

// 絵本を保存
export function saveBook(book) {
    try {
        const books = getAllBooks();
        const existingIndex = books.findIndex(b => b.id === book.id);

        if (existingIndex >= 0) {
            books[existingIndex] = book;
        } else {
            books.unshift(book);
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
        return true;
    } catch (error) {
        console.error('Failed to save book:', error);
        return false;
    }
}

// 絵本を削除
export function deleteBook(bookId) {
    try {
        const books = getAllBooks().filter(b => b.id !== bookId);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
        return true;
    } catch (error) {
        console.error('Failed to delete book:', error);
        return false;
    }
}

// 絵本を取得
export function getBook(bookId) {
    const books = getAllBooks();
    return books.find(b => b.id === bookId);
}

// 新しい絵本を作成
export function createNewBook(title = '') {
    return {
        id: `book_${Date.now()}`,
        title: title || `わたしのえほん`,
        pages: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
}

// ページを絵本に追加
export function addPageToBook(book, page) {
    return {
        ...book,
        pages: [...book.pages, page],
        updatedAt: new Date().toISOString()
    };
}

// 新しいページを作成
export function createNewPage(imageData, answers) {
    return {
        id: `page_${Date.now()}`,
        imageData,
        answers,
        createdAt: new Date().toISOString()
    };
}
