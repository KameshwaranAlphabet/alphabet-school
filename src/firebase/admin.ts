
import { initializeApp, getApps, App, cert } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';
import { firebaseConfig } from './config'; 

// This is a server-only file.

// IMPORTANT: This is a placeholder for a real service account.
// In a real production environment, you would use environment variables
// to securely load your service account credentials.
const getServiceAccount = () => {
  try {
    // Attempt to get from environment variables for production
    if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
        return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
    }
  } catch (e) {
    console.error("Could not parse FIREBASE_SERVICE_ACCOUNT_JSON:", e);
  }
  
  // Fallback for development - this will not work in production without a valid service account
  // In a real app, this should be a more robust check or a different setup for local dev.
  console.warn("Using placeholder credentials for Firebase Admin. This will not work for server-side rendering in production without a valid service account.");
  return {
    projectId: firebaseConfig.projectId,
    // These are placeholders and will not authenticate
    clientEmail: `firebase-adminsdk-placeholder@${firebaseConfig.projectId}.iam.gserviceaccount.com`,
    privateKey: "-----BEGIN PRIVATE KEY-----\nPLACEHOLDER\n-----END PRIVATE KEY-----\n",
  };
};


function initializeAdminApp(): App {
  const apps = getApps();
  if (apps.length > 0) {
    return apps[0];
  }
  
  const serviceAccount = getServiceAccount();

  return initializeApp({
    credential: cert(serviceAccount),
    projectId: firebaseConfig.projectId,
  });
}

const adminApp = initializeAdminApp();
const adminFirestore = getFirestore(adminApp);

export function getAdminFirestore(): Firestore {
  return adminFirestore;
}
