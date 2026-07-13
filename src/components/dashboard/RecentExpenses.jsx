const expenses = [
  {
    id: 1,
    member: "Satish",
    category: "Groceries",
    amount: "₹1,250",
    date: "09-Jul-2026",
    status: "Approved",
  },
  {
    id: 2,
    member: "Rahul",
    category: "Electricity",
    amount: "₹2,100",
    date: "08-Jul-2026",
    status: "Pending",
  },
  {
    id: 3,
    member: "Ramesh",
    category: "Internet",
    amount: "₹999",
    date: "07-Jul-2026",
    status: "Approved",
  },
  {
    id: 4,
    member: "Kiran",
    category: "Milk",
    amount: "₹650",
    date: "07-Jul-2026",
    status: "Approved",
  },
  {
    id: 5,
    member: "Vamsi",
    category: "Gas",
    amount: "₹1,450",
    date: "06-Jul-2026",
    status: "Pending",
  },
];

const RecentExpenses = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-xl font-bold mb-4">
        Recent Expenses (Latest 10)
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full border-collapse">

          <thead>

            <tr className="bg-slate-100">

              <th className="p-3 text-left">Member</th>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>

            </tr>

          </thead>

          <tbody>

            {expenses.map((expense) => (

              <tr
                key={expense.id}
                className="border-b hover:bg-slate-50"
              >

                <td className="p-3">{expense.member}</td>

                <td className="p-3">{expense.category}</td>

                <td className="p-3">{expense.amount}</td>

                <td className="p-3">{expense.date}</td>

                <td className="p-3">

                  <span
                    className={`px-3 py-1 rounded-full text-white text-sm ${
                      expense.status === "Approved"
                        ? "bg-green-500"
                        : "bg-yellow-500"
                    }`}
                  >
                    {expense.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default RecentExpenses;