import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-green-600">
        BaramatiMart
      </Link>

      <div className="space-x-6">
        <Link to="/" className="hover:text-green-600">Home</Link>
        <Link to="/cart" className="hover:text-green-600">Cart</Link>
        <Link to="/login" className="bg-green-600 text-white px-4 py-2 rounded">
          Login
        </Link>
      </div>
    </nav>
  );
}