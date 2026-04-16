import { writable } from 'svelte/store';
import type { User } from '../auth.js';
import { AuthService } from '../auth.js';

export const user = writable<User | null>(null);
export const isAuthenticated = writable<boolean>(false);

export function login(userData: User) {
  user.set(userData);
  isAuthenticated.set(true);
}

export function logout() {
  AuthService.logout().catch(console.error);
  user.set(null);
  isAuthenticated.set(false);
}

// Initialize auth state on app load
if (typeof window !== 'undefined') {
  // Get initial user
  AuthService.getCurrentUser().then((currentUser) => {
    if (currentUser) {
      user.set(currentUser);
      isAuthenticated.set(true);
    }
  });

  // Listen for auth changes
  AuthService.onAuthStateChange((userData) => {
    user.set(userData);
    isAuthenticated.set(!!userData);
  });
}