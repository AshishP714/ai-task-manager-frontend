import axiosInstance from "./axiosConfig";

export const getAllTasks = () => {
  return axiosInstance.get("/tasks");
};

export const createTask = (taskData) => {
  return axiosInstance.post("/tasks", taskData);
};

export const updateTask = (id, taskData) => {
  return axiosInstance.put(`/tasks/${id}`, taskData);
};

export const deleteTask = (id) => {
  return axiosInstance.delete(`/tasks/${id}`);
};

export const updateTaskStatus = (id, status) => {
  return axiosInstance.patch(`/tasks/${id}/status`, { status });
};

export const generateTaskWithAI = (title) => {
  return axiosInstance.post("/ai/generate-task", { title });
};