import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { Book } from '../src/library.js';
import { Library } from '../src/library.js';

const book = new Book('1', 'The Great Gatsby', 'Fiction', 5, 2, '2025-12-31');
const bookInvalidId = new Book('', 'The Great Gatsby', 'Fiction', 5, 2, '2025-12-31');
const bookInvalidTitle = new Book('1', '', 'Fiction', 5, 2, '2025-12-31');
const bookInvalidCategory = new Book('1', 'The Great Gatsby', '', 5, 2, '2025-12-31');
const bookInvalidCopies = new Book('1', 'The Great Gatsby', 'Fiction', -1, 2, '2025-12-31');
const bookInvalidMinCopies = new Book('1', 'The Great Gatsby', 'Fiction', 5, -2, '2025-12-31');
const bookInvalidExpiresAt = new Book('2', '1984', 'Dystopian', 3, 1, '2025-1-31');
const bookNoExpiresAt = new Book('3', 'To Kill a Mockingbird', 'Fiction', 4, 2);
const invalidBook = new Book('', '', '', -1, -2, 'invalid-date');

describe('Book.validateBook', () => {
    test('Valid book', () => {
        const result = Book.validateBook(book);
        assert.deepEqual(result, { valid: true, errors: [] });
    });
    test('Invalid book id', () => {
        const result = Book.validateBook(bookInvalidId);
        assert.deepEqual(result, { valid: false, errors: ['Invalid id'] });
    });
    test('Invalid book title', () => {
        const result = Book.validateBook(bookInvalidTitle);
        assert.deepEqual(result, { valid: false, errors: ['Invalid title'] });
    });
    test('Invalid book category', () => {
        const result = Book.validateBook(bookInvalidCategory);
        assert.deepEqual(result, { valid: false, errors: ['Invalid category'] });
    });
    test('Invalid book copies', () => {
        const result = Book.validateBook(bookInvalidCopies);
        assert.deepEqual(result, { valid: false, errors: ['Invalid copies'] });
    });
    test('Invalid book minCopies', () => {
        const result = Book.validateBook(bookInvalidMinCopies);
        assert.deepEqual(result, { valid: false, errors: ['Invalid minCopies'] });
    });
    test('Invalid book expiresAt', () => {
        const result = Book.validateBook(bookInvalidExpiresAt);
        assert.deepEqual(result, { valid: false, errors: ['Invalid expiresAt'] });
    });
    test('Book with no expiresAt', () => {
        const result = Book.validateBook(bookNoExpiresAt);
        assert.deepEqual(result, { valid: true, errors: [] });
    });
    test('Multiple invalid fields', () => {
        const result = Book.validateBook(invalidBook);
        assert.deepEqual(result, {
            valid: false,
            errors: ['Invalid id', 'Invalid title', 'Invalid category', 'Invalid copies', 'Invalid minCopies', 'Invalid expiresAt']
        });
    })
});

const lib = new Library();
lib.addBook(book);
// console.log('Current books in library:', lib.books);
const newBook = new Book('4', 'Brave New World', 'Dystopian', 6, 2, '2026-11-30');
// const newBook1 = new Book('7', 'Brave New World', 'Dystopian', 6, 2, '2026-11-30');

describe('Library.addBook', () => {
    test('Add book with duplicate id', () => {
        assert.throws(() => {
            lib.addBook(new Book('1', 'Duplicate Book', 'Fiction', 2, 1, '2025-12-31'));
        }, /Book with id 1 already exists/);
    });
    test('Add invalid book', () => {
        assert.throws(() =>
            lib.addBook(bookInvalidId),
            {
                name: 'Error',
                message: 'Invalid book: Invalid id'
            }
        );
    });
    test('Add valid book', () => {
        lib.addBook(newBook);
        assert.ok(lib.books.includes(newBook));
    });
});

describe('Library.removeBook', () => {
    test('Remove existing book', () => {
        lib.removeBook('4');
        assert.ok(!lib.books.includes(newBook));
    });
    test('Remove non-existing book', () => {
        assert.throws(() => {
            lib.removeBook('non-existing-id');
        }, /Book with id non-existing-id does not exist/);
    });
});

describe('Library.updateCopies', () => {
    test('Update copies of existing book', () => {
        const initialCopies = book.copies;
        lib.updateCopies('1', 3);
        assert.equal(book.copies, initialCopies + 3);
    });
    // test('Update copies of non-existing book', () => {
    //     assert.throws(() => {
    //         lib.updateCopies('non-existing-id', 2);
    //     }, /Book with id non-existing-id does not exist/);
    // });
    test('Update copies resulting in negative number', () => {
        assert.throws(() => {
            lib.updateCopies('1', -100);
        }, /Copies must never go below 0, too many are borrowed!/);
    });
});

