"use client";

import { useEffect, useState } from "react";
import AuthForm from "./components/AuthForm";
import PostForm from "./components/PostForm";

export default function HomePage() {
  const [user, setUser] = useState(null);
  const [adminPosts, setAdminPosts] = useState([]);
  const [authMode, setAuthMode] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch("/api/verify-token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);

          s
          if (data.user.role === "admin") {
            fetch("/api/posts", {
              headers: { Authorization: `Bearer ${token}` },
            })
              .then((res) => res.json())
              .then((posts) => setAdminPosts(posts));
          }
        }
      });
  }, []);

 
  
  function handleLogout() {
    localStorage.removeItem("token");
    setUser(null);
    setAuthMode(null);
    setAdminPosts([]);
  }


  if (!user) {
    if (!authMode) {
      return (
        <div>
          <h1>Welcome!</h1>
          <button onClick={() => setAuthMode("register")}>Register</button>
          <button onClick={() => setAuthMode("login")}>Login</button>
        </div>
      );
    }

    
    return (
      <div>
        <button onClick={() => setAuthMode(null)}>← Back</button>
        <AuthForm
          type={authMode}
          onRegistered={() => setAuthMode("login")} 
        />
      </div>
    );
  }

  if (user.role === "admin") {
    return (
      <div>
        <button onClick={handleLogout}>Logout</button>
        <h1>Admin Dashboard</h1>
        <h2>Latest commits from users:</h2>
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>Username</th>
              <th>Commit Link</th>
              <th>Submitted At</th>
            </tr>
          </thead>
          <tbody>
            {adminPosts.map((p, i) => (
              <tr key={i}>
                <td>{p.username}</td>
                <td>
                  <a href={p.commitLink} target="_blank" rel="noreferrer">{p.commitLink}</a>
                </td>
                <td>{new Date(p.submittedAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div>
      <button onClick={handleLogout}>Logout</button>
      <h1>Welcome, {user.username}</h1>
      <PostForm />
    </div>
  );
}
