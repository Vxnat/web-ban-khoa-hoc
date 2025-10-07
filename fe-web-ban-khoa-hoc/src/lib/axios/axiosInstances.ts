import axios from "axios";
import { getIdToken, getAuth } from "firebase/auth";
import { useUserStore } from "@/stores/useUserStore";
import { initializeApp } from "firebase/app";
import firebaseConfig from "@/config/firebaseConfig";
import { HttpStatusCode } from "axios";
import { showError } from "@/utils/Notification";
import "dotenv/config";
import { signOut } from "../service/authService";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

// ✅ Public API — không cần Authorization
export const publicApi = axios.create({
  baseURL,
});

publicApi.interceptors.request.use(
  (config) => {
    config.headers["ngrok-skip-browser-warning"] = "true";
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Private API — có Authorization header + auto retry
export const privateApi = axios.create({
  baseURL,
});

// Attach token from Zustand
privateApi.interceptors.request.use(
  (config) => {
    const token = useUserStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    config.headers["ngrok-skip-browser-warning"] = "true";
    return config;
  },
  (error) => Promise.reject(error)
);

// Retry if token expired (401)
privateApi.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === HttpStatusCode.Unauthorized &&
      !originalRequest._retry &&
      auth.currentUser
    ) {
      originalRequest._retry = true;
      try {
        const newToken = await getIdToken(auth.currentUser, true);
        useUserStore.getState().setToken(newToken);
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return privateApi(originalRequest);
      } catch (err) {
        // ❗️ Token refresh fail → logout + redirect
        useUserStore.getState().clearUser();
        return Promise.reject(err);
      }
    }

    // No currentUser
    if (
      error.response?.status === HttpStatusCode.Unauthorized &&
      !auth.currentUser
    ) {
      useUserStore.getState().clearUser();
      window.location.href = "/auth";
    }

    // 🔹 Các lỗi khác → show SweetAlert
    if (error.response?.status !== HttpStatusCode.Unauthorized) {
      const message =
        error.response?.data?.message || "Có lỗi xảy ra, vui lòng thử lại!";

      if (message == "Tài khoản đã bị khóa") {
        await signOut();
        window.location.href = "/auth";
        return Promise.reject(error);
      }

      showError({
        title: "Lỗi",
        message,
      });
    }

    return Promise.reject(error);
  }
);
