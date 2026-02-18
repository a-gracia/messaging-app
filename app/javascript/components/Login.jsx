import React from "react";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Navigate } from "react-router-dom";

export default () => {
  const { authUser, setAuthUser, isLoggedIn, setIsLoggedIn } = useAuth();

  if (isLoggedIn) {
    return <Navigate to="/"></Navigate>;
  }

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function login(e) {
    e.preventDefault();

    const url = "/api/users/sign_in";
    const postData = { user: { email, password } };
    const token = document.querySelector('meta[name="csrf-token"]').content;
    const response = await fetch(url, {
      method: "POST",
      credentials: "include",
      headers: {
        "X-CSRF-Token": token,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(postData),
    });

    const data = await response.json();

    if (response.ok) {
      // Reload needed for the new CSRF token
      window.location.reload();
    }
  }

  return (
    <div className="login-container">
      <div className="login">
        <h1>Welcome to Messaging App</h1>

        <form action="">
          <input
            type="text"
            id="femail"
            name="femail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />

          <input
            type="password"
            id="fpassword"
            name="fpassword"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
          <button
            type="submit"
            onClick={async (e) => {
              await login(e);
            }}
          >
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};
