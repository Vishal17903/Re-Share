
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const {
    users,
    sellers,
    books,
    orders,
    payouts
} = require("./datastore");

const sellerAuthRoutes = require("./routes/sellerAuthrote");
const bookRoutes = require("./routes/bookroutes");
const authMiddleware = require(".authMiddleware/Middleware/authMiddleware");

const app = express();
app.set("trust proxy", 1); // Add this line right after creating app
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "reshare_demo_secret_change_me";
app.use(express.static(path.join(__dirname, "../frontend")));

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));




// Create uploads directory if missing
const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

app.use("/uploads", express.static(uploadDir));

// JWT
function generateToken(user) {
    return jwt.sign(
        { id: user._id, role: user.role || "user" },
        JWT_SECRET,
        { expiresIn: "1h" }
    );
}

// ===============================
// USER SIGNUP
// ===============================

app.post("/signup", async (req, res) => {
    try {
        const { username, contact, password } = req.body;

        if (!username || !contact || !password) {
            return res.status(400).json({
                error: "All fields are required!"
            });
        }

        const existingUser = users.find(
            user => user.contact === contact
        );

        if (existingUser) {
            return res.status(400).json({
                error: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            _id: Date.now().toString(),
            username,
            contact,
            password: hashedPassword,
            role: "user",
            createdAt: new Date()
        };

        users.push(newUser);

        res.status(201).json({
            message: "User created successfully"
        });

    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ error: "Server error" });
    }
});

// ===============================
// USER LOGIN
// ===============================

app.post("/login", async (req, res) => {
    try {
        const { contact, password } = req.body;

        const user = users.find(
            item => item.contact === contact
        );

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(400).json({
                error: "Invalid credentials"
            });
        }

        const token = generateToken(user);

        res.json({
            token,
            user: {
                id: user._id,
                username: user.username,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ error: "Server error" });
    }
});

// ===============================
// SELLER AUTHENTICATION
// ===============================
// Allow only logged-in buyers to place orders
function requireUser(req, res, next) {

    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: "Please login first."
        });
    }

    if (req.user.role !== "user") {
        return res.status(403).json({
            success: false,
            message: "Only buyers can place orders."
        });
    }

    next();
}

app.use("/seller", sellerAuthRoutes);

// ===============================
// BOOK ROUTES
// ===============================

app.use("/books", bookRoutes);

// Legacy book endpoints
app.post("/books", (req, res) => {
    const { sellerId, title, price, condition, image, category } = req.body;

    if (!sellerId || !title || price === undefined) {
        return res.status(400).json({
            error: "Seller, title and price are required"
        });
    }

    const newBook = {
        _id: Date.now().toString(),
        sellerId: String(sellerId),
        title,
        price: Number(price),
        condition: condition || "",
        category: category || "",
        image: image || "",
        bookImage: image || "",
        status: "Available",
        createdAt: new Date()
    };

    books.push(newBook);

    res.status(201).json({
        message: "Book added successfully",
        book: newBook
    });
});

app.get("/books/:sellerId", (req, res) => {
    const sellerBooks = books.filter(
        book => book.sellerId === req.params.sellerId
    );

    res.json(sellerBooks);
});

app.delete("/books/:bookId", (req, res) => {
    const index = books.findIndex(
        book => book._id === req.params.bookId
    );

    if (index === -1) {
        return res.status(404).json({
            error: "Book not found"
        });
    }

    books.splice(index, 1);

    res.json({ message: "Book deleted successfully" });
});

// ===============================
// ADD BOOK WITH IMAGE UPLOAD
// ===============================

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },

    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname);
        cb(null, Date.now() + extension);
    }
});

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

app.post("/addbook", upload.single("bookImage"), (req, res) => {
    try {
        const {
            bookName,
            bookCategory,
            price,
            adPrice,
            pickAddress,
            city,
            contact,
            sellerId
        } = req.body;

        const imagePath = req.file
            ? `/uploads/${req.file.filename}`
            : null;

        if (
            !bookName ||
            !bookCategory ||
            !adPrice ||
            !pickAddress ||
            !city ||
            !contact ||
            !imagePath
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required!"
            });
        }

        const newBook = {
            _id: Date.now().toString(),
            title: bookName,
            bookName,
            category: bookCategory,
            bookCategory,
            price: Number(price || adPrice),
            adPrice: Number(adPrice),
            pickAddress,
            city,
            contact,
            sellerId: String(sellerId || ""),
            image: imagePath,
            bookImage: imagePath,
            status: "Available",
            createdAt: new Date()
        };

        books.push(newBook);

        res.status(201).json({
            success: true,
            message: "Book added successfully!",
            book: newBook
        });

    } catch (error) {
        console.error("Error adding book:", error);

        res.status(500).json({
            success: false,
            message: "Error adding book"
        });
    }
});

