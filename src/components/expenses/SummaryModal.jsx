const SummaryModal = ({
  open,
  from,
  onClose,
  expenses
}) => {

  if (!open) return null;


  const summary = {};

  expenses.forEach((expense) => {

    if (
      from === "current_month_exp" &&
      expense.status?.toUpperCase() !== "APPROVED"
    ) return;

    summary[expense.member] =
      (summary[expense.member] || 0) + expense.amount;

  });


  const total = Object.values(summary)
    .reduce(
      (sum, value) => sum + value,
      0
    );


  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">


      <div className="bg-white rounded-xl shadow-xl w-[500px]">


        <div className="border-b p-5">

          <h2 className="text-2xl font-bold">
            Expense Summary
          </h2>

        </div>



        <div className="p-6">


          <table className="w-full">


            <thead className="bg-slate-100">

              <tr>

                <th className="p-3 text-left">
                  Member
                </th>

                <th className="p-3 text-right">
                  Amount
                </th>

              </tr>

            </thead>


            <tbody>


              {
                Object.entries(summary)
                  .map(([member, amount]) => (

                    <tr
                      key={member}
                      className="border-b"
                    >

                      <td className="p-3">
                        {member}
                      </td>


                      <td className="p-3 text-right font-semibold">
                        ₹{amount.toLocaleString()}
                      </td>


                    </tr>


                  ))
              }


              <tr className="font-bold">

                <td className="p-3">
                  Total
                </td>


                <td className="p-3 text-right">

                  ₹{total.toLocaleString()}

                </td>


              </tr>


            </tbody>


          </table>


        </div>



        <div className="border-t p-5 flex justify-end">


          <button

            onClick={onClose}

            className="bg-blue-600 text-white px-6 py-2 rounded-lg"

          >

            Close

          </button>


        </div>


      </div>


    </div>

  );

};


export default SummaryModal;