const MonthlyShareCollectionTable = ({
  members,
  onReceive,
}) => {

  const getStatusBadge = (status) => {

    switch (status) {

      case "PAID":
        return "bg-green-100 text-green-700";

      case "PARTIAL":
        return "bg-yellow-100 text-yellow-700";

      case "NOT_PAID":
      default:
        return "bg-red-100 text-red-700";

    }

  };

  return (

    <div className="bg-white rounded-xl shadow-md overflow-hidden">

      {/* Header */}

      <div className="flex justify-between items-center px-6 py-5 border-b">

        <div>

          <h2 className="text-xl font-bold">

            Monthly Share Collection

          </h2>

          <p className="text-sm text-gray-500 mt-1">

            Manage monthly share payments of all members.

          </p>

        </div>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="px-6 py-4 text-left font-semibold">
                Member
              </th>

              <th className="px-6 py-4 text-center font-semibold">
                Monthly Share
              </th>

              <th className="px-6 py-4 text-center font-semibold">
                Paid
              </th>

              <th className="px-6 py-4 text-center font-semibold">
                Due
              </th>

              <th className="px-6 py-4 text-center font-semibold">
                Status
              </th>

              <th className="px-6 py-4 text-center font-semibold">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {members.length === 0 ? (

              <tr>

                <td
                  colSpan="6"
                  className="text-center py-10 text-gray-500"
                >

                  No monthly share records found.

                </td>

              </tr>

            ) : (

              members.map((member) => (

                <tr
                  key={member.id}
                  className="border-t hover:bg-slate-50 transition"
                >

                  {/* Member */}

                  <td className="px-6 py-4 font-semibold whitespace-nowrap">

                    {member.memberName}

                  </td>

                  {/* Monthly Share */}

                  <td className="px-6 py-4 text-center font-semibold">

                    ₹{Number(
                      member.monthlyShare
                    ).toLocaleString()}

                  </td>

                  {/* Paid */}

                  <td className="px-6 py-4 text-center font-semibold text-green-600">

                    ₹{Number(
                      member.paidAmount
                    ).toLocaleString()}

                  </td>

                  {/* Due */}

                  <td className="px-6 py-4 text-center font-semibold text-red-600">

                    ₹{Number(
                      member.dueAmount
                    ).toLocaleString()}

                  </td>

                  {/* Status */}

                  <td className="px-6 py-4 text-center">

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(
                        member.status
                      )}`}
                    >

                      {member.status.replaceAll("_", " ")}

                    </span>

                  </td>

                  {/* Action */}

                  <td className="px-6 py-4 text-center">

                    <button
                      onClick={() => onReceive(member)}
                      disabled={Number(member.dueAmount) === 0}
                      className={`px-4 py-2 rounded-lg text-white font-medium ${Number(member.dueAmount) === 0
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-green-600 hover:bg-green-700"
                        }`}
                    >
                      {Number(member.dueAmount) === 0
                        ? "Paid"
                        : "Receive"}
                    </button>
                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

};

export default MonthlyShareCollectionTable;