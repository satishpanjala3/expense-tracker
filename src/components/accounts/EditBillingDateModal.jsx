import { useEffect, useState } from "react";

const EditBillingDateModal = ({
  open,
  onClose,
  billingStartDay,
  onSave,
}) => {

  const [billingDate, setBillingDate] = useState("");

  useEffect(() => {

    if (billingStartDay) {

      const today = new Date();

      const date = new Date(
        today.getFullYear(),
        today.getMonth(),
        billingStartDay
      );

      setBillingDate(
        date.toISOString().split("T")[0]
      );

    }

  }, [billingStartDay]);

  if (!open) {
    return null;
  }

  const handleSave = () => {

    onSave({
      billingStartDay: new Date(billingDate).getDate(),
    });

  };

  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl shadow-xl w-[450px]">

        <div className="border-b p-5">

          <h2 className="text-2xl font-bold">

            Edit Billing Start Day

          </h2>

        </div>

        <div className="p-6">

          <label className="block mb-2 font-medium">

            Billing Start Date

          </label>

          <input
            type="date"
            value={billingDate}
            onChange={(e) =>
              setBillingDate(e.target.value)
            }
            className="w-full border rounded-lg p-3"
          />

          <p className="text-sm text-gray-500 mt-3">
            This date determines the monthly billing cycle.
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

export default EditBillingDateModal;