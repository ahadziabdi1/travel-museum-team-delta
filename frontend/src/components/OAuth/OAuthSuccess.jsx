// OAuthSuccess.jsx
import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const OAuthSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get("token");
    const user = params.get("user");

    if (token && user) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", user);
      navigate("/");
      window.location.reload();
    } else {
      navigate("/signin");
    }
  }, [location, navigate]);

  return <div>Signing you in...</div>;
};

export default OAuthSuccess;
