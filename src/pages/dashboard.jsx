import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import {
  getAllTasks,
  deleteTask,
  updateTaskStatus,
} from "../api/taskApi";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");

  const fetchTasks = async () => {
    try {
      const response = await getAllTasks();
      setTasks(response.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTask(id);
      setTasks(tasks.filter((task) => task.id !== id));
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete task");
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateTaskStatus(id, status);

      setTasks(
        tasks.map((task) =>
          task.id === id ? { ...task, status } : task
        )
      );
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update status");
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "ALL" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const todoCount = tasks.filter((task) => task.status === "TODO").length;
  const progressCount = tasks.filter(
    (task) => task.status === "IN_PROGRESS"
  ).length;
  const doneCount = tasks.filter((task) => task.status === "DONE").length;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              My Tasks
            </h1>

            <p className="text-gray-600 mt-2">
              View, update and manage all your tasks.
            </p>
          </div>

          <p className="bg-white px-4 py-2 rounded-lg shadow text-sm">
            Total Tasks: <span className="font-bold">{tasks.length}</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white p-5 rounded-2xl shadow">
            <p className="text-gray-500 text-sm">TODO</p>
            <h2 className="text-3xl font-bold text-slate-800">
              {todoCount}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow">
            <p className="text-gray-500 text-sm">IN PROGRESS</p>
            <h2 className="text-3xl font-bold text-slate-800">
              {progressCount}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow">
            <p className="text-gray-500 text-sm">DONE</p>
            <h2 className="text-3xl font-bold text-slate-800">
              {doneCount}
            </h2>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow mt-6 grid md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Search by title or description"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border px-4 py-3 rounded-lg outline-none"
          >
            <option value="ALL">All Status</option>
            <option value="TODO">TODO</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="DONE">DONE</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="border px-4 py-3 rounded-lg outline-none"
          >
            <option value="ALL">All Priority</option>
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>
        </div>

        {loading ? (
          <p className="mt-8 text-gray-600">Loading tasks...</p>
        ) : filteredTasks.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-8 mt-8 text-center">
            <h2 className="text-xl font-bold text-slate-800">
              No tasks found
            </h2>

            <p className="text-gray-600 mt-2">
              Try changing search or filter options.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;