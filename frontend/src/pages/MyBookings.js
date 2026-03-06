import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FiRefreshCw } from "react-icons/fi";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import BookingCard from "../components/BookingCard";
import LoadingSpinner from "../components/LoadingSpinner";

function MyBookings() {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cancelling, setCancelling] = useState(null);

    const fetchBookings = async () => {
        setLoading(true);
        try {
            const res = await api.get("/bookings/my");
            setBookings(res.data);
        } catch {
            toast.error("Failed to load your bookings");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleCancel = async (bookingId) => {
        const confirmed = window.confirm("Are you sure you want to cancel this booking? Your seat(s) will be released.");
        if (!confirmed) return;

        setCancelling(bookingId);
        try {
            await api.delete(`/bookings/${bookingId}`);
            setBookings((prev) => prev.filter((b) => b._id !== bookingId));
            toast.success("Booking cancelled successfully ✅");
        } catch (err) {
            const msg = err.response?.data?.message || "Cancellation failed. Please try again.";
            toast.error(msg);
        } finally {
            setCancelling(null);
        }
    };

    return (
        <div>
            <div className="page-header">
                <div className="container" style={{ position: "relative", zIndex: 1 }}>
                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                        <div className="d-flex align-items-center gap-3">
                            <span style={{ fontSize: "2.5rem" }}>📋</span>
                            <div>
                                <h1 className="page-header-title">My Bookings</h1>
                                <p className="page-header-subtitle mb-0">
                                    Welcome, {user?.name || "Devotee"} · Manage your darshan appointments
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={fetchBookings}
                            style={{
                                background: "rgba(255,255,255,0.1)",
                                border: "1px solid rgba(255,255,255,0.2)",
                                borderRadius: 50,
                                color: "rgba(255,255,255,0.8)",
                                padding: "8px 18px",
                                cursor: "pointer",
                                fontSize: "0.85rem",
                                display: "flex", alignItems: "center", gap: 6
                            }}
                        >
                            <FiRefreshCw size={14} /> Refresh
                        </button>
                    </div>
                </div>
            </div>

            <div className="container" style={{ padding: "2.5rem 1rem 4rem" }}>
                {loading ? (
                    <LoadingSpinner message="Loading your bookings..." />
                ) : bookings.length === 0 ? (
                    <div className="empty-state">
                        <div style={{ fontSize: "5rem", marginBottom: "1.5rem" }}>🙏</div>
                        <h5 style={{ color: "#4a3728", marginBottom: "0.5rem", fontFamily: "'Cinzel', serif" }}>
                            No Bookings Yet
                        </h5>
                        <p style={{ color: "#8a7060", maxWidth: 380, margin: "0 auto 1.5rem" }}>
                            You haven't booked any darshan slots yet. Browse our temples and reserve your sacred time.
                        </p>
                        <a href="/temples" style={{ textDecoration: "none" }}>
                            <button className="btn-saffron">Browse Temples 🛕</button>
                        </a>
                    </div>
                ) : (
                    <>
                        <div className="d-flex align-items-center gap-2 mb-4">
                            <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "1.3rem", color: "#2c1810", margin: 0 }}>
                                Your Darshan Bookings
                            </h2>
                            <span className="badge-saffron">{bookings.length}</span>
                        </div>

                        <div className="row g-4">
                            {bookings.map((booking, i) => (
                                <div key={booking._id} className="col-md-6 col-lg-4 animate-fade-up" style={{ animationDelay: `${i * 0.07}s` }}>
                                    <div style={{ opacity: cancelling === booking._id ? 0.5 : 1, transition: "opacity 0.3s" }}>
                                        <BookingCard
                                            booking={booking}
                                            onCancel={cancelling ? () => { } : handleCancel}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default MyBookings;
