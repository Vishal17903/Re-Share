const express = require("express");
const router = express.Router();

const { books } = require("../datastore");
const authMiddleware = require("../Middleware/authMiddleware");

// Add a book
router.post("/add", authMiddleware, (req, res) => {
    try {
        const { title, price, condition, image, category } = req.body;

        if (!title || price === undefined || !image) {
            return res.status(400).json({
                error: "Title, price and image are required"
            });
        }

        const newBook = {
            _id: Date.now().toString(),
            title,
            price: Number(price),
            condition: condition || "",
            category: category || "",
            image,
            bookImage: image,
            sellerId: req.user.id,
            status: "Available",
            createdAt: new Date()
        };

        books.push(newBook);

        res.status(201).json({
            message: "Book added successfully",
            book: newBook
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
});

// Get seller's books
router.get("/my-books", authMiddleware, (req, res) => {
    const sellerBooks = books.filter(
        book => book.sellerId === req.user.id
    );

    res.json(sellerBooks);
});

// Update book
router.put("/update/:id", authMiddleware, (req, res) => {
    const book = books.find(
        item => item._id === req.params.id &&
                item.sellerId === req.user.id
    );

    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    const { title, price, condition, image, category } = req.body;

    if (title !== undefined) book.title = title;
    if (price !== undefined) book.price = Number(price);
    if (condition !== undefined) book.condition = condition;
    if (category !== undefined) book.category = category;

    if (image !== undefined) {
        book.image = image;
        book.bookImage = image;
    }

    res.json({
        message: "Book updated successfully",
        book
    });
});

// Delete book
router.delete("/delete/:id", authMiddleware, (req, res) => {
    const index = books.findIndex(
        item => item._id === req.params.id &&
                item.sellerId === req.user.id
    );

    if (index === -1) {
        return res.status(404).json({ error: "Book not found" });
    }

    books.splice(index, 1);

    res.json({ message: "Book deleted successfully" });
});

// Get all books through /books/getbooks
router.get("/getbooks", (req, res) => {
    res.json(books);
});

module.exports = router;