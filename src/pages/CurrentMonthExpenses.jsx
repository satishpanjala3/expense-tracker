import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getExpenses } from "../api/expenseApi";
import {
  getBillingDate,
  getMonthlyShareCollection,
} from "../api/accountApi";

import {
  successToast,
  errorToast,
  warningToast,
  infoToast,
} from "../utils/toast";

import CurrentMonthSummaryCards from "../components/expenses/CurrentMonthSummaryCards";
import CurrentMonthFilterBar from "../components/expenses/CurrentMonthFilterBar";
import ExpenseTable from "../components/expenses/ExpenseTable";
import SummaryModal from "../components/expenses/SummaryModal";

const CurrentMonthExpenses = () => {

  const navigate = useNavigate();

  /*
    Later these values can come from backend
    (Room Settings / Billing Settings)
  */

  const [billingStart, setBillingStartDay] = useState(null);
  const [billingEnd, setBillingEndDay] = useState(null);
  const today = new Date().toLocaleDateString("en-CA");

  useEffect(() => {

    const loadBillingDate = async () => {
      try {
        const response = await getBillingDate();
        setBillingStartDay(response.currentBillingStartDate);
        setBillingEndDay(response.currentBillingEndDate);
        setFromDate(response.currentBillingStartDate)
      } catch (error) {
        console.error(error);
      }
    };

    loadBillingDate();

  }, []);

  //const billingStart = start;

  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(today);
  const [member, setMember] = useState("DEFAULT");

  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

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

      errorToast("Failed to load expenses.");

    } finally {

      setLoading(false);

    }

  };

  const members = [
    ...new Set(
      expenses.map((expense) => expense.member)
    ),
  ];

  const filteredExpenses = useMemo(() => {

    return expenses.filter((expense) => {

      const expenseDate = new Date(expense.date);

      if (expenseDate < new Date(fromDate)) {
        return false;
      }

      if (expenseDate > new Date(toDate)) {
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

  const totalSpent = filteredExpenses
    .filter(
      (expense) =>
        expense.status?.toUpperCase() === "APPROVED"
    )
    .reduce(
      (sum, expense) => sum + Number(expense.amount || 0),
      0
    );

  const [monthlyShareData, setMonthlyShareData] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const response = await getMonthlyShareCollection();
      setMonthlyShareData(response);
    } catch (error) {
      console.error(error);
    }
  };

  const total_collected_amount = monthlyShareData.reduce(
    (total, member) =>
      total + Number(member.paidAmount || 0),
    0
  );

  const balance = total_collected_amount - totalSpent;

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
        Current Month Expenses
      </h1>

      <CurrentMonthSummaryCards
        currentAmount={totalSpent}
        balance={balance}
        billingStart={billingStart}
        billingEnd={today}
      />

      <CurrentMonthFilterBar
        billingStart={billingStart}
        billingEnd={billingEnd}
        fromDate={fromDate}
        toDate={toDate}
        member={member}
        members={members}
        onFromDateChange={setFromDate}
        onToDateChange={setToDate}
        onMemberChange={setMember}
        onSummary={() => setShowSummary(true)}
      />

      <div>

        <h2 className="text-2xl font-bold mb-4">
          Expense History
        </h2>

        <ExpenseTable
          expenses={filteredExpenses}
        />

      </div>

      <SummaryModal
        from='current_month_exp'
        open={showSummary}
        expenses={filteredExpenses}
        onClose={() => setShowSummary(false)}
      />

    </div>

  );

};

export default CurrentMonthExpenses;