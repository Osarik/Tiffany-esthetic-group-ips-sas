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
  LAST_REVIEWED,
  officialSources,
  procedureSteps,
  redFlags,
  REPS_URL,
  RETHUS_URL,
  riskItems,
  SCCP_URL,
  trustPoints,
} from "@/data/aumento-gluteos";

const SITE_URL = "https://www.clinicatiffany.com";
const PATH = "/aumento-de-gluteos-cali";
const PAGE_URL = `${SITE_URL}${PATH}`;
const PHONE_DISPLAY = "+57 320 270 3522";
const PHONE_TEL = "+573202703522";

function whatsapp(message: string) {
  return `https://wa.me/${clinicData.whatsapp}?text=${encodeURIComponent(message)}`;
}

const WA_VALORACION = whatsapp(
  "Hola, quiero agendar mi valoración para aumento de glúteos con lipoinyección."
);
const WA_DUDAS = whatsapp(
  "Hola, tengo una duda sobre el aumento de glúteos con lipoinyección."
);

export const metadata: Metadata = buildMetadata({
  title: "Aumento de Glúteos en Cali | Lipoinyección Glútea",
  description:
    "Aumento de glúteos en Cali con lipoinyección de grasa propia, sin implantes. Valoración médica en IPS habilitada, cirujanos SCCP y seguimiento.",
  path: PATH,
  type: "article",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Aumento de glúteos en Cali con lipoinyección glútea",
      description:
        "Guía sobre el aumento de glúteos con lipoinyección de grasa autóloga en Cali: diferencias con la lipoescultura, técnica, cuidados, riesgos y fuentes oficiales.",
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
        url: `${SITE_URL}/images/carrousel_source/lipoescultura.webp`,
        width: 1080,
        height: 1350,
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
      name: "Aumento de glúteos con lipoinyección glútea",
      alternateName: [
        "Lipoinyección glútea",
        "Transferencia de grasa autóloga a los glúteos",
        "Gluteoplastia con grasa autóloga",
        "Brazilian Butt Lift (BBL)",
      ],
      description:
        "Procedimiento quirúrgico que extrae grasa de zonas donantes, la purifica y la injerta en los glúteos para mejorar su volumen y proyección.",
      bodyLocation: {
        "@type": "AnatomicalStructure",
        name: "Región glútea",
      },
      procedureType: "Surgical",
      howPerformed:
        "Se realiza bajo anestesia. Se aspira grasa de zonas donantes, se procesa para obtener tejido adiposo viable y se injerta en el plano subcutáneo de los glúteos, por encima de la fascia glútea.",
      preparation:
        "Valoración médica presencial, historia clínica, exámenes preoperatorios, valoración de anestesia, suspensión del tabaco y ayuno indicado.",
      followup:
        "Uso de faja de compresión, evitar presión sobre los glúteos, dormir boca abajo la primera semana, controles médicos y retorno gradual a la actividad según autorización.",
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
          name: "Aumento de glúteos en Cali",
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

export default function AumentoDeGluteosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#0F4A44] pb-16 pt-28 md:pb-24 md:pt-36">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            aria-hidden="true"
            style={{
              backgroundImage:
                "radial-gradient(circle at 15% 20%, #ffffff 0, transparent 42%), radial-gradient(circle at 85% 75%, #7FD8CF 0, transparent 38%)",
            }}
          />
          <div
            className="pointer-events-none absolute -left-28 top-24 h-72 w-72 rounded-full bg-[#2FA79C]/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#7FD8CF]/10 blur-3xl"
            aria-hidden="true"
          />

          <Container>
            <div className="relative grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
              <div>
                <nav
                  aria-label="Ruta de navegación"
                  className="mb-6 font-body text-xs text-white/70"
                >
                  <Link href="/" className="text-white/60 no-underline hover:text-white">
                    Inicio
                  </Link>
                  <span className="mx-2">/</span>
                  <Link
                    href="/servicios"
                    className="text-white/60 no-underline hover:text-white"
                  >
                    Servicios
                  </Link>
                  <span className="mx-2">/</span>
                  <span className="text-white/80" aria-current="page">
                    Aumento de glúteos
                  </span>
                </nav>

                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7FD8CF]" aria-hidden="true" />
                  Cirugía corporal · Cali
                </span>

                <h1 className="mt-5 max-w-2xl font-heading text-4xl font-bold leading-[1.08] text-white text-balance md:text-5xl lg:text-6xl">
                  Aumento de glúteos en Cali{" "}
                  <span className="text-[#8FE0D6]">con lipoinyección</span>
                </h1>

                <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-white/80 md:text-lg">
                  Mejora la forma y la proyección de tus glúteos con grasa de tu
                  propio cuerpo. Sin implantes, en una IPS habilitada y con
                  cirujanos plásticos miembros de la SCCP.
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
                    href="#diferencia"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 font-body text-sm font-semibold text-white no-underline transition-colors hover:bg-white/10 sm:w-auto"
                  >
                    Ver diferencias
                  </a>
                </div>

                <div className="respuesta-clave mt-5 max-w-xl rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-sm md:p-5">
                  <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-[#8FE0D6]">
                    Respuesta rápida
                  </p>
                  <p className="mt-2 font-body text-sm leading-relaxed text-white/80 md:text-[15px]">
                    <strong className="text-white">La lipoinyección glútea</strong>{" "}
                    transfiere grasa autóloga a los glúteos.{" "}
                    <strong className="text-white">La lipoescultura</strong> es un
                    plan más amplio de contorno corporal que puede incluir esa
                    transferencia. <span className="text-white">No son sinónimos.</span>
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
                    "Seguimiento postoperatorio",
                  ].map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 font-body text-[11px] text-white/60"
                    >
                      <CheckIcon className="h-3.5 w-3.5 text-[#8FE0D6]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-md lg:max-w-[460px]">
                <div
                  className="absolute -inset-4 rounded-[2.5rem] bg-[#2FA79C]/10 blur-2xl"
                  aria-hidden="true"
                />
                <figure className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white shadow-2xl shadow-black/25">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src="/images/carrousel_source/lipoescultura.webp"
                      alt="Ilustración de contorno corporal y glúteos de Tiffany Esthetic Group IPS"
                      fill
                      priority
                      sizes="(max-width: 1024px) 90vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="sr-only">
                    Imagen ilustrativa de contorno corporal. Los resultados varían
                    en cada persona.
                  </figcaption>
                </figure>
                <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 font-body text-[11px] font-bold text-[#0F4A44] shadow-lg">
                  Sin implantes
                </div>
                <div className="absolute right-4 top-4 rounded-full border border-white/30 bg-[#0F4A44]/80 px-3.5 py-1.5 font-body text-[11px] font-semibold text-white backdrop-blur-sm">
                  Cali, Colombia
                </div>
                <p className="mt-3 text-center font-body text-[10px] leading-relaxed text-white/65">
                  Imagen ilustrativa. Los resultados dependen de cada persona y no
                  están garantizados.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* DIFERENCIA */}
        <Section id="diferencia" className="bg-white">
          <SectionHeader
            label="Lo que debes entender primero"
            title="Lipoinyección glútea no es lo mismo que lipoescultura"
            intro="En publicidad ambas palabras se usan como si fueran equivalentes, pero describen cosas distintas. Entenderlo te ayuda a comparar propuestas y a hacer mejores preguntas en tu valoración."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-[#2FA79C]/20 bg-[#F5FBFA] p-6 md:p-8">
              <span className="inline-flex rounded-full bg-[#2FA79C]/10 px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.16em] text-[#1B6E66]">
                Técnica específica
              </span>
              <h3 className="mt-4 font-heading text-2xl font-bold text-[#0F4A44]">
                Lipoinyección glútea
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-[#223231]/80">
                Es el paso de injertar grasa en los glúteos. Su objetivo es
                aumentar volumen y proyección. Se usa grasa de tus propias zonas
                donantes, no implantes ni rellenos.
              </p>
              <ul className="mt-5 space-y-2.5">
                {[
                  "Zona receptora: glúteos.",
                  "Requiere grasa disponible para transferir.",
                  "Puede formar parte de una lipoescultura.",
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
                Plan de contorno
              </span>
              <h3 className="mt-4 font-heading text-2xl font-bold text-[#0F4A44]">
                Lipoescultura
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-[#223231]/80">
                Es un concepto más amplio: combina liposucción para retirar grasa
                localizada y moldeamiento corporal. Puede incluir lipoinyección
                glútea, pero no se limita a los glúteos.
              </p>
              <ul className="mt-5 space-y-2.5">
                {[
                  "Puede abordar abdomen, flancos, espalda y glúteos.",
                  "Busca una silueta armónica, no solo volumen glúteo.",
                  "El plan se define según tu anatomía y objetivos.",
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
                href="/lipoescultura-lipoinyeccion-glutea-cali"
                className="mt-5 inline-flex items-center gap-1 font-body text-xs font-semibold text-[#1B6E66] no-underline hover:text-[#0F4A44]"
              >
                Ver guía de lipoescultura en Cali →
              </Link>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-[#0F4A44]/10">
            <div className="hidden grid-cols-[1.05fr_1fr_1fr] bg-[#0F4A44] px-6 py-4 md:grid">
              <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-white/70">
                Criterio
              </p>
              <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-[#8FE0D6]">
                Lipoinyección glútea
              </p>
              <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-white/80">
                Lipoescultura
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
                    Lipoinyección glútea
                  </p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-[#223231]/75 md:mt-0">
                    {row.injection}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FBFBF9] p-3 md:bg-transparent md:p-0">
                  <p className="font-body text-[9px] font-bold uppercase tracking-[0.14em] text-[#0F4A44]/75 md:hidden">
                    Lipoescultura
                  </p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-[#223231]/75 md:mt-0">
                    {row.liposculpture}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 max-w-3xl font-body text-xs leading-relaxed text-[#223231]/70">
            Base: la SCCP describe el aumento de glúteos con lipoinyección o
            implantes y explica que la lipoinyección requiere grasa suficiente en
            abdomen y caderas.{" "}
            <a
              href={SCCP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1B6E66] underline decoration-[#1B6E66]/30 underline-offset-2 hover:text-[#0F4A44]"
            >
              Consultar fuente oficial
            </a>
            .
          </p>

          <p className="mt-3 max-w-3xl font-body text-xs leading-relaxed text-[#223231]/70">
            ¿Tienes poca grasa disponible o prefieres evaluar implantes?{" "}
            <Link
              href="/aumento-de-gluteos-con-implantes-cali"
              className="font-semibold text-[#1B6E66] underline decoration-[#1B6E66]/30 underline-offset-2 hover:text-[#0F4A44]"
            >
              Conoce la gluteoplastia con implantes →
            </Link>
          </p>
        </Section>

        <CtaBand
          eyebrow="Decide con tu anatomía, no con una foto"
          title="Tu valoración define si la lipoinyección es para ti"
          text="Revisamos la grasa disponible, tu estado de salud y tus objetivos. Si no eres candidata o candidato, te explicamos las alternativas con claridad."
          message="Hola, quiero agendar mi valoración para aumento de glúteos y saber si soy candidata o candidato."
          secondaryHref="/como-saber-si-una-clinica-de-cirugia-plastica-es-segura"
          secondaryLabel="Antes de decidir, verifica tu clínica →"
        />

        {/* PROCESO */}
        <Section id="proceso" className="bg-[#FBFBF9]">
          <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
            <div>
              <SectionHeader
                label="Cómo se realiza"
                title="Del primer examen a la recuperación"
                intro="La lipoinyección glútea no es un procedimiento aislado: es una cirugía con valoración, exámenes, anestesia y seguimiento. Estos son los momentos principales."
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
            </div>

            <aside className="h-fit rounded-3xl bg-[#0F4A44] p-6 text-white md:p-8 lg:sticky lg:top-24">
              <span className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#8FE0D6]">
                Estándar de seguridad
              </span>
              <h3 className="mt-3 font-heading text-2xl font-bold leading-tight">
                Lo que debes exigir en cualquier clínica
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-white/70">
                La transferencia de grasa glútea es una cirugía de alto riesgo
                relativo. Las sociedades internacionales coinciden en estos
                puntos:
              </p>
              <ul className="mt-6 space-y-4">
                {[
                  {
                    title: "Solo plano subcutáneo",
                    text: "La grasa debe inyectarse por encima de la fascia glútea, nunca dentro del músculo.",
                  },
                  {
                    title: "Control ecográfico",
                    text: "Se recomienda verificar en tiempo real la punta de la cánula durante la inyección.",
                  },
                  {
                    title: "Cirujano y sede habilitada",
                    text: "No es un procedimiento de spa ni de consultorio: exige quirófano, anestesiólogo y recuperación.",
                  },
                  {
                    title: "Cánulas y técnica adecuadas",
                    text: "El grupo de trabajo ASERF recomienda cánulas de gran calibre y evitar dirigir la punta hacia el músculo.",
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

              <div className="mt-6 rounded-2xl border border-[#8FE0D6]/20 bg-[#2FA79C]/10 p-4">
                <p className="font-body text-xs leading-relaxed text-white/75">
                  Si una clínica no puede explicarte en qué plano inyecta la grasa
                  o no cuenta con anestesiólogo, es una señal para detenerte.
                </p>
              </div>

              <a
                href={WA_DUDAS}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-body text-sm font-bold text-[#0F4A44] no-underline transition-colors hover:bg-[#EAF5F3]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Preguntar por el protocolo
              </a>

              <p className="mt-4 font-body text-[10px] leading-relaxed text-white/65">
                Fuentes: declaración conjunta ASPS/ISAPS/The Aesthetic
                Society/ASERF (2022) e informe de la task force ASERF.
              </p>
            </aside>
          </div>
        </Section>

        <CtaBand
          tone="dark"
          eyebrow="Seguridad antes que volumen"
          title="Una valoración honesta también puede decir «todavía no»"
          text="Si tu salud, tus exámenes o tu anatomía no hacen segura la cirugía, te lo diremos. Nuestro trabajo no es venderte un procedimiento, sino ayudarte a decidir bien."
          message="Hola, quiero una valoración para aumento de glúteos con lipoinyección."
          secondaryHref="/equipo"
          secondaryLabel="Conoce al equipo médico →"
        />

        {/* CANDIDATOS */}
        <Section id="candidatos" className="bg-white">
          <SectionHeader
            label="Candidatos"
            title="¿El aumento de glúteos con grasa es para ti?"
            intro="No todas las personas son candidatas a la lipoinyección glútea. La respuesta se construye con tu historia clínica, tu anatomía y tus objetivos, no con una foto de referencia."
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
            La candidatura se confirma únicamente en una valoración médica
            presencial. Si no puedes someterte a esta cirugía, el cirujano te
            explicará las alternativas disponibles.
          </p>
        </Section>

        <CtaInline
          title="¿Tienes grasa suficiente para transferir?"
          text="En la valoración revisamos tus zonas donantes y tu anatomía."
          message="Hola, quiero saber si tengo grasa suficiente para un aumento de glúteos con lipoinyección."
        />

        {/* CUIDADOS */}
        <Section id="cuidados" className="bg-[#FBFBF9]">
          <SectionHeader
            label="Cuidados recomendados"
            title="La recuperación también es parte de la cirugía"
            intro="La SCCP recomienda usar faja, dormir boca abajo la primera semana, evitar superficies duras, suspender el ejercicio, evitar el sol y tomar los medicamentos a tiempo. Estas son las pautas generales; tu cirujano las ajusta a tu caso."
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
            Recomendaciones postoperatorias de la SCCP para lipoinyección glútea:{" "}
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
          message="Hola, quiero recibir la guía de cuidados de aumento de glúteos y agendar mi valoración."
        />

        {/* RIESGOS */}
        <Section id="riesgos" className="bg-white">
          <SectionHeader
            label="Riesgos y señales de alarma"
            title="Una decisión informada también mira los riesgos"
            intro="La lipoinyección glútea es una cirugía y, como tal, tiene complicaciones posibles. Conocerlas no es alarmarte: es darte herramientas para elegir y actuar a tiempo."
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
            Estas complicaciones se describen en la declaración conjunta de ASPS,
            ISAPS, The Aesthetic Society y ASERF, y en el informe de la task force
            ASERF. La valoración preoperatoria y el seguimiento permiten detectarlas
            y manejarlas a tiempo.
          </p>
        </Section>

        <CtaInline
          title="¿Quieres entender cómo se manejan los riesgos?"
          text="Tu cirujano debe explicarte el plan de seguridad y las señales de alarma."
          message="Hola, quiero hablar sobre los riesgos y el plan de seguridad del aumento de glúteos."
        />

        {/* CLINICA */}
        <Section id="clinica" className="bg-[#FBFBF9]">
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
                <p className="mt-1 font-body text-xs text-white/65">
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
                    className="rounded-2xl border border-[#0F4A44]/10 bg-white p-5"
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
          text="Revisamos tu caso, resolvemos tus dudas y te entregamos un plan realista. Si la lipoinyección no es lo que necesitas, te lo diremos."
          message="Hola, quiero agendar mi valoración médica para aumento de glúteos en Tiffany Esthetic Group."
          secondaryHref="/instalaciones"
          secondaryLabel="Conoce nuestras instalaciones →"
        />

        {/* FAQ */}
        <Section id="faq" className="bg-[#FBFBF9]">
          <SectionHeader
            label="Preguntas frecuentes"
            title="Dudas reales antes de decidir"
            intro="Respuestas directas a las preguntas que más recibimos sobre el aumento de glúteos con lipoinyección."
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
          message="Hola, quiero información y agendar una valoración para aumento de glúteos."
          secondaryHref="/preguntas-frecuentes"
          secondaryLabel="Ver más preguntas frecuentes →"
        />

        {/* FUENTES */}
        <Section id="fuentes" className="bg-white">
          <SectionHeader
            label="Transparencia"
            title="Fuentes oficiales de esta guía"
            intro="Las afirmaciones sobre técnica, seguridad y cuidados se apoyan en sociedades científicas, autoridades sanitarias y normativa colombiana. Puedes consultar cada fuente."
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
              presencial. La indicación, la técnica y el plan de cuidados se
              determinan después de revisar tu historia clínica y tus exámenes. Los
              resultados varían en cada persona y no se garantizan.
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
                  Tu aumento de glúteos empieza con una conversación honesta
                </h2>
                <p className="mt-4 max-w-xl font-body leading-relaxed text-white/75">
                  Cuéntanos qué buscas. Revisamos si la lipoinyección glútea es
                  una opción segura para ti y te explicamos el plan, los tiempos y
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
                  <p className="font-body text-[10px] leading-relaxed text-white/65">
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
