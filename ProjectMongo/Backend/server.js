import express from "express";
import { MongoClient } from "mongodb";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


// MongoDB Connection
const client = new MongoClient("mongodb://localhost:27017");

await client.connect();

console.log("Connected successfully to MongoDB");

// Database and Collection
const db = client.db("PasswordManager");
const collection = db.collection("documents");

// ==========================
// GET - Fetch all passwords
// ==========================
app.get("/", async (req, res) => {
    try {
        const data = await collection.find({}).toArray();
        res.json(data);
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// ==========================
// POST - Add a new password
// ==========================
app.post("/", async (req, res) => {
    try {
        const result = await collection.insertOne(req.body);

        res.json({
            success: true,
            message: "Password added successfully",
            insertedId: result.insertedId
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// ==========================
// DELETE - Delete a password
// ==========================
app.delete("/", async (req, res) => {
    try {
        const result = await collection.deleteOne({
            id: req.body.id
        });

        res.json({
            success: true,
            message: "Password deleted successfully",
            deletedCount: result.deletedCount
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});