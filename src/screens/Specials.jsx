import React, { useState } from "react";
import StatusBar from "../components/StatusBar.jsx";
import TabBar from "../components/TabBar.jsx";
import { Pct, Price } from "../components/ui.jsx";

const CATS = ["All", "Houseplants", "Perennials", "Supplies"];
const SPECIALS = [
  { name: "Monstera Deliciosa", meta: "Houseplants · Aisle 4", img: "images/monstera.jpg", now: "32", was: "40", pct: "20", cat: "Houseplants" },
  { name: "Lavender Munstead", meta: "Perennials · Aisle 7", img: "images/cosmos.jpg", now: "12", was: "15", pct: "20", cat: "Perennials" },
  { name: "Organic Potting Mix", meta: "Garden Supplies · Aisle 16", img: "images/calathea.jpg", now: "14", was: "20", pct: "30", cat: "Supplies" },
];

export default function Specials({ onNav }) {
  const [cat, setCat] = useState("All");
  const shown = SPECIALS.filter((s) => cat === "All" || s.cat === cat);

  return (
    <div className="screen">
      <StatusBar />
      <div className="screen__body">
        <div className="dir-head">
          <span className="accent">Members only, in the app</span>
          <span className="h1">App-only specials</span>
        </div>

        <div className="savings">
          <small>You have saved with the app</small>
          <div className="savings__num"><span className="dollar">$</span><b>148</b></div>
          <p>Since you joined in March</p>
          <img className="savings__art" src="svg/bot-ginkgo.svg" alt="" />
        </div>

        <div className="chips" style={{ paddingLeft: 20, paddingRight: 20 }}>
          {CATS.map((c) => (
            <button key={c} className={`chip reset ${cat === c ? "is-active" : ""}`} onClick={() => setCat(c)}>
              <span>{c}</span>
            </button>
          ))}
        </div>

        {shown.map((s) => (
          <button key={s.name} className="special reset">
            <div className="special__thumb"><img src={s.img} alt={s.name} /></div>
            <div className="special__main">
              <div className="deal__name">{s.name}</div>
              <div className="deal__meta">{s.meta}</div>
              <Price now={s.now} was={s.was} />
            </div>
            <div className="special__badge">
              <span className="num">{s.pct}</span>
              <Pct size={11} stroke={10} />
            </div>
          </button>
        ))}
      </div>
      <TabBar active="specials" onNav={onNav} />
    </div>
  );
}
