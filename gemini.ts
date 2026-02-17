import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, HISTORICAL_ERAS, AspectRatio } from "../types";

const getAiClient = () => {
  // Directly use the environment variable as per hard requirement
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

const THEMES = [
  "Old Money Aesthetic", "Clean Girl Minimalist", "Mob Wife Aesthetic", "Coquette Core",
  "Golden Hour Glow", "Dark Academia", "Y2K Futurism", "Bridal Editorial",
  "Riviera Summer", "Parisian Chic", "Urban Street Style", "Film Noir",
  "Ethereal Fairy", "Grunge Revival", "Organic Luxury"
];

export const analyzeJewelryImage = async (base64Image: string): Promise<AnalysisResult> => {
  const ai = getAiClient();
  const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
  const randomTheme = THEMES[Math.floor(Math.random() * THEMES.length)];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview", // Use Flash model to avoid permission issues
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: cleanBase64 } },
          {
            text: `Analyze this jewelry piece for a high-end brand's Instagram strategy. 
            Theme: ${randomTheme}.
            Identify materials, gemstones, cuts, and historical era from: ${HISTORICAL_ERAS.join(', ')}.
            Generate 3 productConcepts and 3 modelConcepts with detailed image generation prompts focusing on authentic photography.`
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            materials: { type: Type.ARRAY, items: { type: Type.STRING } },
            gemstones: { type: Type.ARRAY, items: { type: Type.STRING } },
            gemstoneCuts: { type: Type.ARRAY, items: { type: Type.STRING } },
            metalPlating: { type: Type.STRING },
            historicalInfluence: { type: Type.STRING },
            styleTags: { type: Type.ARRAY, items: { type: Type.STRING } },
            productConcepts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  text: { type: Type.STRING }
                },
                required: ["label", "text"]
              }
            },
            modelConcepts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  text: { type: Type.STRING }
                },
                required: ["label", "text"]
              }
            }
          },
          required: ["title", "description", "materials", "styleTags", "productConcepts", "modelConcepts"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AnalysisResult;
    }
    throw new Error("No analysis data returned");
  } catch (error) {
    console.error("Analysis failed:", error);
    throw error;
  }
};

export const generateSingleConcept = async (
  base64Image: string,
  promptText: string,
  aspectRatio: AspectRatio,
  context?: {
    styleTags?: string[];
    historicalInfluence?: string;
  }
): Promise<string> => {
  const ai = getAiClient();
  const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

  let refinedPrompt = promptText;
  
  // Inject context into prompt
  if (context) {
    if (context.historicalInfluence) {
      refinedPrompt += `, incorporating subtle elements of ${context.historicalInfluence} era aesthetics`;
    }
    if (context.styleTags && context.styleTags.length > 0) {
      const tags = context.styleTags.slice(0, 4).join(', ');
      refinedPrompt += `. Mood & Style: ${tags}`;
    }
  }

  refinedPrompt += `. High-fashion editorial photography, shot on 35mm film, soft natural lighting, high fidelity texture, 8k resolution. Maintain the exact jewelry design details from the reference.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', // Use Flash Image model to avoid permission issues
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: cleanBase64 } },
          { text: refinedPrompt }
        ]
      },
      config: {
        imageConfig: { 
          aspectRatio,
          // imageSize is not supported in gemini-2.5-flash-image
        }
      }
    });

    let imageUrl = '';
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          imageUrl = `data:image/jpeg;base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!imageUrl) throw new Error("No image generated");
    return imageUrl;
  } catch (e) {
    console.error("Generation failed", e);
    throw e;
  }
};