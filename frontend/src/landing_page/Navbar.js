/* import React from "react";
import {Link} from "react-router-dom";

function Navbar() {
  return (
    <nav
      class="navbar navbar-expand-lg border-bottom"
      style={{ backgroundColor: "#FFF" }}
    >
      <div class="container p-2">
        <Link class="navbar-brand" to="/">
          <img
            src="media/images/logo.svg"
            style={{ width: "25%" }}
            alt="Logo"
          />
        </Link>

        <ul class="nav ">
          <li class="nav-item">
            <Link class="nav-link "  to="/signup">
              Signup
            </Link>
          </li>



          <li class="nav-item">
            <Link class="nav-link "  to="/Login">
              Login
            </Link>
          </li>




          <li class="nav-item">
            <Link class="nav-link" to="/about">
              About
            </Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link" to="/product">
              Products
            </Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link" to="/pricing">
             Pricing
            </Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link" to="/support">
              Support
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
 */


import React from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="zd-nav">
      <div className="zd-inner">
        <Link to="/">
          <img src="media/images/logo.svg" alt="Zerodha" width="130" />
        </Link>
        <nav>
          <NavLink to="/signup">Signup</NavLink>
          <NavLink to="/login">login</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/product">Products</NavLink>
          <NavLink to="/pricing">Pricing</NavLink>
          <NavLink to="/support">Support</NavLink>
          <span>☰</span>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;