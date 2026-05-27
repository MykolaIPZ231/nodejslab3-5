"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../src/app"));
const entity_1 = require("../src/storage/entity");
describe("Book API", () => {
    beforeEach(() => {
        (0, entity_1.resetBooks)();
    });
    it("GET /api/books повертає порожній масив", async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .get("/api/books")
            .expect(200);
        expect(res.body).toEqual([]);
    });
    it("POST /api/books створює книгу", async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .post("/api/books")
            .send({
            title: "Clean Code",
            author: "Robert Martin",
            year: 2008,
            genre: "programming"
        })
            .expect(201);
        expect(res.body).toHaveProperty("id");
        expect(res.body.title).toBe("Clean Code");
    });
    it("POST повертає 400 при невалідних даних", async () => {
        await (0, supertest_1.default)(app_1.default)
            .post("/api/books")
            .send({
            title: "",
            year: 999999
        })
            .expect(400);
    });
    it("GET /api/books/:id повертає книгу", async () => {
        const book = (0, entity_1.createBook)({
            title: "Book",
            author: "Author",
            year: 2020,
            genre: "fantasy"
        });
        const res = await (0, supertest_1.default)(app_1.default)
            .get(`/api/books/${book.id}`)
            .expect(200);
        expect(res.body.id).toBe(book.id);
    });
    it("GET /api/books/:id повертає 404", async () => {
        await (0, supertest_1.default)(app_1.default)
            .get("/api/books/123")
            .expect(404);
    });
    it("PATCH оновлює книгу", async () => {
        const book = (0, entity_1.createBook)({
            title: "Old",
            author: "Author",
            year: 2020,
            genre: "fantasy"
        });
        const res = await (0, supertest_1.default)(app_1.default)
            .patch(`/api/books/${book.id}`)
            .send({
            title: "New"
        })
            .expect(200);
        expect(res.body.title).toBe("New");
    });
    it("PATCH повертає 404", async () => {
        await (0, supertest_1.default)(app_1.default)
            .patch("/api/books/111")
            .send({
            title: "test"
        })
            .expect(404);
    });
    it("DELETE видаляє книгу", async () => {
        const book = (0, entity_1.createBook)({
            title: "Delete",
            author: "Author",
            year: 2020,
            genre: "fantasy"
        });
        await (0, supertest_1.default)(app_1.default)
            .delete(`/api/books/${book.id}`)
            .expect(204);
    });
    it("DELETE повертає 404", async () => {
        await (0, supertest_1.default)(app_1.default)
            .delete("/api/books/111")
            .expect(404);
    });
    it("фільтрує по genre", async () => {
        (0, entity_1.createBook)({
            title: "JS",
            author: "A",
            year: 2020,
            genre: "programming"
        });
        (0, entity_1.createBook)({
            title: "LOTR",
            author: "B",
            year: 2000,
            genre: "fantasy"
        });
        const res = await (0, supertest_1.default)(app_1.default)
            .get("/api/books?genre=programming")
            .expect(200);
        expect(res.body).toHaveLength(1);
    });
    it("фільтрує по author", async () => {
        (0, entity_1.createBook)({
            title: "Book1",
            author: "Martin",
            year: 2020,
            genre: "programming"
        });
        (0, entity_1.createBook)({
            title: "Book2",
            author: "John",
            year: 2020,
            genre: "fantasy"
        });
        const res = await (0, supertest_1.default)(app_1.default)
            .get("/api/books?author=mart")
            .expect(200);
        expect(res.body).toHaveLength(1);
    });
    it("комбінує фільтри", async () => {
        (0, entity_1.createBook)({
            title: "TS",
            author: "Martin",
            year: 2020,
            genre: "programming"
        });
        (0, entity_1.createBook)({
            title: "History",
            author: "Martin",
            year: 2020,
            genre: "history"
        });
        const res = await (0, supertest_1.default)(app_1.default)
            .get("/api/books?author=martin&genre=programming")
            .expect(200);
        expect(res.body).toHaveLength(1);
    });
    it("GET /api/books/programming повертає програмістські книги", async () => {
        (0, entity_1.createBook)({
            title: "Clean Code",
            author: "Robert Martin",
            year: 2008,
            genre: "programming"
        });
        const res = await (0, supertest_1.default)(app_1.default)
            .get("/api/books/programming")
            .expect(200);
        expect(res.body).toHaveLength(1);
    });
});
