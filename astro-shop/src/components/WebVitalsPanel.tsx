"use client";

import { useState, useEffect } from "react";
import { onCLS, onFCP, onLCP, onTTFB, onINP } from "web-vitals";

interface VitalsState {
  CLS: number | null;
  FCP: number | null;
  LCP: number | null;
  TTFB: number | null;
  INP: number | null;
}

interface PerformanceMetrics {
  hydration?: number;
}

const STORAGE_KEY = "web-vitals-visible";

export default function WebVitalsPanel() {
  const [vitals, setVitals] = useState<VitalsState>({
    CLS: null,
    FCP: null,
    LCP: null,
    TTFB: null,
    INP: null,
  });

  const [metrics, setMetrics] = useState<PerformanceMetrics>({});
  const [isVisible, setIsVisible] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    // Load visibility preference
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      setIsVisible(saved === "true");
    }

    // Measure hydration time
    performance.mark("hydration-complete");
    try {
      performance.measure("hydration", "navigationStart", "hydration-complete");
      const hydrationMeasure = performance.getEntriesByName("hydration")[0];
      setMetrics((prev) => ({ ...prev, hydration: hydrationMeasure.duration }));
    } catch (e) {
      // Navigation start might not be available
    }
    // Initialize web vitals
    onCLS((metric) => setVitals((prev) => ({ ...prev, CLS: metric.value })));
    onFCP((metric) => setVitals((prev) => ({ ...prev, FCP: metric.value })));
    onLCP((metric) => setVitals((prev) => ({ ...prev, LCP: metric.value })));
    onTTFB((metric) => setVitals((prev) => ({ ...prev, TTFB: metric.value })));
    onINP((metric) => setVitals((prev) => ({ ...prev, INP: metric.value })));
  }, []);

  const toggleVisibility = () => {
    const newValue = !isVisible;
    setIsVisible(newValue);
    localStorage.setItem(STORAGE_KEY, String(newValue));
  };

  const getVitalStatus = (
    name: keyof VitalsState,
    value: number | null
  ): string => {
    if (value === null) return "pending";

    const thresholds: Record<
      keyof VitalsState,
      { good: number; poor: number }
    > = {
      CLS: { good: 0.1, poor: 0.25 },
      FCP: { good: 1800, poor: 3000 },
      LCP: { good: 2500, poor: 4000 },
      TTFB: { good: 800, poor: 1800 },
      INP: { good: 200, poor: 500 },
    };

    const threshold = thresholds[name];
    if (value <= threshold.good) return "good";
    if (value <= threshold.poor) return "needs-improvement";
    return "poor";
  };

  const formatValue = (
    name: keyof VitalsState,
    value: number | null
  ): string => {
    if (value === null) return "-";
    if (name === "CLS") return value.toFixed(3);
    return `${Math.round(value)}ms`;
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
  };

  const statusColors = {
    good: "bg-green-100 text-green-800 border-green-300",
    "needs-improvement": "bg-yellow-100 text-yellow-800 border-yellow-300",
    poor: "bg-red-100 text-red-800 border-red-300",
    pending: "bg-gray-100 text-gray-500 border-gray-300",
  };

  const metricsData = [
    {
      name: "CLS" as const,
      label: "Cumulative Layout Shift",
      description: "Visual stability",
    },
    {
      name: "FCP" as const,
      label: "First Contentful Paint",
      description: "Loading",
    },
    {
      name: "LCP" as const,
      label: "Largest Contentful Paint",
      description: "Loading",
    },
    {
      name: "TTFB" as const,
      label: "Time to First Byte",
      description: "Server response",
    },
    {
      name: "INP" as const,
      label: "Interaction to Next Paint",
      description: "Responsiveness",
    },
  ];

  if (!isVisible) {
    return (
      <>
        <button
          onClick={toggleVisibility}
          className="fixed bottom-20 right-4 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-gray-800 transition-colors z-50"
          title="Show Web Vitals"
        >
          📊 Show Vitals
        </button>
      </>
    );
  }

  return (
    <>
      <div className="fixed bottom-20 right-4 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-w-md">
        <div className="flex items-center justify-between p-4 pb-2 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mr-1">
            Web Vitals
          </h3>
          <div className="flex gap-2">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="text-gray-500 hover:text-gray-700 transition-colors"
              title={isMinimized ? "Expand" : "Minimize"}
            >
              {isMinimized ? "⬆️" : "⬇️"}
            </button>
            <button
              onClick={toggleVisibility}
              className="text-gray-500 hover:text-gray-700 transition-colors"
              title="Hide panel"
            >
              ✕
            </button>
          </div>
        </div>
        {!isMinimized && (
          <div className="p-4 pt-3 space-y-2">
            {metricsData.map(({ name, label, description }) => {
              const value = vitals[name];
              const status = getVitalStatus(name, value);

              return (
                <div
                  key={name}
                  className={`${
                    statusColors[status as keyof typeof statusColors]
                  } p-3 rounded border relative group cursor-help transition-all`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-semibold text-sm">{name}</div>
                      <div className="text-xs opacity-75">{label}</div>
                      <div className="text-xs opacity-60 mt-1">
                        {description}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">
                        {formatValue(name, value)}
                      </div>
                      <div className="text-xs capitalize">
                        {status.replace("-", " ")}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="pt-2 text-sm text-gray-700">
              <div>Framework: Astro</div>
              <div>
                Hydration:{" "}
                {metrics.hydration ? `${metrics.hydration.toFixed(0)}ms` : "--"}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function MetricsFooter({ metrics }: { metrics: PerformanceMetrics }) {
  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-2 text-xs text-muted-foreground z-40">
      <div className="container mx-auto flex items-center justify-between">
        <span>Framework: Astro</span>
        <div className="flex gap-4">
          <span>
            Hydration:{" "}
            {metrics.hydration ? `${metrics.hydration.toFixed(0)}ms` : "--ms"}
          </span>
        </div>
      </div>
    </div>
  );
}
