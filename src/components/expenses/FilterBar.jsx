import { FaFilter, FaTimes, FaChartBar } from "react-icons/fa";

const FilterBar = ({
  fromDate,
  toDate,
  view,
  members,
  onFromDateChange,
  onToDateChange,
  onViewChange,
  onClear,
  onSummary
}) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-5">

      <div className="flex flex-wrap gap-4 items-center">


        {/* From Date */}
        <div>
          <label className="block text-sm text-gray-500 mb-1">
            From Date
          </label>

          <input
            type="date"
            value={fromDate}
            onChange={(e)=>onFromDateChange(e.target.value)}
            className="border rounded-lg px-3 py-2"
          />
        </div>



        {/* To Date */}
        <div>
          <label className="block text-sm text-gray-500 mb-1">
            To Date
          </label>

          <input
            type="date"
            value={toDate}
            onChange={(e)=>onToDateChange(e.target.value)}
            className="border rounded-lg px-3 py-2"
          />

        </div>




        {/* View Dropdown */}
        <div>

          <label className="block text-sm text-gray-500 mb-1">
            View
          </label>


          <select
            value={view}
            onChange={(e)=>onViewChange(e.target.value)}
            className="border rounded-lg px-4 py-2 min-w-[150px]"
          >

            <option value="DEFAULT">
              DEFAULT
            </option>


            {
              members.map((member)=>(
                <option
                  key={member}
                  value={member}
                >
                  {member}
                </option>
              ))
            }


          </select>


        </div>





        {/* Clear Button */}
        <button
          onClick={onClear}
          className="mt-6 flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
        >

          <FaTimes />

          Clear

        </button>





        {/* Summary Button */}
        <button
          onClick={onSummary}
          className="mt-6 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >

          <FaChartBar />

          Summary

        </button>


      </div>


    </div>
  );
};


export default FilterBar;