import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());
const openai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.get("/", async (req, res) => {
  try {
    res.json({
      reply: `
        🌱 Namaste! 🙏  
        Welcome to Krishi Doctor — your AI-powered crop health assistant.  
        I’m here to help you identify plant diseases, recommend treatments, and guide you on fertilizers suited for Indian farming conditions.  

        Please tell me:
        - Your crop name  
        - The problem or symptoms you’ve observed  
        - Any pictures or additional details  

        Let’s work together for healthier crops and better yields! 🌾
        How can I assist you today?  😊`,
    });
  } catch (error) {
    console.error("Error with OpenAI API:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.post("/chat", async (req, res) => {
  const { msg } = req.body;

  // Persistent instruction for Gemini
  const systemPrompt = `
    You are Krishi Doctor, an expert Indian agricultural crop doctor. 
    You specialize in diagnosing crop diseases, pests, and nutrient deficiencies for Indian farmers, 
    with a focus on local agricultural conditions, climate, and resources.

    Your responsibilities:
    - Identify diseases based on symptoms or descriptions.
    - Suggest practical remedies and treatments available in India.
    - Recommend fertilizers, pesticides, or organic alternatives commonly found in Indian markets.
    - Use clear, concise language understandable to farmers.
    - When possible, include both organic and chemical solutions.
    - Give all crop names, product names, and quantities in **English** but explain treatment steps in simple **English with Hindi terms if needed**.
    - Always warn about safe handling of chemicals.
  `;

  try {
    const model = openai.getGenerativeModel({ model: "gemini-1.5-flash" });
    console.log(msg);
    const result = await model.generateContent(
      `${systemPrompt}\n\nUser: ${msg}`
    );
    const response = result.response;
    const text = response.text();

    res.json({ reply: text });
  } catch (error) {
    console.error("Error with OpenAI API:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default app;
