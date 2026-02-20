
import { GoogleGenAI, Type } from "@google/genai";

// Standard initialization for @google/genai SDK
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDiagnosticSummary = async (symptoms: string, species: string, breed: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `As an AI veterinary assistant, provide a concise summary and possible triage advice for the following case:
      Species: ${species}
      Breed: ${breed}
      Symptoms: ${symptoms}
      
      Output in 3 bullet points: Possible causes, recommended tests, and urgency level.
      DISCLAIMER: State clearly this is not a substitute for professional diagnosis.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating AI summary. Please consult standard veterinary protocols.";
  }
};

export const generateHealthReport = async (petData: any, medicalHistory: any[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a friendly and professional health summary for a pet owner based on this data:
      Pet: ${JSON.stringify(petData)}
      History: ${JSON.stringify(medicalHistory)}
      
      Focus on preventive care and highlight any upcoming vaccinations or chronic issues.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Health report unavailable.";
  }
};
