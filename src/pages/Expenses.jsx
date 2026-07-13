import { useNavigate } from "react-router-dom";
import {
  FaListAlt,
  FaCalendarAlt,
  FaPlusCircle,
} from "react-icons/fa";

const Expenses = () => {

  const navigate = useNavigate();

  return (

    <div className="space-y-8">

      <div>

        <h1 className="text-3xl font-bold text-slate-800">
          Expenses
        </h1>

        <p className="text-gray-500 mt-2">
          Manage room expenses.
        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Total Expenses */}

        <div
          onClick={() => navigate("/expenses/total")}
          className="bg-blue-600 text-white rounded-xl p-8 shadow-lg cursor-pointer hover:scale-105 transition"
        >
          <FaListAlt size={40} />

          <h2 className="text-2xl font-bold mt-5">
            Total Expenses
          </h2>

          <p className="mt-2 opacity-90">
            View all expense history.
          </p>
        </div>

        {/* Current Month */}

        <div
          onClick={() => navigate("/expenses/current-month")}
          className="bg-green-600 text-white rounded-xl p-8 shadow-lg cursor-pointer hover:scale-105 transition"
        >
          <FaCalendarAlt size={40} />

          <h2 className="text-2xl font-bold mt-5">
            Current Month
          </h2>

          <p className="mt-2 opacity-90">
            View current billing cycle.
          </p>
        </div>

        {/* Add Expense */}

        <div
          onClick={() => navigate("/expenses/add")}
          className="bg-purple-600 text-white rounded-xl p-8 shadow-lg cursor-pointer hover:scale-105 transition"
        >
          <FaPlusCircle size={40} />

          <h2 className="text-2xl font-bold mt-5">
            Add Expense
          </h2>

          <p className="mt-2 opacity-90">
            Create a new expense.
          </p>
        </div>

      </div>

    </div>

  );

};

export default Expenses;