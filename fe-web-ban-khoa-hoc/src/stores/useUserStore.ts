import { create } from "zustand";
import { persist } from "zustand/middleware";

type StoredUser = {
  uid: string;
  email: string | null;
  role: string;
  provider: string;
};

type UserStore = {
  user: StoredUser | null;
  token: string | null;
  isAuthReady: boolean;
  setUser: (user: StoredUser | null) => void;
  setToken: (token: string | null) => void;
  clearUser: () => void;
  setAuthReady: (ready: boolean) => void;
};

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthReady: false,
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      clearUser: () => set({ user: null, token: null }),
      setAuthReady: (ready) => set({ isAuthReady: ready }),
    }),
    {
      name: "user-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
    }
  )
);
