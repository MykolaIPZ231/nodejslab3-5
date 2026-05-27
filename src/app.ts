import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import entityRouter from "./routes/entity";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.get("/health", (req, res) => {
    const dbState = mongoose.connection.readyState;

    if (dbState === 1) {
        res.status(200).json({
            status: "ok",
            database: "connected"
        });
        return;
    }

    res.status(503).json({
        status: "error",
        database: "disconnected"
    });
});

app.use(cors());
app.use(express.json());

app.use("/api/books", entityRouter);

app.use(errorHandler);

export default app;