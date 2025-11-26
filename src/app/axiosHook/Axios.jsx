import axios from "axios";

const baseURLs = "https://backendknowlo-n4xy.onrender.com";
const Axios = axios.create({
  baseURL: baseURLs,
});

// Attach token from localStorage
Axios.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = user?.token;
      console.log("Token:", token);

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default Axios;
