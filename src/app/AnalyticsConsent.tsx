"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const ID = "G-41W8MZYK0K";
const KEY = "ufirst-analytics-consent-v1";
const DURATION = 180 * 24 * 60 * 60 * 1000;
type Choice = "accepted" | "rejected";
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [key: string]: unknown;
};

function removeAnalyticsCookies() {
  for (const item of document.cookie.split(";")) {
    const name = item.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_")) {
      document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax; Secure";
      document.cookie = name + "=; Max-Age=0; Path=/; Domain=ufirstai.com; SameSite=Lax; Secure";
    }
  }
}

function safeReferrer() {
  try { return document.referrer ? new URL(document.referrer).origin : ""; }
  catch { return ""; }
}

export default function AnalyticsConsent() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<Choice | null | undefined>(undefined);
  const [settings, setSettings] = useState(false);
  const started = useRef(false);
  const lastPage = useRef("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved && saved.expires > Date.now() && (saved.choice === "accepted" || saved.choice === "rejected")) {
        setChoice(saved.choice);
        return;
      }
    } catch { /* No stored consent. */ }
    setChoice(null);
    removeAnalyticsCookies();
  }, []);

  useEffect(() => {
    if (choice !== "accepted" || !pathname || !["ufirstai.com", "www.ufirstai.com"].includes(window.location.hostname)) return;
        const w = window as unknown as AnalyticsWindow;
    const location = window.location.origin + pathname;
    if (!started.current) {
      started.current = true;
      w["ga-disable-" + ID] = false;
      w.dataLayer = w.dataLayer || [];
      w.gtag = function () { w.dataLayer!.push(arguments); };
      w.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      w.gtag("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      w.gtag("js", new Date());
      w.gtag("config", ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 15552000, cookie_update: false, page_location: location, page_referrer: safeReferrer() });
      const script = document.createElement("script");
      script.id = "ufirst-ga4";
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
      document.head.appendChild(script);
    }
    if (lastPage.current !== location) {
      w.gtag?.("set", { page_location: location, page_referrer: lastPage.current || safeReferrer() });
      w.gtag?.("event", "page_view", { page_location: location, page_referrer: lastPage.current || safeReferrer(), page_title: document.title });
      lastPage.current = location;
    }
  }, [choice, pathname]);

  function choose(next: Choice) {
    try { localStorage.setItem(KEY, JSON.stringify({ choice: next, expires: Date.now() + DURATION })); } catch { /* Consent remains valid only for this page. */ }
    if (next === "rejected") {
      const w = window as unknown as AnalyticsWindow;
      w["ga-disable-" + ID] = true;
      removeAnalyticsCookies();
      if (started.current) { window.location.reload(); return; }
    }
    setChoice(next);
    setSettings(false);
  }

  if (choice === undefined) return null;
  if (choice !== null && !settings) return (
    <button type="button" onClick={() => setSettings(true)} className="fixed bottom-3 right-3 z-[90] rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-md hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600">Cookie settings</button>
  );
  return (
    <section aria-label="Analytics cookie preferences" className="fixed bottom-3 left-3 right-3 z-[95] mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:left-auto sm:right-5 sm:bottom-5">
      <h2 className="text-lg font-bold text-slate-900">Your privacy choices</h2>
      <p className="mt-2 text-sm leading-relaxed">With your permission, uFirst.AI uses Google Analytics to understand page views, traffic sources and device information. Optional analytics cookies help us improve our website. No advertising tracking is enabled by this integration. You can change your choice at any time through Cookie settings.</p>
      <p className="mt-2 text-xs leading-relaxed text-slate-600">We remember your preference for 180 days. Analytics cookies may be stored for up to 180 days. Read <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">how Google uses data</a>. Questions: <a href="mailto:info@ufirstai.com" className="text-blue-700 underline">info@ufirstai.com</a>.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => choose("rejected")} className="flex-1 rounded-lg border border-blue-800 bg-white px-4 py-2.5 text-sm font-semibold text-blue-900 hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-600">Reject analytics</button>
        <button type="button" onClick={() => choose("accepted")} className="flex-1 rounded-lg border border-blue-800 bg-white px-4 py-2.5 text-sm font-semibold text-blue-900 hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-600">Accept analytics</button>
      </div>
      {settings && <button type="button" onClick={() => setSettings(false)} className="mt-3 text-xs font-semibold text-slate-700 underline">Close settings</button>}
    </section>
  );
}
