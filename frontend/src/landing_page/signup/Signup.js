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