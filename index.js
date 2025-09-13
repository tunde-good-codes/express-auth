require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./database/db");
const bookRouter = require("./routes/bookRoutes");
const authRoutes = require("./routes/authRoutes");
const homeRoutes = require("./routes/homeRoutes")
const adminRoutes = require("./routes/adminRoutes")
const imageRoutes = require("./routes/imageRoutes")

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

// Middlewares
app.use(express.json());

// Routes
app.use("/api/v1/books", bookRouter);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/home", homeRoutes)
app.use("/api/v1/admin", adminRoutes)
app.use("/api/v1/image", imageRoutes);

// Connect to DB, then start server
connectDB(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on PORT ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect DB:", err.message);
  });

