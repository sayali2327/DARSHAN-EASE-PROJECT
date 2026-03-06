import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FiMenu, FiX, FiLogOut, FiUser, FiBookOpen, FiHome, FiMapPin, FiHeart, FiShield, FiCalendar } from "react-icons/fi";

function Navbar() {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate("/");
        setMenuOpen(false);
    };

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="navbar-darshan">
            <div className="container">
                <div className="d-flex align-items-center justify-content-between">
                    <Link to="/" className="text-decoration-none" onClick={closeMenu}>
                        <div className="d-flex align-items-center gap-2">
                            <div style={{
                                width: 38, height: 38,
                                background: "linear-gradient(135deg, #f4901e, #f7b733)",
                                borderRadius: "50%",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                fontSize: "1.1rem", boxShadow: "0 4px 12px rgba(244,144,30,0.3)"
                            }}>
                                🕉
                            </div>
                            <span className="navbar-brand-text">DarshanEase</span>
                        </div>
                    </Link>

                    <div className="d-none d-md-flex align-items-center gap-2">
                        <Link to="/" className="nav-link-custom">
                            <FiHome size={16} /> Home
                        </Link>
                        <Link to="/temples" className="nav-link-custom">
                            <FiMapPin size={16} /> Temples
                        </Link>

                        {isAuthenticated ? (
                            <>
                                <Link to="/my-bookings" className="nav-link-custom">
                                    <FiBookOpen size={16} /> My Bookings
                                </Link>
                                <Link to="/donate" className="nav-link-custom">
                                    <FiHeart size={16} /> Donate
                                </Link>
                                {(user?.role === "ORGANIZER" || user?.role === "ADMIN") && (
                                    <Link to="/organizer" className="nav-link-custom">
                                        <FiCalendar size={16} /> Organizer
                                    </Link>
                                )}
                                {user?.role === "ADMIN" && (
                                    <Link to="/admin" className="nav-link-custom">
                                        <FiShield size={16} /> Admin
                                    </Link>
                                )}
                                <div className="d-flex align-items-center gap-2 ms-2">
                                    <div style={{
                                        display: "flex", alignItems: "center", gap: "8px",
                                        padding: "6px 14px",
                                        background: "rgba(244,144,30,0.1)",
                                        borderRadius: "50px",
                                        border: "1px solid rgba(244,144,30,0.2)"
                                    }}>
                                        <FiUser size={15} color="#f4901e" />
                                        <span style={{ color: "rgba(255,255,255,0.9)", fontSize: "0.88rem", fontWeight: 500 }}>
                                            {user?.name || "Devotee"}
                                        </span>
                                    </div>
                                    <button onClick={handleLogout} className="nav-link-custom" style={{ background: "none", border: "none", cursor: "pointer" }}>
                                        <FiLogOut size={16} /> Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="nav-link-custom">Login</Link>
                                <Link to="/register">
                                    <button className="btn-saffron" style={{ padding: "8px 20px", fontSize: "0.9rem" }}>
                                        Register
                                    </button>
                                </Link>
                            </>
                        )}
                    </div>

                    <button
                        className="d-md-none"
                        onClick={() => setMenuOpen(!menuOpen)}
                        style={{ background: "none", border: "none", color: "white", fontSize: "1.5rem", cursor: "pointer" }}
                    >
                        {menuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>

                {menuOpen && (
                    <div style={{
                        marginTop: "16px",
                        background: "rgba(26,18,9,0.98)",
                        borderRadius: "16px",
                        padding: "1rem",
                        border: "1px solid rgba(244,144,30,0.15)"
                    }}>
                        <Link to="/" className="nav-link-custom d-block mb-2" onClick={closeMenu}>
                            <FiHome size={16} /> Home
                        </Link>
                        <Link to="/temples" className="nav-link-custom d-block mb-2" onClick={closeMenu}>
                            <FiMapPin size={16} /> Temples
                        </Link>
                        {isAuthenticated ? (
                            <>
                                <Link to="/my-bookings" className="nav-link-custom d-block mb-2" onClick={closeMenu}>
                                    <FiBookOpen size={16} /> My Bookings
                                </Link>
                                <Link to="/donate" className="nav-link-custom d-block mb-2" onClick={closeMenu}>
                                    <FiHeart size={16} /> Donate
                                </Link>
                                {(user?.role === "ORGANIZER" || user?.role === "ADMIN") && (
                                    <Link to="/organizer" className="nav-link-custom d-block mb-2" onClick={closeMenu}>
                                        <FiCalendar size={16} /> Organizer
                                    </Link>
                                )}
                                {user?.role === "ADMIN" && (
                                    <Link to="/admin" className="nav-link-custom d-block mb-2" onClick={closeMenu}>
                                        <FiShield size={16} /> Admin
                                    </Link>
                                )}
                                <div className="divider" />
                                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.85rem", padding: "6px 14px", display: "block" }}>
                                    <FiUser size={13} /> {user?.name || "Devotee"}
                                </span>
                                <button onClick={handleLogout} className="nav-link-custom d-block w-100 text-start mt-1" style={{ background: "none", border: "none", cursor: "pointer" }}>
                                    <FiLogOut size={16} /> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="nav-link-custom d-block mb-2" onClick={closeMenu}>Login</Link>
                                <Link to="/register" className="nav-link-custom d-block" onClick={closeMenu}>Register</Link>
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
