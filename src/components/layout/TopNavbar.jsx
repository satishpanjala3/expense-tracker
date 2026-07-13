import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const TopNavbar = () => {

  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const handleUserClick = () => {

    if (user?.role === "ADMIN") {

      navigate("/admin");

    } else {

      navigate("/profile");

    }

  };

  return (

    <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">

      {/* Logo */}

      <h1
        onClick={() => navigate("/")}
        className="text-2xl font-bold text-blue-600 cursor-pointer"
      >
        Expense Tracker
      </h1>

      {/* User */}

      <div className="flex items-center gap-5">

        <div
          onClick={handleUserClick}
          className="cursor-pointer text-right group"
        >

          <h3 className="font-semibold text-slate-800 group-hover:text-blue-600 transition">

            {user?.name}

          </h3>

          <p className="text-sm text-gray-500 group-hover:text-blue-600 transition">

            {user?.role}

          </p>

        </div>

        <button
          onClick={() => {logout();
          navigate("/login");}}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
        >
          Logout
        </button>

      </div>

    </header>

  );

};

export default TopNavbar;