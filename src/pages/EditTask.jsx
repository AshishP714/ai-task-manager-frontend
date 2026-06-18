import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import { getAllTasks, updateTask } from "../api/taskApi";

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTaskById = async () => {
    try {
      const response = await getAllTasks();

      const selectedTask = response.data.find(
        (task) => task.id === Number(id)
      );

      setTask(selectedTask);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to fetch task");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTaskById();
  }, [id]);

  const handleUpdateTask = async (taskData) => {
    try {
      await updateTask(id, taskData);

      alert("Task updated successfully");
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update task");
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <p className="p-6">Loading task...</p>
      </>
    );
  }

  if (!task) {
    return (
      <>
        <Navbar />
        <p className="p-6 text-red-600">Task not found</p>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 p-6">
        <h1 className="text-3xl font-bold text-slate-800">
          Edit Task
        </h1>

        <p className="text-gray-600 mt-2">
          Update your task details.
        </p>

        <TaskForm
          initialData={task}
          onSubmit={handleUpdateTask}
          buttonText="Update Task"
        />
      </div>
    </>
  );
};

export default EditTask;