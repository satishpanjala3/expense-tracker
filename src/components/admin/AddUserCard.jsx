import { FaUserPlus } from "react-icons/fa";

const AddUserCard = ({ onClick }) => {

  return (

    <div
      onClick={onClick}
      className="bg-white rounded-2xl shadow-md p-8 cursor-pointer hover:shadow-xl hover:scale-[1.01] transition-all duration-300 border border-slate-200"
    >

      <div className="flex items-start gap-5">

        <div className="bg-blue-100 p-5 rounded-full">

          <FaUserPlus
            size={30}
            className="text-blue-600"
          />

        </div>

        <div>

          <h2 className="text-2xl font-bold text-slate-800">

            Add New User

          </h2>

          <p className="text-gray-500 mt-2">

            Create a new member or administrator for your expense tracker.

          </p>

          <p className="text-sm text-gray-400 mt-4">

            Click anywhere on this card to continue.

          </p>

        </div>

      </div>

    </div>

  );

};

export default AddUserCard;