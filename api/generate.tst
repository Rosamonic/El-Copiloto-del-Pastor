import { GoogleGenAI } from "@google/genai";

export default async function handler(req, res) {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const { prompt } = req.body;

  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: prompt,
  });

  res.status(200).json({ text: response.text });
}