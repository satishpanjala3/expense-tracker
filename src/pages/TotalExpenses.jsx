import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getExpenses } from "../api/expenseApi";

import SummaryCard from "../components/expenses/SummaryCard";
import {
  FaMoneyBillWave,
  FaReceipt,
} from "react-icons/fa";
import {
  successToast,
  errorToast,
  warningToast,
  infoToast,
} from "../utils/toast";
import FilterBar from "../components/expenses/FilterBar";
import ExpenseTable from "../components/expenses/ExpenseTable";
import SummaryModal from "../components/expenses/SummaryModal";

const TotalExpenses = () => {
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);

  const [loading, setLoading] = useState(true);

  const [fromDate, setFromDate] = useState("");

  const [toDate, setToDate] = useState("");

  const [member, setMember] = useState("DEFAULT");

  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    try {
      const data = await getExpenses();

      setExpenses(
        data.map((expense) => ({
          id: expense.id,
          userId: expense.userId,
          member: expense.userName,
          category: expense.category,
          amount: expense.amount,
          status: expense.status,
          date: expense.expenseDate,
          remarks: expense.description,
          items: expense.items || [],
        }))
      );
    } catch (error) {
      console.error(error);
      errorToast ("Failed to load expenses.");
    } finally {
      setLoading(false);
    }
  };

  const members = [
    ...new Set(expenses.map((expense) => expense.member)),
  ];

  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      if (
        fromDate &&
        new Date(expense.date) < new Date(fromDate)
      ) {
        return false;
      }

      if (
        toDate &&
        new Date(expense.date) > new Date(toDate)
      ) {
        return false;
      }

      if (
        member !== "DEFAULT" &&
        expense.member !== member
      ) {
        return false;
      }

      return true;
    });
  }, [expenses, fromDate, toDate, member]);

  const totalSpent = filteredExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const totalTransactions = filteredExpenses.length;

  if (loading) {
    return (
      <div className="text-center py-10">
        Loading Expenses...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1
        className="text-3xl font-bold cursor-pointer"
        onClick={() => navigate("/expenses")}
      >
        Total Expenses
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <SummaryCard
    title="Total Amount"
    value={`₹${totalSpent.toLocaleString()}`}
    subTitle="Filtered Expenses"
    subValue={`${totalTransactions} Transactions`}
    icon={FaMoneyBillWave}
    color="bg-green-600"
  />

  <SummaryCard
    title="Total Transactions"
    value={totalTransactions}
    subTitle="Matching Filters"
    subValue={`${members.length} Members`}
    icon={FaReceipt}
    color="bg-blue-600"
  />
</div>

      <FilterBar
        fromDate={fromDate}
        toDate={toDate}
        member={member}
        members={members}
        onFromDateChange={setFromDate}
        onToDateChange={setToDate}
        onMemberChange={setMember}
        onSummary={() => setShowSummary(true)}
      />

      <ExpenseTable expenses={filteredExpenses} />

      <SummaryModal
        from='total_exp'
        open={showSummary}
        expenses={filteredExpenses}
        onClose={() => setShowSummary(false)}
      />
    </div>
  );
};

export default TotalExpenses;