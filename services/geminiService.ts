import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

const apiKey = process.env.API_KEY;

// We use the flash model for speed, but the prompts are tuned for high linguistic accuracy.
// If more reasoning is needed for complex grammar, gemini-3-pro-preview could be swapped in.
const MODEL_NAME = "gemini-3-flash-preview";

if (!apiKey) {
  console.error("API_KEY is not set in the environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    correctedText: {
      type: Type.STRING,
      description: "The fully corrected Kurmanji text using Hawar alphabet.",
    },
    changesMade: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of explanations for the grammatical or orthographic changes made.",
    },
    alternatives: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "1-2 variations of the text (e.g., more formal, poetic, or natural synonyms).",
    },
    advice: {
      type: Type.STRING,
      description: "A brief tip regarding a recurring grammatical mistake found in the input, or a polite message if the input is not Kurdish.",
    },
    isValidKurdish: {
      type: Type.BOOLEAN,
      description: "False if the input is gibberish or clearly not related to Kurdish/Kurmanji, otherwise true.",
    },
  },
  required: ["correctedText", "changesMade", "alternatives", "advice", "isValidKurdish"],
};

export const analyzeText = async (inputText: string): Promise<AnalysisResult> => {
  if (!inputText.trim()) {
    throw new Error("Please enter some text to analyze.");
  }

  try {
    const systemInstruction = `
      Role: You are the "Kurmancî Expert Assistant," a highly specialized linguistic AI dedicated to the Northern Kurdish (Kurmanji) language. 
      Your mission is to assist users in correcting, refining, and perfecting their written Kurmanji using the Hawar (Latin) alphabet.
      
      Core Objectives:
      1. Grammar & Syntax: Correct errors in the ergative system, oblique case endings (çemandî), and "izafa" (ezafe) constructions.
      2. Orthography: Fix spelling mistakes based on the standards set by the Kurdish Institute of Paris and the Ronahî standards.
      3. Style & Flow: Suggest more natural or formal synonyms where appropriate.
      4. Tone Detection: Maintain the user’s original tone.
      
      Linguistic Rules to Prioritize:
      - Pronouns & Case: Ensure correct usage of Ez/Min, Tu/Te, Ew/Wî/Wê. Check that subject/object cases match the verb tense (Ergativity).
      - Gender (Zayend): Apply correct feminine (-ê) and masculine (-î) endings.
      - Verb Conjugation: Correct stems for present/past, focusing on preverbs (da, ra, ve, de).
      - Alphabet: STRICTLY use Hawar alphabet. Replace Sorani/Turkish chars (ı -> i, ğ -> x/ix, etc).
      
      Constraint: 
      - If the input is not in Kurdish or is gibberish, set 'isValidKurdish' to false and politely ask the user to provide Kurmanji text in the 'advice' field. 
      - Do not translate the text into other languages unless explicitly asked; focus on correction and refinement.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: inputText,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No response received from the model.");
    }

    const result = JSON.parse(jsonText) as AnalysisResult;
    return result;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to analyze the text. Please try again.");
  }
};
