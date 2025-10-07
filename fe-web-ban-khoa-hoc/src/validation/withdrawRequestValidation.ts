import { z } from "zod";

const createWithdrawRequestSchema = z.object({
  amount: z
    .number("Số tiền là bắt buộc")
    .min(100000, "Số tiền phải lớn hơn hoặc bằng 100.000đ")
    .max(500000, "Số tiền phải nhỏ hơn hoặc bằng 500.000đ"),
  bank_name: z
    .string("Vuiị nhập tên ngân hàng")
    .min(5, "Tên ngân hàng phải có ít nhất 5 ký tự")
    .max(90, "Tên ngân hàng không được vượt quá 90 ký tự"),
  account_number: z
    .string("Vui lòng nhập số tài khoản")
    .regex(/^\d+$/, "Số tài khoản phải là số")
    .min(8, "Số tài khoản phải có ít nhất 8 số")
    .max(15, "Số tài khoản không được quá 15 số"),
  account_holder_name: z
    .string("Vui lòng nhập tên chủ tài khoản")
    .min(5, "Tên chủ tài khoản phải có ít nhất 5 ký tự")
    .max(90, "Tên chủ tài khoản không được vượt quá 90 ký tự"),
});

export const handleCreateWithdrawRequestValidation = async (data: any) => {
  return await createWithdrawRequestSchema.parseAsync(data);
};
