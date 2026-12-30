import { Link } from "react-router-dom";

export default function PageHero({ image, eyebrow, title, intro, breadcrumb }) {
  return (
    <section className="dark-surface relative flex min-h-[72svh] items-end overflow-hidden bg-ink text-white">
      <img
        alt=""
        className="absolute inset-0 size-full object-cover"
        src={image}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
      <div className="content-wrap relative z-10 pb-16 pt-36">
        {breadcrumb && (
          <div className="mb-10 text-xs font-semibold uppercase tracking-widest text-white/70">
            <Link className="hover:text-white" to="/">
              FZMTEX+
            </Link>
            <span aria-hidden="true" className="mx-3">
              /
            </span>
            <span>{breadcrumb}</span>
          </div>
        )}
        <p className="text-xs font-bold uppercase tracking-[.22em] text-white/70">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-5xl text-6xl sm:text-7xl lg:text-8xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-white/80">{intro}</p>
      </div>
    </section>
  );
}
