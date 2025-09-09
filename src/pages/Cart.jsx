import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, addToCart, removeFromCart, deleteFromCart } =
    useContext(CartContext);
  if (cart.length === 0) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-xl font-bold mb-4">Your Cart is empty 🛒</h2>
        <Link to="/" className="text-blue-600 hover:underline">
          Continue Shopping...
        </Link>
      </div>
    );
  }

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
      <div className="grid gap-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white p-4 rounded  shadow"
          >
            <div className="flex items-center gap-4 w-1/3">
              <img
                src={item.image}
                alt={item.title}
                className="h-16 w-16 object-contain"
              />
              <div>
                <h2 className="font-semibold text-sm">{item.title}</h2>
                <p className="text-gray-600 text-sm">
                  ₹ {item.price} * {item.quantity} =
                  <span className="font-semibold">
                    {" "}
                    ₹ {(item.price * item.quantity).toFixed(2)}
                  </span>
                </p>
              </div>
            </div>
            <div className="flex items-centergap-3">
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white w-8 h-8 flex items-center justify-center rounded hover:bg-red-600"
              >
                -
              </button>
              <span className="w-8 text-center font-semibold">
                {item.quantity}
              </span>
              <button
                onClick={() => addToCart(item)}
                className="bg-green-500 text-white w-8 h-8 flex items-center justify-center rounded hover:bg-green-600"
              >
                +
              </button>
            </div>
            <button
              onClick={() => deleteFromCart(item.id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="mt-8 flex justify-between items-center bg-gray-100 p-4 rounded">
        <div className="text-lg font-semibold">
          Total:₹ {totalPrice.toFixed(2)}
        </div>
        <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
          Checkout
        </button>
      </div>
    </div>
  );
}
