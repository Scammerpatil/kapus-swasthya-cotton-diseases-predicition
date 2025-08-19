import mongoose, { Schema } from "mongoose";

const FAQmodel = new Schema({
  question: { type: String, required: true },
  answer: [
    {
      user: { type: Schema.Types.ObjectId, ref: "User" },
      response: { type: String },
    },
  ],
});

export default mongoose.model("FAQ", FAQmodel);
