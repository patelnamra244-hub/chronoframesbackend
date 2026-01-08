const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

/* ===============================
   MIDDLEWARE
================================ */
app.use(cors());
app.use(express.json());

/* ===============================
   DATABASE
================================ */
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.error("❌ MongoDB Error:", err));

/* ===============================
   ROUTES
================================ */
const templateRoutes = require("./routes/templateRoutes");

/*
APIs available under:
http://localhost:5000/api/templates/...
*/
app.use("/api/templates", templateRoutes);

/* ===============================
   HEALTH CHECK
================================ */
app.get("/", (req, res) => {
    res.send("ChronoFiles API running");
});

/* ===============================
   SERVER
================================ */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
