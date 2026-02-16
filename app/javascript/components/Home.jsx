import React, { useEffect, useState } from "react";

export default () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState({});

  async function checkLogin() {
    const url = "/user/me";

    const response = await fetch(url, {
      method: "GET",
      credentials: "include",
    });

    if (response.ok) {
      let data = await response.json();
      setUser(data);
    } else {
      setUser({});
    }
  }

  useEffect(() => {
    checkLogin();
  }, []);

  return (
    <>
      <div>
        <p>current user: {user.email}</p>
      </div>
      <button
        onClick={async (e) => {
          await logout(e);
          window.location.reload();
        }}
      >
        Logout
      </button>

      <form action="">
        <label htmlFor="femail">Email</label>
        <input
          type="text"
          id="femail"
          name="femail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="fpassword">Password</label>
        <input
          type="password"
          id="fpassword"
          name="fpassword"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          onClick={async (e) => {
            await login(e, email, password);
            checkLogin();
          }}
        >
          Log in
        </button>
      </form>
    </>
  );
};

async function login(e, email, password) {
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

  if (response.status < 300) {
    // Reload needed for the new CSRF token
    window.location.reload();
  } else {
    console.log("Login failed");
  }
}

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
}
