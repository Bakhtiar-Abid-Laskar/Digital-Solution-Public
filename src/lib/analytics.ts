export type TrackingEventName =
  | "click_call"
  | "click_whatsapp"
  | "open_quote"
  | "submit_quote"
  | "submit_contact"
  | "click_get_directions";

declare global {
  interface Window {
    gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
  }
}

export function trackEvent(
  eventName: TrackingEventName,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
