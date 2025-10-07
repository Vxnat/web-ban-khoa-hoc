import { privateApi } from "../axios/axiosInstances";

export const getMyFavoriteCourses = async ({
  limit,
  page,
  keyword,
}: {
  limit: number;
  page: number;
  keyword: string;
}) => {
  try {
    const res = await privateApi.get("/favorite-courses/me", {
      params: {
        limit,
        page,
        keyword,
      },
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const createFavoriteCourse = async (course_id: number) => {
  try {
    await privateApi.post(`/favorite-courses/${course_id}`);
  } catch (error: any) {
    throw error;
  }
};

export const deleteFavoriteCourse = async (course_id: number) => {
  try {
    await privateApi.delete(`/favorite-courses/${course_id}`);
  } catch (error: any) {
    throw error;
  }
};
