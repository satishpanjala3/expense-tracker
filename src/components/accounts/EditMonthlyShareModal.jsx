import { useEffect, useState } from "react";

const EditMonthlyShareModal = ({
  open,
  monthlyShareAmount,
  onClose,
  onSave,
}) => {

  const [amount, setAmount] = useState(0);

  useEffect(() => {

    if (monthlyShareAmount != null) {

      setAmount(Number(monthlyShareAmount));

    }

  }, [monthlyShareAmount]);

  if (!open) {
    return null;
  }

  const handleSave = () => {

    onSave({
      monthlyShareAmount: amount,
    });

  };

  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl shadow-xl w-[450px]">

        <div className="border-b p-5">

          <h2 className="text-2xl font-bold">

            Edit Monthly Share

          </h2>

        </div>

        <div className="p-6">

          <label className="block mb-2 font-medium">

            Monthly Share Amount

          </label>

          <input
            type="number"
            min="0"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full border rounded-lg p-3"
          />

          <p className="text-sm text-gray-500 mt-3">

            Updating this amount will automatically recalculate the
            due amount for members who have not fully paid.

          </p>

        </div>

        <div className="border-t p-5 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
          >
            Save
          </button>

        </div>

      </div>

    </div>

  );

};

export default EditMonthlyShareModal;