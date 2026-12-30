import { useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { languages } from "../data/siteContent.js";
import { useLanguage } from "../app/useLanguage.js";

export default function SiteHeader() {
  const { language, setLanguage, text } = useLanguage();
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const paths = [
    "/",
    "/services",
    "/expertise",
    "/facilities",
    "/about",
    "/contact",
  ];
  return (
    <header
      className="site-header dark-surface fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-ink/80 text-white backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="content-wrap flex min-h-20 items-center gap-5">
        <Link
          aria-label={text.accessibility.home}
          className="mr-auto leading-none"
          to="/"
        >
          <span className="block font-editorial text-3xl tracking-widest">
            FZMTEX+
          </span>
          <span className="mt-1 block text-[9px] uppercase tracking-[.2em]">
            {text.tagline}
          </span>
        </Link>
        <nav
          aria-label={text.accessibility.mainNavigation}
          id="site-navigation"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col bg-paper p-5 text-ink md:static md:ml-auto md:flex md:flex-row md:gap-5 md:bg-transparent md:p-0 md:text-white`}
        >
          {text.nav.map((item, index) => (
            <NavLink
              end={index === 0}
              key={item}
              onClick={() => setOpen(false)}
              to={paths[index]}
              className={({ isActive }) =>
                `py-2 text-xs font-bold uppercase tracking-widest ${isActive ? "underline underline-offset-8" : ""}`
              }
            >
              {item}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {languages.map((item) => (
            <button
              aria-label={item.name}
              aria-pressed={language === item.code}
              className={`min-h-10 min-w-10 rounded-full px-2 py-1 text-[10px] ${language === item.code ? "bg-white text-ink" : "border border-white/50"}`}
              key={item.code}
              onClick={() => {
                setLanguage(item.code);
                setOpen(false);
              }}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
        <button
          ref={menuButton}
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={
            open ? text.accessibility.closeMenu : text.accessibility.openMenu
          }
          className="grid size-10 place-items-center rounded-full border border-white/40 text-2xl md:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
