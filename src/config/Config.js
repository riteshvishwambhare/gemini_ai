

// src/config/gemini.js

// Node >= 18
// npm install @google/generative-ai

import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";

const MODEL_NAME = "gemini-3-flash-preview";
const API_KEY = "AIzaSyAUK85xsCwUynePjRfhzfF7N6Wc9CWjOtQ";

async function runChat(prompt) {
  try {
    // Initialize Gemini client
    const genAI = new GoogleGenerativeAI(API_KEY);

    // Get model instance
    const model = genAI.getGenerativeModel({
      model: MODEL_NAME,
    });

    // Generation config
    const generationConfig = {
      temperature: 0.9,
      topK: 1,
      topP: 1,
      maxOutputTokens: 2048,
    };

    // Safety settings
    const safetySettings = [
      {
        category: HarmCategory.HARM_CATEGORY_HARASSMENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
    ];

   
    const chat = model.startChat({
      generationConfig,
      safetySettings,
      history: [],
    });

    const result = await chat.sendMessage(prompt);
    const response = result.response;

    console.log(response.text());
    return response.text(); // Return the response text
  } catch (err) {
    console.error("Error calling Gemini SDK:", err);
  }
}

 export default runChat;
