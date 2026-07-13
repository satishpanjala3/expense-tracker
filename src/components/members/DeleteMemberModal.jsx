import {
  FaTrash,
  FaTimes,
} from "react-icons/fa";

const DeleteMemberModal = ({
  open,
  member,
  onClose,
  onConfirm,
}) => {

  if (!open) return null;

  return (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-5">

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">

        {/* Header */}

        <div className="flex justify-between items-center border-b px-6 py-4">

          <h2 className="text-xl font-bold">

            Delete Member

          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-600"
          >

            <FaTimes size={20} />

          </button>

        </div>

        {/* Body */}

        <div className="px-6 py-8 text-center">

          <div className="mx-auto w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mb-5">

            <FaTrash
              size={28}
              className="text-red-600"
            />

          </div>

          <h3 className="text-xl font-semibold">

            Delete Member?

          </h3>

          <p className="text-gray-500 mt-3">

            Are you sure you want to delete

          </p>

          <p className="font-bold text-lg mt-2">

            {member?.fullName}

          </p>

          <p className="text-gray-500 mt-4">

            This action cannot be undone.

          </p>

        </div>

        {/* Footer */}

        <div className="border-t px-6 py-4 flex justify-end gap-4">

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
          >

            Cancel

          </button>

          <button
            onClick={onConfirm}
            className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white flex items-center gap-2"
          >

            <FaTrash />

            Delete

          </button>

        </div>

      </div>

    </div>

  );

};

export default DeleteMemberModal;