import { privateApi } from "../axios/axiosInstances";

export const getMyDashboard = async () => {
  const response = await privateApi.get("/admin/dashboard");
  return response.data;
};
