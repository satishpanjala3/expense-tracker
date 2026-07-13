import ExpenseForm from "../components/expenses/ExpenseForm";

const AddExpense = () => {
  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold text-slate-800">
  {window.location.pathname.includes("/edit")
    ? "✏️ Edit Expense"
    : "➕ Add New Expense"}
</h1>

      <ExpenseForm />

    </div>
  );
};

export default AddExpense;