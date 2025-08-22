import Prediction from "../models/Predicition.model.js";
import UserModel from "../models/User.model.js";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import express from "express";
import path from "path";
import fs from "fs";
import { cwd } from "process";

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

router.get("/users", verifyToken, async (req, res) => {
  try {
    if (req.userId !== process.env.ADMIN_ID) {
      return res.status(403).json({ message: "Forbidden. Admins only." });
    }
    const users = await UserModel.find();
    return res.status(200).json(users);
  } catch (error) {
    console.log("Something went wrong:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get("/predictions", verifyToken, async (req, res) => {
  try {
    if (req.userId !== process.env.ADMIN_ID) {
      return res.status(403).json({ message: "Forbidden. Admins only." });
    }
    const predictions = await Prediction.find().populate("userId");
    return res.status(200).json(predictions);
  } catch (error) {
    console.log("Something went wrong:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get("/block", verifyToken, async (req, res) => {
  const { id, isBlocked } = req.query;
  if (!id) {
    return res.status(400).json({ message: "User ID is required." });
  }
  try {
    if (req.userId !== process.env.ADMIN_ID) {
      return res.status(403).json({ message: "Forbidden. Admins only." });
    }
    const user = await UserModel.findByIdAndUpdate(
      id,
      { isBlocked },
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }
    return res.status(200).json({ message: "User updated successfully." });
  } catch (error) {
    console.log("Something went wrong:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get("/diseases", verifyToken, async (req, res) => {
  try {
    if (req.userId !== process.env.ADMIN_ID) {
      return res.status(403).json({ message: "Forbidden. Admins only." });
    }
    const treatmentFile = await fs.promises.readFile(
      path.join(cwd(), "../src/utils/treatment.json"),
      "utf-8"
    );
    const diseases = JSON.parse(treatmentFile);
    return res.status(200).json(diseases);
  } catch (error) {
    console.log("Something went wrong:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;
