import { z } from "zod";

const loginValidation = z.object({
  email: z
    .string({ message: "Vui lòng nhập email" })
    .email({ message: "Email không hợp lệ" })
    .trim(),
  password: z.string().min(6, { message: "Mật khẩu phải từ 6 ký tự" }).trim(),
});

const registerValidation = z
  .object({
    email: z
      .string({ message: "Vui lòng nhập email" })
      .email({ message: "Email không hợp lệ" })
      .trim(),
    password: z.string().min(6, { message: "Mật khẩu phải từ 6 ký tự" }).trim(),
    confirmPassword: z
      .string()
      .min(6, { message: "Mật khẩu phải từ 6 ký tự" })
      .trim(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu không trùng khớp",
    path: ["confirmPassword"],
  });

const forgotPasswordValidation = z.object({
  email: z
    .string({ message: "Vui lòng nhập email" })
    .email({ message: "Email không hợp lệ" })
    .trim(),
});

const changePasswordValidation = z
  .object({
    currentPassword: z
      .string()
      .min(6, { message: "Mật khẩu phải từ 6 ký tự" })
      .trim(),
    newPassword: z
      .string()
      .min(6, { message: "Mật khẩu phải từ 6 ký tự" })
      .trim(),
    confirmPassword: z
      .string()
      .min(6, { message: "Mật khẩu phải từ 6 ký tự" })
      .trim(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Mật khẩu khác nhau",
    path: ["confirmPassword"],
  })
  .refine((data) => data.currentPassword !== data.confirmPassword, {
    message: "Mật khẩu hiện tại trùng với mật khẩu mới",
    path: ["confirmPassword"],
  });

const handleLoginValidation = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  return await loginValidation.parseAsync({ email, password });
};

const handleRegisterValidation = async ({
  email,
  password,
  confirmPassword,
}: {
  email: string;
  password: string;
  confirmPassword: string;
}) => {
  return await registerValidation.parseAsync({
    email,
    password,
    confirmPassword,
  });
};

const handleForgotPasswordValidation = async ({ email }: { email: string }) => {
  try {
    await forgotPasswordValidation.parseAsync({ email });
  } catch (error: any) {
    if (error.name === "ZodError") {
      const errorMessage = error.errors[0].message;
      throw new Error(errorMessage);
    }
    throw new Error(error.message);
  }
};

const handleChangePasswordValidation = async ({
  currentPassword,
  newPassword,
  confirmPassword,
}: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}) => {
  return await changePasswordValidation.parseAsync({
    currentPassword,
    newPassword,
    confirmPassword,
  });
};

export {
  handleLoginValidation,
  handleRegisterValidation,
  handleForgotPasswordValidation,
  handleChangePasswordValidation,
};
