import {
  FaChartBar,
} from "react-icons/fa";

const CurrentMonthFilterBar = ({
  billingStart,
  billingEnd,

  fromDate,
  toDate,

  member,
  members,

  onFromDateChange,
  onToDateChange,
  onMemberChange,

  onSummary,
}) => {

  return (

    <div className="bg-white rounded-xl shadow-md p-6">

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 items-end">

        {/* From Date */}

        <div>

          <label className="block text-sm text-gray-500 mb-2">

            From Date

          </label>

          <input
            type="date"
            value={fromDate}
            min={billingStart}
            max={billingEnd}
            onChange={(e) =>
              onFromDateChange(e.target.value)
            }
            className="w-full border rounded-lg px-4 py-2"
          />

        </div>

        {/* To Date */}

        <div>

          <label className="block text-sm text-gray-500 mb-2">

            To Date

          </label>

          <input
            type="date"
            value={toDate}
            min={billingStart}
            max={billingEnd}
            onChange={(e) =>
              onToDateChange(e.target.value)
            }
            className="w-full border rounded-lg px-4 py-2"
          />

        </div>

        {/* Member */}

        <div>

          <label className="block text-sm text-gray-500 mb-2">

            Member

          </label>

          <select
            value={member}
            onChange={(e) =>
              onMemberChange(e.target.value)
            }
            className="w-full border rounded-lg px-4 py-2"
          >

            <option value="DEFAULT">

              Default

            </option>

            {members.map((person) => (

              <option
                key={person}
                value={person}
              >

                {person}

              </option>

            ))}

          </select>

        </div>

        {/* Summary */}

        <div className="flex justify-end">

          <button

            onClick={onSummary}

            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"

          >

            <FaChartBar />

            Summary

          </button>

        </div>

      </div>

      <div className="mt-6 border-t pt-4">

        <p className="text-gray-600">

          <span className="font-semibold">

            Billing Cycle :

          </span>

          {" "}

          {billingStart}

          {"  →  "}

          {billingEnd}

        </p>

      </div>

    </div>

  );

};

export default CurrentMonthFilterBar;