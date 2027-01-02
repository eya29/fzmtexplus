import { useRef, useState } from "react";
import { useLanguage } from "../app/useLanguage.js";
import PageHero from "../components/PageHero.jsx";

export default function ContactPage() {
  const { text } = useLanguage();
  const projectFieldRef = useRef(null);
  const [values, setValues] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    project: "",
    message: "",
    website: "",
  });
  const [state, setState] = useState("idle");
  const keys = [
    "name",
    "company",
    "email",
    "phone",
    "service",
    "project",
    "message",
  ];
  const fieldLimits = {
    name: 120,
    company: 160,
    email: 254,
    phone: 40,
    service: 120,
    project: 2000,
    message: 3000,
  };
  const detailsMissing = !values.project.trim() && !values.message.trim();
  async function submit(event) {
    event.preventDefault();
    if (detailsMissing) {
      setState("validation");
      projectFieldRef.current?.focus();
      return;
    }
    setState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.status === 503) {
        setState("setupRequired");
        return;
      }
      if (!response.ok) throw new Error("Request failed");
      setState("sent");
      setValues({
        name: "",
        company: "",
        email: "",
        phone: "",
        service: "",
        project: "",
        message: "",
        website: "",
      });
    } catch {
      setState("error");
    }
  }
  const field =
    "mt-2 w-full border border-rule bg-white/60 px-4 py-3 outline-none focus:border-accent";
  function updateValue(key, value) {
    setValues((current) => ({ ...current, [key]: value }));
    setState((current) => (current === "sending" ? current : "idle"));
  }
  return (
    <>
      <PageHero
        breadcrumb={text.nav[5]}
        eyebrow={text.nav[5]}
        image="/images/factory-16.jpg"
        intro={text.contactIntro}
        title={text.contactTitle}
      />
      <section className="content-wrap grid gap-12 py-20 lg:grid-cols-[.7fr_1.3fr]">
        <aside>
          <h2 className="text-3xl">FZMTEX+</h2>
          <p className="mt-4 text-muted">{text.location}</p>
          <a
            className="block underline underline-offset-4"
            href="mailto:fzmtexdirection@gmail.com"
          >
            fzmtexdirection@gmail.com
          </a>
          <a className="mt-3 block" href="tel:+21650621809">
            +216 50 621 809
          </a>
        </aside>
        <form aria-busy={state === "sending"} onSubmit={submit}>
          <fieldset
            className="m-0 grid min-w-0 gap-5 border-0 p-0 sm:grid-cols-2"
            disabled={state === "sending"}
          >
            {keys.map((key, index) => (
              <label
                className={`text-sm font-semibold ${index > 3 ? "sm:col-span-2" : ""}`}
                key={key}
              >
                {text.form[index]}
                {index < 4 ? (
                  <input
                    className={field}
                    maxLength={fieldLimits[key]}
                    name={key}
                    onChange={(event) => updateValue(key, event.target.value)}
                    required={index === 0 || index === 2}
                    autoComplete={
                      key === "name"
                        ? "name"
                        : key === "company"
                          ? "organization"
                          : key === "email"
                            ? "email"
                            : "tel"
                    }
                    type={
                      key === "email"
                        ? "email"
                        : key === "phone"
                          ? "tel"
                          : "text"
                    }
                    value={values[key]}
                  />
                ) : index === 4 ? (
                  <select
                    className={field}
                    name={key}
                    onChange={(event) => updateValue(key, event.target.value)}
                    value={values[key]}
                  >
                    <option value="">—</option>
                    {text.stages.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                ) : (
                  <textarea
                    aria-describedby={
                      state === "validation" && detailsMissing
                        ? "contact-details-error"
                        : undefined
                    }
                    aria-invalid={state === "validation" && detailsMissing}
                    className={field}
                    maxLength={fieldLimits[key]}
                    name={key}
                    onChange={(event) => updateValue(key, event.target.value)}
                    ref={key === "project" ? projectFieldRef : undefined}
                    rows="4"
                    value={values[key]}
                  />
                )}
              </label>
            ))}
            <label
              aria-hidden="true"
              className="sr-only"
              htmlFor="contact-website"
            >
              Website
              <input
                autoComplete="off"
                id="contact-website"
                name="website"
                onChange={(event) => updateValue("website", event.target.value)}
                tabIndex={-1}
                value={values.website}
              />
            </label>
            <button
              className="w-fit rounded-full bg-ink px-6 py-3 text-xs font-bold uppercase tracking-widest text-white disabled:opacity-60"
              type="submit"
            >
              {state === "sending" ? text.sending : text.form[7]}
            </button>
            <p
              aria-live="polite"
              className="sm:col-span-2"
              id="contact-details-error"
            >
              {state === "validation"
                ? text.detailsRequired
                : state === "setupRequired"
                  ? text.setupRequired
                  : state === "sent"
                    ? text.sent
                    : state === "error"
                      ? text.error
                      : ""}
              {state === "setupRequired" && (
                <>
                  {" "}
                  <a
                    className="underline underline-offset-4"
                    href="mailto:fzmtexdirection@gmail.com"
                  >
                    fzmtexdirection@gmail.com
                  </a>
                </>
              )}
            </p>
          </fieldset>
        </form>
      </section>
    </>
  );
}
