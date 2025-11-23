import { GoogleGenAI, Type } from "@google/genai";
import { PromptRequestPayload, OptimizedResult } from '../types';

// Initialize Gemini AI
// NOTE: In a production app, you might want to proxy this through a backend to keep your API key hidden,
// but for this demo/preview, we call the API directly from the client.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizePromptService = async (payload: PromptRequestPayload): Promise<OptimizedResult> => {
  try {
    const modelId = "gemini-2.5-flash";
    
    const systemInstruction = `
      You are an expert AI Prompt Engineer with deep knowledge of LLM architectures (Transformer models, Attention mechanisms) and prompt engineering techniques (Chain-of-Thought, Few-Shot, Role Prompting).
      
      Your goal is to take a user's raw, potentially vague prompt and transform it into a high-performance, structured meta-prompt.
      
      Rules:
      1. CLARITY: Eliminate ambiguity.
      2. STRUCTURE: Use Markdown headers, bullet points, and clear delimiters.
      3. ROLE: If requested, assign a specific, expert persona.
      4. TONE: Strictly adhere to the requested tone.
      5. OUTPUT FORMAT: Enforce the output format constraints.
      
      You must return a JSON object containing:
      - optimizedPrompt: The complete, rewritten prompt ready to copy-paste.
      - score: An integer 0-100 evaluating the original prompt's quality.
      - tips: An array of 3-5 strings giving specific advice on why changes were made or how to improve further.
      - detectedLanguage: 'en', 'fr', etc.
    `;

    const userMessage = `
      Here is the user's request parameters:
      ${JSON.stringify(payload, null, 2)}

      Please optimize the 'originalPrompt' based on the 'targetModel', 'taskType', 'tone', and 'options'.
      If 'language' is 'auto', detect it from the prompt. If specified, translate/write the optimized prompt in that language.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                optimizedPrompt: { type: Type.STRING },
                score: { type: Type.INTEGER },
                tips: { type: Type.ARRAY, items: { type: Type.STRING } },
                detectedLanguage: { type: Type.STRING }
            },
            required: ["optimizedPrompt", "score", "tips", "detectedLanguage"]
        }
      },
      contents: [
        {
            role: "user",
            parts: [{ text: userMessage }]
        }
      ]
    });

    if (response.text) {
        const jsonResponse = JSON.parse(response.text);
        return {
            ...jsonResponse,
            meta: {
                targetModel: payload.targetModel,
                taskType: payload.taskType
            }
        };
    }
    
    throw new Error("No response text generated from Gemini");

  } catch (error) {
    console.error("Optimization request failed:", error);
    // Return mock data if API fails so the app remains usable in demo mode
    return mockOptimization(payload);
  }
};

function mockOptimization(data: PromptRequestPayload): OptimizedResult {
  return {
    optimizedPrompt: `[DEMO MODE - CHECK API KEY]\n\nRole: You are an expert ${data.taskType} specialist.\n\nTask: ${data.originalPrompt}\n\nConstraints:\n- Tone: ${data.tone}\n- Format: ${data.outputFormat}\n- Steps: ${data.options.forceStepByStep ? 'Think step-by-step.' : 'Direct answer.'}`,
    score: 70,
    tips: [
      "This is a fallback response because the AI service could not be reached.",
      "Ensure your API key is correctly configured.",
      "Check the browser console for specific error details."
    ],
    detectedLanguage: "en",
    meta: {
      targetModel: data.targetModel,
      taskType: data.taskType
    }
  };
}