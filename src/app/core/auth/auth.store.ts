import { Injectable, computed, signal } from '@angular/core';
import { User, Session } from '@supabase/supabase-js';
import { SupabaseService } from '../services/supabase.service';

interface AuthState {
  user: User | null;
  session: Session | null;
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class AuthStore {
  // Underlying signal holding the full state
  private state = signal<AuthState>({
    user: null,
    session: null,
    loading: true,
    error: null,
  });

  // Selectors
  readonly user = computed(() => this.state().user);
  readonly session = computed(() => this.state().session);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);
  readonly isAuthenticated = computed(() => !!this.state().user);
  readonly isAdmin = computed(() => this.state().user?.email === 'admin@example.com');

  constructor(private supabase: SupabaseService) {
    this.init();
  }

  private async init() {
    try {
      const { data } = await this.supabase.client.auth.getSession();
      this.updateState({
        session: data.session,
        user: data.session?.user ?? null,
        loading: false,
      });

      this.supabase.client.auth.onAuthStateChange((_event, session) => {
        this.updateState({
          session,
          user: session?.user ?? null,
          loading: false,
        });
      });
    } catch (err: any) {
      this.updateState({ error: err.message, loading: false });
    }
  }

  async signIn(email: string, password: string) {
    this.updateState({ loading: true, error: null });

    // Mock Login for "test@example.com"
    if (email === 'test@example.com' && password === 'password') {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      const mockUser = {
        id: 'mock-user-id',
        app_metadata: {},
        user_metadata: { full_name: 'Test User' },
        aud: 'authenticated',
        created_at: new Date().toISOString(),
        email: 'test@example.com',
      } as User;

      this.updateState({
        user: mockUser,
        session: {
          access_token: 'mock-token',
          refresh_token: 'mock-refresh',
          expires_in: 3600,
          token_type: 'bearer',
          user: mockUser,
        } as Session,
        loading: false,
      });
      return;
    }

    // Mock Main Admin Login
    if (email === 'admin@example.com' && password === 'admin') {
      await new Promise((resolve) => setTimeout(resolve, 800));

      const mockAdmin = {
        id: 'mock-admin-id',
        app_metadata: {},
        user_metadata: { full_name: 'Admin User' },
        aud: 'authenticated',
        created_at: new Date().toISOString(),
        email: 'admin@example.com',
      } as User;

      this.updateState({
        user: mockAdmin,
        session: {
          access_token: 'mock-admin-token',
          refresh_token: 'mock-admin-refresh',
          expires_in: 3600,
          token_type: 'bearer',
          user: mockAdmin,
        } as Session,
        loading: false,
      });
      return;
    }

    // Real Supabase Login
    const { data, error } = await this.supabase.client.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      this.updateState({ error: error.message, loading: false });
    } else {
      this.updateState({
        user: data.user,
        session: data.session,
        loading: false,
      });
    }
  }

  async signOut() {
    this.updateState({ loading: true });
    // Check if it's the mock user or admin
    if (this.state().user?.id === 'mock-user-id' || this.state().user?.id === 'mock-admin-id') {
      this.updateState({ user: null, session: null, loading: false });
      return;
    }

    const { error } = await this.supabase.client.auth.signOut();
    if (error) {
      this.updateState({ error: error.message, loading: false });
    } else {
      this.updateState({ user: null, session: null, loading: false });
    }
  }

  // Example helper to update partial state
  private updateState(partial: Partial<AuthState>) {
    this.state.update((current) => ({ ...current, ...partial }));
  }
}
