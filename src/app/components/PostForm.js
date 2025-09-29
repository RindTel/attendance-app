"use client";

import { useState } from "react";

export default function PostForm() {
  const [commitLink, setCommitLink] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    
    if (!commitLink) {
      setMessage("Please enter a commit link.");
      return;
    }

   
    if (!commitLink.startsWith("http://") && !commitLink.startsWith("https://")) {
      setMessage("Please enter a valid URL.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("You are not logged in.");
      return;
    }

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ commitLink }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Commit submitted!");
        setCommitLink("");
      } else {
        setMessage(`${data.error}`);
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Submit your Git Commit Link</h2>
      <input
        type="text"
        placeholder="https://github.com/..."
        value={commitLink}
        onChange={(e) => setCommitLink(e.target.value)}
      /><br />
      <button type="submit">Submit</button>
      {message && <p>{message}</p>}
    </form>
  );
}
