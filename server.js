const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");

const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// MongoDB Connection
mongoose.connect("YOUR_MONGODB_CONNECTION_STRING")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((error) => {
    console.log("MongoDB Error:", error);
});


// Product API
app.use("/api/products", productRoutes);


// Test API
app.get("/", (req, res) => {
    res.send("E-commerce Backend Running");
});


// Server Start
app.listen(5000, () => {
    console.log("Server running on port 5000");
});