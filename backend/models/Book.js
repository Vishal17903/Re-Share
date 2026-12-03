const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    price: { type: Number, required: true },
    // condition: { type: String, required: true },
    category: String, // BCA, B.COM, BBA
    image: { type: String, required: true },
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: "Seller", required: true },
    createdAt: { type: Date, default: Date.now },
    status: { type: String, default: 'Available' },
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    createdAt: { type: Date, default: Date.now }
});

// Check if the model already exists to prevent overwriting
module.exports = mongoose.models.Book || mongoose.model("Book", bookSchema);


const express = require("express");
const router = express.Router();
const Book = require("../models/Book"); // Assuming your model is in models/Book.js

router.get("/getbooks", async (req, res) => {
    try {
        const books = await Book.find(); // Fetch all books from the database
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: "Error fetching books", error });
    }
});

module.exports = router;
