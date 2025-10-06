'use client';

import { useEffect, useState } from 'react';
import type { Metric } from 'web-vitals';
import { PerformanceMetrics } from './performance-metrics';

interface VitalsState {
  CLS: number | null;
  FCP: number | null;
  LCP: number | null;
  TTFB: number | null;
  INP: number | null;
}

const STORAGE_KEY = 'web-vitals-visible';

export function WebVitals() {
  const [vitals, setVitals] = useState<VitalsState>({
    CLS: null, FCP: null, LCP: null, TTFB: null, INP: null,
  });

  const [isVisible, setIsVisible] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) setIsVisible(saved === 'true');

    import('web-vitals').then(({ onCLS, onFCP, onLCP, onTTFB, onINP }) => {
      const updateVital = (name: keyof VitalsState, metric: Metric) => {
        setVitals(prev => ({ ...prev, [name]: metric.value }));
      };
      onCLS((m) => updateVital('CLS', m));
      onFCP((m) => updateVital('FCP', m));
      onLCP((m) => updateVital('LCP', m));
      onTTFB((m) => updateVital('TTFB', m));
      onINP((m) => updateVital('INP', m));
    });
  }, []);

  const toggleVisibility = () => {
    const newValue = !isVisible;
    setIsVisible(newValue);
    localStorage.setItem(STORAGE_KEY, String(newValue));
  };

  const getVitalStatus = (name: keyof VitalsState, value: number | null) => {
    if (value === null) return 'pending';
    const thresholds: Record<keyof VitalsState, { good: number; poor: number }> = {
      CLS: { good: 0.1, poor: 0.25 },
      FCP: { good: 1800, poor: 3000 },
      LCP: { good: 2500, poor: 4000 },
      TTFB: { good: 800, poor: 1800 },
      INP: { good: 200, poor: 500 },
    };
    const threshold = thresholds[name];
    if (value <= threshold.good) return 'good';
    if (value <= threshold.poor) return 'needs-improvement';
    return 'poor';
  };

  const formatValue = (name: keyof VitalsState, value: number | null) => {
    if (value === null) return '-';
    return name === 'CLS' ? value.toFixed(3) : `${Math.round(value)}ms`;
  };

  const getSimpleExplanation = (name: keyof VitalsState) => {
    const explanations: Record<keyof VitalsState, string> = {
      TTFB: "How quickly the website even starts talking back after you ask for it. Like how long it takes for someone to just say 'Hello?' after you ring the doorbell.",
      FCP: "The very first thing you can actually see on the page. Even if it's just a word or a logo — it's proof the page is waking up.",
      LCP: "When the main part of the page finally shows up. Usually the big picture, title, or content you were waiting for.",
      CLS: "How much the page wiggles and jumps around while loading. You know when you're about to click but stuff shifts and you miss? Lower is calmer.",
      INP: "How fast the page reacts when you poke it. You click, tap, or type — does it respond instantly, or does it feel like it's thinking too hard?"
    };
    return explanations[name];
  };

  const metrics = [
    { name: 'CLS', label: 'Cumulative Layout Shift', description: 'Visual stability' },
    { name: 'FCP', label: 'First Contentful Paint', description: 'Loading' },
    { name: 'LCP', label: 'Largest Contentful Paint', description: 'Loading' },
    { name: 'TTFB', label: 'Time to First Byte', description: 'Server response' },
    { name: 'INP', label: 'Interaction to Next Paint', description: 'Responsiveness' },
  ] as const;

  const statusColors = {
    good: 'bg-green-100 text-green-800 border-green-300',
    'needs-improvement': 'bg-yellow-100 text-yellow-800 border-yellow-300',
    poor: 'bg-red-100 text-red-800 border-red-300',
    pending: 'bg-gray-100 text-gray-500 border-gray-300',
  };

  if (!isVisible) {
    return (
      <button
        onClick={toggleVisibility}
        className="fixed bottom-20 right-4 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-gray-800 transition-colors z-50"
        title="Show Web Vitals"
      >
        📊 Show Vitals
      </button>
    );
  }

  return (
    <div className="fixed bottom-20 right-4 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-w-md">
      <div className="flex items-center justify-between p-4 pb-2 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mr-1">Web Vitals</h3>
        <div className="flex gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            title={isMinimized ? "Expand" : "Minimize"}
          >
            {isMinimized ? '⬆️' : '⬇️'}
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
          {metrics.map(({ name, label, description }) => {
            const value = vitals[name as keyof VitalsState];
            const status = getVitalStatus(name as keyof VitalsState, value);
            const explanation = getSimpleExplanation(name as keyof VitalsState);

            return (
              <div
                key={name}
                className={`p-3 rounded border ${statusColors[status]} relative group cursor-help transition-all`}
                title={explanation}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-semibold text-sm">{name}</div>
                    <div className="text-xs opacity-75">{label}</div>
                    <div className="text-xs opacity-60 mt-1">{description}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-lg">{formatValue(name as keyof VitalsState, value)}</div>
                    <div className="text-xs capitalize">{status.replace('-', ' ')}</div>
                  </div>
                </div>
                <div className="invisible group-hover:visible absolute left-0 right-0 top-full mt-2 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-xl z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="font-semibold mb-1">What is this?</div>
                  {explanation}
                </div>
              </div>
            );
          })}
          <PerformanceMetrics />
        </div>
      )}
    </div>
  );
}
