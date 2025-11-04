import React from "react";
import { Link, NavLink } from "react-router";
import Logo from "../assets/logo.png";
import { Github } from "lucide-react";
const Navbar = () => {
  return (
    <div className="navbar bg-base-100 px-5 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink to="/" className=" font-bold">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/apps" className=" font-bold">
                Apps
              </NavLink>
            </li>
            <li>
              <NavLink to="/install" className=" font-bold">
                Installation
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-start">
          <Link
            to="/"
            className=" font-bold btn btn-ghost text-blue-500 text-3xl hover:scale-104"
          >
            <div className="flex gap-3 items-center">
              <img className="w-8" src={Logo} alt="" />
              <h1>HERO.IO</h1>
            </div>
          </Link>
        </div>
      </div>
      <div className="navbar-center flex "></div>

      <div className="navbar-center">
        <ul className="menu menu-horizontal  text-lg px-1 lg:flex hidden gap-6">
          <li>
            <NavLink to="/" className="font-black">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/apps" className="font-bold text-blue-700">
              Apps
            </NavLink>
          </li>
          <li className="font-bold">
            <NavLink to="/install">Installation</NavLink>
          </li>
        </ul>
      </div>

      <div className="navbar-end">
        <a
          href="https://github.com/tonmoy-20"
          target="_blank"
          rel="noreferrer"
          className="btn text-white
           bg-gradient-to-r from-blue-500 to-purple-500
    
          font-bold flex items-center gap-2 hover:scale-104"
        >
          <Github />
          Contribute
        </a>
      </div>
    </div>
  );
};

export default Navbar;
