import z from "zod";

const createRatingSchema = z.object({
  comment: z
    .string()
    .min(10, { message: "Nhận xét phải có ít nhất 10 ký tự" })
    .max(255, { message: "Nhận xét không được vượt quá 255 ký tự" })
    .optional(),
});

export { createRatingSchema };
