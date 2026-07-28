import { useEffect, useState } from "react";

import {
  addExpense,
  getExpense,
  updateExpense,
  getItemNames,
} from "../../api/expenseApi";

import {
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  successToast,
  errorToast,
  warningToast,
  infoToast,
} from "../../utils/toast";
import { getUsers } from "../../api/userApi";

import ExpenseItemTable from "./ExpenseItemTable";
import ReviewExpenseModal from "./ReviewExpenseModal";

const ExpenseForm = () => {

  const navigate = useNavigate();

  const { id } = useParams();

  const isEdit = Boolean(id);

  const [expenseDate, setExpenseDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [member, setMember] = useState("");

  const [members, setMembers] = useState([]);

  const [itemOptions, setItemOptions] = useState([]);

  const [category, setCategory] = useState("");

  // Always Pending
  const status = "Pending";

  const [remarks, setRemarks] = useState("");

  const [items, setItems] = useState([
    {
      id: 1,
      itemName: "",
      quantity: "",
      unit: "",
      price: "",
    },
  ]);

  const [showReview, setShowReview] = useState(false);

  const [loading, setLoading] = useState(false);

  useEffect(() => {

    loadMembers();
    loadItemNames();

    if (isEdit) {

      loadExpense();

    }

  }, []);

  const loadMembers = async () => {

    try {

      const data = await getUsers();

      setMembers(data);

    } catch (error) {

      console.error(error);

      errorToast("Failed to load members.");

    }

  };

  const loadItemNames = async () => {

  try {

    const data = await getItemNames();

    setItemOptions(data);

  } catch (error) {

    console.error(error);

    errorToast("Failed to load item names.");

  }

};

  const loadExpense = async () => {

    try {

      const data = await getExpense(id);

      setExpenseDate(data.expenseDate);

      setMember(String(data.userId));

      setCategory(data.category);

      setRemarks(data.description || "");

      setItems(
        data.items.map((item, index) => ({
          id: index + 1,
          itemName: item.itemName,
          quantity: item.quantity,
          unit: item.unit || "",
          price: item.price,
        }))
      );

    } catch (error) {

      console.error(error);

      errorToast("Failed to load expense.");

    }

  };

  const totalAmount = items.reduce((sum, item) => {
    return sum + (Number(item.price) || 0);
  }, 0);

  const expense = {
    expenseDate,
    member,
    category,
    status,
    remarks,
    items,
    amount: totalAmount,
  };

  // Open Review Dialog
  const handleSave = () => {

    if (!member) {
      infoToast("Please select member.");
      return;
    }

    if (!category) {
      infoToast("Please select category.");
      return;
    }

    if (items.length === 0) {
      infoToast("Please add at least one item.");
      return;
    }

    const hasEmptyItem = items.some(
      (item) =>
        !item.itemName ||
        !item.quantity ||
        !item.price
    );

    if (hasEmptyItem) {
      infoToast("Please complete all purchased items.");
      return;
    }

    setShowReview(true);

  };

  // Final Save (Backend Later)

  const handleConfirm = async () => {

    setLoading(true);

    try {

      const payload = {

        userId: Number(member),

        category,

        expenseDate,

        amount: totalAmount,

        description: remarks,

        items: items.map(item => ({
          itemName: item.itemName,
          quantity: Number(item.quantity),
          unit: item.unit,
          price: Number(item.price),
        })),

      };

      if (isEdit) {

        await updateExpense(id, payload);

        successToast("Expense updated successfully.");

      } else {

        await addExpense(payload);

        successToast("Expense added successfully.");

      }

      setShowReview(false);

      navigate("/expenses");

    } catch (error) {

      console.error(error);

      errorToast(
        error.response?.data?.message ||
        "Failed to save expense."
      );

    } finally {

      setLoading(false);

    }

  };

  const handleEdit = () => {

    setShowReview(false);

  }
  return (

    <>
      <div className="bg-white rounded-xl shadow-md p-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Expense Date */}

          <div>

            <label className="block mb-2 font-medium">
              Expense Date
            </label>

            <input
              type="date"
              value={expenseDate}
              onChange={(e) => setExpenseDate(e.target.value)}
              className="w-full border rounded-lg p-3"
            />

          </div>

          {/* Spent By */}

          <div>

            <label className="block mb-2 font-medium">
              Spent By
            </label>

            <select
              value={member}
              onChange={(e) => setMember(e.target.value)}
              className="w-full border rounded-lg p-3"
            >

              <option value="">
                Select Member
              </option>
              {members.map((user) => (

                <option
                  key={user.id}
                  value={user.id}
                >
                  {user.name}
                </option>

              ))}

            </select>

          </div>

          {/* Category */}

          <div>

            <label className="block mb-2 font-medium">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border rounded-lg p-3"
            >

              <option value="">
                Select Category
              </option>

              <option>Vegetables</option>

              <option>Essentials</option>

              <option>Groceries</option>

              <option>Bills</option>

              <option>Rent</option>

              <option>Gas</option>

              <option>Others</option>

            </select>

          </div>

          {/* Status */}

          <div>

            <label className="block mb-2 font-medium">
              Status
            </label>

            <div className="inline-flex items-center px-5 py-3 rounded-full bg-yellow-100 text-yellow-700 font-semibold">

              Pending

            </div>

          </div>

        </div>

        {/* Items */}

        <div className="mt-10">

          <ExpenseItemTable
    items={items}
    setItems={setItems}
    itemOptions={itemOptions}
/>

        </div>

        {/* Total */}

        <div className="mt-8">

          <label className="block mb-2 font-medium">
            Total Amount
          </label>

          <input
            value={`₹${totalAmount.toLocaleString()}`}
            readOnly
            className="w-full border rounded-lg p-3 bg-slate-100 font-bold text-xl"
          />

        </div>

        {/* Remarks */}

        <div className="mt-8">

          <label className="block mb-2 font-medium">
            Remarks
          </label>

          <textarea
            rows={4}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="Optional remarks..."
          />

        </div>

        {/* Buttons */}

        <div className="flex justify-end gap-4 mt-10">

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="px-6 py-3 bg-gray-300 rounded-lg hover:bg-gray-400"
          >

            Cancel

          </button>

          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >

            {isEdit ? "Update Expense" : "Save Expense"}

          </button>

        </div>

      </div>

      <ReviewExpenseModal
        open={showReview}
        expense={expense}
        onClose={() => setShowReview(false)}
        onEdit={handleEdit}
        onConfirm={handleConfirm}
        loading={loading}
      />

    </>

  );

};

export default ExpenseForm;