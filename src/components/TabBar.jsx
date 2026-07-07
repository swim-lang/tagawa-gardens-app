import React from "react";
import { Flower } from "./ui.jsx";

const HomeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M4 11l8-6 8 6v8a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1z" fill="#000" stroke="#000" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);
const SearchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <circle cx="11" cy="11" r="6.5" stroke="#000" strokeWidth="1.7" />
    <line x1="16" y1="16" x2="20.5" y2="20.5" stroke="#000" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);
const DirIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M9 3.5L4 6v14.5l5-2.5 6 3 5-2.5V4l-5 2.5-6-3z" stroke="#000" strokeWidth="1.7" strokeLinejoin="round" />
    <path d="M9 3.5v14.5M15 6.5V21" stroke="#000" strokeWidth="1.7" />
  </svg>
);
const DealsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M20 13.5l-7.2 7.2a1.6 1.6 0 01-2.3 0l-6.7-6.7a1.6 1.6 0 01-.5-1.1V5.6c0-.9.7-1.6 1.6-1.6h6.3c.4 0 .8.2 1.1.5l7.4 7.4a1.6 1.6 0 010 2.3z" stroke="#000" strokeWidth="1.7" strokeLinejoin="round" />
    <circle cx="8" cy="8" r="1.4" fill="#000" />
  </svg>
);

const TABS = [
  { id: "home", label: "Home", icon: <HomeIcon /> },
  { id: "search", label: "Search", icon: <SearchIcon /> },
  { id: "directory", label: "Directory", icon: <DirIcon /> },
  { id: "specials", label: "Deals", icon: <DealsIcon /> },
  { id: "member", label: "Member", icon: <Flower s={22} /> },
];

export default function TabBar({ active, onNav }) {
  return (
    <div className="tabbar">
      {TABS.map((t) => (
        <button
          key={t.id}
          className={`tab reset ${active === t.id ? "is-active" : ""}`}
          onClick={() => onNav(t.id)}
        >
          {t.icon}
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
}
