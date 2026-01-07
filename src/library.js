import { validDateString } from './helpFunction.js';

export class Book {
    constructor(id, title, category, copies, minCopies, expiresAt = null) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.copies = copies;
        this.minCopies = minCopies;
        this.expiresAt = expiresAt;
    };

    static validateBook(book) {
        const result = { valid: true, errors: [] };
        if (typeof book.id !== 'string' || book.id.trim() === '') {
            result.valid = false;
            result.errors.push('Invalid id');
        }
        if (typeof book.title !== 'string' || book.title.trim() === '') {
            result.valid = false;
            result.errors.push('Invalid title');
        }
        if (typeof book.category !== 'string' || book.category.trim() === '') {
            result.valid = false;
            result.errors.push('Invalid category');
        }
        if (typeof book.copies !== 'number' || book.copies < 0) {
            result.valid = false;
            result.errors.push('Invalid copies');
        }
        if (typeof book.minCopies !== 'number' || book.minCopies < 0) {
            result.valid = false;
            result.errors.push('Invalid minCopies');
        }
        if (book.expiresAt !== null && validDateString(book.expiresAt) === false) {
            result.valid = false;
            result.errors.push('Invalid expiresAt');
        }
        return result;
    }

    static normalizeBook(book) {
        // pass
    }
};

export class Library {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        for (let existingBook of this.books) {
            if (book.id === existingBook.id)
                throw new Error(`Book with id ${book.id} already exists`);
        }
        const validation = Book.validateBook(book);
        if (!validation.valid)
            throw new Error(`Invalid book: ${validation.errors.join(', ')}`);
        this.books.push(book);
    }

    removeBook(bookId) {
        let newBooks = this.books.filter(book => book.id !== bookId);
        if (newBooks.length === this.books.length)
            throw new Error(`Book with id ${bookId} does not exist`);
        this.books = newBooks;
    }

    updateCopies(bookId, delta) {
        for (let book of this.books) {
            if (bookId === book.id)
                if (book.copies + delta > 0)
                    book.copies += delta
                else
                    throw new Error(`Copies must never go below 0, too many are borrowed!`)
        }
    }
}
