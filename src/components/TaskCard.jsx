import { Link } from "react-router-dom";

const TaskCard = ({ task, onDelete, onStatusChange }) => {
  const getPriorityColor = (priority) => {
    if (priority === "HIGH") return "bg-red-100 text-red-700";
    if (priority === "MEDIUM") return "bg-yellow-100 text-yellow-700";
    return "bg-green-100 text-green-700";
  };

  const getStatusColor = (status) => {
    if (status === "DONE") return "bg-green-100 text-green-700";
    if (status === "IN_PROGRESS") return "bg-blue-100 text-blue-700";
    return "bg-gray-100 text-gray-700";
  };

  return (
    <div className="bg-white rounded-2xl shadow p-5 border">
      <div className="flex justify-between items-start gap-3">
        <h2 className="text-xl font-bold text-slate-800">
          {task.title}
        </h2>

        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityColor(task.priority)}`}>
          {task.priority}
        </span>
      </div>

      <p className="text-gray-600 mt-3">
        {task.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(task.status)}`}>
          {task.status}
        </span>

        <span className="px-3 py-1 rounded-full text-xs bg-purple-100 text-purple-700">
          Due: {task.dueDate}
        </span>
      </div>

      <div className="mt-4">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className="w-full border px-3 py-2 rounded-lg outline-none"
        >
          <option value="TODO">TODO</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="DONE">DONE</option>
        </select>
      </div>

      <div className="flex gap-3 mt-5">
        <Link
          to={`/edit-task/${task.id}`}
          className="flex-1 text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(task.id)}
          className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;