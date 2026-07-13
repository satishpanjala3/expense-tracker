import { FaCheckCircle, FaTimes } from "react-icons/fa";

const ApproveUserModal = ({
  open,
  user,
  onClose,
  onApprove,
}) => {

  if (!open) return null;

  return (

    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">

        {/* Header */}

        <div className="flex justify-between items-center p-5 border-b">

          <h2 className="text-xl font-bold">

            Approve User

          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-600"
          >
            <FaTimes size={20}/>
          </button>

        </div>

        {/* Body */}

        <div className="p-6">

          <p className="text-gray-700">

            Are you sure you want to approve

            <span className="font-bold">

              {" "} {user?.name}

            </span>

            ?

          </p>

          <p className="text-sm text-gray-500 mt-3">

            Once approved, the user will become an active member
            and can login to the application.

          </p>

        </div>

        {/* Footer */}

        <div className="flex justify-end gap-3 p-5 border-t">

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
          >

            Cancel

          </button>

          <button
            onClick={() => onApprove(user)}
            className="px-5 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
          >

            <FaCheckCircle/>

            Approve

          </button>

        </div>

      </div>

    </div>

  );

};

export default ApproveUserModal;