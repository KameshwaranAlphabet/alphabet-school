
"use server";

import { initializeFirebase } from '@/firebase';
import { collection, addDoc } from 'firebase/firestore';
import * as z from "zod";

const visitSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  mobile: z.string(),
  campus: z.enum(["Palavakkam", "St. Mary's Road"]),
  grade: z.string(),
  date: z.string(),
  guests: z.coerce.number(),
  message: z.string().optional(),
});

export type VisitFormData = z.infer<typeof visitSchema>;

export async function bookTour(data: VisitFormData) {
  try {
    const { firestore } = initializeFirebase();
    const tourBookingsRef = collection(firestore, 'tourBookings');
    await addDoc(tourBookingsRef, {
      ...data,
      bookedAt: new Date().toISOString(),
    });
    return { success: true };
  } catch (error) {
      console.error("Error submitting tour booking form:", error);
      let message = "An unknown error occurred.";
      if (error instanceof Error) {
          message = error.message;
      }
      return { success: false, message: `Failed to send message. Please try again. Error: ${message}` };
  }
}
