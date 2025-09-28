import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="flex items-center justify-center flex-col gap-5 mt-3 p-4">
      <h1 className="text-3xl font-bold">My Blog</h1>
      <nav>
        <ul className="flex gap-6 text-lg">
          <li>
            <NavLink
              to="/travel"
              className={({ isActive }) =>
                `px-3 py-1 rounded transition-colors ${
                  isActive ? "bg-blue-500 text-white" : "hover:text-blue-500"
                }`
              }
            >
              Travel
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/food"
              className={({ isActive }) =>
                `px-3 py-1 rounded transition-colors ${
                  isActive ? "bg-blue-500 text-white" : "hover:text-blue-500"
                }`
              }
            >
              Food
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/tech"
              className={({ isActive }) =>
                `px-3 py-1 rounded transition-colors ${
                  isActive ? "bg-blue-500 text-white" : "hover:text-blue-500"
                }`
              }
            >
              Tech
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
