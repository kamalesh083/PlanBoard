import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 5000, // 5 seconds timeout
});

export default instance;