// ===============================
// GET ALL BOOKS
// ===============================

// ===============================
// GET ALL BOOKS
// ===============================

app.get("/getbooks", (req, res) => {
    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const updatedBooks = books.map(book => ({
        ...book,
        bookImage: book.bookImage
            ? `${baseUrl}${book.bookImage}`
            : null
    }));

    res.json(updatedBooks);
});


// DELETE BOOK
app.delete("/books/delete/:id", (req, res) => {
    const index = books.findIndex(
        book => book._id === req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    books.splice(index, 1);

    res.json({
        message: "Book deleted successfully"
    });
});

// SELLER BOOKS
app.get("/books/seller/:sellerId", (req, res) => {
    const sellerBooks = books
        .filter(book => book.sellerId === req.params.sellerId)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json(sellerBooks);
});

// ===============================
// PLACE ORDER
// ===============================

app.post("/place-order", authMiddleware, requireUser, (req, res) => {
        try {
        const {
    name,
    address,
    city,
    contact,
    paymentMethod,
    totalAmount,
    deliveryCharge,
    finalAmount,
    deliveryDate,
    cartItems
} = req.body;

const userId = req.user.id;

        if (
            !name ||
            !address ||
            !city ||
            !contact ||
            !paymentMethod ||
            !Array.isArray(cartItems) ||
            cartItems.length === 0
        ) {
            return res.status(400).json({
                error: "All required fields and cart items must be provided!"
            });
        }

        const updatedCartItems = cartItems.map(item => {
            const book = books.find(
                b => b._id === String(item.bookId)
            );

            return {
                bookId: item.bookId,
                bookTitle: book
                    ? book.title || book.bookName
                    : item.bookTitle || "Unknown Book",
                bookImage: book
                    ? book.image || book.bookImage
                    : item.bookImage || "",
                sellerId: book ? book.sellerId : item.sellerId || null,
                price: Number(item.price || (book && book.price) || 0),
                quantity: Number(item.quantity || 1)
            };
        });

        const newOrder = {
            _id: Date.now().toString(),
            userId: userId || null,
            name,
            address,
            city,
            contact,
            paymentMethod,
            totalAmount: Number(totalAmount || 0),
            deliveryCharge: Number(deliveryCharge || 0),
            finalAmount: Number(finalAmount || 0),
            deliveryDate: deliveryDate || null,
            cartItems: updatedCartItems,
            status: "Pending",
            orderDate: new Date(),
            createdAt: new Date()
        };

        orders.push(newOrder);

        res.status(201).json({
            success: true,
            message: "Order placed successfully!",
            order: newOrder
        });

    } catch (error) {
        console.error("Order placement error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to place order"
        });
    }
});

// GET ALL ORDERS
app.get("/place-order", (req, res) => {
    res.json(orders);
});

// GET SELLER ORDERS
app.get("/seller-orders/:sellerId", (req, res) => {
    const sellerOrders = orders.filter(order =>
        order.cartItems.some(
            item => item.sellerId === req.params.sellerId
        )
    );

    res.json(sellerOrders);
});

// BUYER ORDER HISTORY
app.get("/orders/:userId", (req, res) => {
    const userOrders = orders.filter(
        order => order.userId === req.params.userId
    );

    res.json(userOrders);
});

// SELLER DASHBOARD ORDERS
app.get("/orders/seller/:sellerId", (req, res) => {
    const sellerOrders = orders
        .filter(order =>
            order.cartItems.some(
                item => item.sellerId === req.params.sellerId
            )
        )
        .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));

    res.json(sellerOrders);
});

