import { z } from "zod";

const createPaymentSchema = z.object({
  cart_ids: z
    .array(z.number("Số lượng sản phẩm phải là số nguyên"))
    .min(1, "Giỏ hàng phải có ít nhất 1 sản phẩm"),
  payment_method: z.enum(["momo", "zalopay"]),
});

const handleCreatePaymmentValidation = async (data: any) => {
  return await createPaymentSchema.parseAsync(data);
};

export { handleCreatePaymmentValidation };
