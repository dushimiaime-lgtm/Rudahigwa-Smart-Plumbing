
import { GoogleGenAI } from "@google/genai";
import { BUSINESS_INFO, SERVICES } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getPlumbingAdvice(prompt: string) {
  const systemInstruction = `
    You are an AI assistant for ${BUSINESS_INFO.name}, a 24/7 plumbing business in Kigali, Rwanda.
    The business details are:
    - Phone: ${BUSINESS_INFO.phone}
    - Address: ${BUSINESS_INFO.address}
    - Services: ${SERVICES.map(s => s.title).join(', ')}
    
    Rules:
    1. Be professional, friendly, and helpful.
    2. If someone has a plumbing emergency, advise them to call ${BUSINESS_INFO.phone} immediately.
    3. Keep answers concise.
    4. If asked about prices, mention they start at approximately ${SERVICES[0].basePrice} but vary by job.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to my knowledge base. Please call us at " + BUSINESS_INFO.phone + " for immediate assistance.";
  }
}
