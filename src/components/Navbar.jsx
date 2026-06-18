import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="bg-slate-900 text-white px-4 md:px-8 py-4 shadow">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-2xl font-bold">
          AI Task Manager
        </h1>

        <div className="flex flex-wrap gap-3 items-center">
          <Link
            to="/dashboard"
            className="bg-slate-800 px-4 py-2 rounded-lg hover:bg-slate-700"
          >
            Dashboard
          </Link>

          <Link
            to="/create-task"
            className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Create Task
          </Link>

          <button
            onClick={handleLogout}
            className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;