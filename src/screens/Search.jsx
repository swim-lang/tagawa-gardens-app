import React, { useState } from "react";
import StatusBar from "../components/StatusBar.jsx";
import TabBar from "../components/TabBar.jsx";
import { Search as SearchIcon, MapPin, Chevron, OffBadge, Sun, Drop, Flower, MapNav } from "../components/ui.jsx";

const RESULTS = [
  { name: "Lavender Munstead", img: "images/cosmos.jpg", stock: "In stock · Perennials", loc: "Aisle 7 · Bay C", pct: "20" },
  { name: "Lavender Phenomenal", img: "images/anemone.jpg", stock: "In stock · Shrubs", loc: "Aisle 8 · Bay A" },
  { name: "Spanish Lavender", img: "images/tulips.jpg", stock: "Low stock · Perennials", loc: "Aisle 7 · Bay D", low: true },
];

export default function Search({ onNav }) {
  const [q, setQ] = useState("Lavender");
  const shown = RESULTS.filter((r) => r.name.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <div className="screen">
      <StatusBar />
      <div className="screen__body">
        <div className="search-head">
          <div className="search-field">
            <SearchIcon s={19} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a plant, aisle, or section" />
            {q && (
              <button className="clear" onClick={() => setQ("")} aria-label="Clear">
                <svg width="9" height="9" viewBox="0 0 12 12"><path d="M2 2l8 8M10 2l-8 8" stroke="var(--clay)" strokeWidth="2" strokeLinecap="round" /></svg>
              </button>
            )}
          </div>
          <button className="cancel" onClick={() => onNav("home")}>Cancel</button>
        </div>

        <div className="chips">
          <div className="chip is-active"><Sun /><span>Full Sun</span></div>
          <div className="chip"><Drop /><span>Low Water</span></div>
          <div className="chip"><Flower s={13} /><span>Pollinator</span></div>
        </div>

        <div className="results-head">
          <span className="h2" style={{ fontSize: 18 }}>{shown.length} in stock at Tagawa</span>
          <span style={{ fontWeight: 500, fontSize: 13, color: "var(--shrub)", opacity: 0.6 }}>Nearest</span>
        </div>

        {shown.map((r) => (
          <button key={r.name} className="result reset" onClick={() => onNav("directory")}>
            <div className="result__thumb"><img src={r.img} alt={r.name} /></div>
            <div className="result__main">
              <div className="result__name">{r.name}</div>
              <div className="result__stock">
                <span className={`dot ${r.low ? "low" : ""}`} />
                {r.stock}
              </div>
              <div className="result__loc"><MapPin s={13} />{r.loc}</div>
            </div>
            <div className="result__right">
              {r.pct && <OffBadge pct={r.pct} />}
              <Chevron />
            </div>
          </button>
        ))}

        <button className="map-cta" onClick={() => onNav("directory")}>
          <MapNav s={18} />
          <span>Show all {shown.length} on the store map</span>
        </button>
      </div>
      <TabBar active="search" onNav={onNav} />
    </div>
  );
}
