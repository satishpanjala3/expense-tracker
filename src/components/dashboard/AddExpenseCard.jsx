import { FaPlusCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AddExpenseCard = () => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate("/expenses/add")}
      className="bg-white border-2 border-dashed border-blue-400 rounded-xl shadow-md p-8 cursor-pointer hover:bg-blue-50 hover:shadow-xl transition duration-300"
    >
      <div className="flex flex-col items-center text-center">

        <FaPlusCircle
          size={55}
          className="text-blue-600 mb-4"
        />

        <h2 className="text-2xl font-bold text-slate-800">
          Add New Expense
        </h2>

        <p className="text-gray-500 mt-3">
          Record groceries, electricity, internet,
          milk, rent and other shared expenses.
        </p>

        <p className="text-blue-600 font-semibold mt-4">
          Click to create a new expense
        </p>

      </div>
    </div>
  );
};

export default AddExpenseCard;