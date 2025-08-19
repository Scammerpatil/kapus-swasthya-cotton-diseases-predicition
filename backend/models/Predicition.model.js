import mongoose, { Schema } from "mongoose";

const PredictionModel = new Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    predictedDisease: {
      type: String,
      required: true,
    },
    confidence: {
      type: Number,
      required: true,
    },
    filePath: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Prediction", PredictionModel);
