import express from "express";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import FAQModel from "../models/FAQ.model.js";

const router = express.Router();

router.use(express.json());
router.use(cookieParser());

const verifyToken = (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) {
    return res
      .status(401)
      .json({ message: "Unauthorized. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    console.error("Token verification error:", error.message);
    return res.status(403).json({ message: "Invalid or expired token." });
  }
};

router.get("/", async (req, res) => {
  const faqs = await FAQModel.find().populate("answer.user");
  res.json(faqs);
});

router.post("/add-new-question", verifyToken, async (req, res) => {
  const { question } = req.body;
  try {
    const newQuestion = new FAQModel({
      question,
      user: req.userId,
    });
    await newQuestion.save();
    return res.json(newQuestion);
  } catch (error) {
    console.log(error);
    return res.json({ message: "Something went wrong" }).status(500);
  }
});

router.post("/add-answer", verifyToken, async (req, res) => {
  const questionId = req.query.oid;
  const { response } = req.body;
  try {
    const question = await FAQModel.findById(questionId);
    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }
    question.answer.push({ user: req.userId, response });
    await question.save();
    return res.json(question);
  } catch (error) {
    console.log(error);
    return res.json({ message: "Something went wrong" }).status(500);
  }
});

export default router;
