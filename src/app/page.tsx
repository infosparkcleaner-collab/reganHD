import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { aboutPassage, allSkus, atAGlance, img, linings, offers, processSteps, shoeStages, site } from "@/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { KitBoxes } from "@/components/sections/KitBoxes";
import { Button } from "@/components/brand/Button";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { SpeedRule } from "@/components/brand/SpeedRule";
import { ProcessFacts } from "@/components/sections/ProcessFacts";
import { Faq } from "@/components/sections/Faq";
import { pageMetadata, webPage } from "@/lib/seo";

const title = "Remanufactured Heavy-Duty Brake Shoes & Kits | Regan HD";
const description =
  "Regan HD remanufactures heavy-duty truck brake shoes and supplies new kits with Regan and Marathon linings. FMSI 4707, 4709, 4711. Assembled in Canada.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/", absoluteTitle: true });

const W = "mx-auto w-full max-w-[1280px] px-5 md:px-8";
const H2 = "text-[1.875rem] font-bold leading-[1.12] tracking-[-0.015em] md:text-[2.5rem] md:leading-[1.15]";

export default function Home() {
  return (
    <>
      <JsonLd data={webPage({ name: title, path: "/", description, image: img.heroShop })} />
      {/* Hero */}
      <section className="grain relative flex min-h-[640px] items-center overflow-hidden bg-ink-950 text-white md:min-h-[92vh]">
        <Image
          src={img.heroShop}
          alt="A heavy-duty brake shoe remanufacturing shop with racks of relined shoes, a sandblasting cabinet and a riveting press"
          fill
          loading="eager" fetchPriority="high"
          sizes="100vw"
          className="settle -z-20 object-cover object-[80%_50%] md:object-[70%_50%]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,13,26,.92)_0%,rgba(7,13,26,.65)_40%,rgba(7,13,26,0)_72%)]" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[30%] bg-gradient-to-t from-ink-950/50 to-transparent" aria-hidden />
        <div className="absolute inset-0 -z-10 bg-ink-950/55 md:hidden" aria-hidden />
        <div className={`${W} pb-32 pt-44 md:pb-40`}>
          <div className="max-w-[680px]">
            {/* The eyebrow is part of the H1 so the heading carries the search phrase, not just the slogan. */}
            <h1>
              <span className="eyebrow font-sans text-steel-300">Heavy-duty brake shoes, linings and hardware kits</span>
              <span className="display-x mt-6 block text-[2.5rem] font-extrabold leading-[1.06] min-[360px]:text-[2.75rem] md:text-[4.5rem] md:leading-[1.04]">{site.slogan}</span>
            </h1>
            <SpeedRule className="draw mt-7 text-blue-400" />
            <p className="mt-7 max-w-[54ch] text-lg leading-relaxed text-steel-300 md:text-xl">
              Regan HD remanufactures heavy-duty truck brake shoes and supplies new brake shoe kits with Regan and Marathon linings, for fleets, shops and distributors across Canada and the US.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/contact">Request a quote</Button>
              <Button href="/products" variant="ghost">Compare linings</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Process facts, overlapping the hero */}
      <div className={`${W} relative z-10 -mt-16`}>
        <ProcessFacts />
      </div>

      {/* Two product lines */}
      <section className="bg-paper">
        <div className={`${W} py-24 md:py-32`}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-6">
              <Eyebrow>{site.brandLine}</Eyebrow>
              <h2 className={`${H2} mt-4`}>Remanufactured or new. You choose the shoe.</h2>
            </div>
            <p className="max-w-[46ch] text-lg text-steel-500 lg:col-span-5 lg:col-start-8">
              Both come with new lining, both are ordered by FMSI number, and both are assembled in Canada.
            </p>
          </div>
          <ul className="mt-14 grid gap-8 md:grid-cols-2">
            {offers.map((o, i) => (
              <li key={o.key} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }} className="flex flex-col overflow-hidden rounded-[4px] border border-steel-200 bg-white shadow-[var(--shadow-1)]">
                {o.key === "new" ? (
                  <div className="flex aspect-[16/10] items-center border-b border-steel-200 bg-paper px-4 sm:px-6">
                    <KitBoxes className="w-full" sizes="(min-width: 768px) 280px, 45vw" />
                  </div>
                ) : (
                <div className="zoom relative aspect-[16/10] overflow-hidden border-b border-steel-200 bg-white">
                  <Image
                    src={o.image}
                    alt={o.alt}
                    fill
                    sizes="(min-width: 768px) 600px, 100vw"
                    className={o.key === "refurbish" ? "object-contain p-4" : "object-cover"}
                  />
                  {o.key === "refurbish" && (
                    <>
                      <span className="absolute bottom-4 left-4 rounded-[2px] bg-ink-900 px-2.5 py-1 font-mono text-[12px] uppercase tracking-[0.12em] text-white">Before</span>
                      <span className="absolute bottom-4 right-4 rounded-[2px] bg-blue-600 px-2.5 py-1 font-mono text-[12px] uppercase tracking-[0.12em] text-white">After</span>
                    </>
                  )}
                </div>
                )}
                <div className="flex flex-1 flex-col p-8">
                  <h3 className="text-[1.5rem] font-bold tracking-[-0.015em]">{o.t}</h3>
                  <p className="mt-3 flex-1 text-[16px] text-steel-500">{o.d}</p>
                  <Button href={o.href} variant="link" className="mt-6 self-start">{o.cta}</Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Remanufacturing process */}
      <section className="bg-white">
        <div className={`${W} py-24 md:py-32`}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start" data-reveal>
              <Eyebrow>Remanufacturing</Eyebrow>
              <h2 className={`${H2} mt-4`}>From worn core to boxed shoe.</h2>
              <p className="mt-5 max-w-[40ch] text-lg text-steel-500">Eight controlled steps in our own shop. Every core is stripped, blasted and painted before new lining goes on.</p>
              <Button href="/services" variant="link" className="mt-7">See all eight steps</Button>
            </div>
            <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:col-span-8">
              {shoeStages.map((s, i) => (
                <li key={s.title} data-reveal style={{ ["--d" as string]: `${(i % 2) * 70}ms` }}>
                  <div className="zoom overflow-hidden rounded-[4px] bg-ink-900">
                    <Image src={s.image} alt={s.alt} width={1200} height={900} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
                  </div>
                  <p className="mt-5 font-mono text-[13px] tracking-[0.04em] text-steel-500">{s.steps}</p>
                  <h3 className="mt-1 text-[1.375rem] font-semibold tracking-[-0.01em]">{s.title}</h3>
                  <p className="mt-2 text-[16px] text-steel-500">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Dark band: the eight steps */}
      <section className="grain relative bg-ink-900 text-white">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[420px] lg:min-h-[720px]">
            <Image src={img.worker} alt="A Regan HD technician pressing a relined brake shoe" fill sizes="(min-width: 1024px) 50vw, 100vw" className="graded object-cover object-[65%_50%]" />
          </div>
          <div className="flex items-center px-5 py-20 md:px-16 lg:py-24">
            <div className="max-w-[520px]" data-reveal>
              <Eyebrow dark>Our refurbishing process</Eyebrow>
              <h2 className={`${H2} mt-4`}>Every shoe passes through our hands.</h2>
              <ol className="mt-8 divide-y divide-ink-700 border-y border-ink-700">
                {processSteps.map((s, i) => (
                  <li key={s.t} className="flex items-baseline gap-5 py-3.5">
                    <span className="font-mono text-[13px] text-steel-300">0{i + 1}</span>
                    <span className="text-[17px] font-medium">{s.t}</span>
                  </li>
                ))}
              </ol>
              <Button href="/services" variant="linkDark" className="mt-8">How we remanufacture</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Linings */}
      <section className="bg-steel-100">
        <div className={`${W} py-24 md:py-32`}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-6">
              <Eyebrow>Linings</Eyebrow>
              <h2 className={`${H2} mt-4`}>Six linings. Eleven FMSI numbers.</h2>
            </div>
            <p className="max-w-[46ch] text-lg text-steel-500 lg:col-span-5 lg:col-start-8">
              Regan Economy and Severe Duty, plus four Marathon lines. Every lining comes in our six core FMSI numbers; ask about lining options for the rest.
            </p>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {linings.map((l, i) => (
              <li key={l.slug} data-reveal style={{ ["--d" as string]: `${(i % 6) * 50}ms` }}>
                <Link href={`/products#${l.slug}`} className="group block h-full overflow-hidden rounded-[4px] border border-steel-200 bg-white transition-shadow hover:shadow-[var(--shadow-2)]">
                  <div className="zoom overflow-hidden">
                    <Image src={l.image} alt={`${l.name} brake lining, ${l.stripe.toLowerCase()} edge`} width={640} height={480} sizes="(min-width: 1024px) 200px, (min-width: 768px) 33vw, 50vw" className="aspect-[4/3] w-full object-cover" />
                  </div>
                  <div className="border-t border-steel-200 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-steel-500">{l.brand} · {l.rating}</p>
                    <p className="mt-1 text-[15px] font-semibold leading-snug group-hover:text-blue-600">{l.name.replace(`${l.brand} `, "")}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4" data-reveal>
            <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-steel-500">FMSI</p>
            <ul className="flex flex-wrap gap-2">
              {allSkus.map((s) => (
                <li key={s}>
                  <Link href={`/contact?sku=${encodeURIComponent(s)}`} className="inline-block rounded-[2px] border border-steel-200 bg-white px-3 py-1.5 font-mono text-[14px] tracking-[0.04em] text-text transition-colors hover:border-text">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
            <Button href="/products" variant="secondary" className="sm:ml-auto">Compare linings</Button>
          </div>
        </div>
      </section>

      {/* At a glance: short, quotable facts for buyers and answer engines */}
      <section className="bg-white">
        <div className={`${W} grid gap-12 py-24 md:py-28 lg:grid-cols-12`}>
          <div className="lg:col-span-4" data-reveal>
            <Eyebrow>At a glance</Eyebrow>
            <h2 className={`${H2} mt-4`}>About Regan HD.</h2>
            <p className="mt-5 max-w-[36ch] text-lg text-steel-500">The facts buyers ask for first, from our catalogue.</p>
          </div>
          <div className="lg:col-span-8">
          <p className="mb-10 max-w-[68ch] text-lg leading-relaxed text-text" data-reveal>{aboutPassage}</p>
          <dl className="divide-y divide-steel-200 border-y border-steel-200" data-reveal>
            {atAGlance.map((f) => (
              <div key={f.k} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                <dt className="font-mono text-[12px] uppercase tracking-[0.12em] text-steel-500 sm:pt-1">{f.k}</dt>
                <dd className="text-[16px] font-medium text-text">{f.v}</dd>
              </div>
            ))}
          </dl>
          </div>
        </div>
      </section>

      <Faq className="bg-paper" />

      {/* Trucking teaser */}
      <section className="grain relative flex min-h-[60vh] items-center overflow-hidden bg-ink-950 text-white">
        <Image src={img.truck} alt="A semi truck on a highway at dawn" fill sizes="100vw" className="-z-20 object-cover object-[70%_50%]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,13,26,.85)_0%,rgba(7,13,26,.5)_35%,rgba(7,13,26,0)_55%)]" aria-hidden />
        <div className={`${W} py-24`}>
          <div className="max-w-[460px]" data-reveal>
            <Eyebrow dark>Trucking</Eyebrow>
            <h2 className={`${H2} mt-4`}>We haul it too.</h2>
            <p className="mt-5 text-lg text-steel-300">Regan HD is part of a trucking business, so we know what a truck off the road costs.</p>
            <Button href="/trucking" variant="linkDark" className="mt-7">About our trucking</Button>
          </div>
        </div>
      </section>
    </>
  );
}
