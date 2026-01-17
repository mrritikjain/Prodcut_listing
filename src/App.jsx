import React, { useEffect, useState } from "react";
import Header from "./Components/Header";
import Filters from "./Components/Filters";
import ProductList from "./Components/ProductList";
import ProductDetails from "./Components/ProductDetails";
const App = () => {
  const [products, setProducts] = useState([]);
  const [Loading, setLoading] = useState(false);
  const [Category, setCategory] = useState("All");
  const [Sort, setSort] = useState("default");
  const [Search, setSearch] = useState("");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    console.log("Added to cart:", product.title);
  };

  const removeFromCart = (product) => {
    setCart(cart.filter((c) => c.id !== product.id));
    console.log("Removed from cart:", product.title);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        console.log(data);
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const availableProducts = products
    .filter((product) => {
      if (Category === "All") return product;
      return product.category === Category;
    })
    .filter((product) => {
      return product.title.toLowerCase().includes(Search.toLowerCase());
    })
    .sort((a, b) => {
      if (Sort === "default") return true;
      if (Sort === "Low to High") return a.price - b.price;
      if (Sort === "High to Low") return b.price - a.price;
    });

  return (
    <div className="bg-gray-950 h-full w-full text-amber-50 min-h-screen">
      <Header setSearch={setSearch} cart={cart} />
      <Filters setCategory={setCategory} setSort={setSort} />
      {Loading ? (
        <h2 className="text-center text-5xl mt-4 font-bold">Loading...</h2>
      ) : selectedProduct ? (
        <ProductDetails
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
          addToCart={addToCart}
          removeFromCart={removeFromCart}
          cart={cart}
        />
      ) : (
        <ProductList
          products={availableProducts}
          onProductClick={(product) => setSelectedProduct(product)}
          addToCart={addToCart}
          removeFromCart={removeFromCart}
          cart={cart}
        />
      )}
    </div>
  );
};

export default App;
