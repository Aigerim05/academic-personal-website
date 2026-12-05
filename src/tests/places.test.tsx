import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../App";

function renderApp() {
  window.history.replaceState(null, "", "#/places");
  return render(<App />);
}

describe("Places map", () => {
  beforeEach(() => {
    window.localStorage.clear();
  
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({
        type: "FeatureCollection",
        features: [],
      }),
    } as Response);
  });
  
  afterEach(() => {
    vi.restoreAllMocks();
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
    const viewGroup = screen.getByRole("group", { name: /map view/i });
    expect(within(viewGroup).getByRole("button", { name: "World" })).toBeInTheDocument();
    expect(within(viewGroup).getByRole("button", { name: "Europe" })).toBeInTheDocument();
    expect(within(viewGroup).getByRole("button", { name: "Germany" })).toBeInTheDocument();

    await user.click(within(viewGroup).getByRole("button", { name: "Germany" }));
    expect(within(viewGroup).getByRole("button", { name: "Germany" })).toHaveAttribute("aria-pressed", "true");
  });

  it("shows the European cluster in the World view and opens Europe on select", async () => {
    const user = userEvent.setup();
    renderApp();
    const cluster = await screen.findByRole("button", {
      name: /European cities/i,
    });
    expect(cluster).toBeInTheDocument();
    await user.click(cluster);
    const viewGroup = screen.getByRole("group", { name: /map view/i });
    expect(within(viewGroup).getByRole("button", { name: "Europe" })).toHaveAttribute("aria-pressed", "true");
  });

  it("shows the German cluster in the Europe view and opens Germany on select", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(
      await screen.findByRole("button", {
        name: /European cities/i,
      }),
    );
    const cluster = screen.getAllByRole("button", { name: /Cities in Germany/i })[0];
    expect(cluster).toBeInTheDocument();
    await user.click(cluster);
    const viewGroup = screen.getByRole("group", { name: /map view/i });
    expect(within(viewGroup).getByRole("button", { name: "Germany" })).toHaveAttribute("aria-pressed", "true");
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
    const gallery = screen.getAllByRole("region", { name: /Prague, Czechia — photo gallery/i })[0];
    expect(gallery).toBeInTheDocument();
    expect(within(gallery).getAllByRole("button", { name: /next/i })[0]).toBeInTheDocument();
    await user.click(within(gallery).getAllByRole("button", { name: /close/i })[0]);
    expect(screen.queryByRole("region", { name: /Prague, Czechia — photo gallery/i })).toBeNull();
  });

  it("translates map view labels into Russian", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getAllByRole("button", { name: "Русский" })[0]);
    const viewGroup = screen.getByRole("group", { name: /Вид карты/i });
    expect(within(viewGroup).getByRole("button", { name: "Мир" })).toBeInTheDocument();
    expect(within(viewGroup).getByRole("button", { name: "Европа" })).toBeInTheDocument();
    expect(within(viewGroup).getByRole("button", { name: "Германия" })).toBeInTheDocument();
  });
});
