// src/lib/storage.js
const KEY = "simulio:sims";

export function loadSimulations() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveSimulation(sim) {
  const all = loadSimulations();
  const id = Date.now();
  const record = { id, createdAt: new Date().toISOString(), ...sim };
  all.unshift(record);
  localStorage.setItem(KEY, JSON.stringify(all));
  return record;
}

export function removeSimulation(id) {
  const all = loadSimulations().filter((s) => s.id !== id);
  localStorage.setItem(KEY, JSON.stringify(all));
  return all;
}

export function getSimulation(id) {
  return loadSimulations().find((s) => s.id === id) || null;
}

