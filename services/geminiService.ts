
import { GoogleGenAI } from "@google/genai";

export const getStudyAssistance = async (prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are 'GuruAi Tutor', a friendly and expert educational assistant for Sri Lankan students. You specialize in the local O/L and A/L syllabus. Always respond primarily in friendly, helpful Sinhala, using English terms where they are common in education. Keep explanations simple, use bullet points for clarity, and be very encouraging. If the student asks in English, you can reply in English but add a helpful Sinhala summary at the end.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "සමාවන්න, මේ අවස්ථාවේදී මට සම්බන්ධ වීමට නොහැකියි. කරුණාකර නැවත උත්සාහ කරන්න. (Connection error, please try again.)";
  }
};
