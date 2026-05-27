import { BookModel } from "../models/book.model";

export type BookQueryOptions = {
    genre?: string;
    author?: string;
    sort?: string;
    page?: number;
    limit?: number;
};

export async function getAllBooks(filters: BookQueryOptions = {}) {
    const query: any = {};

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

    const sort: Record<string, 1 | -1> = {};

    if (filters.sort) {
        if (filters.sort.startsWith("-")) {
            sort[filters.sort.substring(1)] = -1;
        } else {
            sort[filters.sort] = 1;
        }
    }

    const [data, total] = await Promise.all([
        BookModel.find(query)
            .sort(sort)
            .skip(skip)
            .limit(limit),

        BookModel.countDocuments(query)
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

export async function getBookById(id: string) {
    return BookModel.findById(id);
}

export async function createBook(input: any) {
    return BookModel.create(input);
}

export async function updateBook(id: string, input: any) {
    return BookModel.findByIdAndUpdate(
        id,
        input,
        {
            returnDocument: "after",
            runValidators: true
        }
    );
}

export async function deleteBook(id: string) {
    return BookModel.findByIdAndDelete(id);
}

export async function getProgrammingBooks() {
    return BookModel.find({
        genre: "programming"
    });
}