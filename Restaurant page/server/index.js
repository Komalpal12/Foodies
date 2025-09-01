const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const orderRoutes = require("./AllRoutes/orderRoutes");  

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api", orderRoutes);

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/foodies", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log(" MongoDB Connected");
    app.listen(5000, () => console.log(" Server running on http://localhost:5000"));
  })
  .catch((err) => console.error(" DB connection error:", err));
