import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import {
  FaChartLine,
  FaFileAlt,
} from "react-icons/fa";

const Home = () => {

  const navigate = useNavigate();

  const { user } = useAuth();

  return (

    <div>

      {/* Welcome */}

      <div className="mb-10">

        <h1 className="text-4xl font-bold text-slate-800">

          Welcome back 👋

        </h1>

        <p className="mt-3 text-lg text-gray-500">

          Manage your household expenses from one place.

        </p>

      </div>

      {/* Quick Access */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        <button
          onClick={() => navigate("/dashboard")}
          className="bg-blue-600 text-white rounded-2xl p-10 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
        >

          <FaChartLine className="text-5xl mx-auto mb-6" />

          <h2 className="text-3xl font-bold" >

            Dashboard

          </h2>

          <p className="mt-4 text-lg opacity-90">

            View members and recent expenses

          </p>

        </button>

        <button
          onClick={() => navigate("/reports")}
          className="bg-green-600 text-white rounded-2xl p-10 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
        >

          <FaFileAlt className="text-5xl mx-auto mb-6" />

          <h2 className="text-3xl font-bold">

            Reports

          </h2>

          <p className="mt-4 text-lg opacity-90">

            Analyze expense reports

          </p>

        </button>

      </div>

    </div>

  );

};

export default Home;