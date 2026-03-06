import React, { useEffect, useState, useMemo } from "react";
import { FiSearch } from "react-icons/fi";
import api from "../services/api";
import TempleCard from "../components/TempleCard";
import LoadingSpinner from "../components/LoadingSpinner";

function Temples() {
  const [temples, setTemples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    api.get("/temples")
      .then((res) => setTemples(res.data))
      .catch(() => setTemples([]))
      .finally(() => setLoading(false));
  }, []);

  const filteredTemples = useMemo(() => {
    const q = searchQuery.toLowerCase();
    if (!q) return temples;
    return temples.filter(
      (t) =>
        t.templeName.toLowerCase().includes(q) ||
        t.location.toLowerCase().includes(q)
    );
  }, [temples, searchQuery]);

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="d-flex align-items-center gap-3 mb-2">
            <span style={{ fontSize: "2.5rem" }}>🛕</span>
            <div>
              <h1 className="page-header-title">Sacred Temples</h1>
              <p className="page-header-subtitle mb-0">Choose a temple to view available darshan slots</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: "2.5rem 1rem 4rem" }}>
        {/* Search Bar */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-6">
            <div className="search-wrapper">
              <FiSearch className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search by temple name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Results meta */}
        {!loading && (
          <p style={{ color: "#8a7060", fontSize: "0.88rem", marginBottom: "1.5rem" }}>
            {filteredTemples.length === 0
              ? "No temples found"
              : `${filteredTemples.length} temple${filteredTemples.length !== 1 ? "s" : ""} found`}
            {searchQuery && ` for "${searchQuery}"`}
          </p>
        )}

        {/* Content */}
        {loading ? (
          <LoadingSpinner message="Loading temples..." />
        ) : filteredTemples.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h5 style={{ color: "#4a3728", marginBottom: "0.5rem" }}>No Temples Found</h5>
            <p style={{ color: "#8a7060", marginBottom: "1.5rem" }}>
              {searchQuery
                ? `No results for "${searchQuery}". Try a different search.`
                : "No temples are listed yet. Please check back later."}
            </p>
            {searchQuery && (
              <button
                className="btn-outline-saffron"
                onClick={() => setSearchQuery("")}
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className="row g-4">
            {filteredTemples.map((temple, i) => (
              <div key={temple._id} className="col-sm-6 col-lg-4 animate-fade-up" style={{ animationDelay: `${i * 0.07}s` }}>
                <TempleCard temple={temple} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Temples;