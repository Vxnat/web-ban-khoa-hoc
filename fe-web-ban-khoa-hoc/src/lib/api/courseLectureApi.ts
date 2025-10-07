import { privateApi } from "../axios/axiosInstances";

export const createLecture = async (data: any) => {
  try {
    await privateApi.post(`/course-lectures`, data);
  } catch (error) {
    throw error;
  }
};

export const updateLecture = async (lectureId: number, data: any) => {
  try {
    await privateApi.put(`/course-lectures/${lectureId}`, data);
  } catch (error) {
    throw error;
  }
};

export const updateOrderLecture = async (data: any) => {
  try {
    await privateApi.put(`/course-lectures/order`, data);
  } catch (error) {
    throw error;
  }
};

export const deleteLecture = async (lectureId: number) => {
  try {
    await privateApi.delete(`/course-lectures/${lectureId}`);
  } catch (error) {
    throw error;
  }
};
