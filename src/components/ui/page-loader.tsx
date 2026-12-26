"use client";

import { useEffect, useState } from "react";

/** A thin line under the header, shown only when a page takes a moment to arrive. */
export function PageLoader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-[70vh]" role="status" aria-label="Loading">
      {show && (
        <div className="h-0.5 overflow-hidden">
          <div className="h-full w-1/3 animate-loading bg-accent" />
        </div>
      )}
    </div>
  );
}
