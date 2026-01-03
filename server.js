const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

/* ---------- Middleware ---------- */
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

/* ---------- Basic Routes ---------- */
app.get("/", (req, res) => {
    res.send("Inventory API is Running");
});

app.get("/health", (req, res) => {
    res.json({ status: "Server is healthy" });
});

/* ---------- Item Routes ---------- */
const itemRoutes = require("./routes/itemRoutes");
app.use("/items", itemRoutes);

/* ---------- 404 Handler ---------- */
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

/* ---------- MongoDB Connection ---------- */
mongoose
    .connect("mongodb://127.0.0.1:27017/inventoryDB")
    .then(() => {
        console.log("MongoDB Connected");
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error);
    });
