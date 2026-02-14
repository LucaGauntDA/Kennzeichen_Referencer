
import { GoogleGenAI } from "@google/genai";
import { PlateParameters } from "../types";

export async function generatePlateImage(params: PlateParameters): Promise<string> {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Helper to determine placeholder characters strictly using ABC and 123
  const getPlaceholderLetters = (countStr: string) => {
    if (countStr === 'unbekannt') return 'XX';
    const match = countStr.match(/\d+/);
    const count = match ? parseInt(match[0], 10) : 2;
    return "ABCDE".substring(0, count);
  };

  const getPlaceholderDigits = (countStr: string) => {
    if (countStr === 'unbekannt') return '123';
    const match = countStr.match(/\d+/);
    const count = match ? parseInt(match[0], 10) : 3;
    return "12345678".substring(0, count);
  };

  const letters = getPlaceholderLetters(params.letterCount);
  const digits = getPlaceholderDigits(params.digitCount);
  const region = params.regionCode && params.regionCode !== 'unbekannt' ? params.regionCode.toUpperCase() : 'LOC';

  const prompt = `
    TASK: Generate a single, high-resolution, photorealistic image of a license plate.
    
    STRICT VISUAL RULES (DO NOT IGNORE):
    - ABSOLUTELY NO SEALS, NO STATE STICKERS (Bundesland-Siegel), NO TÜV/INSPECTION STICKERS, NO STAMPS, NO LOGOS, NO OFFICIAL EMBLEMS.
    - The plate surface must be completely CLEAN of any official administrative stickers or circular badges.
    - Only the characters (letters/numbers) and the blue country strip (if applicable) should be visible.
    - STYLE: Frontal perspective, perfectly flat, no distortion. 
    - BACKGROUND: The background behind the plate must be a neutral, solid, flat grey surface. 
    - NO-GOs: No cars, no people, no streets, no landscapes, no shadows. Only the plate itself.

    PLATE CONTENT (TEXT):
    - Region/City Part: ${region}
    - Middle Letters: ${letters}
    - Final Digits: ${digits}
    - (Arrange them in the standard layout for a ${params.country} plate: ${region} ${letters} ${digits})

    PARAMETERS:
    - Country: ${params.country}
    - Plate Type: ${params.plateType}
    - Background Color: ${params.backgroundColor}
    - Font/Character Color: ${params.fontColor}
    - Font Style: ${params.fontStyle}
    - Special Features: ${params.specialFeatures}
    - Era/Time Period: ${params.timePeriod}

    INSTRUCTION FOR PLACEHOLDERS: Use the specific sequences provided (${letters} and ${digits}). Do not use random characters.
    FINAL OUTPUT: A clean, clear, centered license plate image, purely showing the described characters and colors WITHOUT any seals or stickers.
  `.trim();

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        },
      },
    });

    let imageUrl = "";
    const candidate = response.candidates?.[0];
    if (candidate && candidate.content && candidate.content.parts) {
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!imageUrl) {
      throw new Error("The model did not return an image. Please try again.");
    }

    return imageUrl;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
