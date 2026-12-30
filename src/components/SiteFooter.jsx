import { Link } from "react-router-dom";
import { useLanguage } from "../app/useLanguage.js";

export default function SiteFooter() {
  const { text } = useLanguage();
  return (
    <footer className="bg-paper-alt py-12">
      <div className="content-wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <Link className="font-editorial text-4xl tracking-widest" to="/">
            FZMTEX+
          </Link>
          <p className="mt-3 max-w-sm text-sm text-muted">{text.aboutText}</p>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest">
            {text.nav[1]}
          </h2>
          {text.nav.slice(1).map((label, index) => (
            <Link
              className="mt-2 block text-sm text-muted hover:text-ink"
              key={label}
              to={
                [
                  "/services",
                  "/expertise",
                  "/facilities",
                  "/about",
                  "/contact",
                ][index]
              }
            >
              {label}
            </Link>
          ))}
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest">
            {text.location}
          </h2>
          <a
            className="mt-3 block text-sm text-muted"
            href="mailto:fzmtexdirection@gmail.com"
          >
            fzmtexdirection@gmail.com
          </a>
          <a className="mt-2 block text-sm text-muted" href="tel:+21650621809">
            +216 50 621 809
          </a>
        </div>
      </div>
      <div className="content-wrap mt-10 border-t border-rule pt-4 text-xs text-muted">
        © {new Date().getFullYear()} FZMTEX+ · {text.location}
      </div>
    </footer>
  );
}
