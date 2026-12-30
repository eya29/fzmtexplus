import { Link } from "react-router-dom";
import { useLanguage } from "../app/useLanguage.js";
export default function CallToAction() {
  const { text } = useLanguage();
  return (
    <section className="dark-surface bg-ink py-20 text-white">
      <div className="content-wrap grid gap-8 lg:grid-cols-2 lg:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-white/60">
            FZMTEX+ · Bekalta
          </span>
          <h2 className="mt-5 text-5xl sm:text-6xl">{text.cta}</h2>
        </div>
        <div>
          <p className="text-white/70">{text.ctaText}</p>
          <Link
            className="mt-5 inline-flex rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-widest text-ink"
            to="/contact"
          >
            {text.quote} ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
