import { Router, Request, Response, NextFunction } from "express";

import {
    createBookSchema,
    updateBookSchema
} from "../schemas/entity.schema";

import {
    createBook,
    deleteBook,
    getAllBooks,
    getBookById,
    getProgrammingBooks,
    updateBook
} from "../storage/entity";

import { validate } from "../middleware/validate";

const router = Router();

router.get(
    "/",
    async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {

        try {

            const genre =
                typeof req.query.genre === "string"
                    ? req.query.genre
                    : undefined;

            const author =
                typeof req.query.author === "string"
                    ? req.query.author
                    : undefined;

            const sort =
                typeof req.query.sort === "string"
                    ? req.query.sort
                    : undefined;

            const page =
                typeof req.query.page === "string"
                    ? Number(req.query.page)
                    : undefined;

            const limit =
                typeof req.query.limit === "string"
                    ? Number(req.query.limit)
                    : undefined;

            const books = await getAllBooks({
                genre,
                author,
                sort,
                page,
                limit
            });

            res.status(200).json(books);

        } catch (err) {

            next(err);

        }
    }
);

router.get(
    "/programming",
    async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {

        try {

            const books = await getProgrammingBooks();

            res.status(200).json(books);

        } catch (err) {

            next(err);

        }
    }
);

router.get(
    "/:id",
    async (
        req: Request<{ id: string }>,
        res: Response,
        next: NextFunction
    ): Promise<void> => {

        try {

            const book = await getBookById(req.params.id);

            if (!book) {

                res.status(404).json({
                    message: "Book not found"
                });

                return;
            }

            res.status(200).json(book);

        } catch (err) {

            next(err);

        }
    }
);

router.post(
    "/",
    validate(createBookSchema),

    async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {

        try {

            const book = await createBook(req.body);

            res.status(201).json(book);

        } catch (err) {

            next(err);

        }
    }
);

router.patch(
    "/:id",

    validate(updateBookSchema),

    async (
        req: Request<{ id: string }>,
        res: Response,
        next: NextFunction
    ): Promise<void> => {

        try {

            const book = await updateBook(
                req.params.id,
                req.body
            );

            if (!book) {

                res.status(404).json({
                    message: "Book not found"
                });

                return;
            }

            res.status(200).json(book);

        } catch (err) {

            next(err);

        }
    }
);

router.delete(
    "/:id",

    async (
        req: Request<{ id: string }>,
        res: Response,
        next: NextFunction
    ): Promise<void> => {

        try {

            const deleted = await deleteBook(req.params.id);

            if (!deleted) {

                res.status(404).json({
                    message: "Book not found"
                });

                return;
            }

            res.status(204).send();

        } catch (err) {

            next(err);

        }
    }
);

export default router;