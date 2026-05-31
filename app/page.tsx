"use client";

import { useEffect, useState } from "react";
import { Brew } from "@/types/brew";
import { getBrews } from "@/lib/api";
import BrewCard from "@/components/BrewCard";
import BrewListItem from "@/components/BrewListItem";
import FilterBar from "@/components/FilterBar";
import Header from "@/components/Header";

type View = "polaroid" | "list";

export default function Home() {
  const [brews, setBrews] = useState<Brew[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRoast, setSelectedRoast] = useState("All");
  const [selectedTaste, setSelectedTaste] = useState("All");
  const [view, setView] = useState<View>("polaroid");

  useEffect(() => {
    async function fetchBrews() {
      setLoading(true);
      try {
        const params: { roast?: string; taste?: string } = {};
        if (selectedRoast !== "All") params.roast = selectedRoast;
        if (selectedTaste !== "All") params.taste = selectedTaste;
        const data = await getBrews(params);
        setBrews(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchBrews();
  }, [selectedRoast, selectedTaste]);

  return (
    <main className="page-main">
      <Header />
      <div className="page-container">
        <FilterBar
          selectedRoast={selectedRoast}
          selectedTaste={selectedTaste}
          onRoastChange={setSelectedRoast}
          onTasteChange={setSelectedTaste}
        />

        <div className="view-toolbar">
          <p className="results-count">
            {loading ? "BREWING..." : `${brews.length} BREWS FOUND`}
          </p>
          <div className="view-tabs">
            <button
              type="button"
              className={`view-tab${view === "polaroid" ? " view-tab--active" : ""}`}
              onClick={() => setView("polaroid")}
              title="Polaroid view"
            >
              ▦ POLAROID
            </button>
            <button
              type="button"
              className={`view-tab${view === "list" ? " view-tab--active" : ""}`}
              onClick={() => setView("list")}
              title="List view"
            >
              ≡ LIST
            </button>
          </div>
        </div>

        {loading ? (
          <p className="loading-text">☕ BREWING...</p>
        ) : brews.length === 0 ? (
          <p className="empty-text">NO BREWS FOUND. TRY DIFFERENT FILTERS.</p>
        ) : view === "polaroid" ? (
          <div className="brew-grid">
            {brews.map((brew, i) => (
              <BrewCard key={brew.name} brew={brew} index={i} />
            ))}
          </div>
        ) : (
          <div className="brew-list">
            {brews.map((brew, i) => (
              <BrewListItem key={brew.name} brew={brew} index={i} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
