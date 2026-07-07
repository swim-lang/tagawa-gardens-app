import React from "react";

/* Percent glyph — the trial font renders "%" as a bullet, so we draw it. */
export function Pct({ size = 17, color = "var(--shrub)", stroke = 9 }) {
  return (
    <svg viewBox="0 0 64 80" width={size} height={(size * 80) / 64} style={{ marginTop: 2 }}>
      <circle cx="16" cy="19" r="11" fill="none" stroke={color} strokeWidth={stroke} />
      <circle cx="48" cy="61" r="11" fill="none" stroke={color} strokeWidth={stroke} />
      <line x1="54" y1="11" x2="10" y2="69" stroke={color} strokeWidth={stroke} strokeLinecap="round" />
    </svg>
  );
}

/* "20% OFF" pill used on cards */
export function OffBadge({ pct, dark = false, className = "" }) {
  return (
    <div className={`badge-pill ${dark ? "dark" : ""} ${className}`}>
      <span className="num">{pct}</span>
      <Pct size={9} stroke={10} color={dark ? "var(--clay)" : "var(--shrub)"} />
      <span className="off">OFF</span>
    </div>
  );
}

/* Price with a real "$" (Helvetica) + number in the brand font */
export function Price({ now, was }) {
  return (
    <div className="deal__price">
      <span className="price-now"><span className="dollar">$</span>{now}</span>
      {was && <span className="price-was strike"><span className="dollar">$</span>{was}</span>}
    </div>
  );
}

export const MapPin = ({ s = 13, fill = "var(--greenhouse)", dot = "var(--shrub)" }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
    <path d="M12 21c5-4.5 7-7.9 7-11a7 7 0 10-14 0c0 3.1 2 6.5 7 11z" fill={fill} />
    <circle cx="12" cy="10" r="2.4" fill={dot} />
  </svg>
);

export const Chevron = ({ c = "var(--shrub)" }) => (
  <svg width="9" height="16" viewBox="0 0 10 18" fill="none" style={{ flexShrink: 0 }}>
    <path d="M1.5 1.5l7 7-7 7" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Search = ({ s = 20, c = "var(--shrub)" }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="11" cy="11" r="7" stroke={c} strokeWidth="2" />
    <line x1="16.5" y1="16.5" x2="21" y2="21" stroke={c} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const Arrow = ({ c = "var(--shrub)" }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M5 12h13M13 6l6 6-6 6" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const MapNav = ({ s = 18, c = "var(--clay)" }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
    <path d="M9 3.5L4 6v14.5l5-2.5 6 3 5-2.5V4l-5 2.5-6-3z" stroke={c} strokeWidth="1.7" strokeLinejoin="round" />
    <path d="M9 3.5v14.5M15 6.5V21" stroke={c} strokeWidth="1.7" />
  </svg>
);

/* quick-action icons */
export const QDirectory = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path d="M12 21c5-4.5 7-7.9 7-11a7 7 0 10-14 0c0 3.1 2 6.5 7 11z" stroke="var(--shrub)" strokeWidth="1.8" strokeLinejoin="round" />
    <circle cx="12" cy="10" r="2.5" stroke="var(--shrub)" strokeWidth="1.8" />
  </svg>
);
export const QNew = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path d="M12 20v-7" stroke="var(--shrub)" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M12 13c0-3.5-2.5-5.5-6-5.5 0 3.5 2.5 5.5 6 5.5z" stroke="var(--shrub)" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M12 13c0-4 2.8-6 6.5-6 0 4-2.8 6-6.5 6z" stroke="var(--shrub)" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);
export const QEvents = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <rect x="4" y="5" width="16" height="15" rx="3" stroke="var(--shrub)" strokeWidth="1.8" />
    <path d="M4 9h16M9 3v4M15 3v4" stroke="var(--shrub)" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="12" cy="14.5" r="1.6" fill="var(--shrub)" />
  </svg>
);
export const QAsk = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path d="M20 12a7 7 0 01-7 7H6l-2 2v-9a7 7 0 017-7h2a7 7 0 017 7z" stroke="var(--shrub)" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M10 11h6M10 14.5h4" stroke="var(--shrub)" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const Sun = ({ c = "var(--greenhouse)" }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="4.5" fill={c} />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2" stroke={c} strokeWidth="2" strokeLinecap="round" />
  </svg>
);
export const Drop = ({ c = "var(--shrub)" }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M12 3c3.5 4.5 6 7.8 6 11a6 6 0 11-12 0c0-3.2 2.5-6.5 6-11z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);
export const House = ({ c = "var(--shrub)" }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
    <path d="M4 20V9l8-5 8 5v11" stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M9 20v-6h6v6" stroke={c} strokeWidth="1.8" />
  </svg>
);
export const Flower = ({ s = 13, c = "var(--shrub)" }) => (
  <svg viewBox="0 0 3000 2997" width={s} height={s}>
    <path fill={c} d="M2624.533,1968.831c43.209,72.287,68.106,156.838,68.106,247.259,0,266.287-215.963,482.159-482.25,482.159-88.554,0-171.421-23.825-242.723-65.523-52.638,209.294-242.106,364.175-467.667,364.175s-415.033-154.88-467.667-364.175c-71.306,41.698-154.169,65.523-242.723,65.523-266.374,0-482.25-215.872-482.25-482.159,0-90.421,24.893-174.972,68.106-247.259C160.481,1920.199,0,1728.066,0,1498.498s160.481-421.697,375.467-470.333c-43.213-72.283-68.106-156.838-68.106-247.259,0-266.287,215.876-482.159,482.25-482.159,88.554,0,171.417,23.829,242.723,65.528C1084.967,154.98,1274.434.1,1500,.1s415.029,154.88,467.667,364.175c71.302-41.698,154.169-65.528,242.723-65.528,266.287,0,482.25,215.872,482.25,482.159,0,90.421-24.897,174.976-68.106,247.259,214.982,48.636,375.467,240.769,375.467,470.333s-160.485,421.702-375.467,470.333Z" />
  </svg>
);
