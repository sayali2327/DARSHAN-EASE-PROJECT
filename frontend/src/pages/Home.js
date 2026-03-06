import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FiArrowRight, FiCheckCircle, FiClock, FiShield } from "react-icons/fi";

const features = [
    {
        icon: "🛕",
        title: "Explore Temples",
        desc: "Discover temples across India.",
    },
    {
        icon: "📅",
        title: "Book Darshan Slots",
        desc: "Choose your preferred date and time. Reserve seats for your entire family with a few clicks.",
    },
    {
        icon: "🔒",
        title: "Secure & Transparent",
        desc: "JWT-secured accounts. Real-time seat availability. Instant booking confirmation.",
    },
    {
        icon: "📋",
        title: "Manage Bookings",
        desc: "View all your upcoming bookings. Cancel anytime and get your seat count restored.",
    },
];

const stats = [
    { number: "50+", label: "Temples Listed" },
    { number: "10K+", label: "Devotees Served" },
    { number: "99%", label: "Uptime" },
    { number: "4.9★", label: "User Rating" },
];

function Home() {
    const { isAuthenticated } = useAuth();

    return (
        <div>
            <section className="hero-section">
                <div className="container" style={{ position: "relative", zIndex: 2 }}>
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="animate-fade-up">
                                <div className="d-inline-flex align-items-center gap-2 mb-4"
                                    style={{
                                        background: "rgba(244,144,30,0.12)",
                                        border: "1px solid rgba(244,144,30,0.25)",
                                        borderRadius: 50,
                                        padding: "6px 18px",
                                        color: "#f7b733",
                                        fontSize: "0.85rem",
                                        fontWeight: 500
                                    }}>
                                    <span>🕉</span> Temple Darshan Booking Platform
                                </div>
                                <h1 className="hero-title mb-4">
                                    Book Your<br />
                                    <span className="accent">Divine Darshan</span><br />
                                    Effortlessly
                                </h1>
                                <p className="hero-subtitle mb-5">
                                    Book darshan slots online and avoid long waiting queues.
                                </p>

                                <div className="d-flex flex-wrap gap-3">
                                    <Link to="/temples" style={{ textDecoration: "none" }}>
                                        <button className="btn-saffron" style={{ padding: "14px 32px", fontSize: "1rem" }}>
                                            View Temples <FiArrowRight size={18} />
                                        </button>
                                    </Link>
                                    {!isAuthenticated && (
                                        <Link to="/register" style={{ textDecoration: "none" }}>
                                            <button className="btn-outline-saffron" style={{ padding: "12px 32px", fontSize: "1rem", color: "rgba(255,255,255,0.85)", borderColor: "rgba(255,255,255,0.3)" }}>
                                                Create Account
                                            </button>
                                        </Link>
                                    )}
                                </div>

                                <div className="d-flex flex-wrap gap-4 mt-5">
                                    {[
                                        { icon: <FiCheckCircle size={15} />, text: "Free to Register" },
                                        { icon: <FiClock size={15} />, text: "Instant Confirmation" },
                                        { icon: <FiShield size={15} />, text: "Secure & Safe" },
                                    ].map((badge, i) => (
                                        <div key={i} className="d-flex align-items-center gap-2"
                                            style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.85rem" }}>
                                            <span style={{ color: "#f7b733" }}>{badge.icon}</span>
                                            {badge.text}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6 d-none d-lg-flex justify-content-center align-items-center">
                            <div className="animate-float" style={{ textAlign: "center" }}>
                                <div style={{
                                    width: 280, height: 280,
                                    background: "radial-gradient(circle, rgba(244,144,30,0.15) 0%, transparent 70%)",
                                    borderRadius: "50%",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    margin: "0 auto",
                                    border: "1px solid rgba(244,144,30,0.15)"
                                }}>
                                    <div style={{ fontSize: "8rem", filter: "drop-shadow(0 0 30px rgba(244,144,30,0.5))" }}>🛕</div>
                                </div>
                                <p style={{ color: "rgba(255,255,255,0.5)", marginTop: "1.5rem", fontSize: "0.9rem", fontStyle: "italic" }}>
                                    "सर्वे भवन्तु सुखिनः"
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section style={{ background: "white", padding: "3rem 0", borderBottom: "1px solid rgba(244,144,30,0.1)" }}>
                <div className="container">
                    <div className="row g-4">
                        {stats.map((stat, i) => (
                            <div className="col-6 col-md-3" key={i}>
                                <div className="stat-card">
                                    <div className="stat-number">{stat.number}</div>
                                    <div className="stat-label">{stat.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{ padding: "6rem 0", background: "var(--cream)" }}>
                <div className="container">
                    <h2 className="section-title">Why DarshanEase?</h2>
                    <div className="section-divider" />

                    <div className="row g-4">
                        {features.map((feat, i) => (
                            <div className="col-sm-6 col-lg-3" key={i}>
                                <div className="feature-card animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                                    <div className="feature-icon">
                                        <span style={{ fontSize: "1.8rem" }}>{feat.icon}</span>
                                    </div>
                                    <h5 style={{ fontWeight: 600, color: "#2c1810", marginBottom: "0.75rem", fontSize: "1rem" }}>
                                        {feat.title}
                                    </h5>
                                    <p style={{ color: "#6b5d52", fontSize: "0.88rem", lineHeight: "1.7", margin: 0 }}>
                                        {feat.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{
                background: "linear-gradient(135deg, #1a0a0a 0%, #3d1c00 60%, #7b1f1f 100%)",
                padding: "5rem 0",
                textAlign: "center"
            }}>
                <div className="container">
                    <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🙏</div>
                    <h2 style={{ fontFamily: "'Cinzel', serif", color: "white", fontSize: "2rem", fontWeight: 700, marginBottom: "1rem" }}>
                        Begin Your Spiritual Journey Today
                    </h2>
                    <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.05rem", marginBottom: "2rem", maxWidth: 500, margin: "0 auto 2rem" }}>
                        Join thousands of devotees who book their darshan with complete peace of mind.
                    </p>
                    <div className="d-flex justify-content-center gap-3 flex-wrap">
                        <Link to="/temples" style={{ textDecoration: "none" }}>
                            <button className="btn-saffron" style={{ padding: "14px 36px", fontSize: "1rem" }}>
                                Explore Temples <FiArrowRight size={18} />
                            </button>
                        </Link>
                        {!isAuthenticated && (
                            <Link to="/register" style={{ textDecoration: "none" }}>
                                <button className="btn-outline-saffron" style={{ padding: "12px 32px", fontSize: "1rem", color: "rgba(255,255,255,0.8)", borderColor: "rgba(255,255,255,0.3)" }}>
                                    Register Free
                                </button>
                            </Link>
                        )}
                    </div>
                </div>
            </section>

            <footer style={{
                background: "#1a0a0a",
                color: "rgba(255,255,255,0.5)",
                textAlign: "center",
                padding: "1.5rem",
                fontSize: "0.85rem",
                borderTop: "1px solid rgba(244,144,30,0.1)"
            }}>
                <span style={{ color: "#f4901e" }}>🕉 DarshanEase</span> — Temple Darshan Slot Booking System © 2026
            </footer>
        </div>
    );
}

export default Home;
