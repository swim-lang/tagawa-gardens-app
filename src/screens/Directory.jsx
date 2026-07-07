import React from "react";
import StatusBar from "../components/StatusBar.jsx";
import TabBar from "../components/TabBar.jsx";
import { MapPin, Chevron, Flower, House } from "../components/ui.jsx";

const SECTIONS = [
  { name: "Perennials", meta: "Aisles 6-9 · 42 categories", tile: "greenhouse" },
  { name: "Houseplants", meta: "Aisles 13-14 · 28 categories", tile: "shrub" },
  { name: "Garden Supplies", meta: "Aisles 15-18 · 60 categories", tile: "greenhouse" },
];

export default function Directory({ onNav }) {
  return (
    <div className="screen">
      <StatusBar />
      <div className="screen__body">
        <div className="dir-head">
          <span className="accent">Find your way around</span>
          <span className="h1">Store directory</span>
        </div>

        <div className="map-card">
          <div className="map-card__top">
            <span className="caps">MAIN STORE MAP</span>
            <span className="youhere"><span className="pin-marker"><MapPin s={9} fill="var(--shrub)" dot="var(--shrub)" /></span><span>You are here</span></span>
          </div>

          <div className="zone greenhouse" style={{ height: 64 }}>
            <h4>Greenhouse</h4><p>Tropicals · Aisles 1-3</p>
          </div>

          <div className="zone-row" style={{ height: 74 }}>
            <div className="zone greenhouse" style={{ flex: 1.3 }}>
              <div className="zone__pin"><MapPin s={11} fill="var(--shrub)" dot="var(--shrub)" /></div>
              <h4>Perennials</h4><p>Aisles 6-9</p>
            </div>
            <div className="zone outline" style={{ flex: 1 }}>
              <h4 style={{ fontSize: 14 }}>Trees / Shrubs</h4><p>Aisles 10-12</p>
            </div>
          </div>

          <div className="zone-row" style={{ height: 74 }}>
            <div className="zone outline" style={{ flex: 1 }}>
              <h4 style={{ fontSize: 14 }}>Annuals</h4><p>Aisles 4-5</p>
            </div>
            <div className="zone shrub" style={{ flex: 1.3 }}>
              <h4 style={{ fontSize: 14 }}>Houseplants</h4><p>Aisles 13-14</p>
            </div>
          </div>

          <div className="zone-row" style={{ height: 74 }}>
            <div className="zone shrub" style={{ flex: 1.3 }}>
              <h4 style={{ fontSize: 14 }}>Floral Studio</h4><p>Front left</p>
            </div>
            <div className="zone outline" style={{ flex: 1 }}>
              <h4 style={{ fontSize: 14 }}>Pottery</h4><p>Aisles 15-16</p>
            </div>
          </div>

          <div className="entrance"><House /><span>ENTRANCE / CHECKOUT</span></div>
        </div>

        <div className="sect-head"><span className="h2">Browse by section</span></div>
        <div className="sect-list">
          {SECTIONS.map((s) => (
            <button key={s.name} className="sect-item reset" onClick={() => onNav("specials")}>
              <div className="sect-icon" style={{ background: `var(--${s.tile})` }}>
                <Flower s={20} c={s.tile === "greenhouse" ? "var(--shrub)" : "var(--greenhouse)"} />
              </div>
              <div style={{ flex: 1 }}>
                <h4>{s.name}</h4>
                <p>{s.meta}</p>
              </div>
              <Chevron />
            </button>
          ))}
        </div>
      </div>
      <TabBar active="directory" onNav={onNav} />
    </div>
  );
}
