import React from "react";

export default function StatusBar() {
  return (
    <div className="statusbar">
      <span style={{ display: "flex", alignItems: "center" }}>
        9<span className="colon"><i /><i /></span>41
      </span>
      <div className="statusbar__right">
        <span style={{ fontSize: 12 }}>5G</span>
        <span>100</span>
        <span className="battery">
          <span className="battery__body"><span /></span>
          <span className="battery__cap" />
        </span>
      </div>
    </div>
  );
}
