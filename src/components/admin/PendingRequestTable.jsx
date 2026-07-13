import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  getPendingExpenses,
  approveExpense,
  rejectExpense,
} from "../../api/expenseApprovalApi";
import {
  FaCheck,
  FaTimes,
  FaSearch,
} from "react-icons/fa";
import {
  successToast,
  errorToast,
  warningToast,
  infoToast,
} from "../../utils/toast";

import ItemsModal from "../expenses/ItemsModal";
import ConfirmActionModal from "../common/ConfirmActionModal";

const PendingRequestTable = () => {

  const [search, setSearch] = useState("");

  const [requests, setRequests] = useState([]);

  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);

  const [selectedItems, setSelectedItems] = useState([]);

  const [confirmOpen, setConfirmOpen] = useState(false);

  const [selectedExpenseId, setSelectedExpenseId] = useState(null);

  const [actionType, setActionType] = useState("");

  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    loadPendingExpenses();
  }, []);

  const loadPendingExpenses = async () => {

    try {

      const data = await getPendingExpenses();

      setRequests(data);

    } catch (error) {

      console.error(error);

      errorToast ("Failed to load pending expenses.");

    } finally {

      setLoading(false);

    }

  };

  const filteredRequests = useMemo(() => {

    return requests.filter((request) =>

      request.userName
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      request.category
        .toLowerCase()
        .includes(search.toLowerCase())

    );

  }, [requests, search]);

  const approveRequest = async (id) => {

    setSelectedExpenseId(id);
    setActionType("APPROVE");
    setConfirmOpen(true);
    return;

    try {

      await approveExpense(id);

      setRequests((prev) =>
        prev.filter((expense) => expense.id !== id)
      );

      successToast ("Expense approved successfully.");

    } catch (error) {

      console.error(error);

      errorToast ("Failed to approve expense.");

    }

  };

  const declineRequest = async (id) => {

    setSelectedExpenseId(id);
    setActionType("REJECT");
    setConfirmOpen(true);
    return;

    try {

      await rejectExpense(id);

      setRequests((prev) =>
        prev.filter((expense) => expense.id !== id)
      );

      infoToast ("Expense rejected.");

    } catch (error) {

      console.error(error);

      errorToast ("Failed to reject expense.");

    }

  };
  const confirmAction = async () => {

    setActionLoading(true);

    try {

      if (actionType === "APPROVE") {

        await approveExpense(selectedExpenseId);

        successToast ("Expense approved successfully.");

      } else {

        await rejectExpense(selectedExpenseId);

        successToast ("Expense rejected successfully.");

      }

      setRequests(prev =>
        prev.filter(item => item.id !== selectedExpenseId)
      );

      setConfirmOpen(false);

    } catch (error) {

      console.error(error);

      errorToast ("Operation failed.");

    } finally {

      setActionLoading(false);

    }

  };

  if (loading) {

    return (

      <div className="text-center py-10">

        Loading Pending Expenses...

      </div>

    );

  }

  return (

    <div className="space-y-6">

      {/* Search */}

      <div className="relative max-w-md">

        <FaSearch className="absolute left-4 top-4 text-gray-400" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by member or category..."
          className="w-full border rounded-lg pl-11 pr-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
        />

      </div>

      {/* Table */}

      <div className="bg-white rounded-xl shadow-md overflow-x-auto">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">
                Member
              </th>

              <th className="p-4 text-left">
                Category
              </th>

              <th className="p-4 text-center">
                Amount
              </th>

              <th className="p-4 text-center">
                Expense Date
              </th>

              <th className="p-4 text-center">
                Items
              </th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredRequests.length === 0 ? (

              <tr>

                <td
                  colSpan="6"
                  className="text-center py-10 text-gray-500"
                >
                  No pending expenses found.
                </td>

              </tr>

            ) : (

              filteredRequests.map((request) => (
                <tr
                  key={request.id}
                  className="border-t hover:bg-slate-50"
                >

                  <td className="p-4 font-medium">
                    {request.userName}
                  </td>

                  <td className="p-4">
                    {request.category}
                  </td>

                  <td className="p-4 text-center font-semibold">
                    ₹{request.amount.toLocaleString()}
                  </td>

                  <td className="p-4 text-center">
                    {request.expenseDate}
                  </td>

                  <td className="p-4 text-center">

                    <button
                      onClick={() => {

                        setSelectedItems(request.items || []);

                        setShowModal(true);

                      }}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                    >
                      View Items
                    </button>

                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-3">

                      <button
                        onClick={() => approveRequest(request.id)}
                        className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                      >
                        <FaCheck />
                        Approve
                      </button>

                      <button
                        onClick={() => declineRequest(request.id)}
                        className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                      >
                        <FaTimes />
                        Reject
                      </button>

                    </div>

                  </td>

                </tr>
              ))

            )}

          </tbody>

        </table>

      </div>
      <ItemsModal
        open={showModal}
        items={selectedItems}
        onClose={() => setShowModal(false)}
      />
      <ConfirmActionModal
        open={confirmOpen}
        title={
          actionType === "APPROVE"
            ? "Approve Expense"
            : "Reject Expense"
        }
        message={
          actionType === "APPROVE"
            ? "Are you sure you want to approve this expense?"
            : "Are you sure you want to reject this expense?"
        }
        confirmText={
          actionType === "APPROVE"
            ? "Approve"
            : "Reject"
        }
        confirmColor={
          actionType === "APPROVE"
            ? "bg-green-600 hover:bg-green-700"
            : "bg-red-600 hover:bg-red-700"
        }
        loading={actionLoading}
        onConfirm={confirmAction}
        onCancel={() => setConfirmOpen(false)}
      />

    </div>

  );

};

export default PendingRequestTable;