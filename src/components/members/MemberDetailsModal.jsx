import {
  FaTimes,
  FaUserCircle,
  FaEdit,
} from "react-icons/fa";

const MemberDetailsModal = ({
  open,
  member,
  isAdmin,
  onClose,
  onEdit,
}) => {

  if (!open || !member) return null;

  return (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-5">

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">

        {/* Header */}

        <div className="flex justify-between items-center border-b px-8 py-5">

          <h2 className="text-2xl font-bold">

            Member Details

          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-600"
          >
            <FaTimes size={22} />
          </button>

        </div>

        {/* Body */}

        <div className="p-8">

          <div className="flex justify-center mb-8">

            <div className="bg-blue-100 rounded-full p-6">

              <FaUserCircle
                size={80}
                className="text-blue-600"
              />

            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>

              <label className="text-gray-500 text-sm">

                Full Name

              </label>

              <p className="font-semibold text-lg">

                {member.fullName}

              </p>

            </div>

            <div>

              <label className="text-gray-500 text-sm">

                Email

              </label>

              <p className="font-semibold text-lg">

                {member.email}

              </p>

            </div>

            <div>

              <label className="text-gray-500 text-sm">

                Phone

              </label>

              <p className="font-semibold text-lg">

                {member.phone}

              </p>

            </div>

            <div>

              <label className="block text-sm text-gray-500 mb-2">

                Role

              </label>

              <span
                className={`inline-flex px-4 py-1.5 rounded-full text-sm font-semibold text-white ${
                  member.role === "ADMIN"
                    ? "bg-purple-600"
                    : "bg-blue-600"
                }`}
              >

                {member.role}

              </span>

            </div>

<div>

  <label className="block text-sm text-gray-500 mb-2">

    Status

  </label>

  <span className="inline-flex px-4 py-1.5 rounded-full text-sm font-semibold bg-green-600 text-white">

    {member.status}

  </span>

</div>

            <div>

              <label className="text-gray-500 text-sm">

                Room Name

              </label>

              <p className="font-semibold text-lg">

                {member.roomName}

              </p>

            </div>

            <div>

              <label className="text-gray-500 text-sm">

                Joined On

              </label>

              <p className="font-semibold text-lg">

                10 Jul 2026

              </p>

            </div>

            <div>

              <label className="text-gray-500 text-sm">

                Created By

              </label>

              <p className="font-semibold text-lg">

                Satish

              </p>

            </div>

          </div>

        </div>

        {/* Footer */}

        <div className="border-t px-8 py-5 flex justify-end gap-4">

          <button
            onClick={onClose}
            className="px-5 py-3 rounded-lg bg-gray-300 hover:bg-gray-400"
          >

            Close

          </button>

          {isAdmin && (

            <button
              onClick={onEdit}
              className="px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
            >

              <FaEdit />

              Edit Member

            </button>

          )}

        </div>

      </div>

    </div>

  );

};

export default MemberDetailsModal;