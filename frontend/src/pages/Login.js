import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || "/";

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data.token, res.data.user);
      toast.success(`Welcome back, ${res.data.user?.name || "Devotee"}! 🙏`);
      navigate(from, { replace: true });
    } catch (err) {
      const msg = err.response?.data?.message || "Invalid credentials. Please try again.";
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
        position: "absolute", top: "20%", right: "10%",
        width: 400, height: 400,
        background: "radial-gradient(circle, rgba(244,144,30,0.08) 0%, transparent 70%)",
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
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.9rem" }}>Welcome back, devotee</p>
        </div>

        <div className="glass-card p-4 p-md-5 animate-fade-up-delay-1">
          <h3 style={{ fontWeight: 700, color: "#2c1810", marginBottom: "1.75rem", fontSize: "1.3rem" }}>
            Sign In
          </h3>

          <form onSubmit={handleLogin}>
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
                  placeholder="Enter your password"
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
                  Signing In...
                </>
              ) : (
                <>Sign In <FiArrowRight size={17} /></>
              )}
            </button>
          </form>

          <p className="text-center mt-4" style={{ color: "#6b5d52", fontSize: "0.9rem", marginBottom: 0 }}>
            Don't have an account?{" "}
            <Link to="/register" style={{ color: "#f4901e", fontWeight: 600, textDecoration: "none" }}>
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;