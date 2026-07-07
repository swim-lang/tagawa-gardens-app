import React from "react";
import StatusBar from "../components/StatusBar.jsx";
import TabBar from "../components/TabBar.jsx";
import { Flower } from "../components/ui.jsx";

const Cal = ({ c }) => (
  <svg width="27" height="27" viewBox="0 0 24 24" fill="none">
    <rect x="4" y="5" width="16" height="15" rx="3" stroke={c} strokeWidth="1.9" />
    <path d="M4 9.5h16M9 3v4M15 3v4" stroke={c} strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);
const Gift = ({ c }) => (
  <svg width="27" height="27" viewBox="0 0 24 24" fill="none">
    <rect x="4" y="10" width="16" height="10" rx="2" stroke={c} strokeWidth="1.9" />
    <path d="M4 13.5h16M12 10v10M12 10c-1.6-3.4-6-2.6-6 .4M12 10c1.6-3.4 6-2.6 6 .4" stroke={c} strokeWidth="1.9" strokeLinejoin="round" />
  </svg>
);
const Star = ({ c }) => (
  <svg width="27" height="27" viewBox="0 0 24 24" fill="none">
    <path d="M12 3l2.2 6.2 6.3.2-5 3.9 1.8 6.1-5.3-3.6-5.3 3.6 1.8-6.1-5-3.9 6.3-.2z" fill={c} />
  </svg>
);

const PERKS = [
  { title: "App-only specials", sub: "Members save every week", tone: "shrub", Icon: Flower },
  { title: "Free workshops", sub: "Book any class on us", tone: "greenhouse", Icon: Cal },
  { title: "Birthday bloom", sub: "A free plant each year", tone: "greenhouse", Icon: Gift },
  { title: "Early access", sub: "First dibs on events", tone: "shrub", Icon: Star },
];

export default function Member({ onNav }) {
  return (
    <div className="screen">
      <StatusBar />
      <div className="screen__body">
        <div className="dir-head">
          <span className="accent">For people who love plants</span>
          <span className="h1">Your membership</span>
        </div>

        <div className="mem-hero">
          <div className="mem-top">
            <div className="mem-avatar"><img src="images/headshot.jpg" alt="Andy" /></div>
            <div className="mem-id">
              <span className="mem-name">Andy Bloom</span>
              <span className="mem-since">Member since March</span>
            </div>
            <div className="tier-pill">BLOOM</div>
          </div>
          <div className="mem-pts">
            <div className="mem-pts__num">
              <b>1,240</b>
              <span>PLANT POINTS</span>
            </div>
            <div className="mem-progress">
              <div className="mem-progress__track"><div style={{ width: "82%" }} /></div>
              <span>260 points until your next reward</span>
            </div>
          </div>
        </div>

        <div className="mem-stats">
          <div className="stat-tile"><span className="stat-val"><span className="dollar">$</span>148</span><span className="stat-lbl">Saved</span></div>
          <div className="stat-tile"><span className="stat-val">12</span><span className="stat-lbl">Visits</span></div>
          <div className="stat-tile"><span className="stat-val">3</span><span className="stat-lbl">Rewards</span></div>
        </div>

        <div className="punch">
          <div className="punch__top">
            <span className="caps">PLANTS GIVING BACK</span>
            <span className="accent" style={{ fontSize: 14, opacity: 0.7 }}>3 to go</span>
          </div>
          <div className="punch__row">
            {[0, 1, 2, 3, 4, 5].map((i) =>
              i < 3
                ? <div key={i} className="stamp filled"><Flower s={18} c="var(--greenhouse)" /></div>
                : <div key={i} className="stamp empty" />
            )}
          </div>
          <span className="punch__note">Collect 6 stamps for a free plant of your choice.</span>
        </div>

        <div className="sect-head"><span className="h2">Your perks</span></div>
        <div className="perks-grid">
          {PERKS.map((p) => {
            const ic = p.tone === "shrub" ? "var(--greenhouse)" : "var(--shrub)";
            return (
              <button key={p.title} className={`perk-tile reset ${p.tone}`}>
                {p.Icon === Flower ? <Flower s={27} c={ic} /> : <p.Icon c={ic} />}
                <div className="perk-txt">
                  <span className="perk-title">{p.title}</span>
                  <span className="perk-sub">{p.sub}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      <TabBar active="member" onNav={onNav} />
    </div>
  );
}
