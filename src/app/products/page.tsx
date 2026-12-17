import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { abs, breadcrumb, pageMetadata, webPage } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { allSkus, choosePassage, fmvss121, img, linings, productFaqs, site, skus, type Lining } from "@/content/site";
import { Faq } from "@/components/sections/Faq";
import { KitBoxes } from "@/components/sections/KitBoxes";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { Button } from "@/components/brand/Button";
import { SpeedRule } from "@/components/brand/SpeedRule";

const title = "Brake Linings & Shoe Kits: Regan and Marathon";
const description =
  "Regan Economy and Severe Duty linings, plus Marathon GL23, Fleet Star, Heat Star and KVT, in FMSI 4707, 4709, 4711, 4719, 4720 and 4515. Become a Dealer.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/products" });

// Linings with their own detail page.
const detailPage: Record<string, string> = { "regan-severe-duty": "/products/regan-severe-duty" };

const W = "mx-auto w-full max-w-[1280px] px-5 md:px-8";
const H2 = "text-[1.875rem] font-bold leading-[1.12] tracking-[-0.015em] md:text-[2.5rem] md:leading-[1.15]";

const regan = linings.filter((l) => l.brand === "Regan");
const marathon = linings.filter((l) => l.brand === "Marathon");

function Stripe({ l }: { l: Lining }) {
  return (
    <span className="inline-flex items-center gap-2 text-[13px] text-steel-500">
      <span className="h-2.5 w-5 -skew-x-[18deg] rounded-[1px]" style={{ background: l.stripeHex }} aria-hidden />
      {l.stripe} edge
    </span>
  );
}

