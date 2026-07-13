import {
  FaCalendarAlt,
  FaMoneyBillWave,
  FaWallet,
} from "react-icons/fa";

const CurrentMonthSummaryCards = ({
  currentAmount,
  balance,
  billingStart,
  billingEnd,
}) => {

  const balanceColor =
    balance > 0
      ? "text-green-600"
      : balance < 0
      ? "text-red-600"
      : "text-black";

  return (

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {/* Current Month */}

      <div className="bg-white rounded-xl shadow-md p-6">

        <div className="flex justify-between items-center">

          <div>

            <p className="text-gray-500">
              Current Month
            </p>

            <h2 className="text-4xl font-bold text-blue-600 mt-3">
              ₹{currentAmount.toLocaleString()}
            </h2>

            <p className="text-gray-500 mt-4">
              Current Spending
            </p>

          </div>

          <div className="bg-blue-100 p-4 rounded-full">

            <FaMoneyBillWave
              className="text-blue-600"
              size={28}
            />

          </div>

        </div>

      </div>

      {/* Balance */}

      <div className="bg-white rounded-xl shadow-md p-6">

        <div className="flex justify-between items-center">

          <div>

            <p className="text-gray-500">
              Balance
            </p>

            <h2
              className={`text-4xl font-bold mt-3 ${balanceColor}`}
            >
              ₹{balance.toLocaleString()}
            </h2>

            <p className="text-gray-500 mt-4">
              Remaining Amount
            </p>

          </div>

          <div className="bg-green-100 p-4 rounded-full">

            <FaWallet
              className="text-green-600"
              size={28}
            />

          </div>

        </div>

      </div>

      {/* Billing Cycle */}

      <div className="bg-white rounded-xl shadow-md p-6">

        <div className="flex justify-between items-center">

          <div>

            <p className="text-gray-500">
              Billing Cycle
            </p>

            <h2 className="text-xl font-bold mt-3">
              {billingStart} →
            </h2>

            <h2 className="text-xl font-bold">
              {billingEnd}
            </h2>

            <p className="text-gray-500 mt-4">
              Admin Configured
            </p>

          </div>

          <div className="bg-orange-100 p-4 rounded-full">

            <FaCalendarAlt
              className="text-orange-600"
              size={28}
            />

          </div>

        </div>

      </div>

    </div>

  );

};

export default CurrentMonthSummaryCards;