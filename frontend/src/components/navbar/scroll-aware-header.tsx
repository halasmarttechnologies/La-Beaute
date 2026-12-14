"use client";

import { useCallback, useEffect, useRef, type PointerEvent } from "react";

import { SEARCH_IDS, useSearch } from "@/components/search";
import { SERVICES_MENU_IDS, useServicesMenu } from "@/components/services-menu";
import { useDismiss, type DismissReason } from "@/hooks/use-dismiss";
import { useScrollDirection } from "@/hooks/use-scroll-direction";

import type { ScrollAwareHeaderProps } from "./navbar.types";

/**
 * The navbar's client-side shell. Exposes state as data attributes so styling stays in CSS:
 * `data-scroll` (`top` | `down` | `up`), `data-menu` and `data-search` (`open` | `closed`). It
 * also closes both panels on Escape, on a click outside the navbar and when the navbar hides on
 * scroll, closes the services menu when the mouse leaves the navbar, and keeps only one panel
 * open at a time.
 */
export function ScrollAwareHeader({ className, children }: ScrollAwareHeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const direction = useScrollDirection();
  const { open: menuOpen, close: closeMenu } = useServicesMenu();
  const { open: searchOpen, close: closeSearch } = useSearch();

  const dismiss = useCallback(
    (reason: DismissReason) => {
      // Keyboard users go back to whichever trigger they came from, before it is closed.
      if (reason === "escape") {
        const trigger = searchOpen ? SEARCH_IDS.trigger : SERVICES_MENU_IDS.trigger;
        document.getElementById(trigger)?.focus();
      }
      closeMenu();
      closeSearch();
    },
    [closeMenu, closeSearch, searchOpen],
  );
  useDismiss(headerRef, menuOpen || searchOpen, dismiss);

  useEffect(() => {
    if (direction === "down") {
      closeMenu();
      closeSearch();
    }
  }, [direction, closeMenu, closeSearch]);

  // Only one panel at a time: the bar can show one drop-down below it, not two.
  useEffect(() => {
    if (searchOpen) closeMenu();
  }, [searchOpen, closeMenu]);
  useEffect(() => {
    if (menuOpen) closeSearch();
  }, [menuOpen, closeSearch]);

  // A hover-opened services menu closes once the mouse leaves the navbar (bar and panel
  // together). Search is opened by a click, so it stays until it is dismissed.
  const onPointerLeave = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") closeMenu();
  };

  return (
    <header
      ref={headerRef}
      onPointerLeave={onPointerLeave}
      data-scroll={direction}
      data-menu={menuOpen ? "open" : "closed"}
      data-search={searchOpen ? "open" : "closed"}
      className={className}
    >
      {children}
    </header>
  );
}
