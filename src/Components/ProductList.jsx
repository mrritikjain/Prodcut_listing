import React from "react";

const ProductList = ({
  products,
  onProductClick,
  addToCart,
  removeFromCart,
  cart,
}) => {
  return (
    <>
      <div>
        <h2 className="text-4xl font-bold text-center my-4">Product List</h2>
        <div className="flex gap-5 flex-wrap p-4 justify-center">
          {products && products.length > 0 ? (
            products.map((product) => (
              <div
                key={product.id}
                onClick={() => onProductClick(product)}
                className="border-2 border-gray-400 px-2 py-4 rounded-lg text-center w-64 cursor-pointer hover:border-blue-500 transition-colors"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-48 w-full object-contain mx-auto"
                />
                <h3 className="text-xl font-bold truncate mt-2">
                  {product.title}
                </h3>
                <p className="text-lg font-semibold my-2">
                  Price: ${product.price}
                </p>
                {cart.some((c) => c.id === product.id) ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromCart(product);
                    }}
                    className="bg-red-500 text-white p-1 rounded-lg px-4 py-1 mt-2 hover:bg-transparent hover:text-red-500 hover:border-red-500 border-2 border-transparent transition-all duration-300"
                  >
                    Remove from Cart
                  </button>
                ) : (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                    className="bg-blue-500 text-white p-1 rounded-lg px-4 py-1 mt-2 hover:bg-transparent hover:text-blue-500 hover:border-blue-500 border-2 border-transparent transition-all duration-300"
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            ))
          ) : (
            <p className="text-xl font-bold text-center w-full">
              No product found
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default ProductList;
