import Image from "next/image";
import Link from "next/link";
import { addressLines, allSkus, locations, nav, site } from "@/content/site";
import { SpeedRule } from "@/components/brand/SpeedRule";
import { Button } from "@/components/brand/Button";

function ColHead({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-white">
      <SpeedRule width={24} className="text-blue-400" />
      {children}
    </p>
  );
}

export function Footer() {
  const c = site.contact;
  return (
    <footer className="grain relative bg-ink-950 text-steel-300">
      <div className="mx-auto max-w-[1280px] px-5 pt-24 md:px-8">
        <div className="grid items-end gap-8 border-b border-ink-700 pb-16 md:grid-cols-[1fr_auto]">
          <h2 className="max-w-[20ch] text-[2rem] font-bold leading-[1.1] tracking-[-0.015em] text-white md:text-[2.5rem]">
            Need shoes by FMSI number? Send us the list.
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact">Request a quote</Button>
            <Button href="/products" variant="ghost">View linings</Button>
          </div>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <span className="inline-block rounded-[2px] bg-white px-3 py-2.5">
              <Image src="/images/brand/regan-hd-logo-tight.png" alt="Regan HD" width={1507} height={376} className="h-9 w-auto" />
            </span>
            <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-white">{site.brandLine}</p>
            <p className="mt-3 max-w-[32ch] text-[15px] leading-relaxed">{site.tagline}</p>
            <p className="mt-3 max-w-[32ch] text-[15px] leading-relaxed">{site.slogan}</p>
          </div>
          <nav aria-label="Footer">
            <ColHead>Company</ColHead>
            <ul className="mt-4 space-y-1 text-[15px]">
              <li><Link href="/" className="inline-block py-1 ulink hover:text-white">Home</Link></li>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-block py-1 ulink hover:text-white">{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <ColHead>FMSI numbers</ColHead>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1 font-mono text-[14px] tracking-[0.04em]">
              {allSkus.map((s) => (
                <li key={s}>
                  <Link href={`/contact?sku=${encodeURIComponent(s)}`} className="inline-block py-1 ulink hover:text-white">{s}</Link>
                </li>
              ))}
            </ul>
          </div>
          <address className="not-italic">
            <ColHead>Contact</ColHead>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {c.phone && c.phoneHref && <li><a href={c.phoneHref} className="text-white ulink">{c.phone}</a></li>}
              <li><a href={`mailto:${c.email}`} className="inline-block py-1 text-white ulink">{c.email}</a></li>
              <li>
                {site.legalName}
                {addressLines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </li>
            </ul>
            <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.16em] text-white">Locations</p>
            <p className="mt-2 text-[15px]">{locations.map((l) => `${l.city}, ${l.region}`).join(" · ")}</p>
          </address>
        </div>

        <div className="flex flex-col gap-3 border-t border-ink-700 py-6 text-[13px] text-steel-500 md:flex-row md:items-center md:justify-between">
          <p>© {site.legalName} Marathon, Heat Star, Fleet Star and Stop Box Kit are trademarks of their respective owner.</p>
          <a href="#top" className="inline-block py-1 ulink hover:text-white">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
