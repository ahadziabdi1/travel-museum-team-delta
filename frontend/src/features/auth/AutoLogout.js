import { useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AutoLogout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const decoded = jwtDecode(token);
      const expiryTimeMs = decoded.exp * 1000;
      const currentTimeMs = Date.now();
      const timeoutDuration = expiryTimeMs - currentTimeMs;

      if (timeoutDuration <= 0) {
        // Already expired
        handleLogout();
      } else {
        const logoutTimer = setTimeout(() => {
          handleLogout();
        }, timeoutDuration);

        return () => clearTimeout(logoutTimer);
      }
    } catch (err) {
      console.error("Invalid token", err);
      handleLogout();
    }

    function handleLogout() {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      toast.info("Session expired. You've been logged out.", {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
      setTimeout(() => {
        navigate("/");
        window.location.reload();
      }, 3000); 
    }

  }, []);

  return null;
};

export default AutoLogout;