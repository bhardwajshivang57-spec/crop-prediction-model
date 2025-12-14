import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md px-10 py-4 flex justify-between items-center">
      <h1 className="text-3xl font-bold text-green-700">
        Crop Prediction Model
      </h1>

      <ul className="flex gap-6 font-medium text-gray-700">
        <li>
          <Link to="/" className="hover:text-green-600">
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-green-600">
            About
          </Link>
        </li>
        <li>
          <Link to="/predict" className="hover:text-green-600">
            Predict
          </Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-green-600">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
