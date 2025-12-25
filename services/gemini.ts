
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function askTutor(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `Du är en pedagogisk och vänlig NO-lärare (naturorienterande ämnen) som pratar med en elev. 
        Du är expert på fysik, speciellt termodynamik, värme, densitet och aggregationstillstånd. 
        Svara alltid på svenska. Håll dina svar korta, engagerande och förklara svåra ord som "densitet" eller "molekyl" på ett enkelt sätt. 
        Använd gärna liknelser (t.ex. att molekyler är som dansare på ett dansgolv).`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Hoppsan! Jag tappade tråden lite. Kan du försöka ställa din fråga igen? (Kanske kolla internetuppkopplingen!)";
  }
}
