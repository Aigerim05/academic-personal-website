import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Gallery } from "../components/Gallery";
import { LanguageProvider } from "../i18n/LanguageContext";
import type { PlacePhoto } from "../types";
import type { Locale } from "../types";

const photo = (n: number): PlacePhoto => ({
  src: `/images/places/test/${n}.jpg`,
  caption: { en: `Caption ${n}`, ru: `Подпись ${n}`, kk: `Сипаттама ${n}` } as Record<Locale, string>,
  alt: { en: `Photo ${n}`, ru: `Фото ${n}`, kk: `Сурет ${n}` } as Record<Locale, string>,
});

const photos = [photo(1), photo(2), photo(3)];

function renderGallery(overrides?: Partial<{ index: number }>) {
  const props = {
    city: "Prague, Czechia",
    photos,
    index: overrides?.index ?? 0,
    onIndexChange: (i: number) => {
      props.index = i;
    },
    onClose: () => {
      props.closed = true;
    },
    closed: false,
  };
  const view = render(<LanguageProvider><Gallery {...props} /></LanguageProvider>);
  return { props, ...view };
}

describe("Gallery", () => {
  it("displays the current photo and caption", () => {
    renderGallery({ index: 0 });
    expect(screen.getByAltText("Photo 1")).toBeInTheDocument();
    expect(screen.getByText("Caption 1")).toBeInTheDocument();
  });

  it("moves to the next and previous photo", async () => {
    const user = userEvent.setup();
    const { props, rerender } = renderGallery({ index: 0 });
    await user.click(screen.getByRole("button", { name: /next/i }));
    rerender(<LanguageProvider><Gallery {...props} /></LanguageProvider>);
    expect(props.index).toBe(1);
    await user.click(screen.getByRole("button", { name: /previous/i }));
    expect(props.index).toBe(0);
  });

  it("wraps around at the ends", async () => {
    const user = userEvent.setup();
    const { props, rerender } = renderGallery({ index: 0 });
    await user.click(screen.getByRole("button", { name: /previous/i }));
    rerender(<LanguageProvider><Gallery {...props} /></LanguageProvider>);
    expect(props.index).toBe(2);
    await user.click(screen.getByRole("button", { name: /next/i }));
    expect(props.index).toBe(0);
  });

  it("closes on the close button", async () => {
    const user = userEvent.setup();
    const { props } = renderGallery({ index: 0 });
    await user.click(screen.getByRole("button", { name: /close/i }));
    expect(props.closed).toBe(true);
  });
});
