import mongoose, { Schema, model } from "mongoose";

export interface Book {
    title: string;
    description?: string;
    author: string;
    year: number;
    genre: string;
}

const bookSchema = new Schema<Book>(
    {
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
                validator: function (value: number): boolean {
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
    },

    {
        timestamps: true,

        toJSON: {
            virtuals: true
        },

        toObject: {
            virtuals: true
        }
    }
);

bookSchema.virtual("bookInfo").get(function () {

    return `${this.title} - ${this.author}`;

});

export const BookModel = model<Book>("Book", bookSchema);