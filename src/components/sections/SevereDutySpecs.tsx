import { severeDuty } from "@/content/site";
import { Eyebrow } from "@/components/brand/Eyebrow";

/** Regan Severe Duty data sheet (catalogue page 4), as a dark band. */
export function SevereDutySpecs({ heading = "Data sheet." }: { heading?: string }) {
  return (
    <section id="data-sheet" className="grain relative scroll-mt-24 bg-ink-900 text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-blue-600/60" aria-hidden />
      <div className="mx-auto w-full max-w-[1280px] px-5 py-24 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <Eyebrow dark>Regan Severe Duty</Eyebrow>
            <h2 className="mt-4 text-[1.875rem] font-bold leading-[1.12] tracking-[-0.015em] md:text-[2.5rem] md:leading-[1.15]">{heading}</h2>
            <p className="mt-5 max-w-[44ch] text-lg text-steel-300">
              A premium, non-asbestos brake lining for heavy-duty trucking: high friction, long lining life, high strength and consistent braking in demanding applications.
            </p>
            <ul className="mt-8 divide-y divide-ink-700 border-y border-ink-700">
              {severeDuty.features.map((f) => (
                <li key={f.t} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5">
                  <span className="text-[16px] font-semibold">{f.t}</span>
                  <span className="text-[14px] text-steel-300">{f.d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7" data-reveal>
            {severeDuty.tables.map((t, i) => (
              <div key={t.title} className={`rounded-[4px] border border-ink-700 bg-ink-800 p-6 ${i === 2 ? "sm:col-span-2" : ""}`}>
                <h3 className="font-mono text-[12px] uppercase tracking-[0.12em] text-steel-300">{t.title}</h3>
                <dl className="mt-4 divide-y divide-ink-700">
                  {t.rows.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[15px] text-steel-300">{k}</dt>
                      <dd className="tnum shrink-0 font-mono text-[15px] font-medium text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
