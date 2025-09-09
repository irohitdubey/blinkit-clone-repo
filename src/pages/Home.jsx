import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import axios from "axios";

export default function Home() {
  const [products, setProducts] = useState([]);
  const { addToCart, searchQuery } = useContext(CartContext);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-boldmb-6">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="border rounded-xl shadow p-4 flex flex-col"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-40 object-contain mb-4"
              />
              <h2 className="text-sm font-semibold mb-2 line-clamp-2">
                {product.title}
              </h2>
              <p className="font-bold text-lg mb-4"> ₹ {product.price}</p>

              <div className="mt-auto flex justify-between items-center gap-2">
                <Link
                  to={`/product/${product.id}`}
                  className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-600"
                >
                  View
                </Link>
                <button
                  onClick={() => addToCart(product)}
                  className="bg-green-500 text-white rounded-lg text-sm px-3 py-1 hover:bg-green-600"
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-600">
            Product not found
          </p>
        )}
      </div>
    </div>
  );
}
