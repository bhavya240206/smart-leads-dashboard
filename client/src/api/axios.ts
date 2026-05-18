import axios from "axios";

const API = axios.create({
  baseURL: "https://backend-1-g5ft.onrender.com/api",
});

API.interceptors.request.use((req) => {

  const userInfo =
    localStorage.getItem("userInfo");

  if (userInfo) {

    const token =
      JSON.parse(userInfo).token;

    req.headers.Authorization =
      `Bearer ${token}`;
  }

  return req;
});

export default API;