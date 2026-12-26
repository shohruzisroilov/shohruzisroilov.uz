"use client";

import { useEffect, useState } from "react";

/** Shown only if loading takes longer than a moment, so fast pages do not flash. */
export function PageLoader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;
  return (
    <div className="wrap animate-pulse pt-16" aria-hidden="true">
      <div className="h-[clamp(3rem,9vw,8rem)] w-2/5 rounded-[20px] bg-tile" />
      <div className="mt-20 space-y-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-16 rounded-[10px] bg-tile" />
        ))}
      </div>
    </div>
  );
}
