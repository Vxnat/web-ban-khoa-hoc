import { z } from "zod";

const createCourseLectureSchema = z.object({
  section_id: z
    .number({ message: "ID chương không hợp lệ" })
    .int("ID chương phải là số nguyên"),

  title: z
    .string({ message: "Tiêu đề không hợp lệ" })
    .min(3, "Tiêu đề phải có ít nhất 3 ký tự")
    .max(255, "Tiêu đề không vượt quá 255 ký tự")
    .trim(),

  video_url: z.instanceof(File, { message: "Video phải là file hợp lệ" }),

  preview_allowed: z
    .boolean({ message: "Xem trước phải là có hoặc không" })
    .optional(),
});

const updateCourseLectureSchema = z.object({
  section_id: z
    .number({ message: "ID chương không hợp lệ" })
    .int("ID chương phải là số nguyên")
    .optional(),

  title: z
    .string({ message: "Tiêu đề không hợp lệ" })
    .min(3, "Tiêu đề phải có ít nhất 3 ký tự")
    .max(255, "Tiêu đề không vượt quá 255 ký tự")
    .trim()
    .optional(),

  video_url: z
    .instanceof(File, { message: "Video phải là file hợp lệ" })
    .optional()
    .nullable(),

  preview_allowed: z
    .boolean({ message: "Xem trước phải là có hoặc không" })
    .optional(),
});

const handleCreateLectureValidation = async (data: any) => {
  return await createCourseLectureSchema.parseAsync(data);
};

const handleUpdateLectureValidation = async (data: any) => {
  return await updateCourseLectureSchema.parseAsync(data);
};

export { handleCreateLectureValidation, handleUpdateLectureValidation };
