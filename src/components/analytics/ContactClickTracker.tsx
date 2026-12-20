"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Sends a contact_click event when a visitor taps a WhatsApp, email or phone link anywhere on the site. */
export function ContactClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as HTMLElement | null)?.closest?.("a");
      const href = link?.getAttribute("href") ?? "";
      const method = href.startsWith("https://wa.me")
        ? "whatsapp"
        : href.startsWith("mailto:")
          ? "email"
          : href.startsWith("tel:")
            ? "phone"
            : null;
      if (method) track("contact_click", { contact_method: method, page_path: window.location.pathname });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
