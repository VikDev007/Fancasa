import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setField, loginUser } from "../redux/authSlice";
import "./LoginComponent.css";

const LoginComponent = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loginInput, password, error, loading, user } = useSelector(
    (state) => state.auth
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!loginInput || !password) {
      return;
    }

    const resultAction = await dispatch(
      loginUser({ loginInput, password })
    );

    // ✅ Navigate after success
    if (loginUser.fulfilled.match(resultAction)) {
      const role = resultAction.payload.role;

      if (role === "ROLE_ADMIN") {
        navigate("/fanzone/admin");
      } else {
        navigate("/fanzone");
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">Sign In</h1>

        <form onSubmit={handleSubmit}>
          <label className="login-label">Email or Username</label>
          <input
            type="text"
            className="login-input"
            value={loginInput || ""}
            onChange={(e) =>
              dispatch(setField({ field: "loginInput", value: e.target.value }))
            }
          />

          <label className="login-label">Password</label>
          <input
            type="password"
            className="login-input"
            value={password || ""}
            onChange={(e) =>
              dispatch(setField({ field: "password", value: e.target.value }))
            }
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Logging in..." : "Continue"}
          </button>
        </form>

        <p className="signup-text">
          Don’t have an account?{" "}
          <a href="/signup" className="signup-link">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginComponent;