import axios from "axios";

const request = axios.create({
  baseURL: "http://localhost:3000/api",
  timeout: 5000,
});

request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("user_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

request.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (
      error.response &&
      (error.response.status === 401 || error.response.status === 403)
    ) {
      console.error("登录失效，重新登录");
      localStorage.removeItem("user_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export default request;