

import { useEffect, useState } from "react";
import { useLocation } from "react-router";


type Metrics = {
  hydration?: number;
  // Add more metrics if needed
};


export function PerformanceMetrics() {
  const [metrics, setMetrics] = useState<Metrics>({});
  const location = useLocation();
  const pathname = location.pathname;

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
    performance.mark(`nav-start-${pathname}`);

    return () => {
      try {
        performance.mark(`nav-end-${pathname}`);
        performance.measure(
          `navigation-${pathname}`,
          `nav-start-${pathname}`,
          `nav-end-${pathname}`
        );
        const navMeasure = performance.getEntriesByName(
          `navigation-${pathname}`
        )[0];

        console.log(
          "Navigation to",
          pathname,
          ":",
          navMeasure.duration.toFixed(2),
          "ms"
        );
      } catch (e) {
        // Ignore errors
      }
    };
  }, [pathname]);

  return (
    <div className="flex flex-col justify-between">
      <span className="text-sm">Framework: React Router v7</span>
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
