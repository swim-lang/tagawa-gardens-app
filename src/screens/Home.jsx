import React from "react";
import StatusBar from "../components/StatusBar.jsx";
import TabBar from "../components/TabBar.jsx";
import { Pct, OffBadge, Price, Search, Arrow, QDirectory, QNew, QEvents, QAsk, Flower } from "../components/ui.jsx";

const DEALS = [
  { img: "images/monstera.jpg", name: "Monstera Deliciosa", meta: "Houseplants · Aisle 4", now: "32", was: "40", pct: "20" },
  { img: "images/calathea.jpg", name: "Calathea Orbifolia", meta: "Houseplants · Aisle 4", now: "26", was: "31", pct: "15", dark: true },
];

const MORE_DEALS = [
  { img: "images/cosmos.jpg", name: "Pink Cosmos", meta: "Annuals · Aisle 5", now: "9", was: "12", pct: "25" },
  { img: "images/tulips.jpg", name: "Garden Tulip Mix", meta: "Bulbs · Aisle 6", now: "8", was: "11", pct: "25" },
];

export default function Home({ onNav }) {
  return (
    <div className="screen">
      <StatusBar />
      <div className="screen__body">
        <div className="topbar">
          <img className="wordmark-shrub" src="svg/wordmark-shrub.svg" alt="Tagawa Gardens" />
          <button className="member-pill" onClick={() => onNav("member")}>
            <Flower s={16} c="var(--greenhouse)" />
            <span>Member</span>
          </button>
        </div>

        <div className="greeting">
          <span className="accent">Good morning, Andy</span>
          <span className="h1">Find your plants, fast.</span>
        </div>

        <button className="searchbar reset" onClick={() => onNav("search")}>
          <Search />
          <span>Search a plant, aisle, or section</span>
        </button>

        <div className="hero">
          <div className="hero__label">
            <span className="caps">APP-ONLY SPECIAL</span>
            <small>· THIS WEEK</small>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span className="hero__title">Every houseplant is on sale</span>
            <span className="hero__sub">Just for members, only in the app</span>
          </div>
          <div className="hero__badge">
            <img src="svg/flower-greenhouse.svg" alt="" />
            <div className="val">
              <div style={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                <span className="num">20</span>
                <Pct size={17} stroke={9} />
              </div>
              <span className="caps" style={{ fontSize: 11, letterSpacing: ".16em" }}>OFF</span>
            </div>
          </div>
          <button className="hero__cta" onClick={() => onNav("specials")}>
            <span>Shop app-only deals</span>
            <Arrow />
          </button>
        </div>

        <div className="quick">
          <button className="quick__item reset" onClick={() => onNav("directory")}>
            <div className="quick__icon"><QDirectory /></div>
            <p>Directory</p>
          </button>
          <button className="quick__item reset" onClick={() => onNav("specials")}>
            <div className="quick__icon"><QNew /></div>
            <p>New Arrivals</p>
          </button>
          <button className="quick__item reset">
            <div className="quick__icon"><QEvents /></div>
            <p>Events</p>
          </button>
          <button className="quick__item reset">
            <div className="quick__icon"><QAsk /></div>
            <p>Ask Us</p>
          </button>
        </div>

        <div className="sect-head">
          <span className="h2">App-only deals</span>
          <a onClick={() => onNav("specials")}>See all</a>
        </div>
        <div className="deals-row">
          {DEALS.map((d) => (
            <button key={d.name} className="deal reset" onClick={() => onNav("specials")}>
              <div className="deal__img">
                <img src={d.img} alt={d.name} />
                <OffBadge pct={d.pct} dark={d.dark} />
              </div>
              <div>
                <div className="deal__name">{d.name}</div>
                <div className="deal__meta">{d.meta}</div>
                <Price now={d.now} was={d.was} />
              </div>
            </button>
          ))}
        </div>

        <div className="deal-list" style={{ marginTop: 14 }}>
          {MORE_DEALS.map((d) => (
            <button key={d.name} className="special reset" onClick={() => onNav("specials")}>
              <div className="special__thumb"><img src={d.img} alt={d.name} /></div>
              <div className="special__main">
                <div className="deal__name">{d.name}</div>
                <div className="deal__meta">{d.meta}</div>
                <Price now={d.now} was={d.was} />
              </div>
              <div className="special__badge">
                <span className="num">{d.pct}</span>
                <Pct size={11} stroke={10} />
              </div>
            </button>
          ))}
        </div>
      </div>
      <TabBar active="home" onNav={onNav} />
    </div>
  );
}
