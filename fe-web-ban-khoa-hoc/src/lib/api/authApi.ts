import axios from "axios";
import { privateApi, publicApi } from "../axios/axiosInstances";
import { signOut } from "../service/authService";
import "dotenv/config";

export const getMyInfo = async () => {
  try {
    const res = await privateApi.get("/users/me");
    return res.data;
  } catch (error: any) {
    signOut();
  }
};

export const register = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  try {
    await publicApi.post("/auth/register", { email, password });
  } catch (error: any) {
    throw error;
  }
};

export const signInWithThirdParty = async (token: string) => {
  try {
    await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/auth/third-party`,
      {},
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
  } catch (error: any) {
    throw error;
  }
};
