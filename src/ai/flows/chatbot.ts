'use server';
import { simpleChat } from "@/app/actions";

/**
 * @fileOverview A chatbot flow for aLphabet International School.
 * This file has been simplified to directly call the server action.
 */

export async function chat(prompt: string): Promise<string> {
  return await simpleChat(prompt);
}
