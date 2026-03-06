import React from "react";
import { FiCalendar, FiClock, FiUsers, FiTag } from "react-icons/fi";

function SlotCard({ slot, onBook }) {
    const seatStatus =
        slot.availableSeats === 0 ? "full"
            : slot.availableSeats <= 5 ? "low"
                : "available";

    const seatLabel =
        slot.availableSeats === 0 ? "Fully Booked"
            : slot.availableSeats <= 5 ? `${slot.availableSeats} seats left`
                : `${slot.availableSeats} seats available`;

    const date = new Date(slot.date);
    const formattedDate = date.toLocaleDateString("en-IN", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
    });

    return (
        <div className="slot-card">
            <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                    <div className="d-flex align-items-center gap-2 mb-1" style={{ color: "#2c1810", fontWeight: 600 }}>
                        <FiCalendar size={15} color="#f4901e" />
                        <span style={{ fontSize: "0.95rem" }}>{formattedDate}</span>
                    </div>
                    <div className="d-flex align-items-center gap-2" style={{ color: "#6b5d52", fontSize: "0.88rem" }}>
                        <FiClock size={13} color="#f4901e" />
                        <span>{slot.startTime} – {slot.endTime}</span>
                    </div>
                </div>
                <span className={`badge-seats ${seatStatus}`}>{seatLabel}</span>
            </div>

            <div className="divider" />

            <div className="d-flex align-items-center justify-content-between mt-3">
                <div className="d-flex gap-3">
                    <div className="d-flex align-items-center gap-1" style={{ color: "#6b5d52", fontSize: "0.85rem" }}>
                        <FiUsers size={13} color="#f4901e" />
                        <span>{slot.availableSeats} seats</span>
                    </div>
                    <div className="d-flex align-items-center gap-1" style={{ color: "#2c1810", fontWeight: 600, fontSize: "0.95rem" }}>
                        <FiTag size={13} color="#f4901e" />
                        <span>₹{slot.price} / person</span>
                    </div>
                </div>

                <button
                    className="btn-saffron"
                    style={{ padding: "7px 18px", fontSize: "0.85rem" }}
                    onClick={() => onBook(slot)}
                    disabled={slot.availableSeats === 0}
                >
                    {slot.availableSeats === 0 ? "Full" : "Book Now"}
                </button>
            </div>
        </div>
    );
}

export default SlotCard;
