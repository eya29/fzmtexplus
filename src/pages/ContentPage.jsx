import { Link } from "react-router-dom";
import { useLanguage } from "../app/useLanguage.js";
import CallToAction from "../components/CallToAction.jsx";
import PageHero from "../components/PageHero.jsx";

export default function ContentPage({ page }) {
  const { text } = useLanguage();
  const info = text.pages[page];
  const content =
    page === "services" || page === "expertise" ? (
      <div className="grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-4">
        {text.stages.map((stage, index) => (
          <article className="bg-paper p-6" key={stage}>
            <span className="font-editorial text-4xl text-accent">
              0{index + 1}
            </span>
            <h2 className="mt-6 text-2xl">{stage}</h2>
            <p className="mt-3 text-sm text-muted">
              {text.stageDescriptions[index]}
            </p>
          </article>
        ))}
      </div>
    ) : page === "facilities" ? (
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            {text.location}
          </p>
          <h2 className="mt-5 text-5xl">{text.facilitiesTitle}</h2>
          <p className="mt-5 text-muted">{text.facilitiesText}</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {["03", "07", "09", "13"].map((number) => (
            <img
              alt="FZMTEX+ factory equipment"
              className="aspect-[4/3] w-full object-cover"
              key={number}
              loading="lazy"
              src={`/images/factory-${number}.jpg`}
            />
          ))}
        </div>
      </div>
    ) : (
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <img
          alt="FZMTEX+ garment manufacturing"
          className="aspect-[4/3] w-full object-cover"
          loading="lazy"
          src="/images/factory-15.jpg"
        />
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            {text.location}
          </p>
          <h2 className="mt-5 text-5xl">{text.aboutTitle}</h2>
          <p className="mt-5 text-muted">{text.aboutText}</p>
        </div>
      </div>
    );
  return (
    <>
      <PageHero
        eyebrow={info.eyebrow}
        image={`/images/factory-${info.image}.jpg`}
        intro={info.intro}
        title={info.title}
      />
      <section className="content-wrap py-20 sm:py-28">
        {content}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <img
            alt="Garment production at FZMTEX+"
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
            src="/images/factory-12.jpg"
          />
          <div className="flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              {text.location}
            </p>
            <h2 className="mt-5 text-5xl">{text.facilitiesTitle}</h2>
            <p className="mt-5 text-muted">{text.facilitiesText}</p>
            <Link className="mt-5 underline underline-offset-4" to="/contact">
              {text.quote} ↗
            </Link>
          </div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
