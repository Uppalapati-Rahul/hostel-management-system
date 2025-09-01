const express = require("express");
const path = require("path");
const connectDB = require("./config/database");
const admissionRoutes = require("./routes/admissionRoutes");
const roomRoutes = require("./routes/roomRoutes"); 
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect Database
connectDB();

// Serve Frontend Files
app.use(express.static(path.join(__dirname, "../frontend")));

// API Routes
app.use("/api/admission", admissionRoutes);
app.use("/api/room", roomRoutes);  // ✅ Move this above 404 middleware

// Route for Pages
app.get("/hm.html", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/hm.html"));
});
app.get("/admission.html", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/admission.html"));
});

// ❌ Move 404 Middleware Below All Routes
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running at: http://localhost:${PORT}/hm.html`));
