import { proxy } from 'valtio';

interface User {
  id: string;
  email: string;
  role: 'AUTHOR' | 'ADMIN';
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export const authStore = proxy<AuthState>({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
});

export const authActions = {
  login: (user: User, token: string) => {
    authStore.user = user;
    authStore.token = token;
    authStore.isAuthenticated = true;
    authStore.isLoading = false;
    // Note: actual implementation would store token in cookies/localStorage here
  },
  logout: () => {
    authStore.user = null;
    authStore.token = null;
    authStore.isAuthenticated = false;
    authStore.isLoading = false;
    // Note: clear cookies/localStorage here
  },
  setLoading: (status: boolean) => {
    authStore.isLoading = status;
  }
};
