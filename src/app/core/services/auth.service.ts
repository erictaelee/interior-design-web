import { Injectable, computed, signal } from "@angular/core";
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
  // Private writable signals — only this service can change them.
  private readonly _currentUser = signal<User | null>(null);
  private readonly _isAuthReady = signal(false);

  /** The signed-in Firebase user, or null. Read-only to the rest of the app. */
  readonly currentUser = this._currentUser.asReadonly();

  /**
   * False until Firebase has restored the session from browser storage.
   * On a page load, currentUser is briefly null even for a logged-in user —
   * templates should wait on this to avoid flashing "Log In".
   */
  readonly isAuthReady = this._isAuthReady.asReadonly();

  /** Derived from currentUser — recomputes automatically when it changes. */
  readonly isLoggedIn = computed(() => this._currentUser() !== null);

  constructor() {
    // Fires once on startup after Firebase checks stored credentials,
    // then again on every login and logout.
    onAuthStateChanged(auth, (user) => {
      this._currentUser.set(user);
      this._isAuthReady.set(true);
    });
  }

  signUp(email: string, password: string) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  login(email: string, password: string) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  logout() {
    return signOut(auth);
  }

  /** The JWT to send in the Authorization header on API requests. */
  async getToken(): Promise<string | null> {
    const user = this._currentUser();
    if (!user) return null;
    return user.getIdToken();
  }
}
