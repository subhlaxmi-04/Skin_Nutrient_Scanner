import { useEffect, useState } from "react";

export type HistoryEntry = {
  id: string;
  diseaseId: string;
  diseaseName: string;
  confidence: number;
  imageDataUrl: string;
  date: string;
};

const KEY = "skinnutrientsscanner-history";

export function loadHistory(): HistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveHistory(entry: HistoryEntry) {
  if (typeof window === "undefined") return;
  const list = [entry, ...loadHistory()].slice(0, 30);
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function clearHistory() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
}

export function useHistory() {
  const [items, setItems] = useState<HistoryEntry[]>([]);
  useEffect(() => setItems(loadHistory()), []);
  return {
    items,
    refresh: () => setItems(loadHistory()),
    clear: () => {
      clearHistory();
      setItems([]);
    },
  };
}
