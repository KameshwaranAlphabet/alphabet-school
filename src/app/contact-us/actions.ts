
"use server";

import { initializeFirebase } from '@/firebase';
import { collection, addDoc } from 'firebase/firestore';
import * as z from "zod";

const contactSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
  phone: z.string(),
  role: z.enum(["parent", "student", "alumni", "faculty", "other"]),
  message: z.string(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

// This server action is no longer used by the form but is kept for potential future use or reference.
export async function submitContactForm(data: ContactFormData) {
  // This function is now handled on the client-side to avoid server/client boundary errors.
  // The logic has been moved to `src/app/contact-us/_components/contact-form.tsx`.
  console.log("This server action is not currently in use for the contact form.");
  return { success: false, message: "This action is deprecated." };
}
