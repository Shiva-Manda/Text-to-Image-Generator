import express from "express";
import axios from "axios";
import userAuth from "../middlewares/auth.js"; // if you actually want auth

const imageRouter = express.Router();

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

// POST /api/image/generate
imageRouter.post("/generate", userAuth, async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res
        .status(400)
        .json({ success: false, message: "Prompt is required" });
    }

    // ✅ Correct Gemini image endpoint
    const url =
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent";

    const geminiRes = await axios.post(
      url,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": GOOGLE_API_KEY,
        },
      }
    );

    const data = geminiRes.data;

    // candidates -> content -> parts -> inlineData.data (base64)
    const candidates = data.candidates;
    if (!candidates || !candidates.length) {
      return res.status(500).json({
        success: false,
        message: "No candidates returned from Gemini API",
        raw: data,
      });
    }

    const parts = candidates[0].content?.parts || [];
    let imageBase64 = null;

    for (const part of parts) {
      if (part.inlineData?.data) {
        imageBase64 = part.inlineData.data;
        break;
      }
      if (part.inline_data?.data) {
        // fallback: some libs use snake_case
        imageBase64 = part.inline_data.data;
        break;
      }
    }

    if (!imageBase64) {
      return res.status(500).json({
        success: false,
        message: "No image data returned from Gemini API",
        raw: data,
      });
    }

    // 👈 match your React code: resultImage
    return res.json({
      success: true,
      resultImage: `data:image/png;base64,${imageBase64}`,
    });
  } catch (error) {
    console.error(
      "Gemini image generation error:",
      error?.response?.data || error.message
    );
    return res.status(500).json({
      success: false,
      message: "Failed to generate image",
      error: error?.response?.data || error.message,
    });
  }
});

export default imageRouter;
