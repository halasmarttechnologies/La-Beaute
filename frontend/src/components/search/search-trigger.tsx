"use client";

import { messages } from "@/i18n";

import { SEARCH_IDS, useSearch } from "./search-context";
import type { SearchTriggerProps } from "./search.types";

/** Navbar button that opens and closes the search panel below the bar. */
export function SearchTrigger({ className = "" }: SearchTriggerProps) {
  const { open, toggle } = useSearch();

  return (
    <button
      type="button"
      id={SEARCH_IDS.trigger}
      aria-expanded={open}
      aria-controls={SEARCH_IDS.panel}
      onClick={toggle}
      className={`cursor-pointer uppercase transition-opacity hover:opacity-70 ${className}`}
    >
      {messages.search.open}
    </button>
  );
}
