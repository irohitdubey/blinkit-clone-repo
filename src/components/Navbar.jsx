import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { cart, searchQuery, setSearchQuery } = useContext(CartContext);
  return (
    <nav className="bg-white sticky top-0 z-50 px-6 py-4 flex flex-col md:flex-row md:justify-between md:items-center gap-4 shadow-md">
      <Link to="/" className="text-2xl font-bold text-green-900">
        Blinkit
      </Link>
      <div>
        <input
          type="text"
          placeholder="🔍 Search product..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 border rounded"
        />
      </div>

      <div className="flex items-center gap-6">
        <Link to="/" className="text-green-900 font-medium hover:underline">
          Login
        </Link>
        <Link
          to="/cart"
          className="relative text-green-900 font-medium hover:underline"
        >
          Cart 🛒
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
              {cart.length}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}
