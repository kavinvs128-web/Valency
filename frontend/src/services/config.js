// Where the backend lives. Set VITE_API_URL when deploying; without it the app uses the local server.
export const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:4000").replace(/\/+$/, "");
