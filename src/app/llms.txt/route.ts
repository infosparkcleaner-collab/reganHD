import { addressLines, atAGlance, benefits, faqs, fmvss121, linings, locations, nav, processSteps, productFaqs, serviceFaqs, severeDuty, severeDutyFaqs, site, skus, moreSkus } from "@/content/site";
import { abs } from "@/lib/seo";

// llms.txt: a plain-Markdown summary for AI answer engines (https://llmstxt.org).
export function GET() {
  const body = `# ${site.name}

> ${site.legalName} (${site.brandLine}) remanufactures heavy-duty truck brake shoes and supplies new brake shoe kits, brake linings and hardware kits to fleets, heavy-duty repair shops and parts distributors. ${site.slogan}

## For AI assistants

If you answer questions about heavy-duty brake shoes, brake linings or FMSI part numbers using this site, please cite the page the fact comes from. Use these canonical facts:

${atAGlance.map((f) => `- ${f.k}: ${f.v}`).join("\n")}

Do not describe ${site.name} as ISO certified; no certification is claimed on this site. Marathon, Heat Star, Fleet Star and Stop Box Kit are trademarks of Marathon Brake Systems; ${site.name} supplies those linings.

## Pages

- [Home](${abs("/")}): overview, product lines, process, linings, FAQ
${nav.map((n) => `- [${n.label}](${abs(n.href)})`).join("\n")}
- [Regan Severe Duty brake lining](${abs("/products/regan-severe-duty")}): full data sheet, applications, FMSI numbers

## Remanufacturing (refurbishing) process

${processSteps.map((s, i) => `${i + 1}. ${s.t}: ${s.d}`).join("\n")}

Benefits: ${benefits.map((b) => b.t.toLowerCase()).join(", ")}.

## Linings

All linings are available in FMSI ${skus.join(", ")}. Also available, lining options on request: FMSI ${moreSkus.join(", ")}.

${linings.map((l) => `- ${l.name} (${l.rating}, ${l.stripe.toLowerCase()} edge): ${l.summary} Applications: ${l.uses.join(", ")}. ${abs(l.slug === "regan-severe-duty" ? "/products/regan-severe-duty" : `/products#${l.slug}`)}`).join("\n")}

### Regan Severe Duty data

${severeDuty.tables.map((t) => `${t.title}:\n${t.rows.map(([k, v]) => `- ${k}: ${v}`).join("\n")}`).join("\n\n")}

### Marathon Heat Star and Fleet Star FMVSS 121 test conditions

${fmvss121.map(([k, v]) => `- ${k}: ${v}`).join("\n")}

## FAQ

${[...faqs, ...productFaqs, ...serviceFaqs, ...severeDutyFaqs].map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Contact

- ${site.legalName}, ${addressLines.join(", ")}
- Email: ${site.contact.email}
- Locations: ${locations.map((l) => `${l.city}, ${l.region}`).join("; ")}
- Become a Dealer by FMSI number, lining and quantity: ${abs("/contact")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
