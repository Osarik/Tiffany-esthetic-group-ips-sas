import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { buildMetadata } from "@/lib/metadata";
import { clinicData } from "@/data/clinic";
import {
  careAvoid,
  careKit,
  carePhases,
  candidateReview,
  candidateYes,
  comparisonRows,
  faqs,
  INVIMA_URL,
  LAST_REVIEWED,
  officialSources,
  procedureSteps,
  redFlags,
  REPS_URL,
  RETHUS_URL,
  riskItems,
  SCCP_URL,
  traceabilityItems,
  trustPoints,
} from "@/data/gluteoplastia";

const SITE_URL = "https://www.clinicatiffany.com";
const PATH = "/aumento-de-gluteos-con-implantes-cali";
const PAGE_URL = `${SITE_URL}${PATH}`;
const PHONE_DISPLAY = "+57 320 270 3522";
const PHONE_TEL = "+573202703522";

function whatsapp(message: string) {
  return `https://wa.me/${clinicData.whatsapp}?text=${encodeURIComponent(message)}`;
}

const WA_VALORACION = whatsapp(
  "Hola, quiero agendar mi valoración para aumento de glúteos con implantes (gluteoplastia)."
);
const WA_DUDAS = whatsapp(
  "Hola, tengo una duda sobre la gluteoplastia con implantes."
);
const WA_IMPLANTE = whatsapp(
  "Hola, quiero saber qué implantes utilizan y cómo verifico su registro sanitario."
);

export const metadata: Metadata = buildMetadata({
  title: "Gluteoplastia en Cali | Aumento de Glúteos con Implantes",
  description:
    "Gluteoplastia en Cali: aumento de glúteos con implantes de silicona. Valoración médica, IPS habilitada, cirujanos SCCP y seguimiento.",
  path: PATH,
  type: "article",
  image: "/images/26.webp",
  imageWidth: 960,
  imageHeight: 540,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Gluteoplastia en Cali: aumento de glúteos con implantes",
      description:
        "Guía sobre el aumento de glúteos con implantes en Cali: diferencias con la lipoinyección, técnica, cuidados, riesgos, trazabilidad INVIMA y fuentes oficiales.",
      inLanguage: "es-CO",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${PAGE_URL}#procedure` },
      about: [
        { "@id": `${PAGE_URL}#procedure` },
        { "@id": `${SITE_URL}/#business` },
      ],
      audience: { "@type": "Patient" },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/26.webp`,
        width: 960,
        height: 540,
      },
      datePublished: "2026-12-02",
      dateModified: LAST_REVIEWED,
      lastReviewed: LAST_REVIEWED,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      reviewedBy: { "@id": `${SITE_URL}/#organization` },
      citation: officialSources.map((source) => source.url),
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [".respuesta-clave"],
      },
    },
    {
      "@type": "SurgicalProcedure",
      "@id": `${PAGE_URL}#procedure`,
      name: "Aumento de glúteos con implantes (gluteoplastia)",
      alternateName: [
        "Gluteoplastia con implantes",
        "Aumento de glúteos con implantes",
        "Buttock implants",
      ],
      description:
        "Procedimiento quirúrgico que coloca implantes de silicona en la región glútea para aumentar el volumen y la proyección.",
      bodyLocation: {
        "@type": "AnatomicalStructure",
        name: "Región glútea",
      },
      procedureType: "Surgical",
      howPerformed:
        "Bajo anestesia, se realiza una incisión en el pliegue interglúteo, se crea un bolsillo para cada implante y se colocan implantes de silicona buscando simetría y proporción. El plano puede ser intramuscular o subfascial según la anatomía y la técnica.",
      preparation:
        "Valoración médica presencial, selección del implante, exámenes preoperatorios, valoración de anestesia, suspensión de nicotina y ayuno indicado.",
      followup:
        "Faja de compresión, cuidado de la herida y drenajes, restricción de presión y sedestación, controles médicos y retorno gradual a la actividad según autorización.",
      possibleComplication: riskItems.map((risk) => risk.description),
      performedBy: { "@id": `${SITE_URL}/#business` },
      relevantSpecialty: "PlasticSurgery",
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      url: `${PAGE_URL}#faq`,
      isPartOf: { "@id": `${PAGE_URL}#webpage` },
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Servicios",
          item: `${SITE_URL}/servicios`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Aumento de glúteos con implantes en Cali",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

function CheckIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function AlertIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-14 md:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

function SectionHeader({
  label,
  title,
  intro,
  centered = false,
}: {
  label: string;
  title: string;
  intro?: string;
  centered?: boolean;
}) {
  return (
    <div
      className={`${centered ? "mx-auto text-center" : ""} mb-9 max-w-3xl md:mb-12`}
    >
      <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#1B6E66]">
        {label}
      </span>
      <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-[#0F4A44] text-balance md:text-4xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 font-body leading-relaxed text-[#223231]/80">
          {intro}
        </p>
      )}
    </div>
  );
}

