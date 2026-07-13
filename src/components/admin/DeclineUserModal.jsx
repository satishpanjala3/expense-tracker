import { useState, useEffect } from "react";
import { FaTimes, FaBan } from "react-icons/fa";

const DeclineUserModal = ({
  open,
  user,
  onClose,
  onDecline,
}) => {

  const [reason, setReason] = useState("");

  useEffect(() => {
    if (open) {
      setReason("");
    }
  }, [open]);

  if (!open) return null;

  return (

    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">

        {/* Header */}

        <div className="flex justify-between items-center p-5 border-b">

          <h2 className="text-xl font-bold">
            Decline User
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-600"
          >
            <FaTimes size={20}/>
          </button>

        </div>

        {/* Body */}

        <div className="p-6 space-y-4">

          <p className="text-gray-700">

            Are you sure you want to decline

            <span className="font-bold">
              {" "} {user?.name}
            </span>

            ?

          </p>

          <p className="text-sm text-gray-500">

            You may optionally provide a reason
            for declining this request.

          </p>

          <div>

            <label className="block text-sm text-gray-600 mb-2">
              Reason
            </label>

            <textarea
              rows={4}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Enter reason (optional)"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-400"
            />

          </div>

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
            onClick={() =>
              onDecline(user, reason)
            }
            className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white flex items-center gap-2"
          >

            <FaBan />

            Decline

          </button>

        </div>

      </div>

    </div>

  );

};

export default DeclineUserModal;