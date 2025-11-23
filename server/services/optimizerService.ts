import { GoogleGenAI, Type } from "@google/genai";

// IMPORTANT: In a real scenario, ensure process.env.API_KEY is set.
// For this demo code, it relies on the environment variable being present.
// If not present, the service will throw an error which is caught by the controller.

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

interface OptimizationRequest {
  originalPrompt: string;
  targetModel: string;
  taskType: string;
  tone: string;
  language: string;
  outputFormat: string;
  options: {
    addRole: boolean;
    forceStepByStep: boolean;
    forceStructuredOutput: boolean;
  }
}

export const optimizePrompt = async (data: OptimizationRequest) => {
  if (!process.env.API_KEY) {
    // Fallback mock for demo purposes if no API key is configured
    console.warn("No API Key found. Returning mock response.");
    return mockOptimization(data);
  }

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
    ${JSON.stringify(data, null, 2)}

    Please optimize the 'originalPrompt' based on the 'targetModel', 'taskType', 'tone', and 'options'.
    If 'language' is 'auto', detect it from the prompt. If specified, translate/write the optimized prompt in that language.
  `;

  try {
    const response = await genAI.models.generateContent({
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
                targetModel: data.targetModel,
                taskType: data.taskType
            }
        };
    }
    throw new Error("Empty response from Gemini");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to optimize prompt via AI service.");
  }
};

// Fallback function so the app "works" even without a key for the user interface demo
function mockOptimization(data: OptimizationRequest) {
  return {
    optimizedPrompt: `[OPTIMIZED for ${data.targetModel}]\n\nRole: You are an expert ${data.taskType} specialist.\n\nTask: ${data.originalPrompt}\n\nConstraints:\n- Tone: ${data.tone}\n- Format: ${data.outputFormat}\n- Steps: ${data.options.forceStepByStep ? 'Think step-by-step.' : 'Direct answer.'}`,
    score: 65,
    tips: [
      "Original prompt was too vague.",
      "Added a specific persona role.",
      "Defined clear output constraints."
    ],
    detectedLanguage: "en",
    meta: {
      targetModel: data.targetModel,
      taskType: data.taskType
    }
  };
}
