import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const jobsAPI = {
  create: (data) => api.post("/jobs/", data),
  list: () => api.get("/jobs/"),
};

export const candidatesAPI = {
  upload: (formData) =>
    api.post("/candidates/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  list: () => api.get("/candidates/"),
  get: (id) => api.get(`/candidates/${id}`),
};

export const adminAPI = {
  getSettings: () => api.get("/admin/settings"),
  saveSettings: (data) => api.post("/admin/settings", data),
};

export default api;
