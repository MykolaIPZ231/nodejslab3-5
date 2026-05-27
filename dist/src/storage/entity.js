"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllBooks = getAllBooks;
exports.getBookById = getBookById;
exports.createBook = createBook;
exports.updateBook = updateBook;
exports.deleteBook = deleteBook;
exports.getProgrammingBooks = getProgrammingBooks;
const book_model_1 = require("../models/book.model");
async function getAllBooks(filters = {}) {
    const query = {};
    if (filters.genre) {
        query.genre = filters.genre;
    }
    if (filters.author) {
        query.author = {
            $regex: filters.author,
            $options: "i"
        };
    }
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;
    const sort = {};
    if (filters.sort) {
        if (filters.sort.startsWith("-")) {
            sort[filters.sort.substring(1)] = -1;
        }
        else {
            sort[filters.sort] = 1;
        }
    }
    const [data, total] = await Promise.all([
        book_model_1.BookModel.find(query)
            .sort(sort)
            .skip(skip)
            .limit(limit),
        book_model_1.BookModel.countDocuments(query)
    ]);
    return {
        data,
        pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit)
        }
    };
}
async function getBookById(id) {
    return book_model_1.BookModel.findById(id);
}
async function createBook(input) {
    return book_model_1.BookModel.create(input);
}
async function updateBook(id, input) {
    return book_model_1.BookModel.findByIdAndUpdate(id, input, {
        returnDocument: "after",
        runValidators: true
    });
}
async function deleteBook(id) {
    return book_model_1.BookModel.findByIdAndDelete(id);
}
async function getProgrammingBooks() {
    return book_model_1.BookModel.find({
        genre: "programming"
    });
}
