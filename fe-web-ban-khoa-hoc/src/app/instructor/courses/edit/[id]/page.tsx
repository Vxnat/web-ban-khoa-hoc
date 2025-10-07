"use client";

import CourseForm from "@/components/ui/instructor/form/course-form";
import { use } from "react";

export default function EditCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return <CourseForm mode="edit" courseId={Number(id)} />;
}
