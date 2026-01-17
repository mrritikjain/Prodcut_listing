import React from "react";
import { RiShoppingCartLine } from "@remixicon/react";

const Header = ({ setSearch, cart }) => {
  return (
    <>
      <div className="flex justify-between items-center py-2 px-4 bg-gray-700 ">
        <h2 className="text-2xl font-bold">MY STORE</h2>
        <div className="flex gap-2 justify-between items-center">
          <input
            type="text"
            placeholder="Search Product here..."
            className="border-2 border-gray-500 p-1 rounded-lg px-2"
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="relative">
            <RiShoppingCartLine className="text-amber-50" />
            {cart && cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
