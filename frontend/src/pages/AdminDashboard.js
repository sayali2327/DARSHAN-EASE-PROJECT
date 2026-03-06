import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FiEdit2, FiTrash2, FiPlus, FiX, FiCheck } from "react-icons/fi";
import api from "../services/api";

function AdminDashboard() {
    const [temples, setTemples] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [donations, setDonations] = useState([]);
    const [activeTab, setActiveTab] = useState("temples");
    const [loading, setLoading] = useState(true);

    const [showAddForm, setShowAddForm] = useState(false);
    const [editingTemple, setEditingTemple] = useState(null);
    const [formData, setFormData] = useState({
        templeName: "", location: "", darshanStartTime: "", darshanEndTime: "", description: ""
    });

    useEffect(() => {
        fetchAll();
    }, []);

    const fetchAll = async () => {
        setLoading(true);
        try {
            const [templesRes, bookingsRes, donationsRes] = await Promise.all([
                api.get("/admin/temples"),
                api.get("/admin/bookings"),
                api.get("/admin/donations")
            ]);
            setTemples(templesRes.data);
            setBookings(bookingsRes.data);
            setDonations(donationsRes.data);
        } catch {
            toast.error("Failed to load admin data");
        } finally {
            setLoading(false);
        }
    };

    const handleFormChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleAddTemple = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post("/admin/temples", formData);
            setTemples((prev) => [res.data.temple, ...prev]);
            toast.success("Temple added successfully");
            setShowAddForm(false);
            setFormData({ templeName: "", location: "", darshanStartTime: "", darshanEndTime: "", description: "" });
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to add temple");
        }
    };

    const handleUpdateTemple = async (e) => {
        e.preventDefault();
        try {
            const res = await api.put(`/admin/temples/${editingTemple._id}`, formData);
            setTemples((prev) => prev.map((t) => (t._id === editingTemple._id ? res.data.temple : t)));
            toast.success("Temple updated successfully");
            setEditingTemple(null);
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to update temple");
        }
    };

    const handleDeleteTemple = async (id) => {
        if (!window.confirm("Delete this temple? This cannot be undone.")) return;
        try {
            await api.delete(`/admin/temples/${id}`);
            setTemples((prev) => prev.filter((t) => t._id !== id));
            toast.success("Temple deleted");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to delete temple");
        }
    };

    const startEdit = (temple) => {
        setEditingTemple(temple);
        setFormData({
            templeName: temple.templeName,
            location: temple.location,
            darshanStartTime: temple.darshanStartTime,
            darshanEndTime: temple.darshanEndTime,
            description: temple.description || ""
        });
        setShowAddForm(false);
    };

    const totalDonationAmount = donations.reduce((sum, d) => sum + (d.amount || 0), 0);

    const tabStyle = (tab) => ({
        padding: "10px 22px",
        fontSize: "0.88rem",
        fontWeight: 600,
        cursor: "pointer",
        border: "none",
        borderRadius: "50px",
        background: activeTab === tab ? "linear-gradient(135deg,#f4901e,#f7b733)" : "transparent",
        color: activeTab === tab ? "white" : "#6b5d52",
        transition: "all 0.2s"
    });

    const inputStyle = {
        width: "100%",
        padding: "10px 14px",
        borderRadius: 10,
        border: "1.5px solid rgba(244,144,30,0.25)",
        fontSize: "0.9rem",
        outline: "none",
        marginBottom: "0.75rem",
        fontFamily: "inherit"
    };

    return (
        <div>
            <div className="page-header">
                <div className="container" style={{ position: "relative", zIndex: 1 }}>
                    <div className="d-flex align-items-center gap-3">
                        <span style={{ fontSize: "2.5rem" }}>🛡️</span>
                        <div>
                            <h1 className="page-header-title">Admin Dashboard</h1>
                            <p className="page-header-subtitle mb-0">Manage temples, bookings, and donations</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container" style={{ padding: "2.5rem 1rem 5rem" }}>
                {loading ? (
                    <div className="text-center py-5" style={{ color: "#8a7060" }}>Loading dashboard…</div>
                ) : (
                    <>
                        <div className="row g-3 mb-4">
                            {[
                                { label: "Total Temples", value: temples.length, icon: "🛕" },
                                { label: "Total Bookings", value: bookings.length, icon: "📅" },
                                { label: "Total Donations", value: `₹${totalDonationAmount.toLocaleString("en-IN")}`, icon: "💛" },
                            ].map((stat) => (
                                <div key={stat.label} className="col-sm-4">
                                    <div className="stat-card">
                                        <div style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>{stat.icon}</div>
                                        <div className="stat-number">{stat.value}</div>
                                        <div className="stat-label">{stat.label}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="d-flex gap-2 flex-wrap mb-4">
                            {["temples", "bookings", "donations"].map((tab) => (
                                <button key={tab} style={tabStyle(tab)} onClick={() => setActiveTab(tab)}>
                                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                </button>
                            ))}
                        </div>

                        {activeTab === "temples" && (
                            <>
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h4 style={{ fontFamily: "'Cinzel', serif", color: "#2c1810", margin: 0, fontSize: "1.1rem" }}>Temples</h4>
                                    <button className="btn-saffron" style={{ padding: "8px 18px", fontSize: "0.85rem" }}
                                        onClick={() => { setShowAddForm(!showAddForm); setEditingTemple(null); }}>
                                        <FiPlus size={15} /> Add Temple
                                    </button>
                                </div>

                                {(showAddForm || editingTemple) && (
                                    <div className="glass-card p-4 mb-4">
                                        <h5 style={{ color: "#2c1810", marginBottom: "1rem", fontSize: "1rem", fontWeight: 700 }}>
                                            {editingTemple ? "Edit Temple" : "Add New Temple"}
                                        </h5>
                                        <form onSubmit={editingTemple ? handleUpdateTemple : handleAddTemple}>
                                            <div className="row g-2">
                                                <div className="col-md-6">
                                                    <input style={inputStyle} name="templeName" placeholder="Temple Name *" value={formData.templeName} onChange={handleFormChange} required />
                                                </div>
                                                <div className="col-md-6">
                                                    <input style={inputStyle} name="location" placeholder="Location *" value={formData.location} onChange={handleFormChange} required />
                                                </div>
                                                <div className="col-md-3">
                                                    <input style={inputStyle} name="darshanStartTime" placeholder="Start Time (e.g. 06:00)" value={formData.darshanStartTime} onChange={handleFormChange} required />
                                                </div>
                                                <div className="col-md-3">
                                                    <input style={inputStyle} name="darshanEndTime" placeholder="End Time (e.g. 20:00)" value={formData.darshanEndTime} onChange={handleFormChange} required />
                                                </div>
                                                <div className="col-md-6">
                                                    <input style={inputStyle} name="description" placeholder="Description (optional)" value={formData.description} onChange={handleFormChange} />
                                                </div>
                                            </div>
                                            <div className="d-flex gap-2">
                                                <button type="submit" className="btn-saffron" style={{ padding: "8px 20px", fontSize: "0.88rem" }}>
                                                    <FiCheck size={14} /> {editingTemple ? "Update" : "Add Temple"}
                                                </button>
                                                <button type="button" className="btn-outline-saffron" style={{ padding: "8px 16px", fontSize: "0.88rem" }}
                                                    onClick={() => { setShowAddForm(false); setEditingTemple(null); }}>
                                                    <FiX size={14} /> Cancel
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                )}

                                <div style={{ overflowX: "auto" }}>
                                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.88rem" }}>
                                        <thead>
                                            <tr style={{ background: "rgba(244,144,30,0.08)" }}>
                                                {["Temple Name", "Location", "Darshan Hours", "Actions"].map((h) => (
                                                    <th key={h} style={{ padding: "12px 14px", textAlign: "left", color: "#4a3728", fontWeight: 600, whiteSpace: "nowrap" }}>{h}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {temples.map((temple) => (
                                                <tr key={temple._id} style={{ borderBottom: "1px solid rgba(244,144,30,0.1)" }}>
                                                    <td style={{ padding: "12px 14px", fontWeight: 600, color: "#2c1810" }}>{temple.templeName}</td>
                                                    <td style={{ padding: "12px 14px", color: "#6b5d52" }}>{temple.location}</td>
                                                    <td style={{ padding: "12px 14px", color: "#6b5d52" }}>{temple.darshanStartTime} – {temple.darshanEndTime}</td>
                                                    <td style={{ padding: "12px 14px" }}>
                                                        <div className="d-flex gap-2">
                                                            <button onClick={() => startEdit(temple)} style={{ background: "rgba(244,144,30,0.1)", border: "none", borderRadius: 8, padding: "6px 12px", cursor: "pointer", color: "#f4901e" }}>
                                                                <FiEdit2 size={14} />
                                                            </button>
                                                            <button onClick={() => handleDeleteTemple(temple._id)} style={{ background: "rgba(231,76,60,0.1)", border: "none", borderRadius: 8, padding: "6px 12px", cursor: "pointer", color: "#e74c3c" }}>
                                                                <FiTrash2 size={14} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    {temples.length === 0 && <p style={{ color: "#8a7060", padding: "1.5rem 0", textAlign: "center" }}>No temples found.</p>}
                                </div>
                            </>
                        )}

                        {activeTab === "bookings" && (
                            <>
                                <h4 style={{ fontFamily: "'Cinzel', serif", color: "#2c1810", marginBottom: "1rem", fontSize: "1.1rem" }}>All Bookings</h4>
                                <div style={{ overflowX: "auto" }}>
                                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.88rem" }}>
                                        <thead>
                                            <tr style={{ background: "rgba(244,144,30,0.08)" }}>
                                                {["User", "Email", "Devotees", "Amount", "Date"].map((h) => (
                                                    <th key={h} style={{ padding: "12px 14px", textAlign: "left", color: "#4a3728", fontWeight: 600, whiteSpace: "nowrap" }}>{h}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {bookings.map((b) => (
                                                <tr key={b._id} style={{ borderBottom: "1px solid rgba(244,144,30,0.1)" }}>
                                                    <td style={{ padding: "12px 14px", fontWeight: 600, color: "#2c1810" }}>{b.user?.name || "—"}</td>
                                                    <td style={{ padding: "12px 14px", color: "#6b5d52" }}>{b.user?.email || "—"}</td>
                                                    <td style={{ padding: "12px 14px", color: "#6b5d52" }}>{b.numberOfDevotees}</td>
                                                    <td style={{ padding: "12px 14px", color: "#f4901e", fontWeight: 700 }}>₹{b.totalAmount}</td>
                                                    <td style={{ padding: "12px 14px", color: "#6b5d52" }}>{new Date(b.createdAt).toLocaleDateString("en-IN")}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    {bookings.length === 0 && <p style={{ color: "#8a7060", padding: "1.5rem 0", textAlign: "center" }}>No bookings yet.</p>}
                                </div>
                            </>
                        )}

                        {activeTab === "donations" && (
                            <>
                                <h4 style={{ fontFamily: "'Cinzel', serif", color: "#2c1810", marginBottom: "1rem", fontSize: "1.1rem" }}>All Donations</h4>
                                <div style={{ overflowX: "auto" }}>
                                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.88rem" }}>
                                        <thead>
                                            <tr style={{ background: "rgba(244,144,30,0.08)" }}>
                                                {["User", "Temple", "Amount", "Message", "Date"].map((h) => (
                                                    <th key={h} style={{ padding: "12px 14px", textAlign: "left", color: "#4a3728", fontWeight: 600, whiteSpace: "nowrap" }}>{h}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {donations.map((d) => (
                                                <tr key={d._id} style={{ borderBottom: "1px solid rgba(244,144,30,0.1)" }}>
                                                    <td style={{ padding: "12px 14px", fontWeight: 600, color: "#2c1810" }}>{d.userId?.name || "—"}</td>
                                                    <td style={{ padding: "12px 14px", color: "#6b5d52" }}>{d.templeId?.templeName || "—"}</td>
                                                    <td style={{ padding: "12px 14px", color: "#f4901e", fontWeight: 700 }}>₹{d.amount}</td>
                                                    <td style={{ padding: "12px 14px", color: "#8a7060", fontStyle: d.message ? "normal" : "italic" }}>{d.message || "—"}</td>
                                                    <td style={{ padding: "12px 14px", color: "#6b5d52" }}>{new Date(d.donationDate).toLocaleDateString("en-IN")}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    {donations.length === 0 && <p style={{ color: "#8a7060", padding: "1.5rem 0", textAlign: "center" }}>No donations yet.</p>}
                                </div>
                            </>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default AdminDashboard;
