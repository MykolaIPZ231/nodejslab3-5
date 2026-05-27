import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import app from "./app";
import { connectDB } from "./config/database";

const PORT = process.env.PORT || 3000;

async function start(): Promise<void> {
    try {

        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server started on ${PORT}`);
        });

    } catch (err) {

        console.error(err);

        process.exit(1);
    }
}

start();

process.on("SIGTERM", async () => {

    await mongoose.connection.close();

    process.exit(0);

});