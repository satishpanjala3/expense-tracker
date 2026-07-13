import {
  FaTimes,
  FaCheckCircle,
  FaEdit,
} from "react-icons/fa";

const ReviewExpenseModal = ({
  open,
  expense,
  onClose,
  onEdit,
  onConfirm,
  loading,
}) => {

  if (!open) return null;

  const total =
    expense.items?.reduce(
      (sum, item) => sum + Number(item.price || 0),
      0
    ) || 0;

  return (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">

        {/* Header */}

        <div className="flex justify-between items-center px-8 py-5 border-b bg-white">

          <h2 className="text-2xl font-bold">
            Review Expense
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-600"
          >
            <FaTimes size={22} />
          </button>

        </div>

        {/* Scrollable Content */}

        <div className="flex-1 overflow-y-auto">

          {/* Expense Details */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">

            <div>

              <label className="text-gray-500 text-sm">
                Expense Date
              </label>

              <p className="font-semibold text-lg">
                {expense.expenseDate}
              </p>

            </div>

            <div>

              <label className="text-gray-500 text-sm">
                Created On
              </label>

              <p className="font-semibold text-lg">
                {new Date().toLocaleString()}
              </p>

            </div>

            <div>

              <label className="text-gray-500 text-sm">
                Spent By
              </label>

              <p className="font-semibold text-lg">
                {expense.member}
              </p>

            </div>

            <div>

              <label className="text-gray-500 text-sm">
                Category
              </label>

              <p className="font-semibold text-lg">
                {expense.category}
              </p>

            </div>

            <div>

              <label className="text-gray-500 text-sm">
                Status
              </label>

              <div className="mt-2 inline-flex items-center px-4 py-2 rounded-full bg-yellow-100 text-yellow-700 font-semibold">

                Pending

              </div>

            </div>

            <div>

              <label className="text-gray-500 text-sm">
                Expense ID
              </label>

              <p className="font-semibold text-lg">
                EXP-20260709-0001
              </p>

            </div>

          </div>

          {/* Purchased Items */}

          <div className="px-8">

            <h3 className="text-xl font-bold mb-4">

              Purchased Items ({expense.items.length})

            </h3>

            <div className="overflow-hidden border rounded-xl">

              <table className="w-full">

                <thead className="bg-slate-100">

                  <tr>

                    <th className="p-4 text-left">
                      Item
                    </th>

                    <th className="p-4 text-left">
                      Qty
                    </th>

                    <th className="p-4 text-right">
                      Price
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {expense.items.map((item) => (

                    <tr
                      key={item.id}
                      className="border-t"
                    >

                      <td className="p-4">
                        {item.itemName}
                      </td>

                      <td className="p-4">
                        {item.quantity} {item.unit}
                      </td>

                      <td className="p-4 text-right font-semibold">
                        ₹{Number(item.price).toLocaleString()}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* Summary */}

          <div className="grid grid-cols-2 gap-6 px-8 py-8">

            <div>

              <label className="text-gray-500 text-sm">
                Total Items
              </label>

              <p className="text-2xl font-bold">
                {expense.items.length}
              </p>

            </div>

            <div className="text-right">

              <label className="text-gray-500 text-sm">
                Total Amount
              </label>

              <p className="text-3xl font-bold text-blue-600">
                ₹{total.toLocaleString()}
              </p>

            </div>

          </div>

          {/* Remarks */}

          <div className="px-8 pb-8">

            <label className="text-gray-500 text-sm">
              Remarks
            </label>

            <div className="mt-2 bg-slate-100 rounded-lg p-4 min-h-[90px]">

              {expense.remarks || "-"}

            </div>

          </div>

        </div>

        {/* Footer */}

        <div className="flex justify-end gap-4 px-8 py-5 border-t bg-white">

          <button
            onClick={onClose}
            className="px-5 py-3 rounded-lg bg-gray-300 hover:bg-gray-400"
          >

            Cancel

          </button>

          <button
            onClick={onEdit}
            className="px-5 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white flex items-center gap-2"
          >

            <FaEdit />

            Edit

          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className="px-6 py-3 rounded-lg bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white flex items-center gap-2"
          >

            <FaCheckCircle />

            {loading ? "Saving..." : "Confirm & Save"}

          </button>

        </div>

      </div>

    </div>

  );

};

export default ReviewExpenseModal;