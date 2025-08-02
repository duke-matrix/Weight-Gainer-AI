
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { WeightEntry } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getWeightGainTip(entries: WeightEntry[]): Promise<string> {
  let prompt: string;

  if (entries.length < 2) {
    prompt = "I'm just starting my weight gain journey. Give me one concise, actionable, and encouraging tip for healthy weight gain. Focus on nutrition or a beginner exercise. The tip should be easy to understand and implement. Do not start with any preamble like 'Here's a tip:'. Just give the tip directly.";
  } else {
    const recentWeights = entries.slice(-5).map(e => `${e.weight}kg`).join(', ');
    prompt = `I'm trying to gain weight. My last few recorded weights are: ${recentWeights}. Based on this, give me one new, concise, actionable, and encouraging tip for healthy weight gain. Do not repeat common advice if possible. Do not start with any preamble like 'Here's a tip:'. Just give the tip directly.`;
  }
  
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating tip from Gemini:", error);
    return "Sorry, I couldn't generate a tip right now. Please check your connection or API key and try again.";
  }
}
