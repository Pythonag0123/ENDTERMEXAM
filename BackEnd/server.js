const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const User = require("../DataBase/userModel");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Serve static files from frontEnd directory
app.use(express.static(path.join(__dirname, "../frontEnd")));

// Redirect root to login.html
app.get("/", (req, res) => {
    res.redirect("/login.html");
});

// Database Connection
mongoose.connect("mongodb://127.0.0.1:27017/endterm_db", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.error("MongoDB Connection Error:", err));

// Login API
app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    try {
        // Find user in DB
        const user = await User.findOne({ email });

        // Simple password check (In production, use hashing like bcrypt)
        if (user && user.password === password) {
            res.json({ success: true, message: "Login successful!" });
        } else {
            res.status(401).json({ success: false, message: "Invalid credentials" });
        }
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

// Register API (Optional helper to create users for testing)
app.post("/register", async (req, res) => {
    const { email, password } = req.body;
    try {
        const newUser = new User({ email, password });
        await newUser.save();
        res.json({ success: true, message: "User registered!" });
    } catch (error) {
        res.status(400).json({ success: false, message: "Error registering user", error });
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
