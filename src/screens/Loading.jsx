import React from "react";

/* Plant positions captured exactly from the Paper file (incl. manual tweaks).
   Delays stagger them in one-by-one AFTER the logo + tagline load. */
const PLANTS = [
  { src: "svg/bot-ginkgo.svg", left: -23, top: 664, w: 138, h: 232, o: 1,    delay: 1.05 },
  { src: "svg/bot-billy.svg",  left: 70,  top: 598, w: 128, h: 300, o: 0.9,  delay: 1.35 },
  { src: "svg/bot-snake.svg",  left: 189, top: 638, w: 128, h: 262, o: 0.95, delay: 1.65 },
  { src: "svg/bot-leaf.svg",   left: 267, top: 643, w: 130, h: 232, o: 0.9,  delay: 1.95 },
];

export default function Loading({ leaving }) {
  return (
    <div className={`loading ${leaving ? "is-out" : ""}`}>
      {PLANTS.map((p, i) => (
        <img
          key={i}
          className="plant"
          src={p.src}
          alt=""
          style={{
            left: p.left, top: p.top, width: p.w, height: p.h,
            "--o": p.o, animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      <div className="loading__center">
        <img className="lockup-img" src="svg/lockup-clay.svg" alt="Tagawa Gardens" />
        <div className="loading__tagline">Good things are growing</div>
      </div>
    </div>
  );
}
