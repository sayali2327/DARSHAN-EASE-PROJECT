import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheck } from "react-icons/fi";
import api from "../services/api";

const emptyForm = {
    temple: "", date: "", startTime: "", endTime: "", availableSeats: "", price: ""
};

function OrganizerDashboard() {
    const [slots, setSlots] = useState([]);
    const [temples, setTemples] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingSlot, setEditingSlot] = useState(null);
    const [formData, setFormData] = useState(emptyForm);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [slotsRes, templesRes] = await Promise.all([
                api.get("/slots"),
                api.get("/temples")
            ]);
            setSlots(slotsRes.data);
            setTemples(templesRes.data);
        } catch {
            toast.error("Failed to load data");
        } finally {
            setLoading(false);
        }
    };

    const handleFormChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleAddSlot = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post("/slots", {
                ...formData,
                availableSeats: Number(formData.availableSeats),
                price: Number(formData.price)
            });
            setSlots((prev) => [res.data.slot, ...prev]);
            toast.success("Slot added successfully");
            setShowForm(false);
            setFormData(emptyForm);
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to add slot");
        }
    };

    const handleUpdateSlot = async (e) => {
        e.preventDefault();
        try {
            const res = await api.put(`/slots/${editingSlot._id}`, {
                ...formData,
                availableSeats: Number(formData.availableSeats),
                price: Number(formData.price)
            });
            setSlots((prev) => prev.map((s) => (s._id === editingSlot._id ? res.data.slot : s)));
            toast.success("Slot updated successfully");
            setEditingSlot(null);
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to update slot");
        }
    };

    const handleDeleteSlot = async (id) => {
        if (!window.confirm("Delete this slot?")) return;
        try {
            await api.delete(`/slots/${id}`);
            setSlots((prev) => prev.filter((s) => s._id !== id));
            toast.success("Slot deleted");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to delete slot");
        }
    };

    const startEdit = (slot) => {
        setEditingSlot(slot);
        const templeId = typeof slot.temple === "object" ? slot.temple._id : slot.temple;
        setFormData({
            temple: templeId,
            date: slot.date ? slot.date.slice(0, 10) : "",
            startTime: slot.startTime,
            endTime: slot.endTime,
            availableSeats: String(slot.availableSeats),
            price: String(slot.price)
        });
        setShowForm(false);
    };

    const inputStyle = {
        width: "100%",
        padding: "10px 14px",
        borderRadius: 10,
        border: "1.5px solid rgba(244,144,30,0.25)",
        fontSize: "0.9rem",
        outline: "none",
        marginBottom: 0,
        fontFamily: "inherit"
    };

    return (
        <div>
            <div className="page-header">
                <div className="container" style={{ position: "relative", zIndex: 1 }}>
                    <div className="d-flex align-items-center gap-3">
                        <span style={{ fontSize: "2.5rem" }}>🗓️</span>
                        <div>
                            <h1 className="page-header-title">Organizer Dashboard</h1>
                            <p className="page-header-subtitle mb-0">Manage darshan slots for your temples</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container" style={{ padding: "2.5rem 1rem 5rem" }}>
                {loading ? (
                    <div className="text-center py-5" style={{ color: "#8a7060" }}>Loading slots…</div>
                ) : (
                    <>
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h4 style={{ fontFamily: "'Cinzel', serif", color: "#2c1810", margin: 0, fontSize: "1.1rem" }}>
                                Darshan Slots <span className="badge-saffron ms-2">{slots.length}</span>
                            </h4>
                            <button className="btn-saffron" style={{ padding: "8px 18px", fontSize: "0.85rem" }}
                                onClick={() => { setShowForm(!showForm); setEditingSlot(null); }}>
                                <FiPlus size={15} /> Add Slot
                            </button>
                        </div>

                        {(showForm || editingSlot) && (
                            <div className="glass-card p-4 mb-4">
                                <h5 style={{ color: "#2c1810", marginBottom: "1rem", fontSize: "1rem", fontWeight: 700 }}>
                                    {editingSlot ? "Edit Slot" : "Add New Slot"}
                                </h5>
                                <form onSubmit={editingSlot ? handleUpdateSlot : handleAddSlot}>
                                    <div className="row g-3">
                                        <div className="col-md-4">
                                            <select style={{ ...inputStyle, appearance: "auto" }} name="temple" value={formData.temple} onChange={handleFormChange} required>
                                                <option value="">— Select Temple —</option>
                                                {temples.map((t) => (
                                                    <option key={t._id} value={t._id}>{t.templeName}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="col-md-2">
                                            <input style={inputStyle} type="date" name="date" value={formData.date} onChange={handleFormChange} required />
                                        </div>
                                        <div className="col-md-2">
                                            <input style={inputStyle} type="time" name="startTime" value={formData.startTime} onChange={handleFormChange} required />
                                        </div>
                                        <div className="col-md-2">
                                            <input style={inputStyle} type="time" name="endTime" value={formData.endTime} onChange={handleFormChange} required />
                                        </div>
                                        <div className="col-md-1">
                                            <input style={inputStyle} type="number" name="availableSeats" placeholder="Seats" min={1} value={formData.availableSeats} onChange={handleFormChange} required />
                                        </div>
                                        <div className="col-md-1">
                                            <input style={inputStyle} type="number" name="price" placeholder="₹Price" min={0} value={formData.price} onChange={handleFormChange} required />
                                        </div>
                                    </div>
                                    <div className="d-flex gap-2 mt-3">
                                        <button type="submit" className="btn-saffron" style={{ padding: "8px 20px", fontSize: "0.88rem" }}>
                                            <FiCheck size={14} /> {editingSlot ? "Update Slot" : "Add Slot"}
                                        </button>
                                        <button type="button" className="btn-outline-saffron" style={{ padding: "8px 16px", fontSize: "0.88rem" }}
                                            onClick={() => { setShowForm(false); setEditingSlot(null); }}>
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
                                        {["Temple", "Date", "Time", "Seats", "Price", "Actions"].map((h) => (
                                            <th key={h} style={{ padding: "12px 14px", textAlign: "left", color: "#4a3728", fontWeight: 600, whiteSpace: "nowrap" }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {slots.map((slot) => {
                                        const templeName = typeof slot.temple === "object" ? slot.temple.templeName : "—";
                                        return (
                                            <tr key={slot._id} style={{ borderBottom: "1px solid rgba(244,144,30,0.1)" }}>
                                                <td style={{ padding: "12px 14px", fontWeight: 600, color: "#2c1810" }}>{templeName}</td>
                                                <td style={{ padding: "12px 14px", color: "#6b5d52" }}>{new Date(slot.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</td>
                                                <td style={{ padding: "12px 14px", color: "#6b5d52" }}>{slot.startTime} – {slot.endTime}</td>
                                                <td style={{ padding: "12px 14px", color: slot.availableSeats === 0 ? "#e74c3c" : "#27ae60", fontWeight: 600 }}>{slot.availableSeats}</td>
                                                <td style={{ padding: "12px 14px", color: "#f4901e", fontWeight: 700 }}>₹{slot.price}</td>
                                                <td style={{ padding: "12px 14px" }}>
                                                    <div className="d-flex gap-2">
                                                        <button onClick={() => startEdit(slot)} style={{ background: "rgba(244,144,30,0.1)", border: "none", borderRadius: 8, padding: "6px 12px", cursor: "pointer", color: "#f4901e" }}>
                                                            <FiEdit2 size={14} />
                                                        </button>
                                                        <button onClick={() => handleDeleteSlot(slot._id)} style={{ background: "rgba(231,76,60,0.1)", border: "none", borderRadius: 8, padding: "6px 12px", cursor: "pointer", color: "#e74c3c" }}>
                                                            <FiTrash2 size={14} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                            {slots.length === 0 && <p style={{ color: "#8a7060", padding: "1.5rem 0", textAlign: "center" }}>No slots yet. Add the first one!</p>}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default OrganizerDashboard;
