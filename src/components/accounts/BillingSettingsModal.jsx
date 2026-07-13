import { useEffect, useState } from "react";
import {
  successToast,
  errorToast,
  warningToast,
  infoToast,
} from "../../utils/toast";

const BillingSettingsModal = ({
  open,
  onClose,
  settings,
  onSave,
}) => {

  const [billingDate, setBillingDate] = useState("");

  const [monthlyShareAmount, setMonthlyShareAmount] = useState("");

  useEffect(() => {

    if (!settings) return;

    const today = new Date();

    const billingDay = settings.billingStartDay || 1;

    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      billingDay
    );

    setBillingDate(
      date.toISOString().split("T")[0]
    );

    setMonthlyShareAmount(
      settings.monthlyShareAmount ?? ""
    );

  }, [settings]);

  if (!open) {
    return null;
  }

  const handleSave = () => {

    if (!billingDate) {

      infoToast("Please select Billing Start Date.");

      return;

    }

    if (
      monthlyShareAmount === "" ||
      Number(monthlyShareAmount) <= 0
    ) {

      warningToast (
        "Monthly Share Amount must be greater than zero."
      );

      return;

    }

    onSave({

      billingStartDay: new Date(
        billingDate
      ).getDate(),

      monthlyShareAmount: Number(
        monthlyShareAmount
      ),

    });

  };

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">

        {/* Header */}

        <div className="border-b px-6 py-4">

          <h2 className="text-2xl font-bold">

            Billing Settings

          </h2>

          <p className="text-sm text-gray-500 mt-1">

            Configure monthly billing cycle and share amount.

          </p>

        </div>

        {/* Body */}

        <div className="p-6 space-y-6">

          {/* Billing Date */}

          <div>

            <label className="block text-sm font-semibold mb-2">

              Billing Start Date

            </label>

            <input
              type="date"
              value={billingDate}
              onChange={(e) =>
                setBillingDate(e.target.value)
              }
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <p className="text-xs text-gray-500 mt-2">

              Billing repeats every month on the selected day.

            </p>

          </div>

          {/* Monthly Share */}

          <div>

            <label className="block text-sm font-semibold mb-2">

              Monthly Share Amount (₹)

            </label>

            <input
              type="number"
              min="1"
              step="1"
              value={monthlyShareAmount}
              onChange={(e) =>
                setMonthlyShareAmount(
                  e.target.value
                )
              }
              placeholder="Enter monthly share"
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

        </div>

        {/* Footer */}

        <div className="border-t px-6 py-4 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 transition"
          >

            Cancel

          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition"
          >

            Save Settings

          </button>

        </div>

      </div>

    </div>

  );

};

export default BillingSettingsModal;