import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { FiHeart, FiArrowRight } from "react-icons/fi";
import api from "../services/api";

function Donate() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const preselectedTempleId = searchParams.get("templeId") || "";

    const [temples, setTemples] = useState([]);
    const [templeId, setTempleId] = useState(preselectedTempleId);
    const [amount, setAmount] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [fetchingTemples, setFetchingTemples] = useState(true);

    useEffect(() => {
        api.get("/temples")
            .then((res) => setTemples(res.data))
            .catch(() => toast.error("Failed to load temples"))
            .finally(() => setFetchingTemples(false));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!templeId) { toast.error("Please select a temple"); return; }
        if (!amount || Number(amount) < 1) { toast.error("Please enter a valid amount (min ₹1)"); return; }

        setLoading(true);
        try {
            await api.post("/donations", { templeId, amount: Number(amount), message });
            toast.success("Donation successful! Thank you for your generosity 🙏");
            setAmount("");
            setMessage("");
            setTimeout(() => navigate("/"), 1500);
        } catch (err) {
            toast.error(err.response?.data?.message || "Donation failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="page-header">
                <div className="container" style={{ position: "relative", zIndex: 1 }}>
                    <div className="d-flex align-items-center gap-3">
                        <span style={{ fontSize: "2.5rem" }}>💛</span>
                        <div>
                            <h1 className="page-header-title">Donate to a Temple</h1>
                            <p className="page-header-subtitle mb-0">Support temples and their devotees through your generous contribution</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container" style={{ padding: "3rem 1rem 5rem" }}>
                <div className="row justify-content-center">
                    <div className="col-md-7 col-lg-5">
                        <div className="glass-card p-4 p-md-5">
                            <h3 style={{ fontWeight: 700, color: "#2c1810", marginBottom: "1.75rem", fontSize: "1.25rem" }}>
                                Make a Donation
                            </h3>

                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label style={{ fontWeight: 500, color: "#4a3728", fontSize: "0.9rem", marginBottom: "6px", display: "block" }}>
                                        Select Temple
                                    </label>
                                    {fetchingTemples ? (
                                        <p style={{ color: "#8a7060", fontSize: "0.88rem" }}>Loading temples…</p>
                                    ) : (
                                        <select
                                            className="form-control-custom"
                                            value={templeId}
                                            onChange={(e) => setTempleId(e.target.value)}
                                            required
                                            style={{ appearance: "auto" }}
                                        >
                                            <option value="">— Choose a temple —</option>
                                            {temples.map((t) => (
                                                <option key={t._id} value={t._id}>{t.templeName} — {t.location}</option>
                                            ))}
                                        </select>
                                    )}
                                </div>

                                <div className="mb-4">
                                    <label style={{ fontWeight: 500, color: "#4a3728", fontSize: "0.9rem", marginBottom: "6px", display: "block" }}>
                                        Donation Amount (₹)
                                    </label>
                                    <div className="d-flex gap-2 flex-wrap mb-2">
                                        {[51, 101, 251, 501].map((preset) => (
                                            <button
                                                key={preset}
                                                type="button"
                                                className={amount === String(preset) ? "btn-saffron" : "btn-outline-saffron"}
                                                style={{ padding: "6px 16px", fontSize: "0.85rem" }}
                                                onClick={() => setAmount(String(preset))}
                                            >
                                                ₹{preset}
                                            </button>
                                        ))}
                                    </div>
                                    <input
                                        type="number"
                                        className="form-control-custom"
                                        placeholder="Or enter custom amount"
                                        min={1}
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-4">
                                    <label style={{ fontWeight: 500, color: "#4a3728", fontSize: "0.9rem", marginBottom: "6px", display: "block" }}>
                                        Message <span style={{ color: "#8a7060", fontWeight: 400 }}>(optional)</span>
                                    </label>
                                    <textarea
                                        className="form-control-custom"
                                        placeholder="A short message or blessing..."
                                        rows={3}
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        style={{ resize: "vertical" }}
                                    />
                                </div>

                                {amount && Number(amount) > 0 && (
                                    <div style={{
                                        background: "rgba(244,144,30,0.07)",
                                        border: "1.5px solid rgba(244,144,30,0.2)",
                                        borderRadius: 12,
                                        padding: "0.9rem 1.25rem",
                                        marginBottom: "1.5rem",
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center"
                                    }}>
                                        <span style={{ fontWeight: 600, color: "#4a3728" }}>Total Donation</span>
                                        <span style={{ fontFamily: "'Cinzel', serif", fontWeight: 700, color: "#f4901e", fontSize: "1.3rem" }}>₹{amount}</span>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="btn-saffron w-100"
                                    style={{ padding: "13px", fontSize: "1rem", justifyContent: "center" }}
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <><span className="spinner-border spinner-border-sm me-2" role="status" />Processing…</>
                                    ) : (
                                        <><FiHeart size={16} /> Donate Now <FiArrowRight size={16} /></>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Donate;
