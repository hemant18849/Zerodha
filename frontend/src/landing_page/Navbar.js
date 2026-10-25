import React from "react";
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
