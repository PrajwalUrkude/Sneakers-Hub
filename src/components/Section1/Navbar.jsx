import React from "react";
import logo from "../../img/logo.png";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  let navigate = useNavigate();
  return (
    <div className="bg-white">
      <nav className="flex justify-around mt-5 bg-gray-200 rounded-xl mx-4">
        <img className="w-20 h-20 mr-138" src={logo} alt="" />
        <div>
          <ul className="flex list-none gap-7 font-bold text-md ">
            <Link
              className="my-6 hover:scale-90 hover:underline decoration-2 hover:text-orange-400 cursor-pointer"
              to="/"
            >
              Home
            </Link>
            <Link
              className="my-6 hover:scale-90 hover:underline decoration-2 hover:text-orange-400 cursor-pointer"
              to="/service"
            >
              Services
            </Link>
            <Link
              className="my-6 hover:scale-90 hover:underline decoration-2 hover:text-orange-400 cursor-pointer"
              to="/about"
            >
              About Us
            </Link>
            <Link
              className="my-6 hover:scale-90 hover:underline decoration-2 hover:text-orange-400 cursor-pointer"
              to="/contact"
            >
              Contact Us
            </Link>
            <button
              onClick={() => {
                navigate("/signup");
              }}
              className="hover:bg-orange-800 hover:scale-105 bg-orange-500 px-8 my-4 rounded-4xl text-white cursor-pointer"
            >
              Sign Up
            </button>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
