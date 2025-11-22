import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { FashionFormData, AspectRatio } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Converts a File object to a Base64 string.
 */
const fileToPart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        // Remove the "data:*/*;base64," prefix
        const base64String = reader.result.split(',')[1];
        resolve({
          inlineData: {
            data: base64String,
            mimeType: file.type,
          },
        });
      } else {
        reject(new Error("Failed to read file"));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const generateFashionImage = async (data: FashionFormData): Promise<string | null> => {
  try {
    const parts: any[] = [];

    // Add uploaded images
    if (data.clothingImage) {
      const clothingPart = await fileToPart(data.clothingImage);
      parts.push(clothingPart);
    }
    
    if (data.logoImage) {
      const logoPart = await fileToPart(data.logoImage);
      parts.push(logoPart);
    }

    // Construct Prompt
    let prompt = `Fashion photography generation. 
    Model Type: ${data.modelType}. 
    Gender: ${data.gender}. 
    Age Group: ${data.age}.
    Location/Setting: ${data.location}. 
    Visual Style: ${data.visualStyle}.
    
    The model is wearing the clothing provided in the image. 
    If a logo is provided, it should be naturally integrated or visible in the composition if relevant.
    Create a high-quality, photorealistic fashion image based on these details.
    `;

    if (data.additionalInstructions) {
      prompt += ` Additional Instructions: ${data.additionalInstructions}`;
    }

    parts.push({ text: prompt });

    // Use gemini-3-pro-image-preview for high quality generation with aspect ratio control
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: parts
      },
      config: {
        imageConfig: {
          aspectRatio: data.aspectRatio as any, // Cast because SDK types might not be fully updated for all enum values if strict
          imageSize: "1K" // Defaulting to 1K for speed/standard usage
        }
      }
    });

    // Extract image from response
    if (response.candidates && response.candidates[0].content.parts) {
       for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString: string = part.inlineData.data;
          return `data:image/png;base64,${base64EncodeString}`;
        }
       }
    }

    return null;

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};
