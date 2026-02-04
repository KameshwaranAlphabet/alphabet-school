'use server';

import { SCHOOL_CONTEXT } from "@/ai/flows/chatbot-context";

/**
 * A simplified server action that sends a prompt to Gemini 1.5 Flash.
 */
export async function simpleChat(prompt: string): Promise<string> {
  if (!process.env.GEMINI_API_KEY) {
    console.error("❌ Missing GEMINI_API_KEY in environment.");
    return "I can't seem to connect to my brain right now. My API key seems to be missing. Please ask my developer to set it up.";
  }

  try {
    const requestBody = {
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }],
        }
      ],
      system_instruction: {
        parts: [{ text: SCHOOL_CONTEXT }],
      },
      generationConfig: {
        temperature: 0.7,
      },
    };

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      }
    );

    if (!res.ok) {
      const errorBody = await res.text();
      console.error("❌ Gemini API Error:", res.status, errorBody);
      return `I'm having trouble connecting to my knowledge base. Please try again later. (Error: ${res.status} - ${errorBody})`;
    }

    const data = await res.json();

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text || !text.trim()) {
      console.warn("⚠️ Gemini API returned an empty response or malformed data:", JSON.stringify(data));
      return "Hmm... I didn’t catch that. Can you please rephrase?";
    }

    return text;
  } catch (error: any) {
    console.error("❌ Failed to generate chat response:", error);
    return "⚠️ Something went wrong while generating my response. Please try again.";
  }
}
