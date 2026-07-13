const ItemsModal = ({ open, onClose, items = [] }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-[500px] max-w-[95%]">

        <div className="border-b p-5">
          <h2 className="text-2xl font-bold">
            Purchased Items
          </h2>
        </div>

        <div className="p-6">

          {items.length === 0 ? (
            <p className="text-gray-500">
              No Items
            </p>
          ) : (

            <table className="w-full border-collapse">

              <thead>

                <tr className="bg-slate-100">

                  <th className="text-left p-3">
                    Item
                  </th>

                  <th className="text-center p-3">
                    Qty
                  </th>

                  <th className="text-right p-3">
                    Price
                  </th>

                </tr>

              </thead>

              <tbody>

                {items.map((item, index) => (

                  <tr
                    key={index}
                    className="border-b"
                  >

                    <td className="p-3">
                      {item.itemName}
                    </td>

                    <td className="text-center p-3">
                      {item.quantity}
                    </td>

                    <td className="text-right p-3 font-semibold">
                      ₹{Number(item.price).toLocaleString()}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          )}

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

export default ItemsModal;