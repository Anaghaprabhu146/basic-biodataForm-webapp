import axios from "axios";
import { BASE_URL } from "./baseUrl";

// register
export const registerUser = async (data) => {
  return await axios.post(`${BASE_URL}/registerUser`, data);
};

// login
export const loginUser = async (data) => {
  return await axios.post(`${BASE_URL}/loginUser`, data);
};

// google login
export const googleLoginAPI = async (data) => {
  return await axios.post(`${BASE_URL}/googleLogin`, data);
};

// add biodata
export const addBiodata = async (data, token) => {
  return await axios.post(`${BASE_URL}/addBiodata`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getBiodata = async (token) => {

  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }

  return await axios.get(`${BASE_URL}/getBiodata`, config)

}