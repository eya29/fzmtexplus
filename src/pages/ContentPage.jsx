import { Link } from "react-router-dom";
import { useLanguage } from "../app/useLanguage.js";
import CallToAction from "../components/CallToAction.jsx";
import PageHero from "../components/PageHero.jsx";

function Services({ text, detail }) {
  return (
    <div className="border-t border-rule">
      {text.stages.map((stage, index) => (
        <article
          className="grid gap-6 border-b border-rule py-8 md:grid-cols-[4rem_0.8fr_1.2fr]"
          id={`stage-${index + 1}`}
          key={stage}
        >
          <span className="font-editorial text-4xl text-accent">
            0{index + 1}
          </span>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted">
              {detail.serviceLabel}
            </span>
            <h2 className="mt-2 text-3xl">{stage}</h2>
            <p className="mt-3 text-sm text-muted">
              {text.stageDescriptions[index]}
            </p>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted">
              {detail.outcomeLabel}
            </span>
            <ul className="mt-3 space-y-2">
              {detail.outcomes[index].map((outcome) => (
                <li className="flex gap-3 text-sm" key={outcome}>
                  <span className="text-accent">—</span>
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}

function Expertise({ text, detail }) {
  return (
    <>
      <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            {text.nav[2]}
          </p>
          <h2 className="mt-5 text-5xl sm:text-6xl">{detail.expertiseTitle}</h2>
        </div>
        <p className="text-muted">{detail.expertiseText}</p>
      </div>
      <div className="mt-12 grid gap-3 sm:grid-cols-3">
        {detail.records.map((record, index) => (
          <article className="border border-rule p-6" key={record}>
            <span className="font-editorial text-4xl text-accent">
              0{index + 1}
            </span>
            <h3 className="mt-6 text-2xl">{record}</h3>
          </article>
        ))}
      </div>
      <blockquote className="mt-16 border-y border-rule py-10 font-editorial text-3xl leading-snug sm:text-5xl">
        “{text.processText}”
      </blockquote>
      <Services text={text} detail={detail} />
    </>
  );
}

function Facilities({ text, detail }) {
  const photos = ["03", "07", "09", "13", "15", "17"];
  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {photos.map((number, index) => (
          <img
            alt={`${detail.areaLabels[index]} · FZMTEX+`}
            className={`aspect-[4/3] w-full object-cover ${index === 1 ? "md:mt-12" : ""} ${index === 4 ? "md:-mt-12" : ""}`}
            key={number}
            loading="lazy"
            src={`/images/factory-${number}.jpg`}
          />
        ))}
      </div>
      <div className="mt-20 grid gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            {text.location}
          </p>
          <h2 className="mt-5 text-5xl">{text.facilitiesTitle}</h2>
          <p className="mt-5 text-muted">{text.facilitiesText}</p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {detail.areaLabels.map((area, index) => (
              <div className="border border-rule p-4" key={area}>
                <span className="text-xs font-bold text-accent">
                  0{index + 1}
                </span>
                <h3 className="mt-2 text-xl">{area}</h3>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-3xl">{detail.equipmentTitle}</h2>
          <ul className="mt-5 grid gap-x-6 sm:grid-cols-2">
            {detail.equipment.map((equipment) => (
              <li className="border-t border-rule py-4 text-sm" key={equipment}>
                {equipment}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

function About({ text, detail }) {
  return (
    <>
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <img
          alt={detail.aboutLocationTitle}
          className="aspect-[4/3] w-full object-cover"
          loading="lazy"
          src="/images/factory-15.jpg"
        />
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            {text.location}
          </p>
          <h2 className="mt-5 text-5xl">{detail.aboutLocationTitle}</h2>
          <p className="mt-5 text-muted">{detail.aboutLocationText}</p>
        </div>
      </div>
      <div className="mt-20 bg-paper-alt p-7 sm:p-12">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">
          {text.nav[4]}
        </p>
        <h2 className="mt-5 max-w-4xl text-5xl sm:text-6xl">
          {detail.approachTitle}
        </h2>
        <p className="mt-5 max-w-2xl text-muted">{text.aboutText}</p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {detail.principles.map((principle, index) => (
            <div className="border-t border-rule pt-4" key={principle}>
              <span className="font-editorial text-3xl text-accent">
                0{index + 1}
              </span>
              <p className="mb-0 mt-3 text-sm">{principle}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default function ContentPage({ page }) {
  const { text } = useLanguage();
  const info = text.pages[page];
  const detail = text.pageDetails;
  const content = {
    services: <Services detail={detail} text={text} />,
    expertise: <Expertise detail={detail} text={text} />,
    facilities: <Facilities detail={detail} text={text} />,
    about: <About detail={detail} text={text} />,
  }[page];

  return (
    <>
      <PageHero
        breadcrumb={
          text.nav[{ services: 1, expertise: 2, facilities: 3, about: 4 }[page]]
        }
        eyebrow={info.eyebrow}
        image={`/images/factory-${info.image}.jpg`}
        intro={info.intro}
        title={info.title}
      />
      <section className="content-wrap py-20 sm:py-28">
        {content}
        <div className="mt-16 border-t border-rule pt-8">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            {text.location}
          </p>
          <p className="mt-3 max-w-2xl text-muted">{text.facilitiesText}</p>
          <Link
            className="mt-4 inline-block underline underline-offset-4"
            to="/contact"
          >
            {text.quote} ↗
          </Link>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
