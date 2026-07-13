import { useEffect, useState } from "react";
import {
  successToast,
  errorToast,
  warningToast,
  infoToast,
} from "../../utils/toast";

const UpdateMonthlyShareModal = ({
  open,
  onClose,
  selectedMember,
  onUpdate,
}) => {

  const [receivedAmount, setReceivedAmount] = useState("");

  useEffect(() => {

    if (open) {

      setReceivedAmount("");

    }

  }, [open]);

  if (!open || !selectedMember) {

    return null;

  }

  const handleUpdate = () => {

    const amount = Number(receivedAmount);

    if (!amount || amount <= 0) {

      warningToast ("Please enter a valid amount.");

      return;

    }

    if (amount > selectedMember.dueAmount) {

      warningToast (
        `Amount cannot exceed Due Amount (₹${selectedMember.dueAmount}).`
      );

      return;

    }

    onUpdate(selectedMember.id, amount);

  };

  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 px-4">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">

        {/* Header */}

        <div className="border-b px-6 py-4">

          <h2 className="text-2xl font-bold">

            Update Monthly Share

          </h2>

        </div>

        {/* Body */}

        <div className="p-6 space-y-5">

          <div>

            <label className="text-sm font-medium text-gray-500">

              Member

            </label>

            <div className="mt-1 text-lg font-semibold">

              {selectedMember.memberName}

            </div>

          </div>

          <div className="grid grid-cols-3 gap-4">

            <div className="bg-blue-50 rounded-lg p-3">

              <p className="text-xs text-gray-500">

                Share

              </p>

              <h3 className="font-bold text-blue-700">

                ₹{selectedMember.monthlyShare}

              </h3>

            </div>

            <div className="bg-green-50 rounded-lg p-3">

              <p className="text-xs text-gray-500">

                Paid

              </p>

              <h3 className="font-bold text-green-700">

                ₹{selectedMember.paidAmount}

              </h3>

            </div>

            <div className="bg-red-50 rounded-lg p-3">

              <p className="text-xs text-gray-500">

                Due

              </p>

              <h3 className="font-bold text-red-700">

                ₹{selectedMember.dueAmount}

              </h3>

            </div>

          </div>

          <div>

            <label className="block mb-2 font-medium">

              Received Amount

            </label>

            <input
              type="number"
              min="1"
              max={selectedMember.dueAmount}
              value={receivedAmount}
              onChange={(e) =>
                setReceivedAmount(e.target.value)
              }
              placeholder="Enter received amount"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

          </div>

        </div>

        {/* Footer */}

        <div className="border-t px-6 py-4 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
          >

            Cancel

          </button>

          <button
            onClick={handleUpdate}
            className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
          >

            Update

          </button>

        </div>

      </div>

    </div>

  );

};

export default UpdateMonthlyShareModal;