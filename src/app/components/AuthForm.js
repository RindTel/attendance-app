"use client";

import { useState } from "react";

export default function AuthForm({ type = "login", onRegistered }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

   
    if (!username || !password) {
      setMessage("Please enter both username and password.");
      return;
    }

    try {
      const res = await fetch(`/api/${type}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        if (type === "register") {
          setMessage("Registered! Please log in.");
          if (onRegistered) onRegistered(); 
          setUsername("");
          setPassword("");
        } else {
          setMessage("Logged in!");
          localStorage.setItem("token", data.token);
          window.location.reload();
        }
      } else {
        setMessage(` ${data.error}`);
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{type === "register" ? "Register" : "Login"}</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      /><br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /><br />
      <button type="submit">{type === "register" ? "Sign Up" : "Log In"}</button>
      {message && <p>{message}</p>}
    </form>
  );
}
