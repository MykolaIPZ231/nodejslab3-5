"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBookSchema = exports.createBookSchema = exports.genreSchema = void 0;
const zod_1 = require("zod");
exports.genreSchema = zod_1.z.enum([
    "fantasy",
    "science",
    "detective",
    "history",
    "programming"
]);
exports.createBookSchema = zod_1.z.object({
    title: zod_1.z.string().min(1).max(100),
    description: zod_1.z.string().max(500).optional(),
    author: zod_1.z.string().min(1).max(100),
    year: zod_1.z.number().int().min(1000).max(new Date().getFullYear()),
    genre: exports.genreSchema
});
exports.updateBookSchema = exports.createBookSchema.partial();
