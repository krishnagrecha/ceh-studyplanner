"use client";

import {
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

export async function loginWithEmail(auth: Auth, email: string, password: string) {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error: any) {
    // Re-throw the original error to be handled by the UI
    throw error;
  }
}

export async function signupWithEmail(auth: Auth, email: string, password: string) {
  try {
    await createUserWithEmailAndPassword(auth, email, password);
  } catch (error: any) {
    // Re-throw the original error to be handled by the UI
    throw error;
  }
}

export async function signInWithGoogle(auth: Auth) {
  const provider = new GoogleAuthProvider();
  try {
    await signInWithPopup(auth, provider);
  } catch (error: any) {
    // Re-throw the original error to be handled by the UI
    throw error;
  }
}
