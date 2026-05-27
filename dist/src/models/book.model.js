"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookModel = void 0;
const mongoose_1 = require("mongoose");
const bookSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 1,
        maxlength: 100
    },
    description: {
        type: String,
        maxlength: 500,
        default: ""
    },
    author: {
        type: String,
        required: true,
        minlength: 1,
        maxlength: 100
    },
    year: {
        type: Number,
        required: true,
        min: 1000,
        max: new Date().getFullYear(),
        validate: {
            validator: function (value) {
                return value >= 1500;
            },
            message: "Year must be >= 1500"
        }
    },
    genre: {
        type: String,
        required: true,
        enum: [
            "fantasy",
            "science",
            "detective",
            "history",
            "programming"
        ]
    }
}, {
    timestamps: true,
    toJSON: {
        virtuals: true
    },
    toObject: {
        virtuals: true
    }
});
bookSchema.virtual("bookInfo").get(function () {
    return `${this.title} - ${this.author}`;
});
exports.BookModel = (0, mongoose_1.model)("Book", bookSchema);
