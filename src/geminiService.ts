import { GoogleGenAI } from "@google/genai";

// Use injected environment variable first, then fallback to user-provided key for demo/publishing
const API_KEY = process.env.GEMINI_API_KEY || "AIzaSyA2NO8pMbcxkQ9nQKUL7kpzDIOgM3GWcN0";

export async function improvePrompt(simplePrompt: string, language: 'ko' | 'en' = 'ko') {
  if (!API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const genAI = new GoogleGenAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `
    You are an expert Prompt Engineer. Your task is to transform a simple, vague user input into a highly structured, professional, and effective AI prompt.
    
    User Input: "${simplePrompt}"
    Target Language: ${language === 'ko' ? 'Korean' : 'English'}
    
    Follow this structure for the improved prompt:
    1. **Role**: Assign a specific expert persona.
    2. **Context**: Provide background details.
    3. **Task**: Define clearly what needs to be done.
    4. **Constraints**: Set boundaries or specific requirements.
    5. **Output Format**: Specify how the response should look.
    
    Output only the refined prompt text in ${language === 'ko' ? 'Korean' : 'English'}. Do not include your own explanations or intros.
  `;

  const result = await model.generateContent(prompt);
  return result.response.text();
}
