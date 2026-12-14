"use client";

import { useEffect, useMemo, useRef, type MouseEvent } from "react";

import { PillLink } from "@/components/pill-link";
import { messages } from "@/i18n";
import { searchServices } from "@/lib/search";

import { SEARCH_IDS, useSearch } from "./search-context";
import { SearchResults } from "./search-results";
import type { SearchPanelProps } from "./search.types";

const INPUT_ID = "search-input";

/**
 * Drop-down panel under the navbar, opening the same way as the services menu: the grid row
 * animates from `0fr` to `1fr`, so it needs no measured heights. While closed it is `inert`,
 * which hides it from assistive technology and the keyboard.
 *
 * Results filter as you type (`lib/search.ts`) and each links to its treatment page; following
 * one closes the panel, because the page is changing.
 */
export function SearchPanel({ services, allServices }: SearchPanelProps) {
  const { open, hasOpened, query, setQuery, close } = useSearch();
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchServices(services, query), [services, query]);

  // Typing should go straight into the field, but only once the panel is really open: focusing
  // an `inert` input does nothing, and focusing on first render would steal focus from the page.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const closeOnLinkClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest("a")) close();
  };

  const status = !query.trim()
    ? messages.search.allServices
    : results.length > 0
      ? messages.search.results(results.length)
      : messages.search.noResults(query.trim());

  return (
    <div
      id={SEARCH_IDS.panel}
      data-open={open}
      inert={!open}
      onClick={closeOnLinkClick}
      className="group/search grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] data-[open=true]:grid-rows-[1fr] motion-reduce:transition-none"
    >
      <div className="min-h-0 overflow-hidden">
        <div className="mx-auto max-w-2xl -translate-y-3 pt-6 pb-2 opacity-0 transition duration-500 ease-out group-data-[open=true]/search:translate-y-0 group-data-[open=true]/search:opacity-100 motion-reduce:transition-none">
          <label htmlFor={INPUT_ID} className="sr-only">
            {messages.search.inputLabel}
          </label>
          <input
            ref={inputRef}
            id={INPUT_ID}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={messages.search.placeholder}
            autoComplete="off"
            enterKeyHint="search"
            className="w-full rounded-md bg-brand-white px-4 py-3 text-base text-brand-black placeholder:text-brand-black/50 focus:ring-2 focus:ring-brand-black/40 focus:outline-none sm:text-sm"
          />

          <p role="status" className="mt-3 text-xs text-brand-black/60">
            {status}
          </p>

          {/* Scrolls inside the panel once the list is taller than the screen allows. */}
          <div className="-mx-1 max-h-[60vh] overflow-y-auto px-1 pb-1">
            {!hasOpened ? null : results.length > 0 ? (
              <SearchResults services={results} />
            ) : (
              <PillLink
                label={messages.search.browseAll}
                href={allServices.href}
                tone="dark"
                casing="lower"
                className="mt-4"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
