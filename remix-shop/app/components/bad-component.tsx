// BadComponents.jsx
import React, { useEffect, useState } from "react";

/**
 * BadComponent:
 * - updates local state every 100ms (forces re-render)
 * - does an expensive sync computation inside render (blocks main thread)
 */
export function BadComponent({ label }: { label: string }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      // update state frequently -> re-render continuously
      setTick((t) => t + 1);
    }, 100);
    return () => clearInterval(id);
  }, []);

  // expensive synchronous work on every render (bad)
  const expensive = (() => {
    let s = 0;
    // large loop to simulate blocking CPU work
    for (let i = 0; i < 5_000_000; i++) {
      s += Math.sin(i) * Math.cos(i);
    }
    return s;
  })();

  return (
    <div style={{ padding: 12, border: "1px solid red", margin: 8 }}>
      <div><strong>{label}</strong></div>
      <div>tick: {tick}</div>
      <div>expensive checksum (waste): {Math.round(expensive)}</div>
    </div>
  );
}

/**
 * BadParent:
 * - re-creates an inline object prop on every render (causes children to re-render)
 * - re-renders itself every 1s to trigger children often
 */
export function BadParent() {
  const [c, setC] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setC((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // inline object prop (identity changes every render) -> causes re-render of children
  const inlineProp = { timestamp: Date.now(), random: Math.random() };

  return (
    <div style={{ display: "flex", gap: 12 }}>
      <BadComponent label={`BadComponent A (${c})`} />
      <BadComponent label={`BadComponent B (${c})`} />
      {/* Child receiving changing object will re-render if not memoized */}
      <ChildReceivingObject bad={inlineProp} />
    </div>
  );
}

function ChildReceivingObject({ bad }: { bad: any }) {
  // show that prop identity changes
  return (
    <div style={{ padding: 12, border: "1px dashed orange", margin: 8 }}>
      <div>ChildReceivingObject</div>
      <div>prop.random: {bad.random.toFixed(3)}</div>
      <div>prop.timestamp: {bad.timestamp}</div>
    </div>
  );
}
