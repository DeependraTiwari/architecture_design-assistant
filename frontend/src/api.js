import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:8000" });

export const register = (email, password) => API.post("/register/", { email, password });
export const login = (email, password) => API.post("/login/", { email, password });
export const createProject = (name, sketch_data) => API.post("/project/", { name, sketch_data });
