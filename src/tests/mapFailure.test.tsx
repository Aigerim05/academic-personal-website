import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi, afterEach } from "vitest";
import App from "../App";

function renderAtPlaces() {
  window.history.replaceState(null, "", "#/places");
  return render(<App />);
}

describe("Places map loading failure (F-09)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows an error message and keeps the city list available when the map data fails to load", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("network down"));
    renderAtPlaces();
    const status = await screen.findByRole("status");
    expect(status.textContent).toMatch(/could not be loaded/i);
    // The accessible city list must remain usable.
    const list = screen.getByRole("region", { name: /select a city/i });
    expect(within(list).getAllByRole("button")).toHaveLength(10);
    // City selection still opens the gallery without the map.
    await user.click(within(list).getByRole("button", { name: /Prague, Czechia/i }));
    expect(screen.getByRole("region", { name: /Prague, Czechia — photo gallery/i })).toBeInTheDocument();
  });
});

describe("Gallery keyboard behavior", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("navigates photos with arrow keys and closes with Escape", async () => {
    const user = userEvent.setup();
    renderAtPlaces();
    const list = screen.getByRole("region", { name: /select a city/i });
    await user.click(within(list).getByRole("button", { name: /Prague, Czechia/i }));
    const gallery = screen.getByRole("region", { name: /Prague, Czechia — photo gallery/i });
    // Three Prague photos: counter shows 1 / 3.
    expect(within(gallery).getByText("1 / 3")).toBeInTheDocument();
    await user.keyboard("{ArrowRight}");
    expect(within(gallery).getByText("2 / 3")).toBeInTheDocument();
    await user.keyboard("{ArrowLeft}");
    await user.keyboard("{ArrowLeft}");
    expect(within(gallery).getByText("3 / 3")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("region", { name: /Prague, Czechia — photo gallery/i })).toBeNull();
  });

  it("moves focus into the gallery heading on open and restores it on close", async () => {
    const user = userEvent.setup();
    renderAtPlaces();
    const list = screen.getByRole("region", { name: /select a city/i });
    const trigger = within(list).getByRole("button", { name: /Prague, Czechia/i });
    await user.click(trigger);
    const gallery = screen.getByRole("region", { name: /Prague, Czechia — photo gallery/i });
    expect(within(gallery).getByText(/Prague, Czechia/)).toHaveFocus();
    await user.click(within(gallery).getByRole("button", { name: /close/i }));
    expect(trigger).toHaveFocus();
  });
});
