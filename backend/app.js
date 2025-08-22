import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import dbConfig from "./config/db.config.js";
import auth from "./routes/auth.routes.js";
import helper from "./routes/helper.route.js";
import predict from "./routes/predict.route.js";
import chatbot from "./routes/chatbot.routes.js";
import admin from "./routes/admin.routes.js";
import faq from "./routes/faq.route.js";

const app = express();
dotenv.config();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

dbConfig();

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.use("/api/auth", auth);
app.use("/api/helper", helper);
app.use("/api/predict", predict);
app.use("/api/chat-bot", chatbot);
app.use("/api/faq", faq);
app.use("/api/admin", admin);

// Start the server
app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
  console.log(`http://localhost:${process.env.PORT || 3000}`);
});
