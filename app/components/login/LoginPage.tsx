import { useState } from "react";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";
export default function Login() {
  const [show, setShow] = useState(false);

  return (
    <div className="container">
      <div className="left">
        <h4>We happy to help</h4>
        <h1>WELCOME</h1>
        <div className="line" />
      </div>

      <div className="right">
        <h2>Login</h2>

        <div className="inputBox">
          <input placeholder="Enter your email" />
          <span>✉</span>
        </div>

        <div className="inputBox">
          <input
            type={show ? "text" : "password"}
            placeholder="Enter your password"
            autoComplete="current-password"
          />

          <button
            type="button"
            className="eye"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? <MdVisibility /> : <MdVisibilityOff />}
          </button>
        </div>

        <a className="forgot">Forgot your password?</a>

        <button className="btn">Login</button>

        <p className="register">
          Don’t have an account? <span>Register</span>
        </p>
      </div>
    </div>
  );
}
