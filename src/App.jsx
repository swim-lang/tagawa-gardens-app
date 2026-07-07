import React, { useState, useEffect } from "react";
import Loading from "./screens/Loading.jsx";
import Home from "./screens/Home.jsx";
import Search from "./screens/Search.jsx";
import Directory from "./screens/Directory.jsx";
import Specials from "./screens/Specials.jsx";
import Member from "./screens/Member.jsx";

const SCREENS = { home: Home, search: Search, directory: Directory, specials: Specials, member: Member };

export default function App() {
  const [screen, setScreen] = useState("home");
  const [booting, setBooting] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!booting) return;
    setLeaving(false);
    const t1 = setTimeout(() => setLeaving(true), 3050);
    const t2 = setTimeout(() => setBooting(false), 3800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [booting]);

  const nav = (id) => setScreen(id);
  const Active = SCREENS[screen] || Home;

  return (
    <div className="stage">
      <div className="phone">
        <div className="phone__island" />
        <div className="phone__screen">
          <Active screen={screen} onNav={nav} />
          {booting && <Loading leaving={leaving} />}
        </div>
      </div>
      <button className="replay" onClick={() => setBooting(true)}>Replay intro</button>
    </div>
  );
}
