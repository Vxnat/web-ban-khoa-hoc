import React, { useState } from "react";
import { showConfirm, showError, showSuccess } from "@/utils/Notification";
import { updatePasswordUser } from "@/lib/service/authService";
import { handleChangePasswordValidation } from "@/validation/authValidation";

export default function useChangePasswordPage() {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await handleChangePasswordValidation(form);
    } catch (err: any) {
      if (err.name === "ZodError") {
        const fieldErrors = err.issues.reduce((acc: any, e: any) => {
          acc[e.path[0]] = e.message;
          return acc;
        }, {});
        return setErrors(fieldErrors);
      }
    }

    showConfirm({
      title: "Thay đổi mật khẩu",
      message: "Bạn có chắc chắn không ?",
    }).then(async (result) => {
      setErrors({});
      if (result.isConfirmed) {
        try {
          setLoading(true);
          await updatePasswordUser(form.currentPassword, form.confirmPassword);
          clearForm();
          showSuccess({
            title: "Thành công",
            message: "Thay đổi mật khẩu thành công",
          });
        } catch (error: any) {
          showError({
            title: "Lỗi",
            message: error.message,
          });
        } finally {
          setLoading(false);
        }
      }
    });
  };

  const clearForm = () => {
    setForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  return {
    form,
    errors,
    loading,
    handleFormChange,
    handleSubmit,
  };
}
