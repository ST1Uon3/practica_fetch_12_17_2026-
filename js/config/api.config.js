const isLocal =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

export const API = isLocal ? "http://localhost:3000/" : null;
export const STATIC_DB_URL = new URL("../../db.json", import.meta.url).href;

