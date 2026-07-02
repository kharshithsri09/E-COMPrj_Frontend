import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link, useParams } from "react-router-dom";

function ResetPassword() {
  const navigate = useNavigate();
  const { token } = useParams();

  const [formData, setFormData] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  function showBootstrapToast(message, type = "success") {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      showBootstrapToast("Passwords do not match", "danger");
      return;
    }

    try {
      const url = `https://harshith-ecomprj.duckdns.org/api/resetpassword/${token}`;

      const payload = {
        password: formData.newPassword,
        confirm_password: formData.confirmPassword,
      };

      const res = await axios.post(url, payload, {
        withCredentials: true,
      });

      showBootstrapToast(
        res.data?.message || "Password reset successful",
        "success"
      );

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      showBootstrapToast(
        error.response?.data?.message ||
          "Failed to reset password",
        "danger"
      );
    }
  }

  if (!token) {
    return (
      <>
        <div className="container mt-5">
          <div className="alert alert-danger">
            Invalid or expired reset token.
          </div>

          <Link
            className="btn btn-success"
            to="/forgot-password"
          >
            Go to Forgot Password
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />

      <style>{`
        .reset-page{
          min-height:100vh;
          background:#f5f5f5;
          display:flex;
          justify-content:center;
          align-items:center;
          padding:40px 20px;
        }

        .reset-card{
          width:100%;
          max-width:520px;
          background:white;
          padding:40px;
          border-radius:20px;
          box-shadow:0 8px 20px rgba(0,0,0,0.1);
        }

        .reset-title{
          text-align:center;
          font-size:38px;
          font-weight:bold;
          color:#202124;
          margin-bottom:25px;
        }

        .form-label{
          font-weight:600;
        }

        .form-control{
          border-radius:10px;
          padding:12px;
        }

        .reset-btn{
          width:100%;
          background:#96bf48;
          color:white;
          border:none;
          padding:14px;
          border-radius:10px;
          font-size:18px;
          font-weight:600;
        }

        .reset-btn:hover{
          background:#7fa837;
        }

        .custom-toast{
          position:fixed;
          top:20px;
          right:20px;
          z-index:9999;
          min-width:320px;
        }
      `}</style>

      {showToast && (
        <div
          className={`toast show align-items-center text-white bg-${toastType} border-0 custom-toast`}
        >
          <div className="d-flex">
            <div className="toast-body">
              {toastMessage}
            </div>

            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              onClick={() => setShowToast(false)}
            ></button>
          </div>
        </div>
      )}

      <div className="reset-page">
        <div className="reset-card">

          <h1 className="reset-title">
            Reset Password
          </h1>

          <p className="text-center text-muted mb-4">
            Enter your new password below.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">
                New Password
              </label>

              <input
                type="password"
                className="form-control"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                placeholder="Enter new password"
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label">
                Confirm Password
              </label>

              <input
                type="password"
                className="form-control"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm new password"
                required
              />
            </div>

            <button
              type="submit"
              className="reset-btn"
            >
              Reset Password
            </button>

          </form>

          <div className="text-center mt-3">
            <Link to="/login">
              Back to Login
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}

export default ResetPassword;
