import axios from "axios";

const api = axios.create({
  baseURL: "https://zeaustin.pythonanywhere.com/api",
});

export default api;