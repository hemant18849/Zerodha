/* import React from "react";

function Signup() {
  return (
    <div className="container p-7 mt-7">
      <div className="container text-center p-7 mt-7">
        <h3>Open a free demat and trading account online</h3>
        <p className="mt-7 p-7">
          Start investing brokerage free and join a community of 1.8+ crore
          investors and traders
        </p>
      </div>
      <div className="container row">
        <div className="col-6">
          <img
            src="./media/images/signup.jpeg"
            alt="signup img"
            className="img-fluid"
          ></img>
        </div>
        <div className="col-6">
          <h2>Signup Now</h2>
          <p>Or track your existing application</p>
          <p>By proceeding, you agree to the Zerodha terms & privacy policy</p>
          <p>
            Looking to open NRI account?{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              Click here
            </a>
          </p>
        </div>
      </div>
      <form>
        <div classname="container  mt-7">
          <h2 style={{ textAlign: "center", color: "#0dcaf0" }}>
            Create Account
          </h2>
          <label for="exampleFormControlInput" class="form-label mb-2">
            Email address
          </label>
          <input
            type="email"
            class="form-control"
            id="exampleFormControlInput"
            placeholder="name@example.com"
          ></input>


          <label for="inputPassword5" class="form-label">
            Password
          </label>
          <input
            type="password"
            class="form-control"
            id="inputPassword5"
            placeholder="Password"
          ></input>
          <button
            type="submit"
            class="btn mt-7 center"
            style={{ backgroundColor: "#0dcaf0", border: "none"  }}
          >
            Create Account
          </button>
        
        </div>
      </form>
    </div>
  );
}

export default Signup;
 */




import React, { useState } from "react";
import "./Signup.css";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Signup Data:", formData);

    alert("Signup successful!");
  }; */


  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "https://zerodha-silk.vercel.app/api/auth/signup",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      }
    );

    const data = await response.json();

    if (response.ok && data.success) {
      alert("Signup successful!");

      // Redirect to Dashboard
      window.location.href = "https://zerodha-tj27.vercel.app/dashboard";
    } else {
      alert(data.message || "Signup failed");
    }

  } catch (error) {
    console.error("Signup error:", error);
    alert("Backend connection failed!");
  }
};


  return (
    <div className="signup-container">
      <div className="signup-card">

        <div className="signup-logo">
          <h2>zerodha</h2>
          <span>Open your trading account</span>
        </div>

        <h1>Create an account</h1>
        <p className="signup-subtitle">
          Start investing in stocks, mutual funds and more.
        </p>

        <form onSubmit={handleSubmit}>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            name="mobile"
            placeholder="Enter 10 digit mobile number"
            pattern="[0-9]{10}"
            value={formData.mobile}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create a password"
            minLength="8"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Create Account
          </button>

        </form>

        <p className="login-link">
          Already have an account?
          <a href="/login"> Login</a>
        </p>

        <p className="terms">
          By creating an account, you agree to our
          <a href="#"> Terms & Conditions</a>.
        </p>

      </div>
    </div>
  );
}

export default Signup;