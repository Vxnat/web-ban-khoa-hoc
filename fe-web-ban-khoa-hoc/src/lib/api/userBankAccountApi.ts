import { privateApi } from "../axios/axiosInstances";

export const getMyBankAccounts = async () => {
  try {
    const res = await privateApi.get("/user-bank-accounts/me");
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const createBankAccount = async (data: any) => {
  try {
    await privateApi.post("/user-bank-accounts", data);
  } catch (error) {
    throw error;
  }
};

export const updateBankAccount = async (bankAccountId: number, data: any) => {
  try {
    await privateApi.put(`/user-bank-accounts/${bankAccountId}`, data);
  } catch (error) {
    throw error;
  }
};

export const deleteBankAccount = async (bankAccountId: number) => {
  try {
    await privateApi.delete(`/user-bank-accounts/${bankAccountId}`);
  } catch (error) {
    throw error;
  }
};
