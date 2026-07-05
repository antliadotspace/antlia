"use client";

import { useCallback, useEffect, useState } from "react";

export interface DraftHistoryItem {
  id: string;
  kind: "letter" | "records";
  title: string;
  subject: string;
  createdAt: number;
}

const KEY = "antlia:draft-history";
const EVENT = "antlia:history-changed";
const MAX = 20;

function readHistory(): DraftHistoryItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as DraftHistoryItem[]) : [];
  } catch {
    return [];
  }
}

function writeHistory(next: DraftHistoryItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
    // Notify other hook instances (e.g. RecentDrafts) *after* the current
    // render/commit finishes, so no listener setState runs during render.
    queueMicrotask(() => window.dispatchEvent(new Event(EVENT)));
  } catch {
    /* ignore */
  }
}

export function useDraftHistory() {
  const [history, setHistory] = useState<DraftHistoryItem[]>([]);

  useEffect(() => {
    setHistory(readHistory());
    const sync = () => setHistory(readHistory());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  // Persist + broadcast happen outside of React's render/updater phase,
  // so listeners never setState while another component is rendering.
  const addDraft = useCallback(
    (item: Omit<DraftHistoryItem, "id" | "createdAt">) => {
      const entry: DraftHistoryItem = {
        ...item,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        createdAt: Date.now(),
      };
      const next = [entry, ...readHistory()].slice(0, MAX);
      setHistory(next);
      writeHistory(next);
    },
    []
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
    writeHistory([]);
  }, []);

  return { history, addDraft, clearHistory };
}
