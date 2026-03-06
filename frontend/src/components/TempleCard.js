import React from "react";
import { Link } from "react-router-dom";
import { FiMapPin, FiClock, FiArrowRight } from "react-icons/fi";

const TEMPLE_EMOJIS = ["🛕", "🪔", "🙏", "⛩️", "🌸", "🕉️"];

function TempleCard({ temple }) {
    const emoji = TEMPLE_EMOJIS[Math.floor(Math.random() * TEMPLE_EMOJIS.length)];

    return (
        <div className="temple-card">
            {/* Image / Placeholder */}
            {temple.image ? (
                <img src={temple.image} alt={temple.templeName} className="w-100" style={{ height: 200, objectFit: "cover" }} />
            ) : (
                <div className="temple-card-img" style={{ fontSize: "4rem" }}>
                    {emoji}
                </div>
            )}

            {/* Body */}
            <div style={{ padding: "1.25rem" }}>
                <h5 style={{ fontFamily: "'Cinzel', serif", fontWeight: 700, color: "#2c1810", marginBottom: "0.75rem", fontSize: "1.05rem" }}>
                    {temple.templeName}
                </h5>

                <div className="d-flex align-items-center gap-2 mb-2" style={{ color: "#6b5d52", fontSize: "0.88rem" }}>
                    <FiMapPin size={14} color="#f4901e" />
                    <span>{temple.location}</span>
                </div>

                <div className="d-flex align-items-center gap-2 mb-1" style={{ color: "#6b5d52", fontSize: "0.88rem" }}>
                    <FiClock size={14} color="#f4901e" />
                    <span>{temple.darshanStartTime} – {temple.darshanEndTime}</span>
                </div>

                {temple.description && (
                    <p style={{ color: "#8a7060", fontSize: "0.82rem", margin: "0.75rem 0 1rem", lineHeight: 1.6 }}>
                        {temple.description.length > 90
                            ? temple.description.slice(0, 90) + "..."
                            : temple.description}
                    </p>
                )}

                <div style={{ marginTop: temple.description ? 0 : "1rem" }}>
                    <Link to={`/slots/${temple._id}`} style={{ textDecoration: "none", display: "block", marginBottom: "0.5rem" }}>
                        <button className="btn-saffron w-100" style={{ justifyContent: "center" }}>
                            View Slots <FiArrowRight size={15} />
                        </button>
                    </Link>
                    <Link to={`/donate?templeId=${temple._id}`} style={{ textDecoration: "none", display: "block" }}>
                        <button className="btn-outline-saffron w-100" style={{ justifyContent: "center", fontSize: "0.88rem", padding: "9px" }}>
                            Donate 💛
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default TempleCard;
