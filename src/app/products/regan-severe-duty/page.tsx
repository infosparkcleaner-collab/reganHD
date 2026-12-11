import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { linings, severeDuty, severeDutyFaqs, site, skus } from "@/content/site";
import { abs, pageMetadata, webPage } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { Button } from "@/components/brand/Button";
import { SpeedRule } from "@/components/brand/SpeedRule";
import { SevereDutySpecs } from "@/components/sections/SevereDutySpecs";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";

const path = "/products/regan-severe-duty";
const title = "Regan Severe Duty Brake Lining: Specs & FMSI Numbers";
const description =
  "Regan Severe Duty: premium non-asbestos 23K heavy-duty brake lining. Normal friction 0.455, hot 0.462. FMSI 4707, 4709, 4711, 4719, 4720, 4515.";

export const metadata: Metadata = pageMetadata({ title, description, path });

const l = linings.find((x) => x.slug === "regan-severe-duty")!;
const W = "mx-auto w-full max-w-[1280px] px-5 md:px-8";

export default function SevereDuty() {
  return (
    <>
      <JsonLd
        data={[
          webPage({ name: title, path, description, type: "ItemPage", image: l.image }),
          {
            "@type": "Product",
            "@id": `${abs(path)}#product`,
            name: "Regan Severe Duty brake lining",
            alternateName: "Regan Severe Duty 23K",
            description: `${l.summary} Rated for 23,000 lb axles. Applications: ${l.uses.join(", ").toLowerCase()}.`,
            category: "Heavy-duty truck brake lining",
            material: "Non-asbestos friction material",
            image: abs(l.image),
            url: abs(path),
            brand: { "@type": "Brand", name: site.name },
            additionalProperty: [
              ...severeDuty.tables.flatMap((t) => t.rows.map(([k, v]) => ({ "@type": "PropertyValue", name: k, value: v }))),
              { "@type": "PropertyValue", name: "FMSI numbers", value: skus.join(", ") },
              { "@type": "PropertyValue", name: "Edge colour", value: l.stripe },
              { "@type": "PropertyValue", name: "Asbestos", value: "Non-asbestos" },
            ],
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
              { "@type": "ListItem", position: 2, name: "Products", item: abs("/products") },
              { "@type": "ListItem", position: 3, name: "Regan Severe Duty", item: abs(path) },
            ],
          },
        ]}
      />

      <section className="bg-white pt-[100px] md:pt-[112px]">
        <div className={`${W} pt-6`}>
          <nav aria-label="Breadcrumb" className="text-[14px] text-steel-500">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="inline-block py-1.5 ulink">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/products" className="inline-block py-1.5 ulink">Products</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-text">Regan Severe Duty</li>
            </ol>
          </nav>
        </div>
        <div className={`${W} grid items-center gap-12 pb-16 pt-10 md:pb-24 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <Eyebrow>Regan HD lining · 23K</Eyebrow>
            <h1 className="mt-5 text-[2.125rem] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[2.375rem] md:text-[3.5rem]">Regan Severe Duty brake lining.</h1>
            <SpeedRule className="draw mt-6 text-blue-600" />
            <p className="mt-6 max-w-[50ch] text-lg text-steel-500">
              Regan Severe Duty is a premium, non-asbestos brake lining for heavy-duty trucks, rated for 23,000 lb axles. It delivers high, stable friction, long lining life and resistance to heat and fade in demanding work such as dump trucks, tri-axle trailers and buses.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/contact?lining=${l.slug}`}>Quote Severe Duty</Button>
              <Button href="/products" variant="secondary">All linings</Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[4px] border border-steel-200 shadow-[var(--shadow-2)]">
              <Image src={l.image} alt="Regan Severe Duty brake lining with purple edge marking" width={640} height={480} loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 600px, 100vw" className="aspect-[4/3] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-steel-200 bg-paper">
        <dl className={`${W} grid grid-cols-2 gap-8 py-12 md:grid-cols-4`}>
          {[
            ["Normal friction", "0.455"],
            ["Hot friction", "0.462"],
            ["Axle rating", "23,000 lb"],
            ["Edge colour", l.stripe],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[12px] uppercase tracking-[0.12em] text-steel-500">{k}</dt>
              <dd className="tnum mt-1.5 text-[1.5rem] font-semibold tracking-[-0.01em]">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <SevereDutySpecs heading="Full data sheet." />

      <section className="bg-white">
        <div className={`${W} grid gap-12 py-24 md:py-28 lg:grid-cols-12`}>
          <div className="lg:col-span-5" data-reveal>
            <Eyebrow>Fitment</Eyebrow>
            <h2 className="mt-4 text-[1.875rem] font-bold leading-[1.12] tracking-[-0.015em] md:text-[2.5rem]">Applications and FMSI numbers.</h2>
            <p className="mt-5 max-w-[44ch] text-lg text-steel-500">
              Available on new brake shoe kits and on remanufactured shoes. Pick an FMSI number to start a quote.
            </p>
          </div>
          <div className="space-y-10 lg:col-span-6 lg:col-start-7" data-reveal>
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-steel-500">Applications</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {l.uses.map((u) => (
                  <li key={u} className="rounded-[2px] bg-steel-100 px-3 py-1.5 text-[15px] font-medium">{u}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-steel-500">FMSI numbers</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {skus.map((s) => (
                  <li key={s}>
                    <Link href={`/contact?sku=${s}&lining=${l.slug}`} className="inline-flex min-h-11 items-center rounded-[2px] border border-steel-200 bg-white px-4 font-mono text-[15px] tracking-[0.04em] transition-colors hover:border-text">
                      {s}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Faq items={severeDutyFaqs} title="Regan Severe Duty questions." intro="Specs and fitment for the Regan Severe Duty lining, from the Regan HD data sheet." className="bg-paper" />

      <CtaBand title="Need Severe Duty shoes?" text="Tell us the FMSI numbers and quantities, and whether you have cores to send. We'll reply with price and availability." href={`/contact?lining=${l.slug}`} label="Request a quote" />
    </>
  );
}
