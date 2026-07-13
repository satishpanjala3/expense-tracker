import { FaPlus, FaTrash } from "react-icons/fa";

const ExpenseItemTable = ({ items, setItems }) => {

  const handleChange = (id, field, value) => {

    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, [field]: value }
          : item
      )
    );

  };

  const addItem = () => {

    setItems([
      ...items,
      {
        id: Date.now(),
        itemName: "",
        quantity: "",
        unit: "",
        price: ""
      }
    ]);

  };

  const removeItem = (id) => {

    if (items.length === 1) return;

    setItems(
      items.filter((item) => item.id !== id)
    );

  };

  return (

    <div>

      <div className="flex justify-between items-center mb-4">

        <h2 className="text-xl font-bold">
          Purchased Items
        </h2>

        <button
          onClick={addItem}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
        >
          <FaPlus />
          Add Item
        </button>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full border rounded-lg">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-3 text-left">
                Item Name
              </th>

              <th className="p-3 text-left">
                Quantity
              </th>

              <th className="p-3 text-left">
                Unit
              </th>

              <th className="p-3 text-left">
                Price
              </th>

              <th className="p-3 text-center">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {items.map((item) => (

              <tr
                key={item.id}
                className="border-t"
              >

                <td className="p-3">

                  <input
                    type="text"
                    placeholder="Rice"
                    value={item.itemName}
                    onChange={(e) =>
                      handleChange(
                        item.id,
                        "itemName",
                        e.target.value
                      )
                    }
                    className="w-full border rounded-lg p-2"
                  />

                </td>

                <td className="p-3">

                  <input
                    type="number"
                    placeholder="1"
                    value={item.quantity}
                    onChange={(e) =>
                      handleChange(
                        item.id,
                        "quantity",
                        e.target.value
                      )
                    }
                    className="w-full border rounded-lg p-2"
                  />

                </td>

                <td className="p-3">

                  <select
                    value={item.unit}
                    onChange={(e) =>
                      handleChange(
                        item.id,
                        "unit",
                        e.target.value
                      )
                    }
                    className="w-full border rounded-lg p-2"
                  >

                    <option value="">
                      Select
                    </option>

                    <option>Kg</option>

                    <option>Ltr</option>

                    <option>Pkt</option>

                    <option>Nos</option>

                    <option>Box</option>

                  </select>

                </td>

                <td className="p-3">

                  <input
                    type="number"
                    placeholder="0"
                    value={item.price}
                    onChange={(e) =>
                      handleChange(
                        item.id,
                        "price",
                        e.target.value
                      )
                    }
                    className="w-full border rounded-lg p-2"
                  />

                </td>

                <td className="p-3 text-center">

                  <button
                    onClick={() =>
                      removeItem(item.id)
                    }
                    className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg"
                  >

                    <FaTrash />

                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

};

export default ExpenseItemTable;