"use client";

import { createContext, use, useCallback, useMemo, useState, type ReactNode } from "react";

/** Element ids linking the trigger and the panel (`aria-controls`, focus return). */
export const SEARCH_IDS = {
  trigger: "search-trigger",
  panel: "search-panel",
} as const;

interface SearchState {
  readonly open: boolean;
  /** Whether search has been opened at least once on this page. */
  readonly hasOpened: boolean;
  readonly query: string;
  readonly setQuery: (query: string) => void;
  readonly toggle: () => void;
  readonly close: () => void;
}

const SearchContext = createContext<SearchState | null>(null);

/** Holds the open state and the query, shared by the trigger, the panel and the navbar shell. */
export function SearchProvider({ children }: { readonly children: ReactNode }) {
  const [open, setOpen] = useState(false);
  // The panel only renders its results (and loads their photos) once search has been opened,
  // so pages where nobody searches never download them.
  const [hasOpened, setHasOpened] = useState(false);
  const [query, setQuery] = useState("");

  const toggle = useCallback(() => {
    setOpen((isOpen) => {
      if (isOpen) setQuery("");
      return !isOpen;
    });
    setHasOpened(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);

  const value = useMemo(
    () => ({ open, hasOpened, query, setQuery, toggle, close }),
    [open, hasOpened, query, toggle, close],
  );

  return <SearchContext value={value}>{children}</SearchContext>;
}

export function useSearch(): SearchState {
  const state = use(SearchContext);
  if (!state) {
    throw new Error("useSearch must be used inside <SearchProvider>.");
  }
  return state;
}
