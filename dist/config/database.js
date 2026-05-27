"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = connectDB;
const mongoose_1 = __importDefault(require("mongoose"));
async function connectDB() {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error("MONGODB_URI missing");
    }
    await mongoose_1.default.connect(uri);
    mongoose_1.default.connection.on("error", (err) => {
        console.error("MongoDB error:", err);
    });
    mongoose_1.default.connection.on("disconnected", () => {
        console.log("MongoDB disconnected");
    });
    console.log("Mongo connected");
}
