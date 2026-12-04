import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "../App";

function renderApp() {
  window.history.replaceState(null, "", "#/");
  return render(<App />);
}

describe("navigation", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("renders the About page by default", () => {
    renderApp();
    expect(screen.getByRole("heading", { name: /Aigerim Darmesh/i })).toBeInTheDocument();
  });

  it("opens each of the six pages from the navigation", async () => {
    const user = userEvent.setup();
    renderApp();
    const routes = [
      ["Education", /Selected coursework|Kazakh-British/i],
      ["Research", /Research Interests/i],
      ["Projects", /SalesGym/i],
      ["Communities", /nFactorial/i],
      ["Places", /Prague/i],
    ];
    for (const [label, pattern] of routes) {
      await user.click(screen.getAllByRole("link", { name: label })[0]);
      expect(screen.getAllByText(pattern).length).toBeGreaterThan(0);
    }
  });

  it("exposes all six links in the mobile menu", async () => {
    const user = userEvent.setup();
    renderApp();
    window.innerWidth = 375;
    await user.click(screen.getByRole("button", { name: /menu/i }));
    for (const label of ["About", "Education", "Research", "Projects", "Communities", "Places"]) {
      const links = screen.getAllByRole("link", { name: label });
      expect(links.length).toBeGreaterThan(0);
    }
  });
});

describe("language switching", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("defaults to English", () => {
    renderApp();
    expect(screen.getByRole("heading", { name: /News/i })).toBeInTheDocument();
  });

  it("preserves the route and translates content when switching", async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", "#/research");
    render(<App />);
    expect(screen.getAllByText(/Research Interests/i).length).toBeGreaterThan(0);
    await user.click(screen.getAllByRole("button", { name: "Русский" })[0]);
    expect(window.location.hash).toBe("#/research");
    expect(screen.getAllByText(/Научные интересы/i).length).toBeGreaterThan(0);
  });

  it("persists the chosen language in localStorage", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getAllByRole("button", { name: "Қазақша" })[0]);
    expect(window.localStorage.getItem("preferred-language")).toBe("kk");
  });
});
