import { useState } from "react";
import { useLanguage } from "../app/useLanguage.js";
import PageHero from "../components/PageHero.jsx";

export default function ContactPage() {
  const { text } = useLanguage();
  const [values, setValues] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    project: "",
    message: "",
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
  async function submit(event) {
    event.preventDefault();
    setState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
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
      });
    } catch {
      setState("error");
    }
  }
  const field =
    "mt-2 w-full border border-rule bg-white/60 px-4 py-3 outline-none focus:border-accent";
  return (
    <>
      <PageHero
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
        <form className="grid gap-5 sm:grid-cols-2" onSubmit={submit}>
          {keys.map((key, index) => (
            <label
              className={`text-sm font-semibold ${index > 3 ? "sm:col-span-2" : ""}`}
              key={key}
            >
              {text.form[index]}
              {index < 4 ? (
                <input
                  className={field}
                  maxLength={index === 0 ? 120 : 254}
                  name={key}
                  onChange={(event) =>
                    setValues({ ...values, [key]: event.target.value })
                  }
                  required={index === 0 || index === 2}
                  type={key === "email" ? "email" : "text"}
                  value={values[key]}
                />
              ) : (
                <textarea
                  className={field}
                  maxLength={3000}
                  name={key}
                  onChange={(event) =>
                    setValues({ ...values, [key]: event.target.value })
                  }
                  rows="4"
                  value={values[key]}
                />
              )}
            </label>
          ))}
          <button
            className="w-fit rounded-full bg-ink px-6 py-3 text-xs font-bold uppercase tracking-widest text-white disabled:opacity-60"
            disabled={state === "sending"}
            type="submit"
          >
            {state === "sending" ? "…" : text.form[7]}
          </button>
          {state === "sent" && <p aria-live="polite">{text.sent}</p>}
          {state === "error" && <p aria-live="polite">{text.error}</p>}
        </form>
      </section>
    </>
  );
}
