"use client";

import { useEffect, useState } from "react";
import { useLocation } from "@remix-run/react";

type Metrics = {
  hydration?: number;
  // You can add more metrics here if needed
};

export function PerformanceMetrics() {
  const [metrics, setMetrics] = useState<Metrics>({});
  const location = useLocation();

  useEffect(() => {
    // Mark hydration complete
    performance.mark("hydration-complete");

    // Measure from navigation start to hydration
    try {
      performance.measure("hydration", "navigationStart", "hydration-complete");
      const hydrationMeasure = performance.getEntriesByName("hydration")[0];

      console.log(
        "Hydration time:",
        hydrationMeasure.duration.toFixed(2),
        "ms"
      );

      setMetrics({
        hydration: hydrationMeasure.duration,
      });
    } catch (e) {
      // Navigation start might not be available
    }

    // Track navigation timing
    performance.mark(`nav-start-${location.pathname}`);

    return () => {
      try {
        performance.mark(`nav-end-${location.pathname}`);
        performance.measure(
          `navigation-${location.pathname}`,
          `nav-start-${location.pathname}`,
          `nav-end-${location.pathname}`
        );
        const navMeasure = performance.getEntriesByName(
          `navigation-${location.pathname}`
        )[0];

        console.log(
          "Navigation to",
          location.pathname,
          ":",
          navMeasure.duration.toFixed(2),
          "ms"
        );
      } catch (e) {
        // Ignore errors
      }
    };
  }, [location.pathname]);

  return (
    <div className="flex flex-col justify-between">
      <span className="text-sm">Framework: Remix</span>
      <div className="flex gap-4">
        <span className="text-sm">
          Hydration:{" "}
          {metrics.hydration !== undefined
            ? metrics.hydration.toFixed(0)
            : "--"}
          ms
        </span>
      </div>
    </div>
  );
}
