import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { exec } from "child_process";
import { promisify } from "util";
import UserModel from "../models/User.model.js";
import Prediction from "../models/Predicition.model.js";

const router = express.Router();
const execAsync = promisify(exec);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folderName = req.query.folderName || "uploads";
    const uploadPath = path.join("../public", folderName);

    fs.mkdirSync(uploadPath, { recursive: true });

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const name = req.query.name.split(" ").join("_").toLowerCase() || "unknown";
    const finalName = `${name}`;
    cb(null, finalName);
  },
});

const upload = multer({ storage });

router.post("/predict", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const folderName = req.query.folderName || "uploads";
    const fileName = req.file.filename.split(" ").join("_").toLowerCase();
    const userEmail = req.query.userEmail || "unknown";
    if (!folderName || !userEmail) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    const user = await UserModel.findOne({ email: userEmail });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const filePath = `/${folderName}/${fileName}`;
    try {
      const { stdout } = await execAsync(
        `py -3.10 python/predict.py ../public${filePath}`
      );
      if (!stdout) {
        return res.status(500).json({ message: "Prediction failed" });
      }
      const prediction = JSON.parse(stdout.trim().split("\n").pop());
      if (!prediction) {
        return res.status(500).json({ message: "Prediction failed" });
      }
      await Prediction.create({
        userId: user._id,
        predictedDisease: prediction.class,
        confidence: prediction.confidence,
        filePath,
      });
      return res.status(200).json({
        message: "Image uploaded successfully",
        path: filePath,
        predictedDisease: prediction.class,
        confidence: prediction.confidence,
      });
    } catch (error) {
      console.error("Error occurred while executing prediction script:", error);
      return res.status(500).json({ message: "Internal Server Error" });
    }
  } catch (error) {
    console.error("Error uploading image:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get("/history", async (req, res) => {
  const userEmail = req.query.userEmail;
  if (!userEmail) {
    return res.status(400).json({ message: "Missing userEmail" });
  }
  try {
    const user = await UserModel.findOne({ email: userEmail });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const history = await Prediction.find({ userId: user._id });
    return res.status(200).json(history);
  } catch (error) {
    console.error("Error fetching history:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.delete("/delete", async (req, res) => {
  const { id } = req.query;
  try {
    await Prediction.findByIdAndDelete(id);
    return res.status(200).json({ message: "Prediction deleted successfully" });
  } catch (error) {
    console.error("Error deleting prediction:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;
