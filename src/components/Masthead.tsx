import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_ITEMS, SITE } from "../content/site";
import { useActiveSection, useMediaQuery } from "../lib/useActiveSection";
import useTheme from "../lib/useTheme";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "./Icons";
import { ReadingProgress } from "./Motion";

const SECTION_IDS = NAV_ITEMS.map((item) => item.href.slice(1));
const DESKTOP_QUERY = "(min-width: 1080px)";

export default function Masthead() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const active = useActiveSection(SECTION_IDS);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => toggleRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    if (isDesktop && menuOpen) setMenuOpen(false);
  }, [isDesktop, menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const main = document.getElementById("main");
    const footer = document.getElementById("site-footer");
    const skip = document.querySelector<HTMLElement>(".skip-link");
    const panel = panelRef.current;
    const toggleButton = toggleRef.current;

    if (main) main.inert = true;
    if (footer) footer.inert = true;
    if (skip) skip.inert = true;
    document.body.classList.add("menu-open");

    const focusTimer = window.setTimeout(() => {
      panel?.querySelector<HTMLElement>("a, button")?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab" || !panel || !toggleButton) return;
      const focusables: HTMLElement[] = [
        toggleButton,
        ...Array.from(
          panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ),
      ];
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (current === first || !focusables.includes(current as HTMLElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last) {
        event.preventDefault();
        first.focus();
      } else if (current === toggleButton) {
        event.preventDefault();
        focusables[1]?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      if (main) main.inert = false;
      if (footer) footer.inert = false;
      if (skip) skip.inert = false;
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen, closeMenu]);

  return (
    <header className="masthead">
      <div className="container masthead-inner">
        <a
          href="#top"
          className="brand"
          onClick={() => menuOpen && closeMenu()}
          aria-label="Humanizer 返回顶部"
        >
          <img src="/humanizer-logo.svg" alt="" className="brand-logo" />
          <span className="brand-name">Humanizer</span>
          <span className="brand-edition">05.0.2</span>
        </a>

        <nav aria-label="主要栏目" className="desktop-nav">
          <ul>
            {NAV_ITEMS.map((item) => {
              const id = item.href.slice(1);
              const isActive = active === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={isActive ? "is-active" : undefined}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="masthead-actions">
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "切换到浅色主题" : "切换到深色主题"}
            className="icon-btn"
          >
            {theme === "dark" ? <SunIcon size={17} /> : <MoonIcon size={17} />}
          </button>
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
            className="github-link"
          >
            GitHub
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => (menuOpen ? closeMenu(true) : setMenuOpen(true))}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
            className="icon-btn menu-toggle"
          >
            {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      <ReadingProgress />

      {menuOpen && (
        <div
          id="mobile-menu"
          ref={panelRef}
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="站内导航"
        >
          <nav aria-label="移动端导航">
            <ul>
              {NAV_ITEMS.map((item, index) => {
                const id = item.href.slice(1);
                const isActive = active === id;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={isActive ? "is-active" : undefined}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => closeMenu()}
                    >
                      <span className="mobile-nav-no">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="mobile-nav-label">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mobile-menu-foot">
            <p>26 种写作模式 · 版本 5.0.2 · MIT</p>
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer"
              onClick={() => closeMenu()}
            >
              GitHub 源码
            </a>
          </div>
        </div>
      )}
    </header>
  );
}