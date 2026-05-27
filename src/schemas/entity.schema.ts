import { z } from "zod";

export const genreSchema = z.enum([
    "fantasy",
    "science",
    "detective",
    "history",
    "programming"
]);

export const createBookSchema = z.object({
    title: z.string().min(1).max(100),
    description: z.string().max(500).optional(),
    author: z.string().min(1).max(100),
    year: z.number().int().min(1000).max(new Date().getFullYear()),
    genre: genreSchema
});

export const updateBookSchema = createBookSchema.partial();

export type CreateBookInput = z.infer<typeof createBookSchema>;
export type UpdateBookInput = z.infer<typeof updateBookSchema>;

export type Book = CreateBookInput & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
};

export type BookFilters = {
    genre?: string;
    author?: string;
};