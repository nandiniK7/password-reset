import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../api";
import AuthCard from "../components/AuthCard";

function Login() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    email: location.state?.email || "",
    password: "",
  });
  const [success, setSuccess] = useState("");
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
    setSuccess("");
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/api/auth/login`, {
        email: formData.email.trim(),
        password: formData.password,
      });
      setSuccess(response.data?.message || "Login successful.");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      icon="bi-box-arrow-in-right"
      title="Login"
      subtitle="Sign in with your registered email and password."
    >
      <form onSubmit={handleSubmit} noValidate>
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

        <div className="mb-3">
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

        {error && (
          <div className="alert alert-danger py-2" role="alert">
            <i className="bi bi-exclamation-circle me-2" aria-hidden="true" />
            {error}
          </div>
        )}

        {success && (
          <div className="alert alert-success py-2" role="status">
            <i className="bi bi-check-circle me-2" aria-hidden="true" />
            {success}
          </div>
        )}

        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
              Signing in...
            </>
          ) : (
            <>
              <i className="bi bi-box-arrow-in-right me-2" aria-hidden="true" />
              Login
            </>
          )}
        </button>
      </form>

      <p className="text-center small mt-4 mb-1">
        <Link to="/forgot-password" state={{ email: formData.email.trim() }}>
          Forgot your password?
        </Link>
      </p>
      <p className="text-center text-secondary small mb-0">
        Don&apos;t have an account? <Link to="/">Register</Link>
      </p>
    </AuthCard>
  );
}

export default Login;
