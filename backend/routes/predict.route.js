import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { exec } from "child_process";
import { promisify } from "util";
import puppeteer from "puppeteer"
import UserModel from "../models/User.model.js";
import Prediction from "../models/Predicition.model.js";
import treatmentData from "../treatment.json" with { type: "json" };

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

router.get("/download", async (req, res) => {
  const { item } = req.query;
  console.log(req)
  if (!item) {
    return res.status(400).json({ message: "Missing file path" });
  }
  const prediction = await Prediction.findOne({ _id: item });
  if (!prediction) {
    return res.status(404).json({ message: "Prediction not found" });
  }
  var predictionData = {
    predictedDisease: prediction.predictedDisease,
    confidence: prediction.confidence,
    filePath: prediction.filePath,
    cause_html: treatmentData[prediction.predictedDisease]?.cause_html || "No data available",
    treatment_html: treatmentData[prediction.predictedDisease]?.remedies_html || "No data available",
    fertilizer_html: treatmentData[prediction.predictedDisease]?.fertilizer_html || "No data available",
    notes_html: treatmentData[prediction.predictedDisease]?.notes_html || "No data available",
  };

   const htmlContent = `
  <html lang="en">

    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Prediction Report</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <link href="https://cdn.jsdelivr.net/npm/daisyui@5" rel="stylesheet" type="text/css" />
      <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    </head>

    <body class="px-8">
      <div class="max-w-4xl mx-auto bg-base-100 p-6">
        <h1 class="text-3xl font-semibold text-center mb-4">Disease Prediction Report: ${predictionData.predictedDisease}
        </h1>
        <div className="flex space-x-4 mb-4">
          <img src=${req.headers.origin}${prediction.filePath} alt=${predictionData.predictedDisease}
            className="w-20 h-20 object-cover rounded mx-auto" />
          <div>
            <p>
              <strong>Disease:</strong>
              ${predictionData.predictedDisease}
            </p>
            <p>
              <strong>Confidence:</strong> ${predictionData.confidence}%
            </p>
          </div>
        </div>

        <div class="mb-2">
          <div class="rounded-lg">
            ${predictionData.cause_html}
          </div>
        </div>
        <div class="mb-2">
          <div class="rounded-lg">
            ${predictionData.treatment_html}
          </div>
        </div>
        <div class="mb-2">
          <div class="rounded-lg">
            ${predictionData.fertilizer_html}
          </div>
        </div>
        <div class="mb-2">
          <div class="rounded-lg">
            ${predictionData.notes_html}
          </div>
        </div>
      </div>
    </body>

    </html>
  `;
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(htmlContent, { waitUntil: 'domcontentloaded' });
  await page.setViewport({ width: 1200, height: 800 });
  const pdfBuffer = await page.pdf({
    format: 'A4',
    printBackground: true,
  });
  await browser.close();
  const fileName = `${predictionData.predictedDisease}-report.pdf`;
  res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
  res.setHeader('Content-Type', 'application/pdf');

  res.send(pdfBuffer);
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
