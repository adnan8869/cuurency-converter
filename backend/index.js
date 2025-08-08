const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userRouter = require("./routes/userRoute");

const app = express();
require("dotenv").config();
app.use(express.json());
app.use(cors());

const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI);
mongoose.connection.on("connected", () => {
  console.log("Connected to MongoDB");
});
mongoose.connection.on("disconnected", () => {
  console.log("Disconnected from MongoDB");
});

app.get("/", (req, res) => {
  res.json({ message: `Hello World from port ${process.env.PORT}` });
});

app.use("/api/auth", userRouter);

app.listen(process.env.PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
