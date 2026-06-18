import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import { createTask } from "../api/taskApi";

const CreateTask = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleCreateTask = async (taskData) => {
    try {
      setLoading(true);

      await createTask(taskData);

      alert("Task created successfully");
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 p-6">
        <h1 className="text-3xl font-bold text-slate-800">
          Create New Task
        </h1>

        <p className="text-gray-600 mt-2">
          Add task details and track your work.
        </p>

        <TaskForm
          onSubmit={handleCreateTask}
          buttonText={loading ? "Creating..." : "Create Task"}
        />
      </div>
    </>
  );
};

export default CreateTask;