function LiningCard({ l, large = false }: { l: Lining; large?: boolean }) {
  return (
    <article id={l.slug} className="flex scroll-mt-28 flex-col overflow-hidden rounded-[4px] border border-steel-200 bg-white shadow-[var(--shadow-1)]" data-reveal>
      <div className="zoom overflow-hidden border-b border-steel-200">
        <Image src={l.image} alt={`${l.name} brake lining with ${l.stripe.toLowerCase()} edge marking`} width={640} height={480} sizes={large ? "(min-width: 768px) 600px, 100vw" : "(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"} className="aspect-[4/3] w-full object-cover" />
      </div>
      <div className={`flex flex-1 flex-col ${large ? "p-8" : "p-6"}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-steel-500">{l.brand} · {l.rating}</p>
          <Stripe l={l} />
        </div>
        <h3 className={`mt-2 font-bold tracking-[-0.015em] ${large ? "text-[1.75rem]" : "text-[1.25rem]"}`}>{l.name}</h3>
        <p className="mt-3 text-[16px] text-steel-500">{l.summary}</p>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-steel-500">Applications</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {l.uses.map((u) => (
            <li key={u} className="rounded-[2px] bg-steel-100 px-2 py-1 text-[13px] font-medium">{u}</li>
          ))}
        </ul>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-steel-500">FMSI</p>
        <p className="mt-1 font-mono text-[14px] tracking-[0.04em]">{skus.join(" · ")}</p>
        <div className="mt-auto flex flex-wrap gap-x-6 pt-6">
          <Link href={`/contact?lining=${l.slug}`} className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-blue-600">
            <span className="ulink">Quote this lining</span> <span className="arrow" aria-hidden>→</span>
          </Link>
          {detailPage[l.slug] && (
            <Link href={detailPage[l.slug]} className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-text">
              <span className="ulink">Full data sheet</span> <span className="arrow" aria-hidden>→</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Products() {
  return (
    <>
      <JsonLd
        data={[
          webPage({ name: title, path: "/products", description, type: "CollectionPage", image: img.reganBox }),
          {
            "@type": "ItemList",
            name: "Heavy-duty brake linings",
            numberOfItems: linings.length,
            itemListElement: linings.map((l, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Product",
                name: `${l.name} ${l.rating} brake lining`,
                brand: { "@type": "Brand", name: l.brand === "Regan" ? site.name : "Marathon Brake Systems" },
                description: l.summary,
                image: abs(l.image),
                url: abs(detailPage[l.slug] ?? `/products#${l.slug}`),
                additionalProperty: [
                  { "@type": "PropertyValue", name: "Axle rating", value: l.rating === "25K" ? "25,000 lb" : "23,000 lb" },
                  { "@type": "PropertyValue", name: "FMSI numbers", value: skus.join(", ") },
                ],
              },
            })),
          },
          breadcrumb("Products", "/products"),
        ]}
      />

      {/* Light hero */}
      <section className="bg-white pt-[100px] md:pt-[112px]">
        <div className={`${W} grid items-center gap-12 py-16 md:py-24 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Eyebrow>Products</Eyebrow>
            <h1 className="mt-5 text-[2rem] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[2.375rem] md:text-[3.5rem]">Brake shoes, linings and hardware kits.</h1>
            <SpeedRule className="draw mt-6 text-blue-600" />
            <p className="mt-6 max-w-[46ch] text-lg text-steel-500">
              New brake shoe kits and remanufactured shoes, with Regan or Marathon lining, in eleven FMSI numbers. Pick a lining to start a quote.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#regan" variant="secondary">Regan linings</Button>
              <Button href="#marathon" variant="secondary">Marathon linings</Button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <KitBoxes priority sizes="(min-width: 1024px) 340px, 50vw" />
          </div>
        </div>
      </section>

      <section className="border-y border-steel-200 bg-paper">
        <div className={`${W} grid gap-10 py-16 md:grid-cols-3`}>
          {[
            { k: "Supplied as", v: "New kits or remanufactured", note: "Brake shoes, linings and hardware kits" },
            { k: "Axle ratings", v: "23,000 and 25,000 lb", note: "KVT is the 25K line; all others are 23K" },
            { k: "Origin", v: "Assembled in Canada", note: "Built for North America" },
          ].map((c) => (
            <div key={c.k} data-reveal>
              <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-steel-500">{c.k}</p>
              <p className="mt-2 text-[1.25rem] font-semibold tracking-[-0.01em]">{c.v}</p>
              <p className="mt-1 text-[14px] text-steel-500">{c.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Regan linings */}
      <section id="regan" className="scroll-mt-24 bg-white">
        <div className={`${W} py-24 md:py-28`}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-6">
              <Eyebrow>Regan HD linings</Eyebrow>
              <h2 className={`${H2} mt-4`}>Economy and Severe Duty.</h2>
            </div>
            <p className="max-w-[46ch] text-lg text-steel-500 lg:col-span-5 lg:col-start-8">
              Our own two lines, both rated for 23,000 lb axles. Economy for everyday highway work, Severe Duty for heavy, high-heat jobs.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {regan.map((l) => (
              <LiningCard key={l.slug} l={l} large />
            ))}
          </div>
        </div>
      </section>

      {/* Severe Duty teaser: the page's one dark band. Full data sheet lives on its own page. */}
      <section className="grain relative bg-ink-900 text-white">
        <div className="absolute inset-x-0 top-0 h-px bg-blue-600/60" aria-hidden />
        <div className={`${W} grid items-center gap-12 py-20 md:py-24 lg:grid-cols-12`}>
          <div className="lg:col-span-5" data-reveal>
            <Eyebrow dark>Data sheet</Eyebrow>
            <h2 className={`${H2} mt-4`}>Regan Severe Duty, by the numbers.</h2>
            <p className="mt-5 max-w-[44ch] text-lg text-steel-300">A premium non-asbestos lining with high, stable friction and heat and fade resistance.</p>
            <Button href="/products/regan-severe-duty" variant="linkDark" className="mt-7">Full data sheet</Button>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-ink-700 bg-ink-700 lg:col-span-6 lg:col-start-7" data-reveal>
            {[
              ["Normal friction", "0.455"],
              ["Hot friction", "0.462"],
              ["Wear friction at 400 °F", "0.429"],
              ["Axle rating", "23,000 lb"],
            ].map(([k, v]) => (
              <div key={k} className="bg-ink-800 p-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-steel-300">{k}</dt>
                <dd className="tnum mt-2 text-[1.75rem] font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Marathon linings */}
      <section id="marathon" className="scroll-mt-24 bg-paper">
        <div className={`${W} py-24 md:py-28`}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-6">
              <Eyebrow>Marathon Brake Systems</Eyebrow>
              <h2 className={`${H2} mt-4`}>Four Marathon lines.</h2>
            </div>
            <p className="max-w-[46ch] text-lg text-steel-500 lg:col-span-5 lg:col-start-8">
              From line-haul GL23 to the 25K-rated KVT for refuse trucks and car haulers. Each line is colour-coded on the lining edge.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {marathon.map((l) => (
              <LiningCard key={l.slug} l={l} />
            ))}
          </div>

          <div className="mt-12 overflow-hidden rounded-[4px] border border-steel-200 bg-white" data-reveal>
            <div className="flex flex-col gap-1 border-b border-steel-200 px-6 py-4 md:flex-row md:items-baseline md:justify-between">
              <h3 className="text-[1.125rem] font-semibold">FMVSS 121 test conditions</h3>
              <p className="text-[13px] text-steel-500">Heat Star and Fleet Star, from Marathon sales sheets (Heat Star April 2024, Fleet Star FS23 October 2018)</p>
            </div>
            <dl className="grid grid-cols-2 divide-steel-200 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x">
              {fmvss121.map(([k, v]) => (
                <div key={k} className="px-6 py-5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-steel-500">{k}</dt>
                  <dd className="tnum mt-1 text-[17px] font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* FMSI table */}
      <section id="part-numbers" className="scroll-mt-24 bg-white">
        <div className={`${W} py-24 md:py-28`}>
          <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
            <div>
              <Eyebrow>Catalogue</Eyebrow>
              <h2 className={`${H2} mt-4`}>How to choose a lining and FMSI number.</h2>
            </div>
          </div>
          <p className="mt-6 max-w-[72ch] text-lg leading-relaxed text-text" data-reveal>{choosePassage}</p>
          <p className="mt-4 max-w-[72ch] text-steel-500" data-reveal>Hardware kits are available too; ask for contents by FMSI number.</p>
          {/* TODO: client to supply shoe dimensions and truck fitment per FMSI number */}
          <div className="mt-10 overflow-hidden rounded-[4px] border border-steel-200" data-reveal>
            <table className="w-full border-collapse text-left">
              <thead className="bg-paper">
                <tr className="text-[12px] font-semibold uppercase tracking-[0.16em] text-steel-500">
                  <th scope="col" className="px-6 py-4">FMSI #</th>
                  <th scope="col" className="hidden px-6 py-4 md:table-cell">Regan linings</th>
                  <th scope="col" className="hidden px-6 py-4 lg:table-cell">Marathon linings</th>
                  <th scope="col" className="px-6 py-4 text-right"><span className="sr-only">Action</span></th>
                </tr>
              </thead>
              <tbody>
                {allSkus.map((sku) => {
                  const core = (skus as readonly string[]).includes(sku);
                  return (
                  <tr key={sku} className="group relative border-t border-steel-200 transition-colors hover:bg-steel-100">
                    <td className="relative h-16 px-6 font-mono text-[15px] font-medium tracking-[0.04em]">
                      <span className="absolute inset-y-0 left-0 w-[2px] bg-red-600 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                      {sku}
                    </td>
                    <td className="hidden px-6 text-steel-500 md:table-cell">{core ? "Economy · Severe Duty" : "On request"}</td>
                    <td className="hidden px-6 text-steel-500 lg:table-cell">{core ? "GL23 · Fleet Star · Heat Star · KVT" : "On request"}</td>
                    <td className="px-6 text-right">
                      <Link href={`/contact?sku=${encodeURIComponent(sku)}`} className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-blue-600">
                        <span className="ulink">Request quote</span> <span className="arrow" aria-hidden>→</span>
                      </Link>
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-steel-500">
            Need another FMSI number?{" "}
            <Link href="/contact" className="font-semibold text-blue-600 ulink">Ask us</Link>.
          </p>
        </div>
      </section>

      <Faq items={productFaqs} title="Lining and part number questions." intro="FMSI numbers, axle ratings and how our lining lines compare." className="bg-paper" />

      <section className="grain relative flex min-h-[50vh] items-center overflow-hidden bg-ink-950 text-white">
        <Image src={img.warehouse} alt="Warehouse racking stocked with boxed kits" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,13,26,.9)_0%,rgba(7,13,26,.55)_45%,rgba(7,13,26,.1)_80%)]" aria-hidden />
        <div className={`${W} py-20`}>
          <h2 className={`${H2} max-w-[20ch]`} data-reveal>Order by FMSI number and lining. We&apos;ll confirm stock and lead time.</h2>
          <div className="mt-8" data-reveal>
            <Button href="/contact">Become a Dealer</Button>
          </div>
        </div>
      </section>
    </>
  );
}
