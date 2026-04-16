import { supabase } from './supabase.js';

export interface User {
  id: string;
  email: string;
}

export interface AuthResponse {
  user: User | null;
  session: any;
}

export interface RegisterData {
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export class AuthService {
  static async register(data: RegisterData): Promise<AuthResponse> {
    const { data: authData, error } = await supabase.auth.signUp({
      email: normalizeEmail(data.email),
      password: data.password,
      options: typeof window !== 'undefined' ? { emailRedirectTo: window.location.origin } : undefined,
    });

    if (error) {
      throw new Error(error.message);
    }

    return {
      user: authData.user ? { id: authData.user.id, email: authData.user.email! } : null,
      session: authData.session,
    };
  }

  static async login(data: LoginData): Promise<AuthResponse> {
    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email: normalizeEmail(data.email),
      password: data.password,
    });

    if (error) {
      throw new Error(error.message);
    }

    return {
      user: authData.user ? { id: authData.user.id, email: authData.user.email! } : null,
      session: authData.session,
    };
  }

  static async getProfile(): Promise<User | null> {
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error) {
      throw new Error(error.message);
    }

    return user ? { id: user.id, email: user.email! } : null;
  }

  static async logout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
  }

  static async getCurrentUser(): Promise<User | null> {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) {
      console.warn('Supabase getCurrentUser error', error.message);
      return null;
    }
    return user ? { id: user.id, email: user.email! } : null;
  }

  static onAuthStateChange(callback: (user: User | null) => void) {
    supabase.auth.onAuthStateChange((event, session) => {
      const user = session?.user ? { id: session.user.id, email: session.user.email! } : null;
      callback(user);
    });
  }
}