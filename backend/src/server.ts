import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const app = express();

let abc = 60;

const startServer = async () => {
  try {
        console.log("URI:", process.env.MONGODB_URI);
    await mongoose.connect(process.env.MONGODB_URI as string);
    console.log("Connected to DB");

    app.listen(5005, () => {
      console.log("Server running on port 5005");
    });

    app.use((req, res) => {
      res.send("hey i am ready now............");
    });
  } catch (error) {
    console.log(error);
  }
};

startServer();
