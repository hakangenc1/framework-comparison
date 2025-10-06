import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable, defer, json } from "@remix-run/node";
import { RemixServer, useLocation, Outlet, Meta, Links, ScrollRestoration, Scripts, useLoaderData, Link, Await } from "@remix-run/react";
import * as isbotModule from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { scan } from "react-scan";
import { useState, useEffect, Suspense } from "react";
const ABORT_DELAY = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, remixContext, loadContext) {
  let prohibitOutOfOrderStreaming = isBotRequest(request.headers.get("user-agent")) || remixContext.isSpaMode;
  return prohibitOutOfOrderStreaming ? handleBotRequest(
    request,
    responseStatusCode,
    responseHeaders,
    remixContext
  ) : handleBrowserRequest(
    request,
    responseStatusCode,
    responseHeaders,
    remixContext
  );
}
function isBotRequest(userAgent) {
  if (!userAgent) {
    return false;
  }
  if ("isbot" in isbotModule && typeof isbotModule.isbot === "function") {
    return isbotModule.isbot(userAgent);
  }
  if ("default" in isbotModule && typeof isbotModule.default === "function") {
    return isbotModule.default(userAgent);
  }
  return false;
}
function handleBotRequest(request, responseStatusCode, responseHeaders, remixContext) {
  return new Promise((resolve, reject) => {
    let shellRendered = false;
    const { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsx(
        RemixServer,
        {
          context: remixContext,
          url: request.url,
          abortDelay: ABORT_DELAY
        }
      ),
      {
        onAllReady() {
          shellRendered = true;
          const body = new PassThrough();
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          );
          pipe(body);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          if (shellRendered) {
            console.error(error);
          }
        }
      }
    );
    setTimeout(abort, ABORT_DELAY);
  });
}
function handleBrowserRequest(request, responseStatusCode, responseHeaders, remixContext) {
  return new Promise((resolve, reject) => {
    let shellRendered = false;
    const { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsx(
        RemixServer,
        {
          context: remixContext,
          url: request.url,
          abortDelay: ABORT_DELAY
        }
      ),
      {
        onShellReady() {
          shellRendered = true;
          const body = new PassThrough();
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          );
          pipe(body);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          if (shellRendered) {
            console.error(error);
          }
        }
      }
    );
    setTimeout(abort, ABORT_DELAY);
  });
}
const entryServer = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: handleRequest
}, Symbol.toStringTag, { value: "Module" }));
function PerformanceMetrics() {
  const [metrics, setMetrics] = useState({});
  const location = useLocation();
  useEffect(() => {
    performance.mark("hydration-complete");
    try {
      performance.measure("hydration", "navigationStart", "hydration-complete");
      const hydrationMeasure = performance.getEntriesByName("hydration")[0];
      console.log(
        "Hydration time:",
        hydrationMeasure.duration.toFixed(2),
        "ms"
      );
      setMetrics({
        hydration: hydrationMeasure.duration
      });
    } catch (e) {
    }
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
      }
    };
  }, [location.pathname]);
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-between", children: [
    /* @__PURE__ */ jsx("span", { className: "text-sm", children: "Framework: Remix" }),
    /* @__PURE__ */ jsx("div", { className: "flex gap-4", children: /* @__PURE__ */ jsxs("span", { className: "text-sm", children: [
      "Hydration:",
      " ",
      metrics.hydration !== void 0 ? metrics.hydration.toFixed(0) : "--",
      "ms"
    ] }) })
  ] });
}
const STORAGE_KEY = "web-vitals-visible";
function WebVitals() {
  const [vitals, setVitals] = useState({
    CLS: null,
    FCP: null,
    LCP: null,
    TTFB: null,
    INP: null
  });
  const [isVisible, setIsVisible] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      setIsVisible(saved === "true");
    }
  }, []);
  const toggleVisibility = () => {
    const newValue = !isVisible;
    setIsVisible(newValue);
    console.log(`Web Vitals panel ${newValue ? "shown" : "hidden"}`);
    localStorage.setItem(STORAGE_KEY, String(newValue));
  };
  useEffect(() => {
    import("web-vitals").then(({ onCLS, onFCP, onLCP, onTTFB, onINP }) => {
      onCLS((metric) => updateVital("CLS", metric));
      onFCP((metric) => updateVital("FCP", metric));
      onLCP((metric) => updateVital("LCP", metric));
      onTTFB((metric) => updateVital("TTFB", metric));
      onINP((metric) => updateVital("INP", metric));
    });
  }, []);
  const updateVital = (name, metric) => {
    setVitals((prev) => ({
      ...prev,
      [name]: metric.value
    }));
  };
  const getVitalStatus = (name, value) => {
    if (value === null) return "pending";
    const thresholds = {
      CLS: { good: 0.1, poor: 0.25 },
      FCP: { good: 1800, poor: 3e3 },
      LCP: { good: 2500, poor: 4e3 },
      TTFB: { good: 800, poor: 1800 },
      INP: { good: 200, poor: 500 }
    };
    const threshold = thresholds[name];
    if (value <= threshold.good) return "good";
    if (value <= threshold.poor) return "needs-improvement";
    return "poor";
  };
  const formatValue = (name, value) => {
    if (value === null) return "-";
    if (name === "CLS") return value.toFixed(3);
    return `${Math.round(value)}ms`;
  };
  const getTriggerHint = (name, value) => {
    if (value !== null) return "";
    const hints = {
      TTFB: "Loads immediately",
      FCP: "Loads on first paint",
      LCP: "Switch tabs or click to finalize",
      CLS: "Switch tabs to finalize",
      INP: "Switch tabs to finalize"
    };
    return hints[name];
  };
  const getSimpleExplanation = (name) => {
    const explanations = {
      TTFB: "How quickly the website even starts talking back after you ask for it. Like how long it takes for someone to just say 'Hello?' after you ring the doorbell.",
      FCP: "The very first thing you can actually see on the page. Even if it's just a word or a logo — it's proof the page is waking up.",
      LCP: "When the main part of the page finally shows up. Usually the big picture, title, or content you were waiting for.",
      CLS: "How much the page wiggles and jumps around while loading. You know when you're about to click but stuff shifts and you miss? Lower is calmer.",
      INP: "How fast the page reacts when you poke it. You click, tap, or type — does it respond instantly, or does it feel like it's thinking too hard?"
    };
    return explanations[name];
  };
  const statusColors = {
    good: "bg-green-100 text-green-800 border-green-300",
    "needs-improvement": "bg-yellow-100 text-yellow-800 border-yellow-300",
    poor: "bg-red-100 text-red-800 border-red-300",
    pending: "bg-gray-100 text-gray-500 border-gray-300"
  };
  const metrics = [
    { name: "CLS", label: "Cumulative Layout Shift", description: "Visual stability" },
    { name: "FCP", label: "First Contentful Paint", description: "Loading" },
    { name: "LCP", label: "Largest Contentful Paint", description: "Loading" },
    { name: "TTFB", label: "Time to First Byte", description: "Server response" },
    { name: "INP", label: "Interaction to Next Paint", description: "Responsiveness" }
  ];
  if (!isVisible) {
    return /* @__PURE__ */ jsx(
      "button",
      {
        onClick: toggleVisibility,
        className: "fixed bottom-20 right-4 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-gray-800 transition-colors z-50",
        title: "Show Web Vitals",
        children: "📊 Show Vitals"
      }
    );
  }
  return /* @__PURE__ */ jsxs("div", { className: "fixed bottom-20 right-4 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-w-md", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between p-4 pb-2 border-b border-gray-200", children: [
      /* @__PURE__ */ jsx("h3", { className: "text-lg font-semibold text-gray-900", children: "Web Vitals" }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => setIsMinimized(!isMinimized),
            className: "text-gray-500 hover:text-gray-700 transition-colors",
            title: isMinimized ? "Expand" : "Minimize",
            children: isMinimized ? "⬆️" : "⬇️"
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: toggleVisibility,
            className: "text-gray-500 hover:text-gray-700 transition-colors",
            title: "Hide panel",
            children: "✕"
          }
        )
      ] })
    ] }),
    !isMinimized && /* @__PURE__ */ jsxs("div", { className: "p-4 pt-3 space-y-2", children: [
      metrics.map(({ name, label, description }) => {
        const value = vitals[name];
        const status = getVitalStatus(name, value);
        const hint = getTriggerHint(name, value);
        const explanation = getSimpleExplanation(name);
        return /* @__PURE__ */ jsxs(
          "div",
          {
            className: `p-3 rounded border ${statusColors[status]} relative group cursor-help transition-all`,
            title: explanation,
            children: [
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("div", { className: "font-semibold text-sm", children: name }),
                  /* @__PURE__ */ jsx("div", { className: "text-xs opacity-75", children: label }),
                  /* @__PURE__ */ jsx("div", { className: "text-xs opacity-60 mt-1", children: description }),
                  hint && /* @__PURE__ */ jsxs("div", { className: "text-xs italic opacity-50 mt-1", children: [
                    "💡 ",
                    hint
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsx("div", { className: "font-bold text-lg", children: formatValue(name, value) }),
                  /* @__PURE__ */ jsx("div", { className: "text-xs capitalize", children: status.replace("-", " ") })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "invisible group-hover:visible absolute left-0 right-0 top-full mt-2 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-xl z-10 opacity-0 group-hover:opacity-100 transition-opacity", children: [
                /* @__PURE__ */ jsx("div", { className: "font-semibold mb-1", children: "What is this?" }),
                explanation
              ] })
            ]
          },
          name
        );
      }),
      /* @__PURE__ */ jsx(PerformanceMetrics, {})
    ] })
  ] });
}
const stylesheet = "/assets/globals-BHUUwrYI.css";
const links = () => [{ rel: "stylesheet", href: stylesheet }];
function Layout({ children }) {
  useEffect(() => {
    scan({
      enabled: true
    });
  }, []);
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxs("head", { children: [
      /* @__PURE__ */ jsx("title", { children: "Remix Shop" }),
      /* @__PURE__ */ jsx("meta", { charSet: "utf-8" }),
      /* @__PURE__ */ jsx("meta", { name: "viewport", content: "width=device-width, initial-scale=1" }),
      /* @__PURE__ */ jsx(Meta, {}),
      /* @__PURE__ */ jsx(Links, {})
    ] }),
    /* @__PURE__ */ jsxs("body", { className: "font-sans antialiased", children: [
      children,
      /* @__PURE__ */ jsx(WebVitals, {}),
      /* @__PURE__ */ jsx(ScrollRestoration, {}),
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function App() {
  return /* @__PURE__ */ jsx(Outlet, {});
}
const route0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Layout,
  default: App,
  links
}, Symbol.toStringTag, { value: "Module" }));
function AddToCartButton({ product }) {
  const [added, setAdded] = useState(false);
  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    setAdded(true);
    setTimeout(() => setAdded(false), 2e3);
  };
  return /* @__PURE__ */ jsx(
    "button",
    {
      onClick: handleAddToCart,
      className: "w-full bg-primary text-primary-foreground py-3 rounded-md hover:bg-primary/90 transition-colors font-semibold",
      children: added ? "✓ Added to Cart" : "Add to Cart"
    }
  );
}
function ReviewsSkeleton() {
  return /* @__PURE__ */ jsx("div", { className: "space-y-6", children: Array.from({ length: 3 }).map((_, i) => /* @__PURE__ */ jsxs("div", { className: "border border-border rounded-lg p-4 bg-card animate-pulse", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-2", children: [
      /* @__PURE__ */ jsx("div", { className: "h-4 bg-muted rounded w-24" }),
      /* @__PURE__ */ jsx("div", { className: "h-4 bg-muted rounded w-20" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "flex items-center mb-2 gap-1", children: Array.from({ length: 5 }).map((_2, j) => /* @__PURE__ */ jsx("div", { className: "h-4 w-4 bg-muted rounded" }, j)) }),
    /* @__PURE__ */ jsx("div", { className: "h-4 bg-muted rounded w-full mb-2" }),
    /* @__PURE__ */ jsx("div", { className: "h-4 bg-muted rounded w-3/4" })
  ] }, i)) });
}
async function getProduct(id) {
  const res = await fetch(`http://localhost:3001/api/products/${id}`);
  return res.json();
}
async function getReviews(id) {
  const res = await fetch(`http://localhost:3001/api/reviews/${id}`);
  return res.json();
}
async function loader$1({ params }) {
  const product = await getProduct(params.id);
  const reviewsPromise = getReviews(params.id);
  return defer({ product, reviews: reviewsPromise });
}
function ProductPage() {
  const { product, reviews } = useLoaderData();
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx("header", { className: "border-b border-border bg-card", children: /* @__PURE__ */ jsx("div", { className: "container mx-auto px-4 py-4", children: /* @__PURE__ */ jsxs("nav", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-foreground", children: "Remix Shop" }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-6", children: [
        /* @__PURE__ */ jsx(
          Link,
          {
            to: "/",
            prefetch: "intent",
            className: "text-foreground hover:text-primary transition-colors",
            children: "Home"
          }
        ),
        /* @__PURE__ */ jsx(
          Link,
          {
            to: "/cart",
            prefetch: "intent",
            className: "text-foreground hover:text-primary transition-colors",
            children: "Cart"
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxs("main", { className: "container mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-8 mb-12", children: [
        /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(
          "img",
          {
            src: product.imageUrl || "/placeholder.svg",
            alt: product.title,
            className: "w-full rounded-lg border border-border"
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-4xl font-bold mb-4 text-foreground", children: product.title }),
          /* @__PURE__ */ jsxs("p", { className: "text-3xl font-bold text-primary mb-6", children: [
            "$",
            product.price
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mb-8 leading-relaxed", children: product.description }),
          /* @__PURE__ */ jsx(AddToCartButton, { product })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "border-t border-border pt-8", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-bold mb-6 text-foreground", children: "Customer Reviews" }),
        /* @__PURE__ */ jsx(Suspense, { fallback: /* @__PURE__ */ jsx(ReviewsSkeleton, {}), children: /* @__PURE__ */ jsx(Await, { resolve: reviews, children: (reviewsData) => /* @__PURE__ */ jsx("div", { className: "space-y-6", children: reviewsData.map((review) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: "border border-border rounded-lg p-4 bg-card",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                /* @__PURE__ */ jsx("span", { className: "font-semibold text-foreground", children: review.author }),
                /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground", children: new Date(review.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "2-digit",
                  day: "2-digit"
                }) })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "flex items-center mb-2", children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsx(
                "span",
                {
                  className: i < review.rating ? "text-yellow-500" : "text-gray-300",
                  children: "★"
                },
                i
              )) }),
              /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: review.comment })
            ]
          },
          review.id
        )) }) }) })
      ] })
    ] })
  ] });
}
const route1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ProductPage,
  loader: loader$1
}, Symbol.toStringTag, { value: "Module" }));
async function loader({ request }) {
  const res = await fetch("http://localhost:3001/api/products");
  const products = await res.json();
  return json({ products });
}
function Index() {
  const { products } = useLoaderData();
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx("header", { className: "border-b border-border bg-card", children: /* @__PURE__ */ jsx("div", { className: "container mx-auto px-4 py-4", children: /* @__PURE__ */ jsxs("nav", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-foreground", children: "Remix Shop" }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-6", children: [
        /* @__PURE__ */ jsx(
          Link,
          {
            to: "/",
            prefetch: "intent",
            className: "text-foreground hover:text-primary transition-colors",
            children: "Home"
          }
        ),
        /* @__PURE__ */ jsx(
          Link,
          {
            to: "/cart",
            prefetch: "intent",
            className: "text-foreground hover:text-primary transition-colors",
            children: "Cart"
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxs("main", { className: "container mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-3xl font-bold mb-8 text-foreground", children: "Products" }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: /* @__PURE__ */ jsx(Suspense, { fallback: /* @__PURE__ */ jsx("div", { children: "Loading..." }), children: /* @__PURE__ */ jsx(Await, { resolve: products, children: (productsData) => /* @__PURE__ */ jsx(Fragment, { children: productsData.map((product) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "border border-border rounded-lg overflow-hidden bg-card hover:shadow-lg transition-shadow",
          children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: product.imageUrl || "/placeholder.svg",
                alt: product.title,
                className: "w-full h-48 object-cover"
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "p-4", children: [
              /* @__PURE__ */ jsx("h3", { className: "font-semibold text-lg mb-2 text-foreground", children: product.title }),
              /* @__PURE__ */ jsxs("p", { className: "text-primary font-bold mb-4", children: [
                "$",
                product.price
              ] }),
              /* @__PURE__ */ jsx(
                Link,
                {
                  to: `/product/${product.id}`,
                  prefetch: "intent",
                  className: "block w-full text-center bg-primary text-primary-foreground py-2 rounded-md hover:bg-primary/90 transition-colors",
                  children: "View Details"
                }
              )
            ] })
          ]
        },
        product.id
      )) }) }) }) })
    ] }),
    /* @__PURE__ */ jsx("footer", { className: "border-t border-border bg-card mt-16", children: /* @__PURE__ */ jsx("div", { className: "container mx-auto px-4 py-4", children: /* @__PURE__ */ jsx("div", { className: "text-sm text-muted-foreground", children: "Framework: Remix | SSR: Enabled | Prefetch: Intent" }) }) })
  ] });
}
const route2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index,
  loader
}, Symbol.toStringTag, { value: "Module" }));
function CartContent() {
  const [cart, setCart] = useState([]);
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(savedCart);
  }, []);
  const removeItem = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  if (cart.length === 0) {
    return /* @__PURE__ */ jsxs("div", { className: "text-center py-12", children: [
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-lg mb-4", children: "Your cart is empty" }),
      /* @__PURE__ */ jsx(Link, { to: "/", className: "text-primary hover:underline", children: "Continue Shopping" })
    ] });
  }
  return /* @__PURE__ */ jsxs("div", { className: "max-w-2xl mx-auto", children: [
    /* @__PURE__ */ jsx("div", { className: "space-y-4 mb-8", children: cart.map((item, index) => /* @__PURE__ */ jsxs(
      "div",
      {
        className: "flex items-center gap-4 border border-border rounded-lg p-4 bg-card",
        children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: item.imageUrl || "https://placehold.co/600x400",
              alt: item.title,
              className: "w-20 h-20 object-cover rounded"
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsx("h3", { className: "font-semibold text-foreground", children: item.title }),
            /* @__PURE__ */ jsxs("p", { className: "text-primary font-bold", children: [
              "$",
              item.price
            ] })
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => removeItem(index),
              className: "text-destructive hover:text-destructive/80 transition-colors",
              children: "Remove"
            }
          )
        ]
      },
      `${item.id}-${index}`
    )) }),
    /* @__PURE__ */ jsxs("div", { className: "border-t border-border pt-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between text-xl font-bold mb-6", children: [
        /* @__PURE__ */ jsx("span", { className: "text-foreground", children: "Total:" }),
        /* @__PURE__ */ jsxs("span", { className: "text-primary", children: [
          "$",
          total
        ] })
      ] }),
      /* @__PURE__ */ jsx("button", { className: "w-full bg-primary text-primary-foreground py-3 rounded-md hover:bg-primary/90 transition-colors font-semibold", children: "Checkout" })
    ] })
  ] });
}
function CartPage() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx("header", { className: "border-b border-border bg-card", children: /* @__PURE__ */ jsx("div", { className: "container mx-auto px-4 py-4", children: /* @__PURE__ */ jsxs("nav", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-foreground", children: "Remix Shop" }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-6", children: [
        /* @__PURE__ */ jsx(Link, { to: "/", prefetch: "intent", className: "text-foreground hover:text-primary transition-colors", children: "Home" }),
        /* @__PURE__ */ jsx(Link, { to: "/cart", prefetch: "intent", className: "text-foreground hover:text-primary transition-colors", children: "Cart" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxs("main", { className: "container mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold mb-8 text-foreground", children: "Shopping Cart" }),
      /* @__PURE__ */ jsx(CartContent, {})
    ] })
  ] });
}
const route3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: CartPage
}, Symbol.toStringTag, { value: "Module" }));
const serverManifest = { "entry": { "module": "/assets/entry.client-DZzbbXra.js", "imports": ["/assets/components-CC0qtFjH.js"], "css": [] }, "routes": { "root": { "id": "root", "parentId": void 0, "path": "", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/root-CTzMNGYT.js", "imports": ["/assets/components-CC0qtFjH.js"], "css": [] }, "routes/product.$id": { "id": "routes/product.$id", "parentId": "root", "path": "product/:id", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/product._id-DAiogD1d.js", "imports": ["/assets/components-CC0qtFjH.js"], "css": [] }, "routes/_index": { "id": "routes/_index", "parentId": "root", "path": void 0, "index": true, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/_index-XB-2phmh.js", "imports": ["/assets/components-CC0qtFjH.js"], "css": [] }, "routes/cart": { "id": "routes/cart", "parentId": "root", "path": "cart", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/cart-C5NPaBKR.js", "imports": ["/assets/components-CC0qtFjH.js"], "css": [] } }, "url": "/assets/manifest-d785ebb3.js", "version": "d785ebb3" };
const mode = "production";
const assetsBuildDirectory = "build\\client";
const basename = "/";
const future = { "v3_fetcherPersist": true, "v3_relativeSplatPath": true, "v3_throwAbortReason": true, "v3_routeConfig": false, "v3_singleFetch": false, "v3_lazyRouteDiscovery": false, "unstable_optimizeDeps": false };
const isSpaMode = false;
const publicPath = "/";
const entry = { module: entryServer };
const routes = {
  "root": {
    id: "root",
    parentId: void 0,
    path: "",
    index: void 0,
    caseSensitive: void 0,
    module: route0
  },
  "routes/product.$id": {
    id: "routes/product.$id",
    parentId: "root",
    path: "product/:id",
    index: void 0,
    caseSensitive: void 0,
    module: route1
  },
  "routes/_index": {
    id: "routes/_index",
    parentId: "root",
    path: void 0,
    index: true,
    caseSensitive: void 0,
    module: route2
  },
  "routes/cart": {
    id: "routes/cart",
    parentId: "root",
    path: "cart",
    index: void 0,
    caseSensitive: void 0,
    module: route3
  }
};
export {
  serverManifest as assets,
  assetsBuildDirectory,
  basename,
  entry,
  future,
  isSpaMode,
  mode,
  publicPath,
  routes
};
