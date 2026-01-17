import React from "react";

const ProductDetails = ({
  product,
  onBack,
  addToCart,
  removeFromCart,
  cart,
}) => {
  if (!product) return null;

  return (
    <div className="m-5 p-5 flex flex-col md:flex-row justify-center items-start gap-10">
      <img
        src={product.image}
        alt={product.title}
        className="h-[500px] w-[500px] object-contain bg-white rounded-lg"
      />
      <div className="flex flex-col gap-4 max-w-xl">
        <button
          onClick={onBack}
          className="self-start bg-gray-700 text-white px-4 py-2 rounded mb-4 hover:bg-gray-600"
        >
          ← Back
        </button>
        <h2 className="text-3xl font-bold">{product.title}</h2>
        <p className="text-lg text-gray-300">{product.description}</p>
        <p className="text-2xl font-semibold text-green-400">
          Price: ${product.price}
        </p>
        <h4 className="text-xl capitalize">
          Category: <span className="font-light">{product.category}</span>
        </h4>
        {cart.some((c) => c.id === product.id) ? (
          <button
            onClick={() => removeFromCart(product)}
            className="bg-red-500 text-white p-2 rounded-lg px-6 py-2 mt-4 hover:bg-transparent hover:text-red-500 hover:border-red-500 border-2 border-transparent transition-all duration-300 w-fit"
          >
            Remove from Cart
          </button>
        ) : (
          <button
            onClick={() => addToCart(product)}
            className="bg-blue-500 text-white p-2 rounded-lg px-6 py-2 mt-4 hover:bg-transparent hover:text-blue-500 hover:border-blue-500 border-2 border-transparent transition-all duration-300 w-fit"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
