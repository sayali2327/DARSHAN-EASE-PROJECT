import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div style={{
            minHeight: "80vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "2rem"
        }}>
            <div style={{ fontSize: "6rem", marginBottom: "1rem", animation: "float 3s ease-in-out infinite" }}>
                🛕
            </div>
            <h1 style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "5rem",
                fontWeight: 700,
                background: "linear-gradient(135deg, #f4901e, #f7b733)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                lineHeight: 1
            }}>
                404
            </h1>
            <h2 style={{ color: "#2c1810", fontWeight: 600, marginBottom: "1rem" }}>
                Page Not Found
            </h2>
            <p style={{ color: "#6b5d52", maxWidth: 380, marginBottom: "2rem", lineHeight: 1.7 }}>
                The path you seek does not exist. Let us guide you back to your spiritual journey.
            </p>
            <Link to="/" style={{ textDecoration: "none" }}>
                <button className="btn-saffron" style={{ padding: "13px 32px", fontSize: "1rem" }}>
                    🏠 Return Home
                </button>
            </Link>
        </div>
    );
}

export default NotFound;
