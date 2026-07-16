import { useState } from "react";

const LoginModal = ({ show, setShow }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (username === "admin" && password === "1234") {
      alert("Login Successful");
      setShow(false);
      setUsername("");
      setPassword("");
    } else {
      alert("Invalid Username or Password");
    }
  };

  if (!show) return null;

  return (
    <div className="login-modal" onClick={() => setShow(false)}>
      <div
        className="login-box"
        onClick={(e) => e.stopPropagation()}
      >
        <span
          className="close-btn"
          onClick={() => setShow(false)}
        >
          &times;
        </span>

        <h2>Login</h2>

        <input
          type="text"
          className="username"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="login-submit"
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default LoginModal;