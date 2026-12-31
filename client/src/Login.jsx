
import { useState } from "react";
import "./Login.css";

function Login({ onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    console.log("Email:", email);
    console.log("Password:", password);

    alert("Login button working!");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>JobTracker</h1>
        <p>Welcome back! Login to your account.</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p>
  Don't have an account?
  <button type="button" onClick={onRegister}>
    Register
  </button>
</p>
      </div>
    </div>
  );
}

export default Login;
