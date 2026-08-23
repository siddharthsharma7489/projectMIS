import { create } from "zustand";
import { persist } from "zustand/middleware";
import { api } from "./api";

export type Role = "SURVEYOR" | "CLERK" | "OFFICER" | "ADMIN";

interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  wardAssigned?: string;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  fetchMe: () => Promise<void>;
  setTokens: (access: string, refresh: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,

      setTokens: (access, refresh) => {
        if (typeof window !== "undefined") {
          localStorage.setItem("accessToken", access);
          localStorage.setItem("refreshToken", refresh);
        }
        set({ accessToken: access, refreshToken: refresh, isAuthenticated: true });
      },

      login: async (email, password) => {
        const data = await api<{ user: User; accessToken: string; refreshToken: string }>(
          "/api/auth/login",
          { method: "POST", body: JSON.stringify({ email, password }) }
        );
        get().setTokens(data.accessToken, data.refreshToken);
        set({ user: data.user, isAuthenticated: true });
      },

      logout: () => {
        if (typeof window !== "undefined") {
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
        }
        set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false });
      },

      fetchMe: async () => {
        try {
          const user = await api<User>("/api/auth/me");
          set({ user, isAuthenticated: true });
        } catch {
          get().logout();
        }
      },
    }),
    { name: "auth-storage", partialize: (s) => ({ user: s.user, isAuthenticated: s.isAuthenticated }) }
  )
);

export function canAccess(role: Role, allowed: Role[]): boolean {
  return allowed.includes(role);
}

export const ROLE_PERMISSIONS = {
  properties: ["SURVEYOR", "CLERK", "OFFICER", "ADMIN"] as Role[],
  propertyEdit: ["OFFICER", "ADMIN"] as Role[],
  mutations: ["CLERK", "OFFICER", "ADMIN"] as Role[],
  payments: ["CLERK", "OFFICER", "ADMIN"] as Role[],
  reports: ["OFFICER", "ADMIN"] as Role[],
  users: ["ADMIN"] as Role[],
  communication: ["CLERK", "OFFICER", "ADMIN"] as Role[],
};
