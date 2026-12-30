import { Link } from "react-router-dom";
import { useLanguage } from "../app/useLanguage.js";
import CallToAction from "../components/CallToAction.jsx";

export default function HomePage() {
  const { text } = useLanguage();
  return (
    <>
      <section className="dark-surface relative flex min-h-[94svh] items-end overflow-hidden bg-ink text-white">
        <img
          alt={text.homeImageAlt[0]}
          className="absolute inset-0 size-full object-cover"
          fetchPriority="high"
          src="/images/factory-01.jpg"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
        <div className="content-wrap relative z-10 pb-24 pt-36">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-white/75">
            {text.homeKicker}
          </p>
          <h1 className="mt-6 max-w-5xl text-6xl sm:text-7xl lg:text-8xl">
            {text.hero}
          </h1>
          <p className="mt-6 max-w-2xl text-white/80">{text.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-widest text-ink"
              to="/services"
            >
              {text.nav[1]} ↗
            </Link>
            <Link
              className="rounded-full border border-white/70 px-6 py-3 text-xs font-bold uppercase tracking-widest"
              to="/contact"
            >
              {text.quote}
            </Link>
          </div>
        </div>
      </section>
      <section className="content-wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            {text.location}
          </p>
          <h2 className="mt-5 text-5xl sm:text-6xl">{text.aboutTitle}</h2>
        </div>
        <p className="max-w-2xl text-lg text-muted">{text.aboutText}</p>
      </section>
      <section className="bg-paper-alt py-20 sm:py-28">
        <div className="content-wrap">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-accent">
                {text.nav[1]}
              </p>
              <h2 className="mt-5 text-5xl sm:text-6xl">{text.processTitle}</h2>
            </div>
            <p className="text-muted">{text.processText}</p>
          </div>
          <div className="mt-12 grid border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
            {text.stages.map((stage, index) => (
              <Link
                className="border-b border-rule p-5 hover:bg-paper"
                key={stage}
                to="/services"
              >
                <span className="text-xs font-bold text-accent">
                  0{index + 1}
                </span>
                <h3 className="mt-7 text-2xl">{stage}</h3>
                <p className="mt-3 text-sm text-muted">
                  {text.stageDescriptions[index]}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="grid lg:grid-cols-2">
        <img
          alt={text.homeImageAlt[1]}
          className="min-h-80 w-full object-cover"
          loading="lazy"
          src="/images/factory-05.jpg"
        />
        <div className="content-wrap flex flex-col justify-center py-16">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            {text.nav[3]}
          </p>
          <h2 className="mt-5 text-5xl">{text.facilitiesTitle}</h2>
          <p className="mt-5 max-w-xl text-muted">{text.facilitiesText}</p>
          <Link
            className="mt-5 text-sm font-bold underline underline-offset-4"
            to="/facilities"
          >
            {text.nav[3]} ↗
          </Link>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
