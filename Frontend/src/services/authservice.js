import { REGISTER, LOGIN, GET_ME } from "../constant/apiEndpoints";
import Service from "./lib/service"

export const register = async (userData) => {
  try {
    const response = await Service.post(REGISTER, userData);
    return response;
  } catch (error) {
    console.error("Register api error", error);
    throw error;
  }
};

export const login = async (payload) => {
  try {
    const response = await Service.post(LOGIN, payload);
    return response;
  } catch (error) {
    console.error("Login api error", error);
    throw error;
  }
};

export const getMe = async () => {
  try {
    const response = await Service.get(GET_ME);
    return response;
  } catch (error) {
    console.error("Get Me api error", error);
    throw error;
  }
};

