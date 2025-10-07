import React, { useEffect, useState } from "react";
import {
  signIn,
  signInWithGoogle,
  signInWithFacebook,
} from "@/lib/service/authService";
import { showError, showSuccess } from "@/utils/Notification";
import {
  handleLoginValidation,
  handleRegisterValidation,
} from "@/validation/authValidation";
import { useUserStore } from "@/stores/useUserStore";
import { useRouter } from "next/navigation";
import { register } from "@/lib/api/authApi";
export default function useAuthPage() {
  const router = useRouter();
  const isAuth = useUserStore((s) => s.token);
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleTabsChange = () => {
    setErrors({});
    setForm({
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setErrors({});
      setLoading(true);
      if (tab === "login") {
        await handleLoginValidation({
          email: form.email,
          password: form.password,
        });
        await signIn(form.email, form.password);
      } else {
        await handleRegisterValidation(form);
        await register({ email: form.email, password: form.password });
        showSuccess({
          title: "Thành công",
          message: "Đăng ký thành công",
        }).then(() => setTab("login"));
      }
    } catch (err: any) {
      if (err.name === "ZodError") {
        const fieldErrors = err.issues.reduce((acc: any, e: any) => {
          acc[e.path[0]] = e.message;
          return acc;
        }, {});
        setErrors(fieldErrors);
      } else {
        showError({
          title: "Lỗi",
          message: err.message,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignInWithGoogle = async () => {
    try {
      await signInWithGoogle();
    } catch (error: any) {
      showError({ title: "Lỗi", message: error.message });
    }
  };

  const handleSignInWithFacebook = async () => {
    try {
      await signInWithFacebook();
    } catch (error: any) {
      showError({ title: "Lỗi", message: error.message });
    }
  };

  useEffect(() => {
    if (isAuth) router.replace("/");
  }, [isAuth]);

  return {
    tab,
    setTab,
    form,
    errors,
    loading,
    handleChange,
    handleTabsChange,
    handleSubmit,
    handleSignInWithGoogle,
    handleSignInWithFacebook,
  };
}
