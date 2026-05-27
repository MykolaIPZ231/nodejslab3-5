"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const entity_schema_1 = require("../schemas/entity.schema");
const entity_1 = require("../storage/entity");
const validate_1 = require("../middleware/validate");
const router = (0, express_1.Router)();
router.get("/", async (req, res, next) => {
    try {
        const genre = typeof req.query.genre === "string"
            ? req.query.genre
            : undefined;
        const author = typeof req.query.author === "string"
            ? req.query.author
            : undefined;
        const sort = typeof req.query.sort === "string"
            ? req.query.sort
            : undefined;
        const page = typeof req.query.page === "string"
            ? Number(req.query.page)
            : undefined;
        const limit = typeof req.query.limit === "string"
            ? Number(req.query.limit)
            : undefined;
        const books = await (0, entity_1.getAllBooks)({
            genre,
            author,
            sort,
            page,
            limit
        });
        res.status(200).json(books);
    }
    catch (err) {
        next(err);
    }
});
router.get("/programming", async (req, res, next) => {
    try {
        const books = await (0, entity_1.getProgrammingBooks)();
        res.status(200).json(books);
    }
    catch (err) {
        next(err);
    }
});
router.get("/:id", async (req, res, next) => {
    try {
        const book = await (0, entity_1.getBookById)(req.params.id);
        if (!book) {
            res.status(404).json({
                message: "Book not found"
            });
            return;
        }
        res.status(200).json(book);
    }
    catch (err) {
        next(err);
    }
});
router.post("/", (0, validate_1.validate)(entity_schema_1.createBookSchema), async (req, res, next) => {
    try {
        const book = await (0, entity_1.createBook)(req.body);
        res.status(201).json(book);
    }
    catch (err) {
        next(err);
    }
});
router.patch("/:id", (0, validate_1.validate)(entity_schema_1.updateBookSchema), async (req, res, next) => {
    try {
        const book = await (0, entity_1.updateBook)(req.params.id, req.body);
        if (!book) {
            res.status(404).json({
                message: "Book not found"
            });
            return;
        }
        res.status(200).json(book);
    }
    catch (err) {
        next(err);
    }
});
router.delete("/:id", async (req, res, next) => {
    try {
        const deleted = await (0, entity_1.deleteBook)(req.params.id);
        if (!deleted) {
            res.status(404).json({
                message: "Book not found"
            });
            return;
        }
        res.status(204).send();
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
