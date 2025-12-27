import React, { useState } from "react";

const ListManager = () => {
  const [inputValue, setInputValue] = useState("");
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (inputValue.trim()) {
      setItems([...items, { id: Date.now(), text: inputValue }]);
      setInputValue("");
    }
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addItem();
    }
  };

  return (
    <div className="bg-amber-100/50 min-h-screen">
      <div className="main-container">
        <div className="main-header-section w-full h-24 bg-gray-600 flex justify-center items-center font-bold text-4xl">
          {/* main header */}
          <h1 className="text-green-600">Item List Manager</h1>
        </div>

        <div className="container mt-20 flex justify-center items-center px-4">
          <div className="inner-div bg-white w-full max-w-2xl rounded-lg shadow-2xl flex flex-col items-center p-10">
            {/* header section */}
            <h1 className="mb-5 text-2xl font-semibold">Item List</h1>

            {/* input section */}
            <div className="input-section w-full mt-10">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter an item..."
                  className="border-gray-400 border-2 w-full px-4 py-2 rounded-l focus:outline-none focus:border-green-600"
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                  }}
                  onKeyDown={handleKeyPress}
                />

                <button
                  className="bg-green-600 text-white rounded-r py-2 px-5 cursor-pointer hover:bg-green-700 transition-colors"
                  onClick={addItem}
                >
                  Add
                </button>
              </div>
            </div>

            {/* list section */}
            {/* Nothing in list */}
            {items.length === 0 && (
              <p className="text-gray-400 mt-8 italic">No items in your list</p>
            )}

            {/* something in list */}
            {items.length > 0 && (
              <div className="list-section w-full mt-8">
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex justify-between items-center bg-gray-50 p-4 rounded border border-gray-200 hover:bg-gray-100 transition-colors"
                    >
                      <span className="text-gray-700">{item.text}</span>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="text-red-500 hover:text-red-700 font-semibold px-3 py-1 hover:bg-red-50 rounded transition-colors"
                      >
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListManager;
