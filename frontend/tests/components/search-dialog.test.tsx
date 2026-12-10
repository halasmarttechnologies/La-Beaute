import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Navbar } from "@/components/navbar";
import { SERVICES } from "@/constants/services";

const openSearch = () => {
  render(<Navbar />);
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
  return screen.getByRole("dialog", { name: "Search treatments" });
};
const input = () => screen.getByRole("searchbox", { name: "Search treatments" });
const resultNames = (dialog: HTMLElement) =>
  within(dialog)
    .queryAllByRole("link")
    .filter((link) => link.getAttribute("href")?.startsWith("/services/"))
    .map((link) => link.querySelector("[data-result-name]")?.textContent);

describe("Search", () => {
  it("opens a search dialog from the navbar", () => {
    const dialog = openSearch();

    expect(dialog).toHaveAttribute("open");
    expect(input()).toHaveAttribute("type", "search");
  });

  it("lists every service before anything is typed", () => {
    const dialog = openSearch();

    expect(resultNames(dialog)).toEqual(SERVICES.map(({ name }) => name));
  });

  it("renders no results (and downloads none of their photos) until it is opened", () => {
    const { container } = render(<Navbar />);

    const dialog = container.querySelector("dialog")!;
    expect(dialog.querySelectorAll("img, a[href^='/services/']")).toHaveLength(0);
  });

  it("drops its results again when closed", () => {
    const dialog = openSearch();

    fireEvent(dialog, new Event("close"));

    expect(dialog.querySelectorAll("img")).toHaveLength(0);
  });

  it("filters services as you type and links to each result", () => {
    const dialog = openSearch();

    fireEvent.change(input(), { target: { value: "melasma" } });

    expect(resultNames(dialog)).toEqual(["Skin Pigmentation"]);
    expect(within(dialog).getByRole("status")).toHaveTextContent("1 treatment found");
    expect(within(dialog).getByRole("link", { name: /Skin Pigmentation/ })).toHaveAttribute(
      "href",
      "/services/skin-pigmentation",
    );
  });

  it.each([
    ["lips", "Dermal Fillers"],
    ["double chin", "Fat Dissolving"],
    ["hair loss", "Laser Hair Regrowth"],
    ["acne", "HydraFacial"],
  ])("finds services by everyday words: %s", (word, expected) => {
    const dialog = openSearch();

    fireEvent.change(input(), { target: { value: word } });

    expect(resultNames(dialog)).toContain(expected);
  });

  it("says when nothing matches and points to all treatments", () => {
    const dialog = openSearch();

    fireEvent.change(input(), { target: { value: "zzz" } });

    expect(within(dialog).getByRole("status")).toHaveTextContent("No treatments match “zzz”.");
    expect(within(dialog).getByRole("link", { name: "Browse all treatments" })).toHaveAttribute(
      "href",
      "/services",
    );
  });

  it("closes from its close button or when a result is chosen", () => {
    const dialog = openSearch();
    fireEvent.click(within(dialog).getByRole("button", { name: "Close search" }));
    expect(dialog).not.toHaveAttribute("open");

    fireEvent.click(screen.getByRole("button", { name: "Search" }));
    fireEvent.click(within(dialog).getByRole("link", { name: /HydraFacial/ }));
    expect(dialog).not.toHaveAttribute("open");
  });
});
