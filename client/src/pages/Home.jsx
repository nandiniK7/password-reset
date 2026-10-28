import { Navigate, useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

function Home() {
  const navigate = useNavigate();
  const user = getStoredUser();

  if (!user) {
    return <Navigate to="/" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <AuthCard icon="bi-person-check" title={`Welcome, ${user.name}!`} subtitle={`Logged in as ${user.email}`}>
      <div className="alert alert-success py-2" role="status">
        <i className="bi bi-check-circle me-2" aria-hidden="true" />
        Login successful.
      </div>

      <button type="button" className="btn btn-outline-primary w-100" onClick={handleLogout}>
        <i className="bi bi-box-arrow-right me-2" aria-hidden="true" />
        Logout
      </button>
    </AuthCard>
  );
}

export default Home;
