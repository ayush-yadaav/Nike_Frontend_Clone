import { useState } from "react";
import { Link } from "react-router-dom";

import "./Signup.css";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    window.alert("Signup page UI is ready. Connect your backend to create accounts.");
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <img src="/assets/nike-logo-192x192.svg" alt="Nike" />
        <p className="auth-kicker">BECOME A NIKE MEMBER</p>
        <h1>Join Us</h1>
        <p className="auth-subtitle">Create your account and get moving.</p>

        <label htmlFor="signup-name">Name</label>
        <input
          id="signup-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your name"
          required
        />

        <label htmlFor="signup-email">Email address</label>
        <input
          id="signup-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          required
        />

        <label htmlFor="signup-password">Password</label>
        <input
          id="signup-password"
          type="password"
          minLength="6"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Create a password"
          required
        />

        <button type="submit" className="auth-submit">Create Account</button>

        <p className="auth-switch">
          Already a member? <Link to="/login">Sign In</Link>
        </p>
      </form>
    </main>
  );
}

export default Signup;