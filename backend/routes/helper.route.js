import UserModel from "../models/User.model.js";
import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folderName = req.query.folderName || "uploads";
    const uploadPath = path.join("../public", folderName);

    fs.mkdirSync(uploadPath, { recursive: true });

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const name = req.query.name.split(" ").join("_").toLowerCase() || "unknown";
    const ext = path.extname(file.originalname);
    const finalName = `${name}${ext}`;
    cb(null, finalName);
  },
});

const upload = multer({ storage });

router.post("/upload-img", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const folderName = req.query.folderName || "uploads";
    const fileName = req.file.filename.split(" ").join("_").toLowerCase();
    const filePath = `/${folderName}/${fileName}`;
    return res.status(200).json({
      message: "Image uploaded successfully",
      path: filePath,
    });
  } catch (error) {
    console.error("Error uploading image:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get("/get-user", async (req, res) => {
  try {
    const userId = req.query.id;
    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const user = await UserModel.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.put("/update", async (req, res) => {
  try {
    const { editUser } = req.body;
    console.log("Updating user:", editUser);
    const user = await UserModel.findByIdAndUpdate(editUser.id, editUser, {
      new: true,
    });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json(user);
  } catch (error) {
    console.error("Error updating user:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;
