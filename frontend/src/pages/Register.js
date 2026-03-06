import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";
import api from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/register", { name, email, password });
      toast.success("Registration successful! Please login 🙏");
      navigate("/login");
    } catch (err) {
      const msg = err.response?.data?.message || "Registration failed. Please try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1a0a0a 0%, #3d1c00 50%, #7b1f1f 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem 1rem",
      position: "relative",
      overflow: "hidden"
    }}>
      <div style={{
        position: "absolute", bottom: "10%", left: "5%",
        width: 350, height: 350,
        background: "radial-gradient(circle, rgba(123,31,31,0.12) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none"
      }} />

      <div className="w-100" style={{ maxWidth: 440 }}>
        <div className="text-center mb-4 animate-fade-up">
          <div style={{
            width: 72, height: 72,
            background: "linear-gradient(135deg, #f4901e, #f7b733)",
            borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "2rem",
            margin: "0 auto 1rem",
            boxShadow: "0 8px 24px rgba(244,144,30,0.4)"
          }}>🕉</div>
          <h2 style={{ fontFamily: "'Cinzel', serif", color: "white", fontWeight: 700, fontSize: "1.6rem", marginBottom: "4px" }}>
            DarshanEase
          </h2>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.9rem" }}>Begin your spiritual journey</p>
        </div>

        <div className="glass-card p-4 p-md-5 animate-fade-up-delay-1">
          <h3 style={{ fontWeight: 700, color: "#2c1810", marginBottom: "1.75rem", fontSize: "1.3rem" }}>
            Create Account
          </h3>

          <form onSubmit={handleRegister}>
            <div className="mb-3">
              <label style={{ fontWeight: 500, color: "#4a3728", fontSize: "0.9rem", marginBottom: "6px", display: "block" }}>
                Full Name
              </label>
              <div style={{ position: "relative" }}>
                <FiUser size={16} color="#f4901e" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type="text"
                  className="form-control-custom"
                  placeholder="Your full name"
                  style={{ paddingLeft: 40 }}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label style={{ fontWeight: 500, color: "#4a3728", fontSize: "0.9rem", marginBottom: "6px", display: "block" }}>
                Email Address
              </label>
              <div style={{ position: "relative" }}>
                <FiMail size={16} color="#f4901e" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type="email"
                  className="form-control-custom"
                  placeholder="you@example.com"
                  style={{ paddingLeft: 40 }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label style={{ fontWeight: 500, color: "#4a3728", fontSize: "0.9rem", marginBottom: "6px", display: "block" }}>
                Password
              </label>
              <div style={{ position: "relative" }}>
                <FiLock size={16} color="#f4901e" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type={showPass ? "text" : "password"}
                  className="form-control-custom"
                  placeholder="Min. 6 characters"
                  style={{ paddingLeft: 40, paddingRight: 44 }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: "absolute", right: 14, top: "50%",
                    transform: "translateY(-50%)",
                    background: "none", border: "none",
                    color: "#8a7060", cursor: "pointer", padding: 0
                  }}
                >
                  {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
              {password && (
                <div style={{ marginTop: "6px" }}>
                  <div style={{ height: 4, borderRadius: 2, background: "#eee", overflow: "hidden" }}>
                    <div style={{
                      height: "100%",
                      width: password.length < 6 ? "33%" : password.length < 10 ? "66%" : "100%",
                      background: password.length < 6 ? "#e74c3c" : password.length < 10 ? "#f39c12" : "#27ae60",
                      transition: "all 0.3s ease",
                      borderRadius: 2
                    }} />
                  </div>
                  <p style={{ fontSize: "0.75rem", color: password.length < 6 ? "#e74c3c" : password.length < 10 ? "#f39c12" : "#27ae60", marginTop: "4px" }}>
                    {password.length < 6 ? "Weak" : password.length < 10 ? "Moderate" : "Strong"}
                  </p>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="btn-saffron w-100"
              style={{ padding: "13px", fontSize: "1rem", justifyContent: "center" }}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" />
                  Creating Account...
                </>
              ) : (
                <>Create Account <FiArrowRight size={17} /></>
              )}
            </button>
          </form>

          <p className="text-center mt-4" style={{ color: "#6b5d52", fontSize: "0.9rem", marginBottom: 0 }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#f4901e", fontWeight: 600, textDecoration: "none" }}>
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;