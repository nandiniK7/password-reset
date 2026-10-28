import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../api";
import AuthCard from "../components/AuthCard";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    email: location.state?.email || "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/api/auth/login`, {
        email: formData.email.trim(),
        password: formData.password,
      });
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/home");
    } catch (err) {
      setError(
        err.response
          ? err.response.data?.message || "Login failed. Please try again."
          : "Unable to reach the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard icon="bi-box-arrow-in-right" title="Login" subtitle="Sign in with your email and password.">
      {location.state?.registered && (
        <div className="alert alert-success py-2" role="status">
          <i className="bi bi-check-circle me-2" aria-hidden="true" />
          Registration successful. Please log in.
        </div>
      )}

      {location.state?.passwordReset && (
        <div className="alert alert-success py-2" role="status">
          <i className="bi bi-check-circle me-2" aria-hidden="true" />
          Password reset successfully. Log in with your new password.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <div className="input-group">
            <span className="input-group-text"><i className="bi bi-envelope" aria-hidden="true" /></span>
            <input
              id="email"
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>
        </div>

        <div className="mb-2">
          <label htmlFor="password" className="form-label">Password</label>
          <div className="input-group">
            <span className="input-group-text"><i className="bi bi-lock" aria-hidden="true" /></span>
            <input
              id="password"
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
            />
          </div>
        </div>

        <div className="text-end small mb-3">
          <Link to="/forgot-password" state={{ email: formData.email.trim() }}>
            Forgot password?
          </Link>
        </div>

        {error && (
          <div className="alert alert-danger py-2" role="alert">
            <i className="bi bi-exclamation-circle me-2" aria-hidden="true" />
            {error}
          </div>
        )}

        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
              Logging in...
            </>
          ) : (
            <>
              <i className="bi bi-box-arrow-in-right me-2" aria-hidden="true" />
              Login
            </>
          )}
        </button>
      </form>

      <p className="text-center text-secondary small mt-4 mb-0">
        Don&apos;t have an account? <Link to="/register">Register</Link>
      </p>
    </AuthCard>
  );
}

export default Login;
