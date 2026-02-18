import React from "react";
import { useAuth } from "../contexts/AuthContext";

export default () => {
  const { authUser, setAuthUser, isLoggedIn, setIsLoggedIn } = useAuth();

  async function logout(e) {
    e.preventDefault();

    const url = "/api/users/sign_out";

    const token = document.querySelector('meta[name="csrf-token"]').content;

    const response = await fetch(url, {
      method: "DELETE",
      credentials: "include",
      headers: {
        "X-CSRF-Token": token,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });

    window.location.reload();
  }

  return (
    <nav>
      <span className="logo">Messaging App</span>

      <div>
        {isLoggedIn ? <span>{authUser.email}</span> : null}
        <button onClick={(e) => logout(e)}>Log out</button>
      </div>
    </nav>
  );
};
