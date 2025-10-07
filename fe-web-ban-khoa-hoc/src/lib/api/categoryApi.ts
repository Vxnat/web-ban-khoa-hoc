import { privateApi, publicApi } from "../axios/axiosInstances";

export const getCategories = async (limit?: Number) => {
  try {
    const res = await publicApi.get("/categories", {
      params: {
        limit,
      },
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getCategoriesTree = async () => {
  try {
    const res = await publicApi.get("/categories/tree");
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getRelatedCategories = async (category_id: number) => {
  try {
    const res = await publicApi.get(`/categories/${category_id}/related`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const createCategory = async (data: any) => {
  try {
    const res = await privateApi.post("/categories", data);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const updateCategory = async (category_id: number, data: any) => {
  try {
    const res = await privateApi.put(`/categories/${category_id}`, data);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const deleteCategory = async (category_id: number) => {
  try {
    const res = await privateApi.delete(`/categories/${category_id}`);
    return res.data;
  } catch (error) {
    throw error;
  }
};
