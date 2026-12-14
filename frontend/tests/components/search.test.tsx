import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Navbar } from "@/components/navbar";
import { SERVICES } from "@/constants/services";

const trigger = () => screen.getByRole("button", { name: "Search" });
const panel = () => document.getElementById("search-panel")!;
const openSearch = () => {
  render(<Navbar />);
  fireEvent.click(trigger());
  return panel();
};
const input = () => screen.getByRole("searchbox", { name: "Search treatments" });
const resultNames = (scope: HTMLElement) =>
  within(scope)
    .queryAllByRole("link")
    .filter((link) => link.getAttribute("href")?.startsWith("/services/"))
    .map((link) => link.querySelector("[data-result-name]")?.textContent);

describe("Search", () => {
  it("drops a panel open from the navbar instead of a modal", () => {
    render(<Navbar />);
    expect(trigger()).toHaveAttribute("aria-expanded", "false");
    expect(panel()).toHaveAttribute("data-open", "false");
    expect(document.querySelector("dialog[aria-labelledby='search-title']")).toBeNull();

    fireEvent.click(trigger());

    expect(trigger()).toHaveAttribute("aria-expanded", "true");
    expect(panel()).toHaveAttribute("data-open", "true");
    expect(input()).toHaveAttribute("type", "search");
  });

  it("hides the panel from assistive technology and the keyboard while closed", () => {
    render(<Navbar />);

    expect(panel()).toHaveAttribute("inert");

    fireEvent.click(trigger());

    expect(panel()).not.toHaveAttribute("inert");
  });

  it("lists every treatment before anything is typed", () => {
    const open = openSearch();

    expect(resultNames(open)).toEqual(SERVICES.map(({ name }) => name));
  });

  it("writes treatment names in lower case", () => {
    const open = openSearch();

    within(open)
      .queryAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("/services/"))
      .forEach((link) => {
        expect(link.querySelector("[data-result-name]")).toHaveClass("lowercase");
      });
  });

  it("renders no results (and downloads none of their photos) until it is opened", () => {
    render(<Navbar />);

    expect(panel().querySelectorAll("img, a[href^='/services/']")).toHaveLength(0);
  });

  it("filters treatments as you type and links to each result", () => {
    const open = openSearch();

    fireEvent.change(input(), { target: { value: "stretch" } });

    expect(resultNames(open)).toEqual(["Stretch Mark Treatment"]);
    expect(within(open).getByRole("status")).toHaveTextContent("1 treatment found");
    expect(within(open).getByRole("link", { name: /Stretch Mark Treatment/ })).toHaveAttribute(
      "href",
      "/services/stretch-mark-treatment",
    );
  });

  it.each([
    ["lips", "Dermal Fillers"],
    ["double chin", "Fat Dissolving"],
    ["hair loss", "Laser Hair Regrowth"],
    ["acne", "HydraFacial"],
  ])("finds treatments by everyday words: %s", (word, expected) => {
    const open = openSearch();

    fireEvent.change(input(), { target: { value: word } });

    expect(resultNames(open)).toContain(expected);
  });

  it("says when nothing matches and points to all treatments", () => {
    const open = openSearch();

    fireEvent.change(input(), { target: { value: "zzz" } });

    expect(within(open).getByRole("status")).toHaveTextContent("No treatments match “zzz”.");
    expect(within(open).getByRole("link", { name: "Browse all treatments" })).toHaveAttribute(
      "href",
      "/services",
    );
  });

  it("closes on Escape, on the trigger again, and when a result is chosen", () => {
    const open = openSearch();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(open).toHaveAttribute("data-open", "false");

    fireEvent.click(trigger());
    expect(open).toHaveAttribute("data-open", "true");
    fireEvent.click(trigger());
    expect(open).toHaveAttribute("data-open", "false");

    fireEvent.click(trigger());
    fireEvent.click(within(open).getByRole("link", { name: /HydraFacial/ }));
    expect(open).toHaveAttribute("data-open", "false");
  });

  it("forgets the query when it closes", () => {
    const open = openSearch();
    fireEvent.change(input(), { target: { value: "melasma" } });

    fireEvent.click(trigger());
    fireEvent.click(trigger());

    expect(input()).toHaveValue("");
    expect(resultNames(open)).toHaveLength(SERVICES.length);
  });

  it("closes the services menu when it opens, and the other way round", () => {
    render(<Navbar />);

    fireEvent.click(screen.getByRole("button", { name: "Services" }));
    expect(document.getElementById("services-menu-panel")).toHaveAttribute("data-open", "true");

    fireEvent.click(trigger());
    expect(document.getElementById("services-menu-panel")).toHaveAttribute("data-open", "false");
    expect(panel()).toHaveAttribute("data-open", "true");

    fireEvent.click(screen.getByRole("button", { name: "Services" }));
    expect(panel()).toHaveAttribute("data-open", "false");
  });
});
