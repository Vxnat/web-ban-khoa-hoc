import { privateApi } from "../axios/axiosInstances";

export const createSection = async (courseId: number, sectionName: string) => {
  try {
    await privateApi.post(`/course-sections`, {
      course_id: courseId,
      title: sectionName,
    });
  } catch (error) {
    throw error;
  }
};

export const updateSection = async (sectionId: number, sectionName: string) => {
  try {
    await privateApi.put(`/course-sections/${sectionId}`, {
      title: sectionName,
    });
  } catch (error) {
    throw error;
  }
};

export const updateOrderSection = async (data: any) => {
  try {
    await privateApi.put(`/course-sections/order`, data);
  } catch (error) {
    throw error;
  }
};

export const deleteSection = async (sectionId: number) => {
  try {
    await privateApi.delete(`/course-sections/${sectionId}`);
  } catch (error) {
    throw error;
  }
};
