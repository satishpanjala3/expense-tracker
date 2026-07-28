import { FaPlus, FaTrash } from "react-icons/fa";
import {
  useMemo,
  useState,
  useEffect,
  useRef,
} from "react";

const ExpenseItemTable = ({
  items,
  setItems,
  itemOptions,
}) => {

  const handleChange = (id, field, value) => {

    setItems(

      items.map((item) =>

        item.id === id
          ? { ...item, [field]: value }
          : item

      )

    );

  };

  const [searchText, setSearchText] = useState({});
  const [activeRow, setActiveRow] = useState(null);
  const wrapperRef = useRef(null);

  const getSuggestions = (rowId) => {

    const keyword =
      (searchText[rowId] || "").trim().toLowerCase();

    if (keyword.length < 1) {
      return [];
    }

    return itemOptions
      .filter(item =>
        item.toLowerCase().includes(keyword)
      )
      .slice(0, 8);

  };

  useEffect(() => {

    const handleClickOutside = (event) => {

      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target)
      ) {

        setActiveRow(null);

      }

    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

    };

  }, []);

  const [inputValues, setInputValues] = useState({});

  const addItem = () => {

    setItems([

      ...items,

      {
        id: Date.now(),
        itemName: "",
        quantity: "",
        price: "",
        customItem: false,
        customQuantity: false,
      },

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

      <div
        ref={wrapperRef}
        className="relative overflow-visible"
      >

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

                {/* Item Name */}

                <td className="p-3 relative overflow-visible">

                  <div className="relative">

                    <input
                      type="text"
                      placeholder="Search item..."
                      value={item.itemName}
                      onFocus={() => {
                        setActiveRow(item.id);

                        setSearchText((prev) => ({
                          ...prev,
                          [item.id]: item.itemName || "",
                        }));
                      }}
                      onChange={(e) => {

                        const value = e.target.value;

                        handleChange(
                          item.id,
                          "itemName",
                          value
                        );

                        setSearchText((prev) => ({
                          ...prev,
                          [item.id]: value,
                        }));

                        setActiveRow(item.id);

                      }}
                      className="w-full border rounded-lg p-2"
                    />

                    {
                      activeRow === item.id &&
                      getSuggestions(item.id).length > 0 && (

                        <div className="absolute top-full left-0 w-full mt-1 z-[9999] bg-white border border-gray-200 rounded-lg shadow-xl overflow-hidden">

                          {

                            getSuggestions(item.id).map((name) => (

                              <div
                                key={name}
                                onClick={() => {

                                  handleChange(
                                    item.id,
                                    "itemName",
                                    name
                                  );

                                  setSearchText((prev) => ({
                                    ...prev,
                                    [item.id]: "",
                                  }));

                                  setActiveRow(null);

                                }}
                                className="px-3 py-2 hover:bg-blue-50 cursor-pointer border-b last:border-b-0"
                              >

                                {name}

                              </div>

                            ))

                          }

                        </div>

                      )

                    }

                    {

                      activeRow === item.id &&
                      (searchText[item.id] || "").trim().length >= 2 &&
                      getSuggestions(item.id).length === 0 && (

                        <div
                          className="mt-1 border rounded-lg bg-white shadow-lg cursor-pointer hover:bg-green-50 p-3"
                          onClick={() => {

                            setActiveRow(null);

                            setSearchText((prev) => ({
                              ...prev,
                              [item.id]: "",
                            }));

                          }}
                        >

                          ➕ Add "{item.itemName}"

                        </div>

                      )

                    }

                  </div>

                </td>

                {/* Quantity */}

                <td className="p-3">

                  {item.customQuantity ? (

                    <input
                      type="number"
                      min="1"
                      placeholder="Quantity"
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

                  ) : (

                    <select
                      value={item.quantity}
                      onChange={(e) => {

                        if (
                          e.target.value === "__CUSTOM__"
                        ) {

                          setItems(

                            items.map((row) =>

                              row.id === item.id
                                ? {
                                  ...row,
                                  customQuantity: true,
                                  quantity: "",
                                }
                                : row

                            )

                          );

                        } else {

                          handleChange(
                            item.id,
                            "quantity",
                            e.target.value
                          );

                        }

                      }}
                      className="w-full border rounded-lg p-2"
                    >

                      <option value="">
                        Qty
                      </option>

                      {[1, 2, 3, 4, 5].map((qty) => (

                        <option
                          key={qty}
                          value={qty}
                        >
                          {qty}
                        </option>

                      ))}

                      <option value="__CUSTOM__">
                        Custom Quantity
                      </option>

                    </select>

                  )}

                </td>

                {/* Price */}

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

                {/* Delete */}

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