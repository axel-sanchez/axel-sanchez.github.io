// js/data.js escribe en window.CV_DATA, y en un Worker no existe window.
globalThis.window ||= globalThis;
