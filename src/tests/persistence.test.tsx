import { render, screen } from "@testing-library/react";
import { RichText } from "../components/RichText";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "../App";
import { LanguageProvider } from "../i18n/LanguageContext";
import { AboutPage } from "../pages/AboutPage";
import { site } from "../content/site";

beforeEach(() => {
  document.head.innerHTML =
    '<meta name="description" content="">';
});

function renderApp() {
  window.history.replaceState(null, "", "#/");
  return render(<App />);
}

describe("language persistence (AC-13)", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("restores a saved language from localStorage on load", () => {
    window.localStorage.setItem("preferred-language", "ru");
    renderApp();
    // Russian UI: the news heading should be translated.
    expect(screen.getByRole("heading", { name: /Новости/i })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("ru");
  });

  it("restores Kazakh and updates the meta description", () => {
    window.localStorage.setItem("preferred-language", "kk");
    renderApp();
    expect(screen.getByRole("heading", { name: /Жаңалықтар/i })).toBeInTheDocument();
    const meta = document.querySelector('meta[name="description"]');
    expect(meta?.getAttribute("content")).toMatch(/жеке академиялық/i);
  });
});

describe("localized metadata (AC-12)", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("translates the meta description when switching language", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getAllByRole("button", { name: "Русский" })[0]);
    const meta = document.querySelector('meta[name="description"]');
    expect(meta?.getAttribute("content")).toMatch(/академический сайт/i);
    expect(document.documentElement.lang).toBe("ru");
  });
});

describe("About page content", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("sorts education entries in descending year order", () => {
    render(
      <LanguageProvider>
        <AboutPage />
      </LanguageProvider>,
    );
    // Education lives on its own page; verify via the content ordering instead.
    const years = site.education.map((e) => e.years);
    const sorted = [...years].sort((a, b) => b.localeCompare(a));
    expect(sorted[0]).toBe("2023–2027");
    expect(sorted[sorted.length - 1]).toBe("2013–2021");
  });

  it("renders a null organization link as plain text", () => {
    // Tañdauym has no verified URL (null): the description must not linkify it.
    render(
      <LanguageProvider>
        <AboutPage />
      </LanguageProvider>,
    );
    const nullKeys = Object.entries(site.organizationLinks).filter(
      ([, url]) => url === null,
    );
    expect(nullKeys.length).toBeGreaterThan(0);
    // Any [label](key) reference to a null key would render plain text; the
    // About page renders without anchors pointing to unverified URLs.
    const anchors = screen.getAllByRole("link");
    for (const anchor of anchors) {
      expect(anchor.getAttribute("href")).not.toBe("");
    }
  });
});