// CREATE ORDER - SINGLE BOOK API
app.post("/orders/create", authMiddleware, requireUser, (req, res) => {
        const {
        bookId,
        buyerId,
        sellerId,
        bookTitle,
        bookImage,
        buyerName,
        buyerPhone,
        amount
    } = req.body;

    if (!bookId || !sellerId || !buyerName || !amount) {
        return res.status(400).json({
            success: false,
            message: "Required order details are missing"
        });
    }

    const book = books.find(item => item._id === String(bookId));

    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    if (book.status === "Sold") {
        return res.status(400).json({
            success: false,
            message: "This book has already been sold"
        });
    }

    const newOrder = {
        _id: Date.now().toString(),
        bookId,
        buyerId: req.user.id,
        sellerId,
        bookTitle: bookTitle || book.title,
        bookImage: bookImage || book.image,
        buyerName,
        buyerPhone: buyerPhone || "",
        amount: Number(amount),
        finalAmount: Number(amount),
        status: "Pending",
        orderDate: new Date(),
        cartItems: [{
            bookId,
            sellerId,
            bookTitle: bookTitle || book.title,
            bookImage: bookImage || book.image,
            price: Number(amount),
            quantity: 1
        }]
    };

    orders.push(newOrder);
    book.status = "Sold";

    res.status(201).json({
        success: true,
        order: newOrder
    });
});

// UPDATE ORDER STATUS
app.put("/orders/update/:id", (req, res) => {
    const order = orders.find(
        item => item._id === req.params.id
    );

    if (!order) {
        return res.status(404).json({
            success: false,
            message: "Order not found"
        });
    }

    const { status } = req.body;

    const allowedStatuses = [
        "Pending",
        "Processing",
        "Shipped",
        "Completed",
        "Cancelled"
    ];

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid order status"
        });
    }

    order.status = status;

    if (status === "Completed") {
        order.cartItems.forEach(item => {
            const seller = sellers.find(
                s => s._id === item.sellerId
            );

            if (seller) {
                seller.earnings =
                    (seller.earnings || 0) +
                    Number(item.price) * Number(item.quantity);
            }
        });
    }

    res.json({
        success: true,
        order
    });
});

// ===============================
// EARNINGS
// ===============================

app.get("/earnings", (req, res) => {
    const totalEarnings = orders
        .filter(order => order.status === "Completed")
        .reduce(
            (total, order) => total + Number(order.finalAmount || order.amount || 0),
            0
        );

    res.json({ earnings: totalEarnings });
});

// ===============================
// ADMIN
// ===============================

app.get("/admin/users", (req, res) => {
    const allUsers = [
        ...users.map(user => ({
            id: user._id,
            username: user.username,
            contact: user.contact,
            role: "user"
        })),
        ...sellers.map(seller => ({
            id: seller._id,
            username: seller.name,
            contact: seller.email,
            role: "seller"
        }))
    ];

    res.json(allUsers);
});

// UPDATE PAYOUT STATUS
app.put("/admin/payout/:payoutId", (req, res) => {
    const payout = payouts.find(
        item => item._id === req.params.payoutId
    );

    if (!payout) {
        return res.status(404).json({
            error: "Payout not found"
        });
    }

    payout.status = req.body.status || payout.status;

    res.json({
        message: "Payout status updated",
        payout
    });
});

// ===============================
// PAYOUT REQUEST
// ===============================

app.post("/request-payout", (req, res) => {
    const {
        accountName,
        accountNumber,
        ifscCode,
        bankName,
        withdrawAmount,
        sellerId
    } = req.body;

    if (
        !accountName ||
        !accountNumber ||
        !ifscCode ||
        !bankName ||
        !withdrawAmount
    ) {
        return res.status(400).json({
            error: "All payout fields are required"
        });
    }

    const newPayout = {
        _id: Date.now().toString(),
        sellerId: sellerId || null,
        accountName,
        accountNumber,
        ifscCode,
        bankName,
        withdrawAmount: Number(withdrawAmount),
        status: "Pending",
        date: new Date()
    };

    payouts.push(newPayout);

    res.status(201).json({
        message: "Payout request submitted successfully!",
        payout: newPayout
    });
});

// GET PAYOUTS
app.get("/get-payouts", (req, res) => {
    res.json(payouts);
});

// ===============================
// SERVER
// ===============================

app.get("/", (req, res) => {
    res.json({
        message: "Re-SHARE API is running",
        database: "Disabled - In-memory storage"
    });
});

app.listen(PORT, () => {
    console.log(`Re-SHARE server running on port ${PORT}`);
    console.log("MongoDB is disabled. Using in-memory storage.");
});


app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});