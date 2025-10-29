import axios from "axios";
import toast from "react-hot-toast";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    toast.error(error.response?.data?.message || "Something went wrong");
    return Promise.reject(error);
  }
);

export const authService = {
  login: async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    return data;
  },
  register: async (userData) => {
    const { data } = await api.post("/auth/register", userData);
    return data;
  },
  verifyToken: async (token) => {
    const { data } = await api.get("/auth/verify", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  },
};

export const timetableService = {
  getAll: async () => {
    const { data } = await api.get("/timetables");
    return data;
  },
  getById: async (id) => {
    const { data } = await api.get(`/timetables/${id}`);
    return data;
  },
  create: async (timetableData) => {
    const { data } = await api.post("/timetables", timetableData);
    return data;
  },
  update: async (id, timetableData) => {
    const { data } = await api.put(`/timetables/${id}`, timetableData);
    return data;
  },
  delete: async (id) => {
    const { data } = await api.delete(`/timetables/${id}`);
    return data;
  },
  generate: async (params) => {
    const { data } = await api.post("/timetables/generate", params);
    return data;
  },
};

export const classService = {
  getAll: async () => {
    const { data } = await api.get("/classes");
    return data;
  },
  create: async (classData) => {
    const { data } = await api.post("/classes", classData);
    return data;
  },
  update: async (id, classData) => {
    const { data } = await api.put(`/classes/${id}`, classData);
    return data;
  },
  delete: async (id) => {
    const { data } = await api.delete(`/classes/${id}`);
    return data;
  },
};

export const subjectService = {
  getAll: async () => {
    const { data } = await api.get("/subjects");
    return data;
  },
  create: async (subjectData) => {
    const { data } = await api.post("/subjects", subjectData);
    return data;
  },
  update: async (id, subjectData) => {
    const { data } = await api.put(`/subjects/${id}`, subjectData);
    return data;
  },
  delete: async (id) => {
    const { data } = await api.delete(`/subjects/${id}`);
    return data;
  },
};

export const teacherService = {
  getAll: async () => {
    const { data } = await api.get("/teachers");
    return data;
  },
  create: async (teacherData) => {
    const { data } = await api.post("/teachers", teacherData);
    return data;
  },
  update: async (id, teacherData) => {
    const { data } = await api.put(`/teachers/${id}`, teacherData);
    return data;
  },
  delete: async (id) => {
    const { data } = await api.delete(`/teachers/${id}`);
    return data;
  },
};

export const roomService = {
  getAll: async () => {
    const { data } = await api.get("/rooms");
    return data;
  },
  create: async (roomData) => {
    const { data } = await api.post("/rooms", roomData);
    return data;
  },
  update: async (id, roomData) => {
    const { data } = await api.put(`/rooms/${id}`, roomData);
    return data;
  },
  delete: async (id) => {
    const { data } = await api.delete(`/rooms/${id}`);
    return data;
  },
};

export default api;
