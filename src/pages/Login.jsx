import { useState } from "react";
import { Link } from "react-router-dom";

import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    window.alert("Login page UI is ready. Connect your backend to enable login.");
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <img src="/assets/nike-logo-192x192.svg" alt="Nike" />
        <p className="auth-kicker">YOUR ACCOUNT FOR EVERYTHING NIKE</p>
        <h1>Welcome back</h1>
        <p className="auth-subtitle">Sign in to your Nike account.</p>

        <label htmlFor="login-email">Email address</label>
        <input
          id="login-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          required
        />

        <label htmlFor="login-password">Password</label>
        <input
          id="login-password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter your password"
          required
        />

        <button type="submit" className="auth-submit">Sign In</button>

        <p className="auth-switch">
          Not a member? <Link to="/signup">Join Us</Link>
        </p>
      </form>
    </main>
  );
}

export default Login;