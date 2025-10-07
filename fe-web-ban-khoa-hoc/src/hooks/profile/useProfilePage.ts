import React, { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMyInfo } from "@/lib/api/authApi";
import type { UserProfile } from "@/type/user";
import { UserProfileResponse } from "@/type/user";
import { showConfirm, showSuccess } from "@/utils/Notification";
import { handleUpdateUserValidation } from "@/validation/userValidation";
import { cleanFormData, getChangedFields } from "@/utils/FormData";
import { uploadToCloudinary } from "@/lib/cloudinary/cloudinary";
import { updateUser } from "@/lib/api/userApi";
import { useUserStore } from "@/stores/useUserStore";

export default function useProfilePage() {
  const queryClient = useQueryClient();
  const authUser = useUserStore((s) => s.user);
  const [form, setForm] = useState<UserProfile>({
    id: "",
    name: "",
    avatar_url: null,
    email: "",
    dob: new Date(),
    gender: "male",
  });
  const [avatar, setAvatar] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Get user data
  const { data: user, isLoading: isLoadingUser } =
    useQuery<UserProfileResponse>({
      queryKey: ["user"],
      queryFn: getMyInfo,
    });

  // Load user data
  useEffect(() => {
    if (user) {
      setForm({
        id: user.data.id,
        name: user.data.name,
        avatar_url: user.data.avatar_url,
        email: user.data.email,
        dob: user.data.dob,
        gender: user.data.gender,
      });
      setAvatar(
        typeof user.data.avatar_url === "string" ? user.data.avatar_url : null
      );
    }

    return () => clearForm();
  }, [user]);

  // Handle form
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      const file = files?.[0];
      if (file) {
        const url = URL.createObjectURL(file);
        setAvatar(url);
        setForm({ ...form, [name]: file });
      }
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const { mutate: updateUserMutation, isPending: loading } = useMutation({
    mutationFn: (data: any) => updateUser(data),
    onSuccess: () => {
      showSuccess({
        title: "Thành công",
        message: "Cập nhật thành công",
      });
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });

  // Handle submit
  const handleSubmit = async () => {
    setErrors({});

    // Kiem tra xem co gi thay doi ko
    let formToSend = getChangedFields(form, user?.data ?? {});
    if (Object.keys(formToSend).length === 0) return;

    // Neu co thay doi
    showConfirm({
      title: "Cập nhật thông tin",
      message: "Bạn có chắc chắn không ?",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          // Validation data
          await handleUpdateUserValidation(formToSend);

          // Upload avatar to cloudinary (neu co)
          if (formToSend.avatar_url) {
            let media = await uploadToCloudinary(formToSend.avatar_url);
            formToSend.avatar_url = media?.url;
          }

          formToSend = cleanFormData(formToSend);

          updateUserMutation(formToSend);
        } catch (err: any) {
          if (err.name === "ZodError") {
            const fieldErrors = err.issues.reduce((acc: any, e: any) => {
              acc[e.path[0]] = e.message;
              return acc;
            }, {});
            setErrors(fieldErrors);
          }
        }
      }
    });
  };

  const clearForm = () => {
    setForm({
      id: "",
      name: "",
      avatar_url: null,
      email: "",
      dob: new Date(),
      gender: "male",
    });
    setAvatar(null);
  };

  return {
    form,
    setForm,
    avatar,
    loading,
    errors,
    handleFormChange,
    handleSubmit,
    authUser,
    isLoadingUser,
  };
}
