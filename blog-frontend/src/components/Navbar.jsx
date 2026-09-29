// src/components/Navbar.jsx
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900/90 backdrop-blur-md shadow-lg p-4 flex justify-between items-center sticky top-0 z-50">
      <h1
        className="text-2xl font-bold text-white tracking-wide cursor-pointer hover:text-blue-400 transition duration-300"
        onClick={() => navigate("/blogs")}
      >
        My Blog App
      </h1>
      <div className="space-x-6">
        <button
          className="text-gray-300 font-medium hover:text-blue-400 transition duration-300"
          onClick={() => navigate("/blogs")}
        >
          Home
        </button>
        <button
          className="text-gray-300 font-medium hover:text-blue-400 transition duration-300"
          onClick={() => navigate("/my-blogs")}
        >
          My Blogs
        </button>
        <button
          className="text-gray-300 font-medium hover:text-blue-400 transition duration-300"
          onClick={() => navigate("/dashboard")}
        >
          Dashboard
        </button>
        <button
          className="text-gray-300 font-medium hover:text-red-400 transition duration-300"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;