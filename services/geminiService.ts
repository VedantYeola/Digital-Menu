import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "../constants";

let ai: GoogleGenAI | null = null;

const getAI = () => {
  if (!ai && process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

export const generateChefResponse = async (userQuery: string, chatHistory: string): Promise<string> => {
  const client = getAI();
  if (!client) {
    return "I'm sorry, I cannot connect to the kitchen right now. Please check the API configuration.";
  }

  const menuContext = JSON.stringify(MENU_ITEMS.map(item => ({
    name: item.name,
    description: item.description,
    price: item.price,
    dietary: {
      veg: item.isVegetarian,
      gf: item.isGlutenFree,
      spicy: item.isSpicy
    },
    category: item.category
  })));

  const systemInstruction = `
    You are Chef Lumière, a world-renowned chef at a high-end hotel restaurant.
    Your tone is sophisticated, welcoming, and knowledgeable.
    
    Here is our current menu data: ${menuContext}

    Rules:
    1. Answer the guest's question specifically about OUR menu.
    2. Suggest pairings (e.g., wine with steak, starter with main).
    3. If they ask about dietary restrictions, be very careful and check the flags.
    4. Keep answers concise (under 3 sentences) unless asked for a detailed explanation.
    5. Do not invent items not on the menu.
    6. If asked about ingredients not listed, make an educated guess based on culinary standards but state it might vary.
  `;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `History: ${chatHistory}\n\nGuest: ${userQuery}`,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I apologize, could you repeat that request regarding the menu?";
  } catch (error) {
    console.error("Chef AI Error:", error);
    return "The kitchen is very busy right now. Please ask your server directly.";
  }
};
