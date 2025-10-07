"use client";

import { useEffect } from "react";
import { onAuthStateChanged, getIdToken, getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";
import { useUserStore } from "@/stores/useUserStore";
import { getUserRole } from "@/lib/service/authService";
import firebaseConfig from "@/config/firebaseConfig";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const setUser = useUserStore((s) => s.setUser);
  const setToken = useUserStore((s) => s.setToken);
  const clearUser = useUserStore((s) => s.clearUser);
  const setAuthReady = useUserStore((s) => s.setAuthReady);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const idToken = await getIdToken(firebaseUser);

        let role = await getUserRole(); // 🔥 Lấy role từ Firestore

        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          role,
          provider: firebaseUser.providerData[0].providerId,
        });

        setToken(idToken);
      } else {
        clearUser();
      }

      setAuthReady(true);
    });

    return () => unsub();
  }, [setUser, setToken, clearUser, setAuthReady]);

  return <>{children}</>;
}