function CtaBand({
  eyebrow,
  title,
  text,
  message,
  secondaryHref,
  secondaryLabel,
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  text: string;
  message: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <section className={dark ? "bg-[#0F4A44] py-12 md:py-16" : "bg-white py-12 md:py-16"}>
      <Container>
        <div
          className={`relative overflow-hidden rounded-3xl border p-6 md:p-10 ${
            dark
              ? "border-white/15 bg-white/[0.06]"
              : "border-[#0F4A44]/10 bg-gradient-to-br from-[#F3FAF8] via-white to-[#EAF5F3]"
          }`}
        >
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#2FA79C]/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-6 md:grid-cols-[1.25fr_0.75fr] md:items-center md:gap-10">
            <div>
              <p
                className={`font-body text-[11px] font-bold uppercase tracking-[0.18em] ${
                  dark ? "text-[#8FE0D6]" : "text-[#1B6E66]"
                }`}
              >
                {eyebrow}
              </p>
              <h3
                className={`mt-2 font-heading text-2xl font-bold leading-tight text-balance md:text-3xl ${
                  dark ? "text-white" : "text-[#0F4A44]"
                }`}
              >
                {title}
              </h3>
              <p
                className={`mt-3 max-w-xl font-body text-sm leading-relaxed md:text-base ${
                  dark ? "text-white/75" : "text-[#223231]/75"
                }`}
              >
                {text}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={whatsapp(message)}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-body text-sm font-bold no-underline transition-colors ${
                  dark
                    ? "bg-white text-[#0F4A44] hover:bg-[#EAF5F3]"
                    : "bg-[#0F4A44] text-white hover:bg-[#17675E]"
                }`}
              >
                <WhatsAppIcon className="h-5 w-5" />
                Agendar valoración médica
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border px-6 py-3.5 font-body text-sm font-semibold no-underline transition-colors ${
                  dark
                    ? "border-white/25 text-white hover:bg-white/10"
                    : "border-[#0F4A44]/20 text-[#0F4A44] hover:bg-[#0F4A44]/5"
                }`}
              >
                Llamar {PHONE_DISPLAY}
              </a>
              {secondaryHref && secondaryLabel && (
                <Link
                  href={secondaryHref}
                  className={`text-center font-body text-xs font-semibold no-underline ${
                    dark
                      ? "text-white/65 hover:text-white"
                      : "text-[#1B6E66] hover:text-[#0F4A44]"
                  }`}
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function CtaInline({
  title,
  text,
  message,
}: {
  title: string;
  text: string;
  message: string;
}) {
  return (
    <section className="bg-white py-8 md:py-10">
      <Container>
        <div className="flex flex-col gap-4 rounded-2xl bg-[#0F4A44] px-5 py-5 text-white md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <p className="font-heading text-lg font-bold md:text-xl">{title}</p>
            <p className="mt-1 font-body text-sm text-white/70">{text}</p>
          </div>
          <a
            href={whatsapp(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-body text-sm font-bold text-[#0F4A44] no-underline transition-colors hover:bg-[#EAF5F3] md:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Agendar valoración
          </a>
        </div>
      </Container>
    </section>
  );
}

export default function GluteoplastiaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#0F4A44] pb-16 pt-28 md:pb-24 md:pt-36">
          <div className="absolute inset-0" aria-hidden="true">
            <Image
              src="/images/26.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F4A44] via-[#0F4A44]/95 to-[#0F4A44]/55" />
          </div>
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.05]"
            aria-hidden="true"
            style={{
              backgroundImage:
                "radial-gradient(circle at 15% 20%, #ffffff 0, transparent 42%), radial-gradient(circle at 85% 75%, #7FD8CF 0, transparent 38%)",
            }}
          />

          <Container>
            <div className="relative grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
              <div>
                <nav
                  aria-label="Ruta de navegación"
                  className="mb-6 font-body text-xs text-white/70"
                >
                  <Link href="/" className="text-white/70 no-underline hover:text-white">
                    Inicio
                  </Link>
                  <span className="mx-2">/</span>
                  <Link
                    href="/servicios"
                    className="text-white/70 no-underline hover:text-white"
                  >
                    Servicios
                  </Link>
                  <span className="mx-2">/</span>
                  <span className="text-white/85" aria-current="page">
                    Aumento de glúteos con implantes
                  </span>
                </nav>

                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7FD8CF]" aria-hidden="true" />
                  Gluteoplastia · Cirugía corporal · Cali
                </span>

                <h1 className="mt-5 max-w-2xl font-heading text-4xl font-bold leading-[1.08] text-white text-balance md:text-5xl lg:text-6xl">
                  Aumento de glúteos{" "}
                  <span className="text-[#8FE0D6]">con implantes en Cali</span>
                </h1>

                <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-white/80 md:text-lg">
                  Mejora el volumen y la proyección de tus glúteos con implantes
                  de silicona. Cirujanos plásticos miembros de la SCCP, IPS
                  habilitada y seguimiento en Cali.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={WA_VALORACION}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-body text-sm font-bold text-[#0F4A44] no-underline shadow-lg shadow-black/10 transition-colors hover:bg-[#EAF5F3] sm:w-auto"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Agendar valoración médica
                  </a>
                  <a
                    href="#comparativa"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 font-body text-sm font-semibold text-white no-underline transition-colors hover:bg-white/10 sm:w-auto"
                  >
                    Comparar con lipoinyección
                  </a>
                </div>

                <div className="respuesta-clave mt-5 max-w-xl rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-sm md:p-5">
                  <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-[#8FE0D6]">
                    Respuesta rápida
                  </p>
                  <p className="mt-2 font-body text-sm leading-relaxed text-white/80 md:text-[15px]">
                    <strong className="text-white">La gluteoplastia con implantes</strong>{" "}
                    coloca implantes de silicona para dar volumen y proyección.{" "}
                    <strong className="text-white">La lipoinyección</strong> usa
                    grasa de tu propio cuerpo. No son el mismo procedimiento ni
                    tienen los mismos riesgos.
                  </p>
                </div>

                <p className="mt-4 max-w-lg font-body text-xs leading-relaxed text-white/65">
                  Toda cirugía requiere valoración presencial y exámenes
                  preoperatorios. La información de esta página es educativa y no
                  reemplaza una consulta médica.
                </p>

                <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-white/10 pt-5">
                  {[
                    `IPS habilitada · REPS ${clinicData.reps}`,
                    "3 quirófanos",
                    "Cirujanos SCCP",
                    "Trazabilidad del implante",
                  ].map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 font-body text-[11px] text-white/75"
                    >
                      <CheckIcon className="h-3.5 w-3.5 text-[#8FE0D6]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <aside className="hidden rounded-3xl border border-white/15 bg-white/[0.08] p-6 backdrop-blur-md lg:block">
                <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#8FE0D6]">
                  En tu valoración
                </p>
                <p className="mt-2 font-heading text-2xl font-bold leading-tight text-white">
                  La decisión no es solo el tamaño
                </p>
                <p className="mt-3 font-body text-sm leading-relaxed text-white/70">
                  Revisamos la cobertura de tus tejidos, la proporción con tu
                  cuerpo y el tipo de implante antes de definir el plan.
                </p>
                <ul className="mt-6 space-y-3.5">
                  {[
                    "Cobertura de tejidos y proporción corporal",
                    "Tipo de implante y trazabilidad",
                    "Plan de recuperación y controles",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2FA79C]/20 text-[#8FE0D6]">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-body text-sm leading-relaxed text-white/80">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href={WA_DUDAS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-body text-sm font-bold text-[#0F4A44] no-underline transition-colors hover:bg-[#EAF5F3]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Hablar con el equipo
                </a>
                <p className="mt-3 text-center font-body text-[10px] text-white/70">
                  Valoración presencial obligatoria
                </p>
              </aside>
            </div>
          </Container>
        </section>

        {/* COMPARATIVA */}
        <Section id="comparativa" className="bg-white">
          <SectionHeader
            label="Implantes o grasa"
            title="Dos formas de aumentar los glúteos, dos perfiles de riesgo"
            intro="La SCCP describe el aumento de glúteos con lipoinyección o con implantes. La ISAPS explica que los implantes pueden ser preferibles cuando hay poca grasa o se busca una proyección central más predecible. La elección no se hace por moda: se hace por anatomía."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-[#2FA79C]/20 bg-[#F5FBFA] p-6 md:p-8">
              <span className="inline-flex rounded-full bg-[#2FA79C]/10 px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.16em] text-[#1B6E66]">
                Opción con implantes
              </span>
              <h3 className="mt-4 font-heading text-2xl font-bold text-[#0F4A44]">
                Gluteoplastia con implantes
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-[#223231]/80">
                Se coloca un implante de silicona en un bolsillo quirúrgico para
                aumentar el volumen y la proyección central. No retira grasa de
                otras zonas.
              </p>
              <ul className="mt-5 space-y-2.5">
                {[
                  "Útil cuando hay poca grasa disponible.",
                  "Proyección más predecible, según la cobertura de tejidos.",
                  "Puede requerir revisión o recambio en el futuro.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 font-body text-sm text-[#223231]/75"
                  >
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#1B6E66]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#0F4A44]/10 bg-[#FBFBF9] p-6 md:p-8">
              <span className="inline-flex rounded-full bg-[#0F4A44]/5 px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.16em] text-[#0F4A44]">
                Opción con grasa
              </span>
              <h3 className="mt-4 font-heading text-2xl font-bold text-[#0F4A44]">
                Lipoinyección glútea
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-[#223231]/80">
                Se extrae grasa de zonas donantes, se purifica y se injerta en el
                plano subcutáneo de los glúteos. Puede moldear también el abdomen
                o los flancos.
              </p>
              <ul className="mt-5 space-y-2.5">
                {[
                  "Requiere grasa suficiente para transferir.",
                  "Parte de la grasa puede reabsorberse.",
                  "La grasa debe ir solo al plano subcutáneo.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 font-body text-sm text-[#223231]/75"
                  >
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4A44]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/aumento-de-gluteos-cali"
                className="mt-5 inline-flex items-center gap-1 font-body text-xs font-semibold text-[#1B6E66] no-underline hover:text-[#0F4A44]"
              >
                Ver guía de lipoinyección glútea →
              </Link>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-[#0F4A44]/10">
            <div className="hidden grid-cols-[1.05fr_1fr_1fr] bg-[#0F4A44] px-6 py-4 md:grid">
              <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-white/75">
                Criterio
              </p>
              <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-[#8FE0D6]">
                Implantes
              </p>
              <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-white/80">
                Lipoinyección
              </p>
            </div>
            {comparisonRows.map((row) => (
              <div
                key={row.label}
                className="grid gap-3 border-t border-[#0F4A44]/10 bg-white p-5 first:border-t-0 md:grid-cols-[1.05fr_1fr_1fr] md:gap-5 md:px-6 md:py-5"
              >
                <p className="font-body text-sm font-bold text-[#0F4A44]">
                  {row.label}
                </p>
                <div className="rounded-xl bg-[#F3FAF8] p-3 md:bg-transparent md:p-0">
                  <p className="font-body text-[9px] font-bold uppercase tracking-[0.14em] text-[#1B6E66] md:hidden">
                    Implantes
                  </p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-[#223231]/75 md:mt-0">
                    {row.implants}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FBFBF9] p-3 md:bg-transparent md:p-0">
                  <p className="font-body text-[9px] font-bold uppercase tracking-[0.14em] text-[#0F4A44]/75 md:hidden">
                    Lipoinyección
                  </p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-[#223231]/75 md:mt-0">
                    {row.fat}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 max-w-3xl font-body text-xs leading-relaxed text-[#223231]/70">
            Fuentes: SCCP, «Aumento de glúteos»; ISAPS, «Buttock Augmentation with
            Gluteal Implants». La comparación es educativa y no define tu
            indicación.
          </p>
        </Section>

        <CtaBand
          eyebrow="La anatomía decide"
          title="¿Tienes grasa suficiente o necesitas evaluar implantes?"
          text="En la valoración revisamos tu grasa disponible, la cobertura de tus tejidos y tus objetivos. Si los implantes no son la mejor opción, te lo diremos."
          message="Hola, quiero agendar una valoración para saber si soy candidata o candidato a aumento de glúteos con implantes."
          secondaryHref="/como-saber-si-una-clinica-de-cirugia-plastica-es-segura"
          secondaryLabel="Antes de decidir, verifica tu clínica →"
        />

        {/* PROCESO */}
        <Section id="proceso" className="bg-[#FBFBF9]">
          <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
            <div>
              <SectionHeader
                label="Cómo se realiza"
                title="De la valoración al seguimiento"
                intro="La gluteoplastia con implantes es una cirugía de planeación. El tamaño del implante debe respetar la cobertura de tus tejidos, no solo tu preferencia estética."
              />

              <ol className="relative ml-3 border-l border-[#2FA79C]/25">
                {procedureSteps.map((step) => (
                  <li key={step.number} className="relative pb-8 pl-7 last:pb-0 md:pl-9">
                    <span
                      className="absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#0F4A44] font-body text-[11px] font-bold text-white ring-4 ring-[#FBFBF9]"
                      aria-hidden="true"
                    >
                      {step.number}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#0F4A44] md:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 font-body text-sm leading-relaxed text-[#223231]/75">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-8 rounded-2xl border border-[#C9A27A]/30 bg-[#FDF9F4] p-5 md:p-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C9A27A]/20 text-[#7A5430]">
                    <AlertIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A5430]">
                      No confundas los planos
                    </p>
                    <p className="mt-1 font-heading text-lg font-bold text-[#0F4A44]">
                      Implante dentro del músculo ≠ grasa dentro del músculo
                    </p>
                  </div>
                </div>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#223231]/75">
                  En la gluteoplastia, el implante puede alojarse en un bolsillo
                  intramuscular o subfascial. Eso es distinto de inyectar grasa
                  dentro del músculo, práctica que las sociedades internacionales
                  asocian con embolia grasa en la transferencia de grasa. Son dos
                  procedimientos con técnicas y riesgos diferentes.
                </p>
              </div>
            </div>

            <aside className="h-fit rounded-3xl bg-[#0F4A44] p-6 text-white md:p-8 lg:sticky lg:top-24">
              <span className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#8FE0D6]">
                Estándar de seguridad
              </span>
              <h3 className="mt-3 font-heading text-2xl font-bold leading-tight">
                Lo que debes exigir en cualquier clínica
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-white/70">
                Un implante no reemplaza una buena valoración. Estos puntos son
                parte de un plan seguro:
              </p>
              <ul className="mt-6 space-y-4">
                {[
                  {
                    title: "Cirujano y sede habilitada",
                    text: "Cirujano plástico con especialidad en ReTHUS e IPS habilitada con quirófano y anestesiólogo.",
                  },
                  {
                    title: "Implante con trazabilidad",
                    text: "Marca, referencia, lote, serial y registro sanitario INVIMA vigente.",
                  },
                  {
                    title: "Tamaño según tus tejidos",
                    text: "Un implante demasiado grande para la cobertura aumenta tensión, dehiscencia y otros riesgos.",
                  },
                  {
                    title: "Plan de complicaciones",
                    text: "Cuidado de herida, drenajes, controles y disponibilidad para manejar una urgencia.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2FA79C]/20 text-[#8FE0D6]">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="font-body text-sm font-bold text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 font-body text-xs leading-relaxed text-white/65">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <a
                href={WA_IMPLANTE}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-body text-sm font-bold text-[#0F4A44] no-underline transition-colors hover:bg-[#EAF5F3]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Preguntar por los implantes
              </a>

              <p className="mt-4 font-body text-[10px] leading-relaxed text-white/70">
                Fuentes: ISAPS, guía de implantes glúteos; ASPS, riesgos de
                cirugía de glúteos; SCCP.
              </p>
            </aside>
          </div>
        </Section>

        <CtaBand
          tone="dark"
          eyebrow="Seguridad antes que tamaño"
          title="Un implante grande no es sinónimo de mejor resultado"
          text="La selección debe respetar la cobertura de tus tejidos. Si el tamaño que deseas no es seguro, el cirujano te explicará por qué y qué alternativa existe."
          message="Hola, quiero una valoración para gluteoplastia con implantes y hablar del tamaño del implante."
          secondaryHref="/equipo"
          secondaryLabel="Conoce al equipo médico →"
        />

        {/* CANDIDATOS */}
        <Section id="candidatos" className="bg-white">
          <SectionHeader
            label="Candidatos"
            title="¿Eres candidata o candidato a la gluteoplastia?"
            intro="La ISAPS describe el perfil de pacientes que pueden beneficiarse de los implantes glúteos. La confirmación siempre requiere valoración presencial y revisión de tu historia clínica."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-[#2FA79C]/20 bg-[#F5FBFA] p-6 md:p-8">
              <span className="inline-flex rounded-full bg-[#2FA79C]/10 px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.16em] text-[#1B6E66]">
                Puede ser para ti si…
              </span>
              <ul className="mt-5 space-y-3.5">
                {candidateYes.map((item) => (
                  <li key={item} className="flex gap-3 font-body text-sm leading-relaxed text-[#223231]/80">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2FA79C]/15 text-[#1B6E66]">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#C9A27A]/30 bg-[#FDF9F4] p-6 md:p-8">
              <span className="inline-flex rounded-full bg-[#C9A27A]/15 px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A5430]">
                Requiere otra evaluación si…
              </span>
              <ul className="mt-5 space-y-3.5">
                {candidateReview.map((item) => (
                  <li key={item} className="flex gap-3 font-body text-sm leading-relaxed text-[#223231]/80">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C9A27A]/20 text-[#7A5430]">
                      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-5 max-w-3xl font-body text-xs leading-relaxed text-[#223231]/70">
            La ISAPS aclara que los implantes no eliminan piel flácida ni corrigen
            por sí solos un descenso importante de los glúteos. Si ese es tu caso,
            el cirujano puede valorar un lifting o un plan combinado.
          </p>
        </Section>

        <CtaInline
          title="Tu cobertura de tejidos importa"
          text="No todos los tamaños son seguros para todos los cuerpos."
          message="Hola, quiero saber si mi anatomía es adecuada para un aumento de glúteos con implantes."
        />

        {/* CUIDADOS */}
        <Section id="cuidados" className="bg-[#FBFBF9]">
          <SectionHeader
            label="Cuidados recomendados"
            title="La recuperación protege la herida y la posición del implante"
            intro="Después de la gluteoplastia se usa faja y se limita la presión directa sobre los glúteos. La SCCP recomienda la faja especial; la ISAPS insiste en dormir boca abajo o de lado y modificar la sedestación. Tu cirujano ajusta los tiempos."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {carePhases.map((phase, index) => (
              <div
                key={phase.period}
                className="rounded-3xl border border-[#0F4A44]/10 bg-white p-6 shadow-sm md:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-[#1B6E66]">
                      {phase.period}
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-bold text-[#0F4A44]">
                      {phase.title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#2FA79C]/10 px-2.5 py-1 font-body text-[10px] font-bold uppercase tracking-[0.12em] text-[#1B6E66]">
                    Fase 0{index + 1}
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {phase.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 font-body text-sm leading-relaxed text-[#223231]/75"
                    >
                      <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B6E66]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-3xl border border-[#2FA79C]/20 bg-[#F5FBFA] p-6 md:p-8">
              <h3 className="font-heading text-xl font-bold text-[#0F4A44]">
                Kit de cuidados para tener listo
              </h3>
              <p className="mt-2 font-body text-sm text-[#223231]/70">
                Prepara estos elementos antes de la cirugía para no improvisar
                durante la recuperación.
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {careKit.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 font-body text-sm text-[#223231]/75"
                  >
                    <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B6E66]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#B4543A]/20 bg-[#FDF7F5] p-6 md:p-8">
              <div className="flex items-center gap-2 text-[#B4543A]">
                <AlertIcon className="h-5 w-5" />
                <h3 className="font-heading text-xl font-bold">
                  Evita durante la recuperación
                </h3>
              </div>
              <ul className="mt-5 space-y-2.5">
                {careAvoid.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 font-body text-sm text-[#223231]/75"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B4543A]/60" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-5 max-w-3xl font-body text-xs leading-relaxed text-[#223231]/70">
            Recomendaciones de la SCCP para aumento de glúteos con implantes:{" "}
            <a
              href={SCCP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1B6E66] underline decoration-[#1B6E66]/30 underline-offset-2 hover:text-[#0F4A44]"
            >
              consultar la fuente
            </a>
            . Los plazos exactos los define tu cirujano según tu evolución.
          </p>
        </Section>

        <CtaBand
          tone="dark"
          eyebrow="No improvises tu recuperación"
          title="Recibe la guía de cuidados y agenda tus controles"
          text="Te enviamos por WhatsApp las indicaciones generales para que llegues preparada o preparado a tu valoración. Tu cirujano ajustará el plan a tu procedimiento."
          message="Hola, quiero recibir la guía de cuidados de gluteoplastia con implantes y agendar mi valoración."
        />

        {/* RIESGOS */}
        <Section id="riesgos" className="bg-white">
          <SectionHeader
            label="Riesgos y señales de alarma"
            title="Una decisión informada también mira los riesgos"
            intro="Los implantes glúteos tienen riesgos propios. La ISAPS y la ASPS describen complicaciones como seroma, infección, dehiscencia, contractura, desplazamiento y necesidad de revisión. Conocerlas es parte de decidir."
          />

          <div className="rounded-3xl border border-[#B4543A]/25 bg-[#FDF7F5] p-6 md:p-8">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B4543A]/10 text-[#B4543A]">
                <AlertIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-[#B4543A]">
                  Urgencia médica
                </p>
                <h3 className="mt-1 font-heading text-2xl font-bold text-[#0F4A44]">
                  Señales que no debes esperar al control
                </h3>
              </div>
            </div>
            <ul className="mt-5 grid gap-2.5 md:grid-cols-2">
              {redFlags.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 font-body text-sm leading-relaxed text-[#223231]/80"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B4543A]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 font-body text-sm leading-relaxed text-[#223231]/70">
              Si presentas dificultad para respirar, dolor torácico o confusión,
              llama al <strong>123</strong> o acude de inmediato al servicio de
              urgencias más cercano. No esperes a que te respondan por WhatsApp.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {riskItems.map((risk) => (
              <div
                key={risk.title}
                className="rounded-2xl border border-[#0F4A44]/10 bg-[#FBFBF9] p-5"
              >
                <h3 className="font-heading text-lg font-bold text-[#0F4A44]">
                  {risk.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-[#223231]/70">
                  {risk.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 max-w-3xl font-body text-xs leading-relaxed text-[#223231]/70">
            Fuentes: ISAPS, «Buttock Augmentation with Gluteal Implants»; ASPS,
            «Buttock Enhancement: risks and safety». La información no reemplaza
            la explicación de riesgos de tu cirujano.
          </p>
        </Section>

        <CtaInline
          title="¿Quieres entender cómo se manejan los riesgos?"
          text="Tu cirujano debe explicarte el plan de seguridad y las señales de alarma."
          message="Hola, quiero hablar sobre los riesgos y el plan de seguridad de la gluteoplastia con implantes."
        />

        {/* TRAZABILIDAD */}
        <Section id="implantes" className="bg-[#FBFBF9]">
          <SectionHeader
            label="Trazabilidad"
            title="Pregunta por el implante, no solo por el tamaño"
            intro="Un implante es un dispositivo médico. Antes de operarte debes saber qué te van a poner, quién lo fabrica, qué registro sanitario tiene y cómo se documenta en tu historia clínica."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {traceabilityItems.map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#0F4A44]/10 bg-white p-5 md:p-6"
              >
                <span className="font-heading text-sm font-bold text-[#1B6E66]">
                  0{index + 1}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#0F4A44]">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-body text-sm leading-relaxed text-[#223231]/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-[#0F4A44]/10 bg-white p-5 md:flex md:items-center md:justify-between md:gap-6 md:p-6">
            <div>
              <p className="font-heading text-lg font-bold text-[#0F4A44]">
                Verifica el registro sanitario en INVIMA
              </p>
              <p className="mt-1 font-body text-sm leading-relaxed text-[#223231]/70">
                La consulta es pública. Si el implante no tiene registro vigente o
                no puedes ver la etiqueta, no avances.
              </p>
            </div>
            <a
              href={INVIMA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-[#0F4A44] px-5 py-3 font-body text-sm font-bold text-white no-underline transition-colors hover:bg-[#17675E] md:mt-0"
            >
              Consultar INVIMA ↗
            </a>
          </div>

          <p className="mt-5 max-w-3xl font-body text-xs leading-relaxed text-[#223231]/70">
            La trazabilidad no es un trámite: es la forma de saber qué dispositivo
            quedó en tu cuerpo y de facilitar una revisión o un recambio si algún
            día lo necesitas.
          </p>
        </Section>

        {/* CLINICA */}
        <Section id="clinica" className="bg-white">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="relative overflow-hidden rounded-3xl bg-[#0F4A44] shadow-xl">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/19.webp"
                  alt="Quirófano habilitado de Tiffany Esthetic Group IPS en Cali"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F4A44]/80 via-[#0F4A44]/10 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-[#8FE0D6]">
                  Instalaciones
                </p>
                <p className="mt-1 font-heading text-xl font-bold text-white">
                  Quirófano habilitado en Cali
                </p>
                <p className="mt-1 font-body text-xs text-white/70">
                  3 salas de cirugía, recuperación, esterilización y farmacia.
                </p>
              </div>
            </div>

            <div>
              <SectionHeader
                label="Por qué Tiffany"
                title="Una IPS habilitada, no un lugar que solo parece clínica"
                intro="La seguridad no se improvisa. Estos son los datos que puedes verificar antes de confiar tu cirugía a un equipo."
              />

              <div className="grid gap-3 sm:grid-cols-2">
                {trustPoints.map((point) => (
                  <div
                    key={point.title}
                    className="rounded-2xl border border-[#0F4A44]/10 bg-[#FBFBF9] p-5"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2FA79C]/10 text-[#1B6E66]">
                      <CheckIcon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-3 font-heading text-base font-bold text-[#0F4A44]">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 font-body text-xs leading-relaxed text-[#223231]/70">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                <a
                  href={REPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs font-semibold text-[#1B6E66] no-underline hover:text-[#0F4A44]"
                >
                  Verificar en REPS ↗
                </a>
                <a
                  href={RETHUS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs font-semibold text-[#1B6E66] no-underline hover:text-[#0F4A44]"
                >
                  Verificar en ReTHUS ↗
                </a>
                <Link
                  href="/como-saber-si-una-clinica-de-cirugia-plastica-es-segura"
                  className="font-body text-xs font-semibold text-[#1B6E66] no-underline hover:text-[#0F4A44]"
                >
                  Guía para verificar una clínica →
                </Link>
              </div>
            </div>
          </div>
        </Section>

        <CtaBand
          eyebrow="Tu siguiente paso"
          title="Agenda una valoración con un cirujano plástico"
          text="Revisamos tu anatomía, la cobertura de tejidos y tus objetivos. Si el implante no es la mejor opción, te lo diremos."
          message="Hola, quiero agendar mi valoración médica para aumento de glúteos con implantes en Tiffany Esthetic Group."
          secondaryHref="/instalaciones"
          secondaryLabel="Conoce nuestras instalaciones →"
        />

        {/* FAQ */}
        <Section id="faq" className="bg-[#FBFBF9]">
          <SectionHeader
            label="Preguntas frecuentes"
            title="Dudas reales antes de decidir"
            intro="Respuestas directas sobre la gluteoplastia con implantes, sus diferencias con la lipoinyección y los cuidados."
            centered
          />

          <div className="mx-auto max-w-3xl divide-y divide-[#0F4A44]/10 rounded-3xl border border-[#0F4A44]/10 bg-white px-5 md:px-8">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-heading text-base font-semibold text-[#0F4A44] md:text-lg">
                  <span>{faq.q}</span>
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2FA79C]/10 text-[#1B6E66] transition-transform duration-200 group-open:rotate-180">
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 pr-8 font-body text-sm leading-relaxed text-[#223231]/75">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="font-body text-sm text-[#223231]/70">
              ¿Tu pregunta no está aquí? Escríbenos y la resolvemos antes de tu
              valoración.
            </p>
            <a
              href={WA_DUDAS}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0F4A44] px-6 py-3 font-body text-sm font-bold text-white no-underline transition-colors hover:bg-[#17675E]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Hacer mi pregunta
            </a>
          </div>
        </Section>

        <CtaBand
          tone="dark"
          eyebrow="Habla con el equipo"
          title="Resuelve tus dudas antes de pagar una reserva"
          text="No necesitas decidir hoy. Una conversación informada con el equipo médico es el mejor punto de partida."
          message="Hola, quiero información y agendar una valoración para gluteoplastia con implantes."
          secondaryHref="/preguntas-frecuentes"
          secondaryLabel="Ver más preguntas frecuentes →"
        />

        {/* FUENTES */}
        <Section id="fuentes" className="bg-white">
          <SectionHeader
            label="Transparencia"
            title="Fuentes oficiales de esta guía"
            intro="Las afirmaciones sobre técnica, seguridad, cuidados y trazabilidad se apoyan en sociedades científicas, autoridades sanitarias y normativa colombiana."
          />

          <div className="grid gap-3 md:grid-cols-2">
            {officialSources.map((source, index) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-4 rounded-2xl border border-[#0F4A44]/10 bg-[#FBFBF9] p-5 no-underline transition-colors hover:border-[#2FA79C]/30 hover:bg-[#F5FBFA]"
              >
                <span className="font-heading text-sm font-bold text-[#1B6E66]">
                  0{index + 1}
                </span>
                <span>
                  <span className="block font-body text-[10px] font-bold uppercase tracking-[0.14em] text-[#223231]/70">
                    {source.entity}
                  </span>
                  <span className="mt-1 block font-heading text-base font-bold leading-snug text-[#0F4A44] group-hover:text-[#1B6E66]">
                    {source.label}
                  </span>
                  <span className="mt-1 block font-body text-xs leading-relaxed text-[#223231]/70">
                    {source.note}
                  </span>
                  <span className="mt-2 inline-block font-body text-[11px] font-semibold text-[#1B6E66]">
                    Consultar fuente ↗
                  </span>
                </span>
              </a>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-[#0F4A44]/10 bg-[#FBFBF9] p-5 md:p-6">
            <p className="font-body text-xs leading-relaxed text-[#223231]/70">
              <strong className="text-[#0F4A44]">Aviso importante:</strong> esta
              página tiene fines educativos y no reemplaza una valoración médica
              presencial. La indicación, el tipo de implante y el plan de cuidados
              se determinan después de revisar tu historia clínica y tus exámenes.
              Los resultados varían en cada persona y no se garantizan.
            </p>
            <p className="mt-3 font-body text-[11px] text-[#223231]/70">
              Última revisión editorial: 2 de diciembre de 2026 · Tiffany Esthetic
              Group IPS SAS · REPS 7600113199-01 · Cali, Valle del Cauca.
            </p>
          </div>
        </Section>

        {/* CTA FINAL */}
        <section className="relative overflow-hidden bg-[#0F4A44] py-16 md:py-24">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            aria-hidden="true"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, #ffffff 0, transparent 40%), radial-gradient(circle at 80% 80%, #7FD8CF 0, transparent 35%)",
            }}
          />
          <Container>
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <span className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#8FE0D6]">
                  Valoración médica en Cali
                </span>
                <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-white text-balance md:text-5xl">
                  Tu gluteoplastia empieza con una conversación honesta
                </h2>
                <p className="mt-4 max-w-xl font-body leading-relaxed text-white/75">
                  Cuéntanos qué buscas. Revisamos si los implantes son una opción
                  segura para tu anatomía y te explicamos el plan, los tiempos y
                  los cuidados.
                </p>

                <div className="mt-6 grid max-w-lg gap-2.5 sm:grid-cols-3">
                  {[
                    "Escribes por WhatsApp",
                    "Agendas tu valoración",
                    "Recibes tu plan médico",
                  ].map((step, index) => (
                    <div
                      key={step}
                      className="rounded-xl border border-white/15 bg-white/[0.06] p-3"
                    >
                      <span className="font-body text-[10px] font-bold text-[#8FE0D6]">
                        0{index + 1}
                      </span>
                      <p className="mt-1 font-body text-xs leading-snug text-white/75">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={WA_VALORACION}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-body text-sm font-bold text-[#0F4A44] no-underline transition-colors hover:bg-[#EAF5F3] sm:w-auto"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Agendar por WhatsApp
                  </a>
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 font-body text-sm font-semibold text-white no-underline transition-colors hover:bg-white/10 sm:w-auto"
                  >
                    Llamar ahora
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-sm md:p-8">
                <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-[#8FE0D6]">
                  Clínica Tiffany
                </p>
                <p className="mt-2 font-heading text-2xl font-bold text-white">
                  Tiffany Esthetic Group IPS SAS
                </p>
                <div className="mt-5 space-y-4">
                  <div>
                    <p className="font-body text-[10px] uppercase tracking-[0.14em] text-white/65">
                      Teléfono y WhatsApp
                    </p>
                    <a
                      href={`tel:${PHONE_TEL}`}
                      className="mt-1 block font-body text-sm font-semibold text-white no-underline hover:text-[#8FE0D6]"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </div>
                  <div>
                    <p className="font-body text-[10px] uppercase tracking-[0.14em] text-white/65">
                      Dirección
                    </p>
                    <a
                      href={clinicData.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block font-body text-sm leading-relaxed text-white/80 no-underline hover:text-[#8FE0D6]"
                    >
                      {clinicData.streetAddress}, {clinicData.city}
                    </a>
                  </div>
                  <div>
                    <p className="font-body text-[10px] uppercase tracking-[0.14em] text-white/65">
                      Horario
                    </p>
                    <p className="mt-1 font-body text-sm leading-relaxed text-white/80">
                      Lunes a viernes, 8:00 a. m. – 5:00 p. m.
                      <br />
                      Sábado, 8:00 a. m. – 12:00 m.
                    </p>
                  </div>
                </div>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-body text-[10px] leading-relaxed text-white/70">
                    Valoración presencial previa. No se realizan cirugías sin
                    exámenes preoperatorios ni consentimiento informado.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </article>

      <div className="border-t border-[#0F4A44]/10 bg-[#FBFBF9] py-6">
        <Container>
          <p className="text-center font-body text-[11px] leading-relaxed text-[#223231]/70">
            Tiffany Esthetic Group IPS es una institución prestadora de servicios
            de salud registrada y habilitada ante las autoridades sanitarias de
            Colombia. Los resultados de los procedimientos quirúrgicos estéticos
            pueden variar según las condiciones anatómicas, genéticas y los
            hábitos de vida de cada paciente. La información contenida en este
            sitio web es estrictamente educativa y no sustituye una consulta
            médica formal.
          </p>
        </Container>
      </div>
    </>
  );
}
