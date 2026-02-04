'use client';
import {
  Auth, // Import Auth type for type hinting
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  UserCredential,
} from 'firebase/auth';
import { toast } from '@/hooks/use-toast';

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance).catch(error => {
    console.error("Anonymous sign-in error:", error);
    toast({
        variant: "destructive",
        title: "Sign-in Failed",
        description: "Could not sign in anonymously. Please try again.",
    });
  });
}

/** Initiate email/password sign-up and waits for completion. */
export async function initiateEmailSignUp(authInstance: Auth, email: string, password: string): Promise<UserCredential> {
  try {
    return await createUserWithEmailAndPassword(authInstance, email, password);
  } catch (error: any) {
    let description = "An unknown error occurred during sign-up.";
    if (error.code === 'auth/email-already-in-use') {
        description = 'This email address is already in use. Please sign in or use a different email.';
    } else if (error.code === 'auth/weak-password') {
        description = 'The password is too weak. Please choose a stronger password.';
    }
    console.error("Sign-up error:", error);
    throw new Error(description);
  }
}

/** Initiate email/password sign-in and waits for completion. */
export async function initiateEmailSignIn(authInstance: Auth, email: string, password: string): Promise<UserCredential> {
  try {
    return await signInWithEmailAndPassword(authInstance, email, password);
  } catch (error: any) {
    let description = "An unknown error occurred during sign-in.";
    if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        description = 'Invalid email or password. Please check your credentials and try again.';
    }
    console.error("Sign-in error:", error);
    throw new Error(description);
  }
}
