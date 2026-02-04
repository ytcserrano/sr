
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getRitualAdvice = async (currentMood: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are a StillRise Ritual Guide. A person seeking morning calm says: "${currentMood}".
    
    Provide a personalized 3-step "Morning Grounding" in JSON format.
    Focus on discipline, water temperature (80°C/176°F), and breathing.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          mantra: { type: Type.STRING },
          preparationTip: { type: Type.STRING },
          steps: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["mantra", "preparationTip", "steps"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

// Fix for components/AIConsultant.tsx: Implemented getDesignAdvice
export const getDesignAdvice = async (brandVision: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `You are a world-class brand strategist and designer. A client describes their brand vision: "${brandVision}".
    
    Provide a design-focused "Ritual Blueprint" in JSON format that includes a color palette (hex codes), typography vibe, brand philosophy, and ritual steps for grounding the identity.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          palette: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of 4-5 hex color codes representing the brand's aesthetic."
          },
          typography: {
            type: Type.STRING,
            description: "A description of the typography style (e.g., 'Modern Minimalist Sans-Serif')."
          },
          philosophy: {
            type: Type.STRING,
            description: "A short, powerful brand mantra or core philosophy statement."
          },
          ritualSteps: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "3-5 steps the brand owner should take to ground their brand vision."
          }
        },
        required: ["palette", "typography", "philosophy", "ritualSteps"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};
