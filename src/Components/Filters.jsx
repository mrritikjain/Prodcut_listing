import React from "react";

const Filters = ({ setCategory, setSort }) => {
  return (
    <>
      <div className="flex justify-between items-center py-2 px-4 bg-gray-200 text-gray-900">
        <select
          name="Category"
          id="Category-filter"
          className="border-2 border-gray-400 p-1 rounded-lg px-2 w-1/4"
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All</option>
          <option value="electronics">Electronics</option>
          <option value="jewelery">Jewelery</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
        </select>
        <select
          name="Pricing"
          id="pricing-filter"
          className="border-2 border-gray-400 p-1 rounded-lg px-2 w-1/4"
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Default</option>
          <option value="Low to High">Low to High</option>
          <option value="High to Low">High to Low</option>
        </select>
      </div>
    </>
  );
};

export default Filters;
