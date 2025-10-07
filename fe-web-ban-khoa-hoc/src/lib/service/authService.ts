import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  EmailAuthProvider,
  getIdToken,
  getAuth,
  updatePassword,
  reauthenticateWithCredential,
} from "firebase/auth";
import { initializeApp } from "firebase/app";
import { useUserStore } from "@/stores/useUserStore";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/firebase";
import firebaseConfig from "@/config/firebaseConfig";
import { getMyInfo, signInWithThirdParty } from "../api/authApi";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export const signIn = async (email: string, password: string) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const user = result.user;

    const token = await getIdToken(user);

    let role = await getUserRole(); // 🔥 Lấy role từ Firestore

    useUserStore.getState().setUser({
      uid: user.uid,
      email: user.email,
      role,
      provider: user.providerData[0].providerId,
    });

    useUserStore.getState().setToken(token);

    await getMyInfo();
  } catch (error: any) {
    let errorMessage = "Đăng nhập thất bại";
    if (error.code == "auth/invalid-email") {
      errorMessage = "Email không đúng định dạng";
    } else if (error.code == "auth/invalid-credential") {
      errorMessage = "Email hoặc mật khẩu không chính xác";
    }
    throw new Error(errorMessage);
  }
};

export const signInWithGoogle = async () => {
  const provider = new GoogleAuthProvider();

  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    const token = await user.getIdToken(true);

    await signInWithThirdParty(token);
  } catch (error: any) {
    throw new Error("Đăng nhập Google thất bại");
  }
};

export const signInWithFacebook = async () => {
  const provider = new FacebookAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    const token = await user.getIdToken(true);

    await signInWithThirdParty(token);
  } catch (error: any) {
    throw new Error("Đăng nhập Facebook thất bại");
  }
};

export const signOut = async () => {
  await auth.signOut();
  useUserStore.getState().clearUser();
};

export const updatePasswordUser = async (
  currentPassword: string,
  password: string
) => {
  try {
    const user = auth.currentUser;
    if (user && user.email) {
      const credential = EmailAuthProvider.credential(
        user.email,
        currentPassword
      );
      await reauthenticateWithCredential(user, credential);
    }
    if (user) await updatePassword(user, password);
  } catch (error: any) {
    let errorMessage = "Thay đổi mật khẩu thất bại";
    if (error.code == "auth/invalid-credential") {
      errorMessage = "Mật khẩu hiện tại không chính xác";
    }
    throw new Error(errorMessage);
  }
};

export const getUserRole = async () => {
  try {
    const user = auth.currentUser;
    if (user) {
      const userDocRef = doc(db, "users", user.uid);
      const userDocSnap = await getDoc(userDocRef);
      if (userDocSnap.exists()) {
        const data = userDocSnap.data();
        return data.role || "student";
      }
    }
    return "student";
  } catch (error: any) {
    throw error;
  }
};
