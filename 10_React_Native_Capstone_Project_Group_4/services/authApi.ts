/**
 * Auth API Service - DummyJSON Authentication
 * Docs: https://dummyjson.com/docs/auth
 * Base URL: https://dummyjson.com/auth
 */

import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LoginCredentials, RegisterData, AuthUser, RefreshTokenResponse } from '@/types/auth';

const API_BASE_URL = 'https://dummyjson.com/auth';
const AUTH_STORAGE_KEY = 'auth_user';
const LOCAL_ACCOUNTS_KEY = 'local_accounts';
// DummyJSON user ids stop at ~208, so local accounts start far above that
const LOCAL_ID_START = 1_000_000;

// Demo-only storage: a real app would never keep a plain-text password on the device
interface LocalAccount {
  password: string;
  user: Omit<AuthUser, 'token' | 'refreshToken'>;
}

class AuthApiService {
  private client: AxiosInstance;
  private refreshTokenPromise: Promise<RefreshTokenResponse> | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      async (config: InternalAxiosRequestConfig) => {
        const token = await this.getAccessToken();
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for token refresh
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        // If error is 401 and we haven't retried yet
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const tokens = await this.refreshAccessToken();
            originalRequest.headers.Authorization = `Bearer ${tokens.accessToken}`;
            return this.client(originalRequest);
          } catch (refreshError) {
            await this.clearTokens();
            console.warn('Token refresh failed, user logged out');
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  private async getAccessToken(): Promise<string | null> {
    try {
      const userData = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
      if (userData) {
        const user = JSON.parse(userData);
        return user.token || user.accessToken || null;
      }
    } catch {
      return null
    }
    return null;
  }

  private async getRefreshToken(): Promise<string | null> {
    try {
      const userData = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
      if (userData) {
        const user = JSON.parse(userData);
        return user.refreshToken || null;
      }
    } catch {
      return null;
    }
    return null;
  }

  async setTokens(user: AuthUser): Promise<void> {
    await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  }

  private async clearTokens(): Promise<void> {
    await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
  }

  /**
   * Login user with username/email and password
   * POST /auth/login
   */
  async login(credentials: LoginCredentials): Promise<AuthUser> {
    // Accounts created with Sign Up live on this device (DummyJSON can't store new users)
    const who = credentials.username.trim().toLowerCase();
    const local = (await this.getLocalAccounts()).find(
      (a) => a.user.username.toLowerCase() === who || a.user.email.toLowerCase() === who
    );
    if (local) {
      if (local.password !== credentials.password) throw new Error('Invalid credentials');
      const session = this.makeLocalSession(local);
      await this.setTokens(session);
      return session;
    }

    try {
      const response = await this.client.post<AuthUser>('/login', {
        username: credentials.username,
        password: credentials.password,
        expiresInMins: credentials.expiresInMins || 60,
      });
      await this.setTokens(response.data);
      return response.data;
    } catch (error: unknown) {
      // Show the server's own message (e.g. "Invalid credentials") instead of
      // axios' generic "Request failed with status code 400"
      if (axios.isAxiosError(error)) {
        const serverMessage = (error.response?.data as { message?: string } | undefined)?.message;
        if (serverMessage) throw new Error(serverMessage);
      }
      throw error;
    }
  }

  /**
   * Register new user
   * POST /auth/register
   * Register and then sign in so the new account receives valid auth tokens.
   */
  async register(data: RegisterData): Promise<AuthUser> {
    // DummyJSON has no working register endpoint and never saves new users, so
    // logging in with a "new" username always fails with 400. Create the account
    // on this device instead and sign the user straight in.
    const username = data.username.trim();
    const email = data.email.trim();
    const accounts = await this.getLocalAccounts();

    if (accounts.some((a) => a.user.username.toLowerCase() === username.toLowerCase())) {
      throw new Error('That username is already taken');
    }
    if (accounts.some((a) => a.user.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account with that email already exists');
    }

    const nextId = Math.max(LOCAL_ID_START, ...accounts.map((a) => a.user.id)) + 1;
    const account: LocalAccount = {
      password: data.password,
      user: {
        id: nextId,
        username,
        email,
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        gender: data.gender ?? 'male',
        image: data.image || `https://dummyjson.com/icon/${encodeURIComponent(username)}/128`,
        isLocal: true,
      },
    };

    await this.saveLocalAccounts([...accounts, account]);
    const session = this.makeLocalSession(account);
    await this.setTokens(session);
    return session;
  }

  private async getLocalAccounts(): Promise<LocalAccount[]> {
    try {
      const raw = await AsyncStorage.getItem(LOCAL_ACCOUNTS_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? (parsed as LocalAccount[]) : [];
    } catch {
      return [];
    }
  }

  private async saveLocalAccounts(accounts: LocalAccount[]): Promise<void> {
    await AsyncStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(accounts));
  }

  private makeLocalSession(account: LocalAccount): AuthUser {
    const { id } = account.user;
    return {
      ...account.user,
      isLocal: true,
      token: `local-${id}-${Date.now()}`,
      refreshToken: `local-refresh-${id}`,
    };
  }

  /**
   * Get current user profile (requires valid token)
   * GET /auth/me
   */
  async getMe(): Promise<AuthUser> {
    const stored = await this.getStoredUser();
    if (stored?.isLocal) return stored;
    const response = await this.client.get<AuthUser>('/me');
    return response.data;
  }

  async updateUserProfile(
    userId: number,
    updates: Pick<AuthUser, 'firstName' | 'lastName' | 'email'>
  ): Promise<Pick<AuthUser, 'firstName' | 'lastName' | 'email'>> {
    if (userId >= LOCAL_ID_START) {
      const accounts = await this.getLocalAccounts();
      await this.saveLocalAccounts(
        accounts.map((a) => (a.user.id === userId ? { ...a, user: { ...a.user, ...updates } } : a))
      );
      return updates;
    }
    const response = await axios.put<Pick<AuthUser, 'firstName' | 'lastName' | 'email'>>(
      `https://dummyjson.com/users/${userId}`,
      updates,
      { timeout: 10000, headers: { 'Content-Type': 'application/json' } }
    );
    return response.data;
  }

  /**
   * Refresh access token using refresh token
   * POST /auth/refresh
   */
  async refreshAccessToken(): Promise<RefreshTokenResponse> {
    const stored = await this.getStoredUser();
    if (stored?.isLocal) {
      // Local sessions don't expire
      return {
        id: stored.id,
        username: stored.username,
        email: stored.email,
        firstName: stored.firstName,
        lastName: stored.lastName,
        gender: stored.gender,
        image: stored.image,
        accessToken: stored.token,
        refreshToken: stored.refreshToken,
      };
    }

    // Prevent multiple simultaneous refresh calls
    if (this.refreshTokenPromise) {
      return this.refreshTokenPromise;
    }

    const refreshToken = await this.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    this.refreshTokenPromise = this.client
      .post<RefreshTokenResponse>('/refresh', {
        refreshToken,
        expiresInMins: 60,
      })
      .then(async (response) => {
        // Update stored tokens with new ones
        const currentUser = await this.getStoredUser();
        if (currentUser) {
          const updatedUser = {
            ...currentUser,
            token: response.data.accessToken,
            refreshToken: response.data.refreshToken,
          };
          await this.setTokens(updatedUser);
        }
        return response.data;
      })
      .catch(async (error) => {
        await this.clearTokens();
        throw error;
      })
      .finally(() => {
        this.refreshTokenPromise = null;
      });

    return this.refreshTokenPromise;
  }

  /**
   * Get stored user data
   */
  async getStoredUser(): Promise<AuthUser | null> {
    try {
      const userData = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
      return userData ? JSON.parse(userData) : null;
    } catch {
      return null;
    }
  }

  /**
   * Logout - clear local tokens
   * Note: DummyJSON doesn't have a logout endpoint, so this is client-side only
   */
  async logout(): Promise<void> {
    await this.clearTokens();
  }

  /**
   * Check if user has valid tokens stored
   */
  async hasValidTokens(): Promise<boolean> {
    const user = await this.getStoredUser();
    return !!(user?.token && user?.refreshToken);
  }
}

// Export singleton instance
export const authApi = new AuthApiService();

// Export class for testing
export { AuthApiService };