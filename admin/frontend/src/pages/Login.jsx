
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, Eye, EyeOff } from "lucide-react";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

 
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: form.email,
        password: form.password,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      alert(result.message || "Login failed");
      return;
    }

    if (result.success) {
      // Store authentication data
      localStorage.setItem("adminToken", result.data.token);
      localStorage.setItem(
        "adminData",
        JSON.stringify(result.data)
      );

      alert("Login successful!");

      navigate("/dashboard");
    }

  } catch (error) {
    console.error("Login error:", error);
    alert("Unable to connect to server. Please try again.");
  }
};


  return (
    <div className="login-wrapper">
      <div className="login-card">

        <div className="login-logo">
          <h2>PINEN<span>PICK</span></h2>
          <p>Admin Panel</p>
        </div>

        <div className="login-heading">
          <h3>Welcome Back!</h3>
          <p>Sign in to access your admin dashboard.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="login-field">
            <label>Email Address</label>
            <div className="login-input">
              <Mail size={19} />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="login-field">
            <label>Password</label>
            <div className="login-input">
              <LockKeyhole size={19} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          <button type="submit" className="login-btn">
            Sign In
          </button>

        </form>

        <div className="login-footer">
          © 2026 PinenPick. All Rights Reserved.
        </div>

      </div>
    </div>
  );
};

export default Login;
