import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { abs, breadcrumb, pageMetadata, siteUrl, webPage } from "@/lib/seo";
import Image from "next/image";
import { Suspense } from "react";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { SpeedRule } from "@/components/brand/SpeedRule";
import { addressLines, img, locations, site } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Become a Dealer for Heavy-Duty Brake Shoes",
  description:
    "Become a Dealer by FMSI number, lining and quantity for remanufactured or new heavy-duty brake shoes. Regan HD Inc., Mississauga, ON. info@reganhd.com",
  path: "/contact",
});

const W = "mx-auto w-full max-w-[1280px] px-5 md:px-8";

export default function Contact() {
  const c = site.contact;
  return (
    <>
      <JsonLd
        data={[
          { ...webPage({ name: "Become a Dealer", path: "/contact", description: "Become a Dealer by FMSI number, lining and quantity.", type: "ContactPage" }), mainEntity: { "@id": `${siteUrl}/#organization` }, url: abs("/contact") },
          breadcrumb("Contact", "/contact"),
        ]}
      />
      <section className="grain relative bg-ink-900 text-white">
        <div className={`${W} pb-48 pt-44 md:pb-56 md:pt-48`}>
          <Eyebrow dark>Contact</Eyebrow>
          <h1 className="mt-5 text-[2rem] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[2.375rem] md:text-[3.5rem]">Become a Dealer.</h1>
          <SpeedRule className="draw mt-6 text-blue-400" />
          <p className="mt-6 max-w-[52ch] text-lg text-steel-300 md:text-xl">Send FMSI numbers, lining and quantities. We reply by email with price and availability.</p>
        </div>
      </section>

      <section className="bg-paper">
        <div className={`${W} relative -mt-36 grid gap-8 pb-24 md:-mt-40 md:pb-32 lg:grid-cols-12`}>
          <div className="relative rounded-[4px] bg-white p-6 shadow-[var(--shadow-2)] sm:p-10 lg:col-span-7">
            <Suspense>
              <QuoteForm />
            </Suspense>
          </div>
          <aside className="space-y-6 lg:col-span-5">
            <address className="rounded-[4px] border border-steel-200 bg-white p-8 not-italic shadow-[var(--shadow-1)]">
              <p className="eyebrow text-steel-500">Reach us directly</p>
              <dl className="mt-6 space-y-5">
                {c.phone && c.phoneHref && (
                  <div>
                    <dt className="font-mono text-[12px] uppercase tracking-[0.12em] text-steel-500">Phone</dt>
                    <dd className="mt-1 text-[1.25rem] font-semibold"><a href={c.phoneHref} className="ulink">{c.phone}</a></dd>
                  </div>
                )}
                <div>
                  <dt className="font-mono text-[12px] uppercase tracking-[0.12em] text-steel-500">Email</dt>
                  <dd className="mt-1 text-[1.25rem] font-semibold"><a href={`mailto:${c.email}`} className="text-blue-600 ulink">{c.email}</a></dd>
                </div>
                <div>
                  <dt className="font-mono text-[12px] uppercase tracking-[0.12em] text-steel-500">Address</dt>
                  <dd className="mt-1">
                    {site.legalName}
                    {addressLines.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </dd>
                </div>
              </dl>
            </address>
            <div className="rounded-[4px] border border-steel-200 bg-white p-8 shadow-[var(--shadow-1)]">
              <p className="eyebrow text-steel-500">North American locations</p>
              <ul className="mt-6 divide-y divide-steel-200 border-y border-steel-200">
                {locations.map((l) => (
                  <li key={l.city} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="font-semibold">{l.city}, {l.region}</span>
                    <span className="text-[14px] text-steel-500">{l.country}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-[4px]">
              <Image src={img.warehouse} alt="Warehouse racking stocked with boxed kits" loading="eager" width={1600} height={900} sizes="(min-width: 1024px) 480px, 100vw" className="aspect-[4/3] w-full object-cover" />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
