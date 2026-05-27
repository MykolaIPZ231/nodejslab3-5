import mongoose from "mongoose";

export async function connectDB(): Promise<void> {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error("MONGODB_URI missing");
    }

    await mongoose.connect(uri);

    mongoose.connection.on("error", (err) => {
        console.error("MongoDB error:", err);
    });

    mongoose.connection.on("disconnected", () => {
        console.log("MongoDB disconnected");
    });

    console.log("Mongo connected");
}