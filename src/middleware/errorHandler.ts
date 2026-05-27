import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export function errorHandler(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
): void {
    if (err instanceof ZodError) {
        res.status(400).json({
            message: "Validation error",
            issues: err.issues
        });
        return;
    }

    res.status(500).json({
        message: "Internal server error"
    });
}