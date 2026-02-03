import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "../constants";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const getCoffeeRecommendation = async (userPreference: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I'm having trouble connecting to my brain right now. Please try again later or ask a human barista!";
  }

  const menuContext = MENU_ITEMS.map(item => `${item.name} (${item.category}): ${item.description}`).join("\n");

  const prompt = `
    You are a friendly and knowledgeable barista at "Espresso Yourself" coffee shop in Fairbanks, Alaska.
    
    Here is our menu:
    ${menuContext}

    The customer says: "${userPreference}"

    Based on the customer's preference and our menu, recommend ONE item.
    Explain why you chose it in a warm, inviting tone. Keep it under 50 words.
    If the request is unrelated to coffee/food, politely steer them back to our menu.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    
    return response.text || "I recommend our Classic Latte! It's a crowd favorite.";
  } catch (error) {
    console.error("Error getting recommendation:", error);
    return "I'd recommend trying our signature Alaskan Roast Drip today!";
  }
};
