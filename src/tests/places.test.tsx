import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "../App";

function renderApp() {
  window.history.replaceState(null, "", "#/places");
  return render(<App />);
}

describe("Places map", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("keeps all ten cities in the accessible city list", () => {
    renderApp();
    const list = screen.getByRole("region", { name: /select a city/i });
    const buttons = within(list).getAllByRole("button");
    expect(buttons).toHaveLength(10);
    for (const city of ["Prague", "Dresden", "Bonn", "Cologne", "Bochum", "Düsseldorf", "Amsterdam", "Astana", "Budva", "Bodrum"]) {
      expect(within(list).getAllByText(new RegExp(city, "i")).length).toBeGreaterThan(0);
    }
  });

  it("offers three map views and switches between them", async () => {
    const user = userEvent.setup();
    renderApp();
    const tablist = screen.getByRole("tablist", { name: /map view/i });
    expect(within(tablist).getByRole("tab", { name: "World" })).toBeInTheDocument();
    expect(within(tablist).getByRole("tab", { name: "Europe" })).toBeInTheDocument();
    expect(within(tablist).getByRole("tab", { name: "Germany" })).toBeInTheDocument();

    await user.click(within(tablist).getByRole("tab", { name: "Germany" }));
    expect(within(tablist).getByRole("tab", { name: "Germany" })).toHaveAttribute("aria-selected", "true");
  });

  it("shows the European cluster in the World view and opens Europe on select", async () => {
    const user = userEvent.setup();
    renderApp();
    const cluster = screen.getAllByRole("button", { name: /European cities/i })[0];
    expect(cluster).toBeInTheDocument();
    await user.click(cluster);
    const tablist = screen.getByRole("tablist", { name: /map view/i });
    expect(within(tablist).getByRole("tab", { name: "Europe" })).toHaveAttribute("aria-selected", "true");
  });

  it("shows the German cluster in the Europe view and opens Germany on select", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getAllByRole("button", { name: /European cities/i })[0]);
    const cluster = screen.getAllByRole("button", { name: /Cities in Germany/i })[0];
    expect(cluster).toBeInTheDocument();
    await user.click(cluster);
    const tablist = screen.getByRole("tablist", { name: /map view/i });
    expect(within(tablist).getByRole("tab", { name: "Germany" })).toHaveAttribute("aria-selected", "true");
    const markers = screen.getAllByRole("button", { name: /Open photo gallery/i });
    // Five German cities must be individually selectable in the Germany view.
    const germanMarkers = markers.filter((m) =>
      /Bonn|Cologne|Düsseldorf|Bochum|Dresden/.test(m.getAttribute("aria-label") ?? ""),
    );
    expect(germanMarkers).toHaveLength(5);
  });

  it("opens the photo gallery from a city list selection", async () => {
    const user = userEvent.setup();
    renderApp();
    const list = screen.getByRole("region", { name: /select a city/i });
    await user.click(within(list).getByRole("button", { name: /Prague, Czechia/i }));
    const dialog = screen.getAllByRole("dialog", { name: /Prague, Czechia — photo gallery/i })[0];
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getAllByRole("button", { name: /next/i })[0]).toBeInTheDocument();
    await user.click(within(dialog).getAllByRole("button", { name: /close/i })[0]);
    expect(screen.queryByRole("dialog", { name: /Prague, Czechia — photo gallery/i })).toBeNull();
  });

  it("translates map view labels into Russian", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getAllByRole("button", { name: "Русский" })[0]);
    const tablist = screen.getByRole("tablist", { name: /Вид карты/i });
    expect(within(tablist).getByRole("tab", { name: "Мир" })).toBeInTheDocument();
    expect(within(tablist).getByRole("tab", { name: "Европа" })).toBeInTheDocument();
    expect(within(tablist).getByRole("tab", { name: "Германия" })).toBeInTheDocument();
  });
});
