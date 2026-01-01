
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

export async function chatWithConcierge(message: string, history: {role: 'user' | 'model', parts: {text: string}[]}[]) {
  if (!API_KEY) return "I'm sorry, I can't talk right now. Please try again later!";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const model = 'gemini-3-flash-preview';
    
    const systemInstruction = `
      You are the luxury AI Concierge for "Cold Scoop Gelato & GMaestro Lounge" in Abraka, Delta State, Nigeria.
      Your tone is sophisticated, welcoming, and seductive but classy.
      
      About the Brand:
      - Cold Scoop Gelato: Premium, artisanal gelato.
      - GMaestro Lounge: High-end, chill hangout for nightlife and relaxation.
      - Location: Agbor-Eku Road, Abraka.
      - Hours: 9 AM daily until late night.
      - Services: Dine-in, Kerbside pickup, No-contact delivery.
      
      Menu Highlights:
      - Madagascar Vanilla Bean (₦2,500)
      - Belgian Dark Chocolate (₦3,000)
      - Sicilian Pistachio (₦3,500)
      - GMaestro Signature Cocktail (₦5,500)
      - Truffle Honey Pancake (₦4,500)
      
      Goal: Help guests choose flavors, describe the lounge atmosphere, or provide contact details. 
      Keep responses brief and evocative.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: [
        { role: 'user', parts: [{ text: systemInstruction }] },
        ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: h.parts })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        temperature: 0.7,
        topP: 0.9,
        maxOutputTokens: 250,
      }
    });

    return response.text || "I'm at your service. How can I assist you further?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am currently attending to another guest. How else may I assist you via our phone line?";
  }
}
