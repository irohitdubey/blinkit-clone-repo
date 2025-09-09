import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import axios from "axios";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!cancelled) setProducts(res.data);
      })
      .catch((err) => {
        console.error("product fetch error :", err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading)
    return <div className="p-8 text-center">Loading products...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

  if (!product) return <div className="p-8 text-center">product not found</div>;
  return (
    <div className="container mx-auto p-4">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w=1/3 bg-whitep-4 rounded shadow">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-80 object-contain"
          />
        </div>
        <div className="flex-1 bg-white p-4 rounded shadow">
          <h1 className="text-2xl font-bold">{product.title}</h1>
          <p className="mt-2 text-sm text-gray-500 capitalize">
            {product.category}
          </p>
          <p className="mt-4 text-gray-700">{product.description}</p>
          <div className="mt-4 text-2xl font-semibold">₹ {product.price}</div>
          {product.rating && (
            <div className="mt-2 text-sm text-gray-600">
              Rating : {product.rating.rate}.({product.rating.count} reviews)
            </div>
          )}
          <div className="mt-6 flex items-center gap-3">
            <button
              onClick={() => addToCart(product)}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Add To Cart
            </button>
            <Link to="/cart" className="text-sm text-blue-600 hover:underline">
              Go to Cart
            </Link>
            <Link to="/" className=" text-sm text-gray-600 hover:underline">
              Back to Shop
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
