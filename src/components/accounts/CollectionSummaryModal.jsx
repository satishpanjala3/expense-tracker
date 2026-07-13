const CollectionSummaryModal = ({
    open,
    onClose,
    totalMembers,
    totalCollected,
    totalOutstanding,
    collectionPercentage,
}) => {

  if (!open) {
    return null;
  }

  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl shadow-xl w-[420px]">

        <div className="border-b p-5">

          <h2 className="text-2xl font-bold">

            Collection Summary

          </h2>

        </div>

        <div className="p-6 space-y-5">

          <div className="flex justify-between">

            <span className="text-gray-600">

              Members

            </span>

            <span className="font-semibold">

              {totalMembers}

            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-600">

              Collected

            </span>

            <span className="font-semibold text-green-600">

              ₹{totalCollected.toLocaleString()}

            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-600">

              Outstanding

            </span>

            <span className="font-semibold text-red-600">

              ₹{totalOutstanding.toLocaleString()}

            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-600">

              Collection

            </span>

            <span className="font-semibold text-blue-600">

              {collectionPercentage}%

            </span>

          </div>

        </div>

        <div className="border-t p-5 flex justify-end">

          <button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            Close
          </button>

        </div>

      </div>

    </div>

  );

};

export default CollectionSummaryModal;