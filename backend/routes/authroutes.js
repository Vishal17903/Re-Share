const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { sellers } = require("../datastore");

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "reshare_demo_secret_change_me";

// Seller Signup
router.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                error: "All fields are required!"
            });
        }

        const existingSeller = sellers.find(
            seller => seller.email.toLowerCase() === email.toLowerCase()
        );

        if (existingSeller) {
            return res.status(400).json({
                error: "Seller already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newSeller = {
            _id: Date.now().toString(),
            name,
            email: email.toLowerCase(),
            password: hashedPassword,
            role: "seller",
            createdAt: new Date()
        };

        sellers.push(newSeller);

        res.status(201).json({
            message: "Seller registered successfully",
            seller: {
                id: newSeller._id,
                name: newSeller.name,
                email: newSeller.email
            }
        });

    } catch (error) {
        console.error("Seller signup error:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

// Seller Login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: "All fields are required!"
            });
        }

        const seller = sellers.find(
            item => item.email === email.toLowerCase()
        );

        if (!seller) {
            return res.status(400).json({
                error: "Seller not found"
            });
        }

        const isMatch = await bcrypt.compare(password, seller.password);

        if (!isMatch) {
            return res.status(400).json({
                error: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                id: seller._id,
                role: "seller"
            },
            JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({
            token,
            seller: {
                id: seller._id,
                name: seller.name,
                email: seller.email
            }
        });

    } catch (error) {
        console.error("Seller login error:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

module.exports = router;