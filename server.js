import express from "express";
import { userUpdateTemplate } from "./nodeMailer.js";

const app = express();

app.use(express.json()); //make info available in req.body

app.get("/", (req, res) => {
  res.json({
    message: "Server is running",
  });
});

app.post("/", (req, res) => {
  try {
    console.log(req.body);
    // Implement Nodemailer
    userUpdateTemplate();
    res.json({
      message: "TODO",
    });
  } catch (error) {
    console.log(error);
    res.json({
      message: error.message,
    });
  }
});

app.listen(8000, (error) => {
  error
    ? console.log(error)
    : console.log(`Server running: http://localhost:8000`);
});
