import React from "react";

function LoadingSpinner({ fullPage = true, message = "Loading..." }) {
    if (!fullPage) {
        return (
            <div className="d-flex align-items-center justify-content-center gap-3 py-5">
                <div className="spinner-saffron" />
                <span style={{ color: "#6b5d52", fontWeight: 500 }}>{message}</span>
            </div>
        );
    }

    return (
        <div style={{
            minHeight: "60vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1.5rem"
        }}>
            <div style={{ position: "relative" }}>
                <div className="spinner-saffron" style={{ width: 56, height: 56 }} />
                <div style={{
                    position: "absolute", top: "50%", left: "50%",
                    transform: "translate(-50%, -50%)",
                    fontSize: "1.2rem"
                }}>🕉</div>
            </div>
            <div style={{ textAlign: "center" }}>
                <p style={{ color: "#6b5d52", fontWeight: 500, margin: 0 }}>{message}</p>
                <p style={{ color: "#a89880", fontSize: "0.82rem", margin: 0 }}>Please wait...</p>
            </div>
        </div>
    );
}

export default LoadingSpinner;
