import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type User = {
  name: string;
  phone: string;
  city?: string;
};

type AuthState = {
  isLoggedIn: boolean;
  user: User | null;
  login: (payload: User) => void;
  signup: (payload: User) => void;
  updateProfile: (payload: Partial<User>) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      user: null,

      login: (payload) =>
        set({
          isLoggedIn: true,
          user: payload,
        }),

      signup: (payload) =>
        set({
          isLoggedIn: true,
          user: payload,
        }),

      updateProfile: (payload) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...payload } : null,
        })),

      logout: () =>
        set({
          isLoggedIn: false,
          user: null,
        }),
    }),
    {
      name: "cropcare-auth-store",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);