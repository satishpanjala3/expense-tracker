import { useMemo, useState, useEffect } from "react";
import useAuth from "../../hooks/useAuth";
import {
  FaSort,
  FaSortUp,
  FaSortDown,
  FaEye,
  FaEdit,
  FaTrash,
} from "react-icons/fa";
import {
  successToast,
  errorToast,
  warningToast,
  infoToast,
} from "../../utils/toast";

import ItemsModal from "./ItemsModal";
import Pagination from "./Pagination";
import { deleteExpense } from "../../api/expenseApi";
import { useNavigate } from "react-router-dom";

const PAGE_SIZE = 20;

const ExpenseTable = ({ expenses = [] }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === "ADMIN";

  const [sortField, setSortField] = useState("date");
  const [sortDirection, setSortDirection] = useState("desc");

  const [showModal, setShowModal] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);

  // Reset page whenever data changes
  useEffect(() => {
    setCurrentPage(1);
  }, [expenses]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection((prev) =>
        prev === "asc" ? "desc" : "asc"
      );
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };
  const handleDelete = async (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmed) return;

    try {

      await deleteExpense(id);

      successToast("Expense deleted successfully.");

      window.location.reload();

    } catch (error) {

      console.error(error);

      errorToast("Failed to delete expense.");

    }

  };

  const sortedExpenses = useMemo(() => {
    const list = [...expenses];

    list.sort((a, b) => {
      let valueA = a[sortField];
      let valueB = b[sortField];

      if (sortField === "amount") {
        return sortDirection === "asc"
          ? valueA - valueB
          : valueB - valueA;
      }

      if (sortField === "date") {
        return sortDirection === "asc"
          ? new Date(valueA) - new Date(valueB)
          : new Date(valueB) - new Date(valueA);
      }

      valueA = String(valueA).toLowerCase();
      valueB = String(valueB).toLowerCase();

      return sortDirection === "asc"
        ? valueA.localeCompare(valueB)
        : valueB.localeCompare(valueA);
    });

    return list;
  }, [expenses, sortField, sortDirection]);

  const totalPages = Math.ceil(
    sortedExpenses.length / PAGE_SIZE
  );

  const pagedExpenses = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;

    return sortedExpenses.slice(
      start,
      start + PAGE_SIZE
    );
  }, [sortedExpenses, currentPage]);

  const icon = (field) => {
    if (sortField !== field) {
      return <FaSort className="inline ml-1" />;
    }

    return sortDirection === "asc"
      ? <FaSortUp className="inline ml-1" />
      : <FaSortDown className="inline ml-1" />;
  };

  const startRecord =
    sortedExpenses.length === 0
      ? 0
      : (currentPage - 1) * PAGE_SIZE + 1;

  const endRecord = Math.min(
    currentPage * PAGE_SIZE,
    sortedExpenses.length
  );

  return (
    <>
      <div className="bg-white rounded-xl shadow-md overflow-hidden">

        <div className="overflow-x-auto">

          <table className="min-w-full">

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
                  Status
                </th>

                <th className="p-4 text-center">
                  Expense Date
                </th>

                <th className="p-4 text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {pagedExpenses.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center py-10 text-gray-500"
                  >
                    No Expenses Found
                  </td>

                </tr>

              ) : (

                pagedExpenses.map((expense) => (


                  <tr
                    key={expense.id}
                    className="border-t hover:bg-slate-50"
                  >

                    <td className="p-4">
                      {expense.member}
                    </td>

                    <td className="p-4">
                      {expense.category}
                    </td>

                    <td className="p-4 text-center font-semibold">
                      ₹{expense.amount.toLocaleString()}
                    </td>

                    <td className="p-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-white text-sm font-medium ${expense.status?.toUpperCase() === "APPROVED"
                            ? "bg-green-600"
                            : expense.status?.toUpperCase() === "PENDING"
                              ? "bg-gray-600"
                              : expense.status?.toUpperCase() === "REJECTED"
                                ? "bg-red-600"
                                : "bg-slate-500"
                          }`}
                      >
                        {expense.status}
                      </span>
                    </td>

                    <td className="p-4 text-center">
                      {expense.date}
                    </td>

                    <td className="p-4 text-center">

                      <div className="flex justify-center gap-2">

                        <button
                          onClick={() => {
                            setSelectedItems(expense.items || []);
                            setShowModal(true);
                          }}
                          className="bg-sky-600 hover:bg-sky-700 text-white p-2 rounded"
                          title="View"
                        >
                          <FaEye />
                        </button>
                        {console.log(
                          "Logged User ID:", user?.id,
                          typeof user?.id,
                          "Expense User ID:", expense.userId,
                          typeof expense.userId
                        )}
                        <button

                          onClick={() => {
                            if (isAdmin || user?.id === expense.userId) {
                              navigate(`/expenses/edit/${expense.id}`);
                            }
                          }}

                          disabled={!(isAdmin || user?.id === expense.userId)}
                          className={`p-2 rounded text-white ${isAdmin || user?.id === expense.userId
                            ? "bg-yellow-500 hover:bg-yellow-600 cursor-pointer"
                            : "bg-gray-300 cursor-not-allowed"
                            }`}
                          title={
                            isAdmin || user?.id === expense.userId
                              ? "Edit"
                              : "Only owner or admin can edit"
                          }
                        >
                          <FaEdit />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

        <div className="border-t px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div className="text-gray-600">

            Showing

            <strong>
              {" "}
              {startRecord}-{endRecord}
            </strong>

            {" "}of{" "}

            <strong>
              {sortedExpenses.length}
            </strong>

            {" "}expenses

          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />

        </div>

      </div>

      <ItemsModal
        open={showModal}
        items={selectedItems}
        onClose={() => setShowModal(false)}
      />
    </>
  );
};

export default ExpenseTable;