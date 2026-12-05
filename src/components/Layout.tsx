
import { useEffect, useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useLanguage, localeNames } from "../i18n/LanguageContext";
import { locales } from "../types";
import { site } from "../content/site";

export const navItems = [
  { path: "/", key: "about" },
  { path: "/education", key: "education" },
  { path: "/research", key: "research" },
  { path: "/projects", key: "projects" },
  { path: "/communities", key: "communities" },
  { path: "/places", key: "places" },
];

function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      className={`flex items-center ${
        compact ? "gap-0 text-xs" : "gap-1 text-sm"
      }`}
      role="group"
      aria-label={t("language")}
    >
      {locales.map((code, index) => (
        <span key={code} className="flex items-center">
          {index > 0 && (
            <span aria-hidden="true" className="text-parchment">
              |
            </span>
          )}
          <button
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={locale === code}
            aria-label={localeNames[code]}
            className={`${
              compact ? "px-1.5" : "px-2"
            } py-1 rounded whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon ${
              locale === code
                ? "font-semibold text-persimmon"
                : "text-cobalt hover:text-persimmon"
            }`}
          >
            {compact
              ? code === "kk"
                ? "KZ"
                : code.toUpperCase()
              : localeNames[code]}
          </button>
        </span>
      ))}
    </div>
  );
}

function Header() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const onClick = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-2 py-2 text-sm whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon rounded ${
      isActive
        ? "font-semibold text-persimmon underline underline-offset-4"
        : "text-cobalt hover:text-persimmon"
    }`;

  return (
    <header className="bg-ivory/95 border-b border-parchment">
      <div ref={menuRef} className="mx-auto max-w-content px-3 sm:px-4">
        <div className="flex items-center justify-between gap-2 lg:gap-3 py-4">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="min-w-0 lg:shrink-0 text-sm sm:text-base lg:text-lg font-semibold text-charcoal break-words lg:whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon rounded"
          >
            {site.profile.name.en}
          </Link>

          <nav
            aria-label="Main"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={linkClass}
              >
                {t(item.key)}
              </NavLink>
            ))}

            <div className="ml-2 border-l border-parchment pl-2">
              <LanguageSwitcher />
            </div>
          </nav>

          <div className="lg:hidden flex shrink-0 items-center gap-1">
            <LanguageSwitcher compact />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={t("menu")}
              className="p-1.5 shrink-0 rounded text-cobalt hover:bg-parchment/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id="mobile-menu" className="lg:hidden pb-4">
            <nav aria-label="Main" className="flex flex-col">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-3 text-base rounded ${
                      isActive
                        ? "font-semibold text-persimmon bg-parchment/30"
                        : "text-cobalt hover:bg-parchment/30"
                    } focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon`
                  }
                >
                  {t(item.key)}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

function Footer() {
  const { t } = useLanguage();
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="mt-auto border-t border-parchment bg-ivory">
      <div className="mx-auto max-w-content px-4 py-6 text-sm text-charcoal/80">
        <button
          type="button"
          onClick={() => setPrivacyOpen((open) => !open)}
          aria-expanded={privacyOpen}
          className="text-cobalt underline underline-offset-2 hover:text-persimmon focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon rounded"
        >
          {t("privacy")}
        </button>

        {privacyOpen && (
          <p className="mt-3 leading-relaxed">
            {t("privacyText")}
          </p>
        )}
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal font-sans">
      <Header />

      <main className="flex-1 min-w-0 w-full mx-auto max-w-content px-4 py-8">
        {children}
      </main>

      <Footer />
    </div>
  );
}
