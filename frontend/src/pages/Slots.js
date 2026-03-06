import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FiArrowLeft, FiX, FiUsers, FiAlertCircle } from "react-icons/fi";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import SlotCard from "../components/SlotCard";
import LoadingSpinner from "../components/LoadingSpinner";

function Slots() {
    const { templeId } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    const [temple, setTemple] = useState(null);
    const [slots, setSlots] = useState([]);
    const [loading, setLoading] = useState(true);

    const [showModal, setShowModal] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [numDevotees, setNumDevotees] = useState(1);
    const [booking, setBooking] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [templesRes, slotsRes] = await Promise.all([
                    api.get("/temples"),
                    api.get("/slots"),
                ]);

                const foundTemple = templesRes.data.find((t) => t._id === templeId);
                setTemple(foundTemple || null);

                const filteredSlots = slotsRes.data.filter((slot) => {
                    const slotTempleId =
                        typeof slot.temple === "object" ? slot.temple._id : slot.temple;
                    return slotTempleId === templeId;
                });

                filteredSlots.sort((a, b) => new Date(a.date) - new Date(b.date));
                setSlots(filteredSlots);
            } catch (err) {
                toast.error("Failed to load slots");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [templeId]);

    const openBookingModal = (slot) => {
        if (!isAuthenticated) {
            toast.info("Please login to book a slot 🙏");
            navigate("/login");
            return;
        }
        setSelectedSlot(slot);
        setNumDevotees(1);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedSlot(null);
    };

    const handleBook = async () => {
        if (!selectedSlot) return;
        if (numDevotees < 1) {
            toast.error("Please enter at least 1 devotee");
            return;
        }
        if (numDevotees > selectedSlot.availableSeats) {
            toast.error(`Only ${selectedSlot.availableSeats} seats available`);
            return;
        }

        setBooking(true);
        try {
            await api.post("/bookings", {
                slotId: selectedSlot._id,
                numberOfDevotees: numDevotees,
            });

            setSlots((prev) =>
                prev.map((s) =>
                    s._id === selectedSlot._id
                        ? { ...s, availableSeats: s.availableSeats - numDevotees }
                        : s
                )
            );

            toast.success(`Booking confirmed for ${numDevotees} devotee(s)! 🎉`);
            closeModal();
        } catch (err) {
            const msg = err.response?.data?.message || "Booking failed. Please try again.";
            toast.error(msg);
        } finally {
            setBooking(false);
        }
    };

    const totalAmount = selectedSlot ? selectedSlot.price * numDevotees : 0;

    return (
        <div>
            <div className="page-header">
                <div className="container" style={{ position: "relative", zIndex: 1 }}>
                    <button
                        onClick={() => navigate("/temples")}
                        style={{
                            background: "rgba(255,255,255,0.1)",
                            border: "1px solid rgba(255,255,255,0.2)",
                            borderRadius: 50,
                            color: "rgba(255,255,255,0.8)",
                            padding: "6px 16px",
                            cursor: "pointer",
                            fontSize: "0.85rem",
                            marginBottom: "1rem",
                            display: "flex",
                            alignItems: "center",
                            gap: 6
                        }}
                    >
                        <FiArrowLeft size={14} /> All Temples
                    </button>

                    {loading ? (
                        <h1 className="page-header-title">Loading...</h1>
                    ) : temple ? (
                        <>
                            <h1 className="page-header-title">{temple.templeName}</h1>
                            <p className="page-header-subtitle mb-0">
                                📍 {temple.location} &nbsp;·&nbsp; ⏰ {temple.darshanStartTime} – {temple.darshanEndTime}
                            </p>
                        </>
                    ) : (
                        <h1 className="page-header-title">Temple Slots</h1>
                    )}
                </div>
            </div>

            <div className="container" style={{ padding: "2.5rem 1rem 4rem" }}>
                {loading ? (
                    <LoadingSpinner message="Loading darshan slots..." />
                ) : slots.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">📅</div>
                        <h5 style={{ color: "#4a3728", marginBottom: "0.5rem" }}>No Slots Available</h5>
                        <p style={{ color: "#8a7060" }}>
                            There are no darshan slots available for this temple yet. Please check back later.
                        </p>
                        <button className="btn-saffron mt-2" onClick={() => navigate("/temples")}>
                            <FiArrowLeft size={15} /> Back to Temples
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="d-flex align-items-center gap-2 mb-4">
                            <h2 style={{
                                fontFamily: "'Cinzel', serif",
                                fontSize: "1.3rem",
                                color: "#2c1810",
                                margin: 0
                            }}>
                                Available Darshan Slots
                            </h2>
                            <span className="badge-saffron">{slots.length}</span>
                        </div>

                        {!isAuthenticated && (
                            <div style={{
                                background: "rgba(244,144,30,0.06)",
                                border: "1px solid rgba(244,144,30,0.2)",
                                borderRadius: 12,
                                padding: "12px 16px",
                                marginBottom: "1.5rem",
                                display: "flex",
                                alignItems: "center",
                                gap: 10,
                                color: "#7b4e10",
                                fontSize: "0.9rem"
                            }}>
                                <FiAlertCircle color="#f4901e" size={16} />
                                <span>
                                    <strong>Login required</strong> to book a slot.{" "}
                                    <span
                                        onClick={() => navigate("/login")}
                                        style={{ color: "#f4901e", cursor: "pointer", fontWeight: 600 }}
                                    >
                                        Sign in here
                                    </span>
                                </span>
                            </div>
                        )}

                        <div className="row g-3">
                            {slots.map((slot, i) => (
                                <div key={slot._id} className="col-md-6 col-lg-4 animate-fade-up" style={{ animationDelay: `${i * 0.06}s` }}>
                                    <SlotCard slot={slot} onBook={openBookingModal} />
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {showModal && selectedSlot && (
                <div style={{
                    position: "fixed", inset: 0, zIndex: 2000,
                    background: "rgba(0,0,0,0.7)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    padding: "1rem",
                    animation: "fadeIn 0.2s ease"
                }}>
                    <div style={{
                        background: "white",
                        borderRadius: 24,
                        width: "100%",
                        maxWidth: 460,
                        boxShadow: "0 24px 64px rgba(0,0,0,0.3)",
                        overflow: "hidden",
                        animation: "fadeInUp 0.3s ease"
                    }}>
                        <div style={{
                            background: "linear-gradient(135deg, #1a0a0a, #3d1c00)",
                            padding: "1.5rem",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                        }}>
                            <div>
                                <h5 style={{ fontFamily: "'Cinzel', serif", color: "#f7b733", fontWeight: 700, margin: 0, fontSize: "1.1rem" }}>
                                    Confirm Booking
                                </h5>
                                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.82rem", margin: 0, marginTop: 4 }}>
                                    {temple?.templeName}
                                </p>
                            </div>
                            <button onClick={closeModal} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: "1.3rem" }}>
                                <FiX />
                            </button>
                        </div>

                        <div style={{ padding: "1.75rem" }}>
                            <div style={{
                                background: "var(--cream)",
                                borderRadius: 12,
                                padding: "1rem 1.25rem",
                                marginBottom: "1.5rem",
                                border: "1px solid rgba(244,144,30,0.15)"
                            }}>
                                <div className="d-flex justify-content-between mb-2">
                                    <span style={{ color: "#8a7060", fontSize: "0.85rem" }}>Date</span>
                                    <span style={{ fontWeight: 600, color: "#2c1810", fontSize: "0.9rem" }}>
                                        {new Date(selectedSlot.date).toLocaleDateString("en-IN", { weekday: "short", year: "numeric", month: "short", day: "numeric" })}
                                    </span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span style={{ color: "#8a7060", fontSize: "0.85rem" }}>Time</span>
                                    <span style={{ fontWeight: 600, color: "#2c1810", fontSize: "0.9rem" }}>
                                        {selectedSlot.startTime} – {selectedSlot.endTime}
                                    </span>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <span style={{ color: "#8a7060", fontSize: "0.85rem" }}>Price per person</span>
                                    <span style={{ fontWeight: 700, color: "#f4901e", fontSize: "0.95rem" }}>₹{selectedSlot.price}</span>
                                </div>
                            </div>

                            <div className="mb-4">
                                <label style={{ fontWeight: 600, color: "#2c1810", marginBottom: "8px", display: "flex", alignItems: "center", gap: 6, fontSize: "0.95rem" }}>
                                    <FiUsers size={15} color="#f4901e" /> Number of Devotees
                                </label>
                                <div className="d-flex align-items-center gap-3">
                                    <button
                                        onClick={() => setNumDevotees(Math.max(1, numDevotees - 1))}
                                        style={{
                                            width: 40, height: 40, borderRadius: "50%",
                                            background: "var(--cream)", border: "1.5px solid rgba(244,144,30,0.3)",
                                            cursor: "pointer", fontSize: "1.2rem", fontWeight: 700,
                                            color: "#f4901e", display: "flex", alignItems: "center", justifyContent: "center"
                                        }}
                                    >−</button>
                                    <input
                                        type="number"
                                        min={1}
                                        max={selectedSlot.availableSeats}
                                        value={numDevotees}
                                        onChange={(e) => setNumDevotees(Math.max(1, Math.min(selectedSlot.availableSeats, parseInt(e.target.value) || 1)))}
                                        className="form-control-custom text-center"
                                        style={{ width: 80, fontWeight: 700, fontSize: "1.1rem" }}
                                    />
                                    <button
                                        onClick={() => setNumDevotees(Math.min(selectedSlot.availableSeats, numDevotees + 1))}
                                        style={{
                                            width: 40, height: 40, borderRadius: "50%",
                                            background: "linear-gradient(135deg, #f4901e, #f7b733)",
                                            border: "none", cursor: "pointer", fontSize: "1.2rem",
                                            color: "white", display: "flex", alignItems: "center", justifyContent: "center"
                                        }}
                                    >+</button>
                                </div>
                                <p style={{ fontSize: "0.78rem", color: "#8a7060", marginTop: 6 }}>
                                    Available: {selectedSlot.availableSeats} seats
                                </p>
                            </div>

                            <div style={{
                                background: "linear-gradient(135deg, rgba(244,144,30,0.08), rgba(247,183,51,0.08))",
                                border: "1.5px solid rgba(244,144,30,0.2)",
                                borderRadius: 12,
                                padding: "1rem 1.25rem",
                                marginBottom: "1.5rem",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            }}>
                                <span style={{ fontWeight: 600, color: "#4a3728" }}>Total Amount</span>
                                <span style={{ fontFamily: "'Cinzel', serif", fontWeight: 700, color: "#f4901e", fontSize: "1.3rem" }}>
                                    ₹{totalAmount}
                                </span>
                            </div>

                            <div className="d-flex gap-3">
                                <button
                                    onClick={closeModal}
                                    className="btn-outline-saffron w-100"
                                    style={{ justifyContent: "center", padding: "12px" }}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleBook}
                                    className="btn-saffron w-100"
                                    style={{ justifyContent: "center", padding: "12px" }}
                                    disabled={booking}
                                >
                                    {booking ? (
                                        <><span className="spinner-border spinner-border-sm me-2" />Booking...</>
                                    ) : "Confirm Booking 🙏"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Slots;
