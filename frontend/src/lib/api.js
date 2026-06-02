import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({ baseURL: API, timeout: 20000 });

export const track = (name, properties = {}) => {
  // Fire-and-forget event log to our backend
  api.post("/analytics/event", { name, properties }).catch(() => {});
  // Optional GA4 (gtag) — only if configured
  if (typeof window !== "undefined" && window.gtag) {
    try { window.gtag("event", name, properties); } catch (_) { /* noop */ }
  }
};
