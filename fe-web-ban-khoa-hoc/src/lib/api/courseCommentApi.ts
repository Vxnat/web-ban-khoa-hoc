import { privateApi, publicApi } from "../axios/axiosInstances";

export const getParentComments = async ({
  courseId,
  limit,
  page,
}: {
  courseId: number;
  limit: number;
  page: number;
}) => {
  try {
    const res = await publicApi.get(`/course-comments/${courseId}/parent`, {
      params: {
        limit,
        page,
      },
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getChildComments = async ({
  courseId,
  parentId,
}: {
  courseId: number;
  parentId: number;
}) => {
  try {
    const res = await publicApi.get(`/course-comments/child`, {
      params: {
        courseId,
        parentId,
      },
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const createComment = async ({
  courseId,
  content,
  parentId,
}: {
  courseId: number;
  content: string;
  parentId?: number;
}) => {
  try {
    const res = await privateApi.post(`/course-comments`, {
      course_id: courseId,
      content,
      parent_id: parentId,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const updateComment = async ({
  id,
  content,
}: {
  id: number;
  content: string;
}) => {
  try {
    await privateApi.put(`/course-comments/${id}`, {
      content,
    });
  } catch (error) {
    throw error;
  }
};

export const deleteComment = async (commentId: number) => {
  try {
    await privateApi.delete(`/course-comments/${commentId}`);
  } catch (error) {
    throw error;
  }
};
