const express = require("express");
const app = express();
const cors = require("cors");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the Full Stack Application",
    data: {
      name: "Full Stack App",
      version: "1.0.0",
    },
});
});

app.listen(8000, () => {
  console.log("Server is running on port 8000");
});

