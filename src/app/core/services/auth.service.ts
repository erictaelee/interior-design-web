import { Injectable } from "@angular/core";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import { auth } from "../firebase.config";

@Injectable({ providedIn: "root" })
export class AuthService {
  currentUser: User | null = null;

  constructor() {
    // Listen for auth state changes (logged in / logged out)
    // This runs automatically when the app starts
    onAuthStateChanged(auth, (user) => {
      this.currentUser = user;
    });
  }

  // Create a new account — returns the Firebase user (which has the UID)
  signUp(email: string, password: string) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  // Log in with existing account
  login(email: string, password: string) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  // Log out
  logout() {
    return signOut(auth);
  }

  // Get the Firebase token (to send with API requests)
  async getToken(): Promise<string | null> {
    if (!this.currentUser) return null;
    return this.currentUser.getIdToken();
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }
}
