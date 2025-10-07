import { privateApi } from "../axios/axiosInstances";

export const getCourseById = async (id: number) => {
  try {
    const res = await privateApi.get(`/courses/${id}`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getAllCourses = async (params: {
  status: string;
  keyword: string;
  time: string;
  limit: number;
  page: number;
}) => {
  try {
    const res = await privateApi.get("/courses", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getTopCourses = async () => {
  try {
    const res = await privateApi.get("/courses/top");
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getUserEnrolledCourses = async () => {
  try {
    const res = await privateApi.get("/courses/user-enrolled");
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getNewCourses = async () => {
  try {
    const res = await privateApi.get("/courses/new");
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getCourseDetail = async (slug: string) => {
  try {
    const res = await privateApi.get(`/courses/${slug}/detail`);
    return res.data;
  } catch (error: any) {
    throw error;
  }
};

export const searchCourse = async ({
  limit,
  page,
  keyword,
  sort,
  rating,
  category,
}: {
  limit: number;
  page: number;
  keyword: string;
  sort: string;
  rating: string;
  category: string;
}) => {
  try {
    const res = await privateApi.get("/courses/search", {
      params: {
        limit,
        page,
        keyword,
        sort,
        rating,
        category,
      },
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getRelatedCourses = async (
  courseId: number,
  categoryId: number
) => {
  try {
    const res = await privateApi.get(`/courses/related`, {
      params: {
        courseId,
        categoryId,
      },
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getCourseContent = async (courseId: number) => {
  try {
    const res = await privateApi.get(`/courses/${courseId}/content`);
    return res.data;
  } catch (error: any) {
    throw error;
  }
};

export const getMyCourses = async (params: {
  limit?: number;
  page?: number;
  status?: string;
  keyword?: string;
  studentSort?: string;
}) => {
  try {
    const res = await privateApi.get("/courses/me", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const createCourse = async (data: any) => {
  try {
    await privateApi.post("/courses", data);
  } catch (error) {
    throw error;
  }
};

export const updateCourse = async (courseId: number, data: any) => {
  try {
    await privateApi.put(`/courses/${courseId}`, data);
  } catch (error) {
    throw error;
  }
};

export const approveCourse = async (courseId: number) => {
  try {
    await privateApi.put(`/courses/${courseId}/approve`);
  } catch (error) {
    throw error;
  }
};

export const rejectCourse = async (courseId: number, reason: string) => {
  try {
    await privateApi.put(`/courses/${courseId}/reject`, { reason });
  } catch (error) {
    throw error;
  }
};

export const blockCourse = async (courseId: number, reason: string) => {
  try {
    await privateApi.put(`/courses/${courseId}/block`, { reason });
  } catch (error) {
    throw error;
  }
};

export const unblockCourse = async (courseId: number) => {
  try {
    await privateApi.put(`/courses/${courseId}/unblock`);
  } catch (error) {
    throw error;
  }
};

export const pendingCourse = async (courseId: number) => {
  try {
    await privateApi.put(`/courses/${courseId}/pending`);
  } catch (error) {
    throw error;
  }
};

export const deleteCourse = async (courseId: number) => {
  try {
    await privateApi.delete(`/courses/${courseId}`);
  } catch (error) {
    throw error;
  }
};
