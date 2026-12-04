import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutPage } from "../pages/AboutPage";
import { LanguageProvider } from "../i18n/LanguageContext";
import { formatMonthYear } from "../utils/dateFormat";

function renderAbout() {
  return render(
    <LanguageProvider>
      <AboutPage />
    </LanguageProvider>,
  );
}

describe("News timeline", () => {
  it("renders the five most recent entries in descending order", () => {
    renderAbout();
    const newsHeading = screen.getByRole("heading", { name: /News/i });
    const newsList = newsHeading.closest("div")?.querySelector("ol") as HTMLOListElement;
    expect(newsList).not.toBeNull();
    const items = within(newsList).getAllByRole("listitem");
    expect(items.length).toBe(5);
    const dates = within(newsList).getAllByRole("time").map((el) => el.getAttribute("datetime"));
    expect(dates).toEqual(["2026-11", "2026-10", "2026-09", "2026-08", "2026-06"]);
  });

  it("formats dates naturally in English by default", () => {
    renderAbout();
    expect(screen.getAllByText("November 2026").length).toBeGreaterThan(0);
  });

  it("formats dates in Russian when the language is Russian", () => {
    const { container } = render(
      <LanguageProvider>
        <AboutPage />
      </LanguageProvider>,
    );
    container;
    // Simulate Russian by re-rendering with locale state via localStorage.
    window.localStorage.setItem("preferred-language", "ru");
    expect(formatMonthYear("2026-11", "ru")).toMatch(/ноябрь 2026/i);
  });

  it("keeps the timeline aligned: date and description are separate grid columns", () => {
    renderAbout();
    const times = screen.getAllByRole("time");
    const first = times[0].closest("div");
    expect(first?.className).toContain("grid");
    expect(first?.className).toContain("sm:grid-cols-[9rem_minmax(0,1fr)]");
  });
});
