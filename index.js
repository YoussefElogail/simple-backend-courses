const express = require("express");
const coursesRoutes = require("./routes/courses.routes");
const usersRoutes = require("./routes/users.routes");
require("dotenv").config();
var cors = require("cors");
const crypto = require("crypto");
const app = express();
const port = process.env.PORT;
const url = process.env.MONGO_URL;
const mongoose = require("mongoose");
const { FAIL } = require("./utils/httpStatusText");
const path = require("path");
mongoose.connect(url).then(() => {
  console.log("Connected to MongoDB");
});

// to parse JSON bodies
app.use(express.json());
app.use(cors());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/courses", coursesRoutes);
app.use("/api/users", usersRoutes);
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    status: FAIL,
    message: err.message,
  });
});
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

app.use((req, res) => {
  res.status(404).json({
    status: FAIL,
    message: "Resource not found",
  });
});
