import React from "react";
import { FiCalendar, FiUsers, FiDollarSign, FiClock, FiTrash2 } from "react-icons/fi";

function BookingCard({ booking, onCancel }) {
    const slot = booking.slot;
    const date = slot?.date ? new Date(slot.date) : null;
    const formattedDate = date
        ? date.toLocaleDateString("en-IN", {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric",
        })
        : "N/A";

    return (
        <div className="booking-card">
            {/* Header stripe */}
            <div style={{
                position: "absolute", top: 0, left: 0, right: 0,
                height: "4px",
                background: "linear-gradient(90deg, #f4901e, #f7b733)"
            }} />

            <div className="d-flex justify-content-between align-items-start mt-1">
                <div>
                    <h6 style={{ fontFamily: "'Cinzel', serif", color: "#2c1810", fontWeight: 700, fontSize: "1rem", marginBottom: "4px" }}>
                        {slot?.temple?.templeName || "Temple Darshan"}
                    </h6>
                    <span className="badge-saffron" style={{ fontSize: "0.75rem" }}>Confirmed</span>
                </div>
                <button
                    onClick={() => onCancel(booking._id)}
                    className="btn-danger-soft"
                    style={{ marginTop: "2px" }}
                >
                    <FiTrash2 size={13} /> Cancel
                </button>
            </div>

            <div className="divider" style={{ margin: "1rem 0" }} />

            <div className="row g-3">
                <div className="col-6">
                    <div className="d-flex align-items-center gap-2" style={{ color: "#6b5d52", fontSize: "0.85rem" }}>
                        <FiCalendar size={13} color="#f4901e" />
                        <div>
                            <div style={{ fontSize: "0.75rem", color: "#a89880" }}>Date</div>
                            <div style={{ color: "#2c1810", fontWeight: 500 }}>{formattedDate}</div>
                        </div>
                    </div>
                </div>

                <div className="col-6">
                    <div className="d-flex align-items-center gap-2" style={{ color: "#6b5d52", fontSize: "0.85rem" }}>
                        <FiClock size={13} color="#f4901e" />
                        <div>
                            <div style={{ fontSize: "0.75rem", color: "#a89880" }}>Time</div>
                            <div style={{ color: "#2c1810", fontWeight: 500 }}>{slot?.startTime || "—"} – {slot?.endTime || "—"}</div>
                        </div>
                    </div>
                </div>

                <div className="col-6">
                    <div className="d-flex align-items-center gap-2" style={{ color: "#6b5d52", fontSize: "0.85rem" }}>
                        <FiUsers size={13} color="#f4901e" />
                        <div>
                            <div style={{ fontSize: "0.75rem", color: "#a89880" }}>Devotees</div>
                            <div style={{ color: "#2c1810", fontWeight: 500 }}>{booking.numberOfDevotees}</div>
                        </div>
                    </div>
                </div>

                <div className="col-6">
                    <div className="d-flex align-items-center gap-2" style={{ color: "#6b5d52", fontSize: "0.85rem" }}>
                        <FiDollarSign size={13} color="#f4901e" />
                        <div>
                            <div style={{ fontSize: "0.75rem", color: "#a89880" }}>Amount Paid</div>
                            <div style={{ color: "#2c1810", fontWeight: 600 }}>₹{booking.totalAmount}</div>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{
                marginTop: "1rem",
                fontSize: "0.75rem",
                color: "#a89880",
                borderTop: "1px solid rgba(244,144,30,0.1)",
                paddingTop: "0.75rem"
            }}>
                Booking ID: <span style={{ fontWeight: 500, color: "#8a7060" }}>{booking._id}</span>
            </div>
        </div>
    );
}

export default BookingCard;
