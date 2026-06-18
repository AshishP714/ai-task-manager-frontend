import { useState } from "react";
import { generateTaskWithAI } from "../api/taskApi";

const TaskForm = ({ initialData, onSubmit, buttonText }) => {
  const [taskData, setTaskData] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    priority: initialData?.priority || "LOW",
    dueDate: initialData?.dueDate || "",
    status: initialData?.status || "TODO",
    estimatedTime: initialData?.estimatedTime || "",
  });

  const [error, setError] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  const handleChange = (e) => {
    setTaskData({
      ...taskData,
      [e.target.name]: e.target.value,
    });
  };

  const handleGenerateAI = async () => {
    if (!taskData.title) {
      setError("Please enter task title first");
      return;
    }

    try {
      setAiLoading(true);
      setError("");

      const response = await generateTaskWithAI(taskData.title);

      setTaskData({
        ...taskData,
        description: response.data.description || taskData.description,
        priority: response.data.priority || taskData.priority,
        estimatedTime:
          response.data.estimatedTime || response.data.estimatedEffort || "",
      });
    } catch (error) {
      setError("AI service failed. Please enter details manually.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!taskData.title || !taskData.description || !taskData.dueDate) {
      setError("Title, description and due date are required");
      return;
    }

    setError("");
    onSubmit(taskData);
  };

  return (
    <div className="max-w-2xl bg-white p-6 rounded-2xl shadow mt-6">
      {error && (
        <p className="bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-sm">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Task Title
          </label>

          <div className="flex flex-col md:flex-row gap-3 mt-1">
            <input
              type="text"
              name="title"
              placeholder="Example: Prepare client presentation"
              value={taskData.title}
              onChange={handleChange}
              className="flex-1 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="button"
              onClick={handleGenerateAI}
              disabled={aiLoading}
              className="bg-purple-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-purple-700 disabled:bg-purple-300"
            >
              {aiLoading ? "Generating..." : "Generate AI"}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>

          <textarea
            name="description"
            placeholder="AI generated or manual description"
            value={taskData.description}
            onChange={handleChange}
            rows="4"
            className="w-full mt-1 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Priority
            </label>

            <select
              name="priority"
              value={taskData.priority}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-3 border rounded-lg outline-none"
            >
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Due Date
            </label>

            <input
              type="date"
              name="dueDate"
              value={taskData.dueDate}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-3 border rounded-lg outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Status
            </label>

            <select
              name="status"
              value={taskData.status}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-3 border rounded-lg outline-none"
            >
              <option value="TODO">TODO</option>
              <option value="IN_PROGRESS">IN_PROGRESS</option>
              <option value="DONE">DONE</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Estimated Completion Effort
          </label>

          <input
            type="text"
            name="estimatedTime"
            placeholder="Example: 4 hours"
            value={taskData.estimatedTime}
            onChange={handleChange}
            className="w-full mt-1 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
          {buttonText}
        </button>
      </form>
    </div>
  );
};

export default TaskForm;