
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

if (!process.env.GEMINI_API_KEY) {
  if (process.env.NODE_ENV === 'production') {
    // In production, we don't want to expose the fact that the key is missing.
    console.error('GEMINI_API_KEY is not set.');
  } else {
    // In development, we can be more explicit.
    console.warn(
      'GEMINI_API_KEY is not set. Please set it in your .env file.'
    );
  }
}

export const ai = genkit({
  plugins: [
    googleAI({
      apiVersion: 'v1beta', // Ensures compatibility with features like systemInstruction
    }),
  ],
  model: 'googleai/gemini-2.5-flash-latest', // Set default model cleanly
});
