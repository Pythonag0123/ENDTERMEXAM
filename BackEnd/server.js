const express = require("express");
const app = express();
app.use(express.json());

// Dummy login API
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (email === "test@gmail.com" && password === "1234") {
        res.json({ success: true, message: "Login successful!" });
    } else {
        res.json({ success: false, message: "Invalid credentials" });
    }
});

app.listen(5000, () => console.log("Server running on port 5000"));
