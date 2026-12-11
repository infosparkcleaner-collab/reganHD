import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { abs, breadcrumb, pageMetadata, siteUrl, webPage } from "@/lib/seo";
import Image from "next/image";
import { audiences, benefits, img, processSteps, serviceFaqs, shoeStages } from "@/content/site";
import { Faq } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Eyebrow } from "@/components/brand/Eyebrow";

const title = "Remanufactured Brake Shoes: Our 8-Step Process";
const description =
  "How Regan HD remanufactures heavy-duty brake shoe cores: inspected, washed, de-riveted, sandblasted, painted, relined, checked to OEM standards and packed.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/services" });

const W = "mx-auto w-full max-w-[1280px] px-5 md:px-8";
const H2 = "text-[1.875rem] font-bold leading-[1.12] tracking-[-0.015em] md:text-[2.5rem] md:leading-[1.15]";

export default function Services() {
  return (
    <>
      <JsonLd
        data={[
          webPage({ name: title, path: "/services", description, image: img.beforeAfter }),
          {
            "@type": "Service",
            "@id": `${siteUrl}/services#service`,
            name: "Heavy-duty brake shoe remanufacturing",
            serviceType: "Brake shoe refurbishing and relining",
            description:
              "Used heavy-duty brake shoe cores are inspected, washed, de-riveted, sandblasted, painted, relined and riveted, checked against OEM standards, then labelled and packed.",
            provider: { "@id": `${siteUrl}/#organization` },
            areaServed: [
              { "@type": "Country", name: "Canada" },
              { "@type": "Country", name: "United States" },
            ],
            audience: { "@type": "BusinessAudience", audienceType: "Fleet maintenance, heavy-duty repair shops, parts distributors" },
            url: abs("/services"),
          },
          breadcrumb("Remanufacturing", "/services"),
        ]}
      />
      <PageHero
        eyebrow="Remanufacturing"
        title="Remanufactured heavy-duty brake shoes."
        lead="We restore used brake shoes to like-new performance: a cost-effective, reliable and sustainable braking option for heavy-duty trucks."
        image={img.sandblast}
        alt="A brake shoe being sandblasted inside a blast cabinet"
        position="65% 50%"
      />

      {/* Before and after + benefits */}
      <section className="bg-paper">
        <div className={`${W} grid items-center gap-12 py-24 md:py-28 lg:grid-cols-12`}>
          <div className="lg:col-span-7" data-reveal>
            <div className="relative overflow-hidden rounded-[4px] border border-steel-200 bg-white">
              <Image src={img.beforeAfter} alt="A rusted used brake shoe beside the same shoe after refurbishing, cleaned and painted black" width={910} height={325} sizes="(min-width: 1024px) 700px, 100vw" className="h-auto w-full p-4" />
              <span className="absolute bottom-4 left-4 rounded-[2px] bg-ink-900 px-2.5 py-1 font-mono text-[12px] uppercase tracking-[0.12em] text-white">Before: used core</span>
              <span className="absolute bottom-4 right-4 rounded-[2px] bg-blue-600 px-2.5 py-1 font-mono text-[12px] uppercase tracking-[0.12em] text-white">After: refurbished</span>
            </div>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <p className="text-xl leading-relaxed text-text md:text-[1.375rem]">
              The steel shoe outlasts its lining many times over. We bring the core back to clean, painted steel, rivet on new lining and check it against OEM standards before it ships.
            </p>
          </div>
        </div>
        <div className={`${W} pb-24 md:pb-28`}>
          <ul className="grid gap-10 border-t border-steel-200 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <li key={b.t} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
                <h3 className="text-[1.25rem] font-semibold tracking-[-0.01em]">{b.t}</h3>
                <p className="mt-2 text-[16px] text-steel-500">{b.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Eight steps */}
      <section id="process" className="scroll-mt-24 bg-white">
        <div className={`${W} py-24 md:py-32`}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-6">
              <Eyebrow>Our refurbishing process</Eyebrow>
              <h2 className={`${H2} mt-4`}>Eight steps, one shop.</h2>
            </div>
            <p className="max-w-[48ch] text-lg text-steel-500 lg:col-span-5 lg:col-start-8">
              A controlled, multi-step process that brings brake shoes back to like-new condition for safety, reliability and long service life.
            </p>
          </div>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[4px] border border-steel-200 bg-steel-200 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s, i) => (
              <li key={s.t} className="bg-white p-7" data-reveal style={{ ["--d" as string]: `${(i % 4) * 60}ms` }}>
                <p className="font-mono text-[28px] font-medium leading-none tracking-[0.02em] text-steel-200">0{i + 1}</p>
                <h3 className="mt-5 text-[1.25rem] font-semibold tracking-[-0.01em]">{s.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-steel-500">{s.d}</p>
              </li>
            ))}
          </ol>

          <ul className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {shoeStages.map((s) => (
              <li key={s.title} data-reveal>
                <div className="zoom overflow-hidden rounded-[4px] bg-ink-900">
                  <Image src={s.image} alt={s.alt} width={1200} height={900} sizes="(min-width: 1024px) 300px, 50vw" className="aspect-[4/3] w-full object-cover" />
                </div>
                <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.12em] text-steel-500">{s.steps}</p>
                <p className="mt-0.5 text-[15px] font-semibold">{s.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grain relative flex min-h-[50vh] items-end overflow-hidden bg-ink-950 text-white">
        <Image src={img.worker} alt="A Regan HD technician at the riveting press" fill sizes="100vw" className="graded -z-20 object-cover object-[60%_45%]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(7,13,26,.2)_0%,rgba(7,13,26,.85)_100%)]" aria-hidden />
        <div className={`${W} py-20`}>
          <p className="display-x max-w-[20ch] text-[2.25rem] font-extrabold leading-[1.08] md:text-[3.5rem]" data-reveal>
            Stripped, blasted, painted, relined.
          </p>
        </div>
      </section>

      {/* Who it's for */}
      <section className="bg-paper">
        <div className={`${W} grid gap-12 py-24 md:py-28 lg:grid-cols-12`}>
          <div className="lg:col-span-4" data-reveal>
            <Eyebrow>Who we work with</Eyebrow>
            <h2 className={`${H2} mt-4`}>Built for the people who keep trucks moving.</h2>
          </div>
          <ul className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {audiences.map((a, i) => (
              <li key={a.t} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }} className="border-t-2 border-text pt-6">
                <h3 className="text-[1.25rem] font-semibold leading-snug tracking-[-0.01em]">{a.t}</h3>
                <p className="mt-3 text-[16px] text-steel-500">{a.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq items={serviceFaqs} title="Remanufacturing questions." intro="Cores, refurbishing and how a remanufactured shoe compares with new." />

      <CtaBand title="Have worn cores?" text="Tell us how many cores you have and which FMSI numbers and lining you need back. We'll reply with price and turnaround." href="/contact?type=refurbish" label="Get a remanufacturing quote" />
    </>
  );
}
