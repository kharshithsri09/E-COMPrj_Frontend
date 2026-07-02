import React, { useState } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();
  const location = useLocation();

  const [role, setRole] = useState(location.state?.role || "user");
  const [formData, setFormData] = useState({ email: "" });

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  function showBootstrapToast(message, type = "success") {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  }

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const url = `https://harshith-ecomprj.duckdns.org/api/forgotpassword`;

      const payload = {
        role,
        email: formData.email,
      };

      const res = await axios.post(url, payload, { withCredentials: true });

      // backend may return token for resetting password, or only a message.
      // if token is not returned, reset page will still open (it will show an error).
      const token = res.data?.token || res.data?.resetToken || "";

      showBootstrapToast(res.data?.message || "Reset link/request processed", "success");

      setTimeout(() => {
        navigate("/reset-password", {
          state: {
            token,
            role,
          },
        });
      }, 800);
    } catch (error) {
      showBootstrapToast(
        error.response?.data?.message || "Failed to send forgot password request",
        "danger"
      );
    }
  }

  return (
    <>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />

      <style>{`
        .forgot-page{
          min-height: 100vh;
          background: #f5f5f5;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px 20px;
        }

        .forgot-card{
          width: 100%;
          max-width: 500px;
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
        }

        .forgot-title{
          text-align: center;
          font-size: 38px;
          font-weight: bold;
          color: #202124;
          margin-bottom: 25px;
        }

        .form-label{
          font-weight: 600;
          color: #3f4246;
        }

        .form-control{
          border-radius: 10px;
          padding: 12px;
        }

        .forgot-btn{
          width: 100%;
          background: #96bf48;
          color: white;
          border: none;
          padding: 14px;
          border-radius: 10px;
          font-size: 18px;
          font-weight: 600;
          transition: 0.3s;
        }

        .forgot-btn:hover{
          background: #7fa837;
        }

        .top-links{
          text-align: center;
          margin-top: 18px;
          color: #5f6368;
        }

        .top-links a{
          color: #96bf48;
          text-decoration: none;
          font-weight: 600;
        }

        .custom-toast{
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 9999;
          min-width: 320px;
          border-radius: 12px;
        }

        @media(max-width:768px){
          .forgot-card{ padding: 25px; }
          .forgot-title{ font-size: 30px; }
          .custom-toast{ right: 10px; left: 10px; min-width: auto; }
        }
      `}</style>

      {showToast && (
        <div
          className={`toast show align-items-center text-white bg-${toastType} border-0 custom-toast`}
          role="alert"
        >
          <div className="d-flex">
            <div className="toast-body">{toastMessage}</div>
            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              onClick={() => setShowToast(false)}
            ></button>
          </div>
        </div>
      )}

      <div className="forgot-page">
        <div className="forgot-card">
          <h1 className="forgot-title">Forgot Password</h1>

          <div className="mb-4">
            <label className="form-label d-block">Reset For</label>

            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="role"
                value="user"
                checked={role === "user"}
                onChange={(e) => setRole(e.target.value)}
              />
              <label className="form-check-label">User</label>
            </div>

            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="role"
                value="admin"
                checked={role === "admin"}
                onChange={(e) => setRole(e.target.value)}
              />
              <label className="form-check-label">Admin</label>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="forgot-btn">
              Continue
            </button>
          </form>

          <div className="top-links">
            Remembered your password?{" "}
            <Link to="/login" state={{ role }}>
              Login
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default ForgotPassword;