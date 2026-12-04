import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import AnimateInView, {
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/AnimateInView";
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
  zoneOptions,
} from "@/data/rejuvenecimiento-facial";

const SITE_URL = "https://www.clinicatiffany.com";
const PATH = "/rejuvenecimiento-facial-cali";
const PAGE_URL = `${SITE_URL}${PATH}`;
const PHONE_DISPLAY = "+57 320 270 3522";
const PHONE_TEL = "+573202703522";

function whatsapp(message: string) {
  return `https://wa.me/${clinicData.whatsapp}?text=${encodeURIComponent(message)}`;
}

const WA_VALORACION = whatsapp(
  "Hola, quiero agendar mi valoración para rejuvenecimiento facial en Cali."
);
const WA_DUDAS = whatsapp(
  "Hola, tengo una duda sobre rejuvenecimiento facial, lifting o blefaroplastia."
);

const techniqueList = [
  { name: "Lifting facial o ritidectomía", url: "/lifting-facial" },
  { name: "Ritidoplastia completa", url: "/ritidoplastia-completa" },
  { name: "Lifting de tercio medio", url: "/ritidoplastia-tercio-medio" },
  { name: "Lifting de tercio inferior", url: "/ritidoplastia-tercio-inferior" },
  { name: "Blefaroplastia", url: "/blefaroplastia" },
];

export const metadata: Metadata = buildMetadata({
  title: "Rejuvenecimiento Facial en Cali | Lifting y Ritidoplastia",
  description:
    "Rejuvenecimiento facial en Cali con lifting, ritidoplastia y blefaroplastia. Valoración médica en IPS habilitada, cirujanos SCCP y cuidados guiados.",
  path: PATH,
  type: "article",
  image: "/images/Herocara.webp",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Rejuvenecimiento facial en Cali: lifting, ritidoplastia y blefaroplastia",
      description:
        "Guía sobre rejuvenecimiento facial quirúrgico en Cali: qué lifting necesitas, diferencias con tratamientos no quirúrgicos, cuidados, riesgos y fuentes oficiales.",
      inLanguage: "es-CO",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${PAGE_URL}#procedure` },
      about: [
        { "@id": `${PAGE_URL}#procedure` },
        { "@id": `${SITE_URL}/#business` },
      ],
      audience: { "@type": "Patient" },
      spatialCoverage: {
        "@type": "City",
        name: "Cali",
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/Herocara.webp`,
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
      name: "Rejuvenecimiento facial quirúrgico con lifting",
      alternateName: [
        "Lifting facial",
        "Ritidoplastia",
        "Ritidectomía",
        "Facelift",
      ],
      description:
        "Conjunto de técnicas quirúrgicas que reposicionan los tejidos faciales, retiran el exceso de piel y mejoran el contorno del rostro y el cuello.",
      bodyLocation: [
        { "@type": "AnatomicalStructure", name: "Rostro" },
        { "@type": "AnatomicalStructure", name: "Cuello" },
      ],
      procedureType: "Surgical",
      howPerformed:
        "Se realiza bajo anestesia general o sedación. Según la zona, se combinan incisiones en la línea del cabello y pliegues alrededor de la oreja, reposicionamiento de tejidos profundos, resección de piel y cierre por planos. Puede incluir blefaroplastia.",
      preparation:
        "Valoración médica presencial, análisis facial, exámenes preoperatorios, valoración de anestesia, suspensión del tabaco y revisión de medicamentos que aumentan el sangrado.",
      followup:
        "Vendaje compresivo, drenajes, cabeza elevada, cuidado de puntos y cicatrices, protección solar, controles programados y retorno gradual a la actividad.",
      possibleComplication: riskItems.map((risk) => risk.description),
      performedBy: { "@id": `${SITE_URL}/#business` },
      relevantSpecialty: "PlasticSurgery",
      hasPart: [
        { "@type": "MedicalProcedure", name: "Lifting facial o ritidectomía" },
        { "@type": "MedicalProcedure", name: "Ritidoplastia completa" },
        { "@type": "MedicalProcedure", name: "Lifting de tercio medio" },
        { "@type": "MedicalProcedure", name: "Lifting de tercio inferior" },
        { "@type": "MedicalProcedure", name: "Blefaroplastia" },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${PAGE_URL}#techniques`,
      name: "Técnicas de rejuvenecimiento facial",
      itemListElement: techniqueList.map((technique, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "MedicalProcedure",
          name: technique.name,
          url: `${SITE_URL}${technique.url}`,
        },
      })),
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
          name: "Rejuvenecimiento facial en Cali",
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
    <AnimateInView
      variant="fadeUp"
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
    </AnimateInView>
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
        <AnimateInView
          variant="fadeUp"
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
        </AnimateInView>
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
        <AnimateInView
          variant="fadeUp"
          className="flex flex-col gap-4 rounded-2xl bg-[#0F4A44] px-5 py-5 text-white md:flex-row md:items-center md:justify-between md:px-8"
        >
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
        </AnimateInView>
      </Container>
    </section>
  );
}

export default function RejuvenecimientoFacialPage() {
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
            <div className="relative grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16">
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
                    Rejuvenecimiento facial
                  </span>
                </nav>

                <AnimateInView variant="fadeUp" delay={0.05}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7FD8CF]" aria-hidden="true" />
                    Cirugía facial · Cali
                  </span>
                </AnimateInView>

                <AnimateInView variant="fadeUp" delay={0.12}>
                  <h1 className="mt-5 max-w-2xl font-heading text-4xl font-bold leading-[1.08] text-white text-balance md:text-5xl lg:text-6xl">
                    Rejuvenecimiento facial{" "}
                    <span className="text-[#8FE0D6]">en Cali</span>
                  </h1>
                </AnimateInView>

                <AnimateInView variant="fadeUp" delay={0.18}>
                  <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-white/80 md:text-lg">
                    Lifting, ritidoplastia y blefaroplastia para tratar la
                    flacidez del rostro y el cuello con un plan personalizado.
                    Sin promesas de detener el tiempo: buscamos armonía y
                    naturalidad.
                  </p>
                </AnimateInView>

                <AnimateInView variant="fadeUp" delay={0.24}>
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
                      href="#mapa-facial"
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 font-body text-sm font-semibold text-white no-underline transition-colors hover:bg-white/10 sm:w-auto"
                    >
                      ¿Qué lifting necesito?
                    </a>
                  </div>
                </AnimateInView>

                <AnimateInView variant="fadeUp" delay={0.3}>
                  <div className="respuesta-clave mt-5 max-w-xl rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-sm md:p-5">
                    <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-[#8FE0D6]">
                      Respuesta rápida
                    </p>
                    <p className="mt-2 font-body text-sm leading-relaxed text-white/80 md:text-[15px]">
                      El rejuvenecimiento facial quirúrgico agrupa el{" "}
                      <strong className="text-white">lifting facial</strong>, las{" "}
                      <strong className="text-white">ritidoplastias por zonas</strong>{" "}
                      y la <strong className="text-white">blefaroplastia</strong>.
                      No existe un lifting único: la técnica depende de dónde esté
                      la flacidez y de la calidad de tu piel.
                    </p>
                  </div>
                </AnimateInView>

                <AnimateInView variant="fadeUp" delay={0.36}>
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
                        className="inline-flex items-center gap-1.5 font-body text-[11px] text-white/75"
                      >
                        <CheckIcon className="h-3.5 w-3.5 text-[#8FE0D6]" />
                        {item}
                      </span>
                    ))}
                  </div>
                </AnimateInView>
              </div>

              <AnimateInView variant="scaleIn" delay={0.2} className="relative mx-auto w-full max-w-md lg:max-w-[500px]">
                <div
                  className="absolute -inset-4 rounded-[2.5rem] bg-[#2FA79C]/10 blur-2xl"
                  aria-hidden="true"
                />
                <figure className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white shadow-2xl shadow-black/25">
                  <div className="relative aspect-[16/11]">
                    <Image
                      src="/images/Herocara.webp"
                      alt="Ilustración de rejuvenecimiento facial con lifting, tercio medio, párpados y cuello de Tiffany Esthetic Group IPS"
                      fill
                      priority
                      sizes="(max-width: 1024px) 90vw, 40vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <figcaption className="sr-only">
                    Imagen ilustrativa de las zonas de rejuvenecimiento facial.
                    Los resultados varían en cada persona.
                  </figcaption>
                </figure>
                <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 font-body text-[11px] font-bold text-[#0F4A44] shadow-lg">
                  Plan por zonas
                </div>
                <div className="absolute right-4 top-4 rounded-full border border-white/30 bg-[#0F4A44]/80 px-3.5 py-1.5 font-body text-[11px] font-semibold text-white backdrop-blur-sm">
                  Cali, Colombia
                </div>
                <p className="mt-3 text-center font-body text-[10px] leading-relaxed text-white/65">
                  Imagen ilustrativa. Los resultados dependen de cada persona y no
                  están garantizados.
                </p>
              </AnimateInView>
            </div>
          </Container>
        </section>

        {/* GUIA RAPIDA */}
        <div className="border-b border-[#0F4A44]/10 bg-white py-4">
          <Container>
            <nav
              aria-label="Contenido de la guía"
              className="flex gap-2 overflow-x-auto pb-1"
            >
              <span className="shrink-0 py-2 pr-2 font-body text-[10px] font-bold uppercase tracking-[0.14em] text-[#223231]/75">
                En esta guía
              </span>
              {[
                { href: "#mapa-facial", label: "Qué lifting" },
                { href: "#lifting-vs-no-quirurgico", label: "Lifting vs. no quirúrgico" },
                { href: "#proceso", label: "Proceso" },
                { href: "#cuidados", label: "Cuidados" },
                { href: "#riesgos", label: "Riesgos" },
                { href: "#faq", label: "FAQ" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="shrink-0 rounded-full border border-[#0F4A44]/10 bg-[#FBFBF9] px-3.5 py-1.5 font-body text-[11px] font-semibold text-[#1B6E66] no-underline transition-colors hover:border-[#2FA79C]/30 hover:bg-[#F5FBFA]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </Container>
        </div>

        {/* MAPA FACIAL */}
        <Section id="mapa-facial" className="bg-white">
          <SectionHeader
            label="Mapa facial"
            title="¿Qué lifting necesitas? Empieza por la zona"
            intro="No todos los rostros envejecen igual. La flacidez de los párpados no se trata como la del cuello. Esta guía te ayuda a identificar qué evaluar, no a autodiagnosticarte."
          />

          <StaggerGrid className="grid gap-4 md:grid-cols-2">
            {zoneOptions.map((zone, index) => (
              <StaggerItem key={zone.title}>
                <article className="group h-full rounded-3xl border border-[#0F4A44]/10 bg-[#FBFBF9] p-6 transition-colors hover:border-[#2FA79C]/30 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2FA79C]/10 font-heading text-sm font-bold text-[#1B6E66]">
                      0{index + 1}
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.12em] text-[#1B6E66]">
                      Zona {index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-[#0F4A44]">
                    {zone.title}
                  </h3>
                  <ul className="mt-3 space-y-1.5">
                    {zone.signs.map((sign) => (
                      <li
                        key={sign}
                        className="flex gap-2 font-body text-sm leading-relaxed text-[#223231]/75"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2FA79C]"
                          aria-hidden="true"
                        />
                        {sign}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 font-body text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B6E66]">
                    Técnica a valorar
                  </p>
                  <p className="mt-1 font-heading text-base font-bold text-[#0F4A44]">
                    {zone.technique}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <Link
                      href={zone.href}
                      className="inline-flex items-center gap-1 font-body text-xs font-semibold text-[#1B6E66] no-underline hover:text-[#0F4A44]"
                    >
                      Conocer esta opción →
                    </Link>
                    {zone.secondaryHref && zone.secondaryLabel && (
                      <Link
                        href={zone.secondaryHref}
                        className="font-body text-xs font-semibold text-[#223231]/75 no-underline hover:text-[#0F4A44]"
                      >
                        {zone.secondaryLabel}
                      </Link>
                    )}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <AnimateInView variant="fadeUp" className="mt-5 max-w-3xl">
            <p className="font-body text-xs leading-relaxed text-[#223231]/70">
              La SCCP describe el lifting como un procedimiento para remover el
              exceso de piel y corregir los ángulos faciales alterados por la
              gravedad y el envejecimiento. La técnica exacta se define en
              consulta.{" "}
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
          </AnimateInView>
        </Section>

        <CtaInline
          title="¿No sabes si tu flacidez es de tercio medio o inferior?"
          text="En la valoración analizamos tu rostro por zonas y te explicamos las opciones."
          message="Hola, quiero una valoración para saber qué lifting necesito."
        />

        {/* LIFTING VS NO QUIRURGICO */}
        <Section id="lifting-vs-no-quirurgico" className="bg-[#FBFBF9]">
          <SectionHeader
            label="Decisiones informadas"
            title="Lifting quirúrgico no es lo mismo que hilos, láser o rellenos"
            intro="Los tratamientos no quirúrgicos pueden mejorar la calidad de la piel o el volumen, pero no retiran el exceso de piel. Si hay flacidez profunda, pueden quedarse cortos."
          />

          <AnimateInView
            variant="fadeUp"
            className="overflow-hidden rounded-3xl border border-[#0F4A44]/10 bg-white"
          >
            <div className="hidden grid-cols-[1.05fr_1fr_1fr] bg-[#0F4A44] px-6 py-4 md:grid">
              <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-white/75">
                Criterio
              </p>
              <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-[#8FE0D6]">
                Lifting / ritidoplastia
              </p>
              <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-white/80">
                Hilos, láser o rellenos
              </p>
            </div>
            {comparisonRows.map((row) => (
              <div
                key={row.label}
                className="grid gap-3 border-t border-[#0F4A44]/10 p-5 first:border-t-0 md:grid-cols-[1.05fr_1fr_1fr] md:gap-5 md:px-6 md:py-5"
              >
                <p className="font-body text-sm font-bold text-[#0F4A44]">
                  {row.label}
                </p>
                <div className="rounded-xl bg-[#F3FAF8] p-3 md:bg-transparent md:p-0">
                  <p className="font-body text-[9px] font-bold uppercase tracking-[0.14em] text-[#1B6E66] md:hidden">
                    Lifting / ritidoplastia
                  </p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-[#223231]/75 md:mt-0">
                    {row.lifting}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FBFBF9] p-3 md:bg-transparent md:p-0">
                  <p className="font-body text-[9px] font-bold uppercase tracking-[0.14em] text-[#0F4A44]/75 md:hidden">
                    Hilos, láser o rellenos
                  </p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-[#223231]/75 md:mt-0">
                    {row.nonsurgical}
                  </p>
                </div>
              </div>
            ))}
          </AnimateInView>

          <p className="mt-5 max-w-3xl font-body text-xs leading-relaxed text-[#223231]/70">
            Base: la SCCP explica que la ritidoplastia puede requerir eliminar el
            exceso de piel y tensionar la piel y la musculatura; también aclara que
            no detiene el envejecimiento. Los tratamientos no quirúrgicos tienen
            indicaciones más limitadas.
          </p>
        </Section>

        <CtaBand
          eyebrow="La técnica correcta importa"
          title="Tu flacidez puede necesitar cirugía, no más relleno"
          text="Si te han ofrecido hilos o rellenos para una flacidez que requiere lifting, vale la pena una segunda opinión con un cirujano plástico."
          message="Hola, quiero una valoración para saber si necesito lifting o un tratamiento no quirúrgico."
          secondaryHref="/como-saber-si-una-clinica-de-cirugia-plastica-es-segura"
          secondaryLabel="Antes de decidir, verifica tu clínica →"
        />

        {/* PROCESO */}
        <Section id="proceso" className="bg-white">
          <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
            <div>
              <SectionHeader
                label="Cómo se planea"
                title="Del análisis facial al seguimiento"
                intro="El rejuvenecimiento facial no empieza en el quirófano: empieza cuando el cirujano entiende qué te molesta, qué se puede mejorar y qué no."
              />

              <AnimateInView variant="fadeUp">
                <ol className="relative ml-3 border-l border-[#2FA79C]/25">
                  {procedureSteps.map((step) => (
                    <li
                      key={step.number}
                      className="relative pb-8 pl-7 last:pb-0 md:pl-9"
                    >
                      <span
                        className="absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#0F4A44] font-body text-[11px] font-bold text-white ring-4 ring-white"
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
              </AnimateInView>
            </div>

            <aside className="h-fit rounded-3xl bg-[#0F4A44] p-6 text-white md:p-8 lg:sticky lg:top-24">
              <span className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#8FE0D6]">
                Estándar de seguridad
              </span>
              <h3 className="mt-3 font-heading text-2xl font-bold leading-tight">
                Lo que debes exigir en cualquier clínica
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-white/70">
                Un lifting no es un procedimiento de spa. Estos puntos son parte
                de un plan seguro:
              </p>
              <ul className="mt-6 space-y-4">
                {[
                  {
                    title: "Cirujano plástico y sede habilitada",
                    text: "Especialidad registrada en ReTHUS, IPS habilitada, quirófano y anestesiólogo.",
                  },
                  {
                    title: "Valoración presencial",
                    text: "Análisis facial, historia clínica, exámenes y consentimiento informado.",
                  },
                  {
                    title: "Plan de recuperación",
                    text: "Drenajes, puntos, cicatrices, controles y disponibilidad para urgencias.",
                  },
                  {
                    title: "Expectativas honestas",
                    text: "Mejora el aspecto, no detiene el envejecimiento ni elimina todas las arrugas.",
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
                href={WA_DUDAS}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-body text-sm font-bold text-[#0F4A44] no-underline transition-colors hover:bg-[#EAF5F3]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Preguntar por el protocolo
              </a>

              <p className="mt-4 font-body text-[10px] leading-relaxed text-white/70">
                Fuentes: SCCP, ISAPS y ASPS. La información no reemplaza la
                explicación de riesgos de tu cirujano.
              </p>
            </aside>
          </div>
        </Section>

        <CtaBand
          tone="dark"
          eyebrow="Seguridad antes que resultado"
          title="Un buen lifting empieza con una valoración honesta"
          text="Si tu flacidez es leve o tu salud no permite la cirugía, te lo diremos. Nuestro trabajo es ayudarte a decidir, no venderte un procedimiento."
          message="Hola, quiero una valoración médica para rejuvenecimiento facial."
          secondaryHref="/equipo"
          secondaryLabel="Conoce al equipo médico →"
        />

        {/* CANDIDATOS */}
        <Section id="candidatos" className="bg-[#FBFBF9]">
          <SectionHeader
            label="Candidatos"
            title="¿Eres candidata o candidato?"
            intro="La SCCP describe como candidatos a hombres y mujeres con exceso de piel y pérdida de tono, sanos y con expectativas realistas. La edad no es el único criterio."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <AnimateInView
              variant="fadeLeft"
              className="rounded-3xl border border-[#2FA79C]/20 bg-[#F5FBFA] p-6 md:p-8"
            >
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
            </AnimateInView>

            <AnimateInView
              variant="fadeRight"
              delay={0.08}
              className="rounded-3xl border border-[#C9A27A]/30 bg-[#FDF9F4] p-6 md:p-8"
            >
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
            </AnimateInView>
          </div>

          <p className="mt-5 max-w-3xl font-body text-xs leading-relaxed text-[#223231]/70">
            La SCCP aclara que la ritidoplastia no pretende detener el
            envejecimiento, sino disimular sus efectos. Si buscas un cambio sin
            cirugía o sin cicatrices, es importante hablarlo en consulta.
          </p>
        </Section>

        <CtaInline
          title="¿Tienes flacidez o solo arrugas finas?"
          text="No es lo mismo. La valoración define si necesitas lifting o un tratamiento complementario."
          message="Hola, quiero saber si soy candidata o candidato a rejuvenecimiento facial."
        />

        {/* CUIDADOS */}
        <Section id="cuidados" className="bg-white">
          <SectionHeader
            label="Cuidados recomendados"
            title="La recuperación también es parte del resultado"
            intro="La SCCP describe cuidados concretos antes y después del lifting. Estos son los que debes conocer; tu cirujano los ajusta a tu técnica y evolución."
          />

          <StaggerGrid className="grid gap-4 md:grid-cols-2">
            {carePhases.map((phase, index) => (
              <StaggerItem
                key={phase.period}
                className={index === 0 ? "md:col-span-2" : ""}
              >
                <div className="h-full rounded-3xl border border-[#0F4A44]/10 bg-[#FBFBF9] p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-[#1B6E66]">
                        {phase.period}
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-bold text-[#0F4A44]">
                        {phase.title}
                      </h3>
                    </div>
                    <span className="whitespace-nowrap rounded-full bg-[#2FA79C]/10 px-2.5 py-1 font-body text-[10px] font-bold uppercase tracking-[0.12em] text-[#1B6E66]">
                      Fase 0{index + 1}
                    </span>
                  </div>
                  <ul
                    className={`mt-4 space-y-2.5 ${
                      index === 0
                        ? "md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-2.5 md:space-y-0"
                        : ""
                    }`}
                  >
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
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-6 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            <AnimateInView
              variant="fadeUp"
              className="rounded-3xl border border-[#2FA79C]/20 bg-[#F5FBFA] p-6 md:p-8"
            >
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
            </AnimateInView>

            <AnimateInView
              variant="fadeUp"
              delay={0.08}
              className="rounded-3xl border border-[#B4543A]/20 bg-[#FDF7F5] p-6 md:p-8"
            >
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
            </AnimateInView>
          </div>

          <p className="mt-5 max-w-3xl font-body text-xs leading-relaxed text-[#223231]/70">
            Cuidados y signos de alarma descritos por la SCCP para ritidoplastia:{" "}
            <a
              href={SCCP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1B6E66] underline decoration-[#1B6E66]/30 underline-offset-2 hover:text-[#0F4A44]"
            >
              consultar la fuente
            </a>
            . Los plazos exactos los define tu cirujano.
          </p>
        </Section>

        <CtaBand
          tone="dark"
          eyebrow="No improvises la recuperación"
          title="Recibe la guía de cuidados y agenda tus controles"
          text="Te enviamos por WhatsApp las indicaciones generales para que llegues preparada o preparado a tu valoración. Tu cirujano ajustará el plan a tu procedimiento."
          message="Hola, quiero recibir la guía de cuidados de rejuvenecimiento facial y agendar mi valoración."
        />

        {/* RIESGOS */}
        <Section id="riesgos" className="bg-[#FBFBF9]">
          <SectionHeader
            label="Riesgos y señales de alarma"
            title="Una decisión informada también mira los riesgos"
            intro="El lifting facial es una cirugía. La SCCP, la ISAPS y la ASPS describen complicaciones posibles; conocerlas te permite elegir y actuar a tiempo."
          />

          <AnimateInView
            variant="fadeUp"
            className="rounded-3xl border border-[#B4543A]/25 bg-[#FDF7F5] p-6 md:p-8"
          >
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
          </AnimateInView>

          <StaggerGrid className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {riskItems.map((risk) => (
              <StaggerItem key={risk.title}>
                <div className="h-full rounded-2xl border border-[#0F4A44]/10 bg-white p-5">
                  <h3 className="font-heading text-base font-bold text-[#0F4A44]">
                    {risk.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-[#223231]/70">
                    {risk.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-5 max-w-3xl font-body text-xs leading-relaxed text-[#223231]/70">
            Fuentes: SCCP, «Estiramiento facial o ritidoplastia»; ISAPS,
            «Facelift»; ASPS, «Facelift: risks and safety».
          </p>
        </Section>

        <CtaInline
          title="¿Quieres entender cómo se manejan los riesgos?"
          text="Tu cirujano debe explicarte el plan de seguridad y las señales de alarma."
          message="Hola, quiero hablar sobre los riesgos y el plan de seguridad del rejuvenecimiento facial."
        />

        {/* RESULTADOS */}
        <Section id="resultados" className="bg-white">
          <SectionHeader
            label="Expectativas"
            title="Un resultado natural no significa detener el tiempo"
            intro="El objetivo del rejuvenecimiento facial es mejorar la flacidez y los contornos, no convertirte en otra persona ni borrar tu historia."
          />

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Mejora el contorno",
                text: "El lifting reposiciona tejidos y retira el exceso de piel. Puede mejorar el óvalo facial, la mandíbula y el cuello.",
              },
              {
                title: "No borra las arrugas finas",
                text: "La calidad de la piel y las líneas de expresión pueden requerir tratamientos complementarios. La SCCP lo aclara.",
              },
              {
                title: "El resultado madura",
                text: "La inflamación cede y las cicatrices maduran con los meses. La ISAPS ubica la valoración del resultado entre los 3 y 6 meses.",
              },
            ].map((item) => (
              <AnimateInView
                key={item.title}
                variant="fadeUp"
                className="rounded-3xl border border-[#0F4A44]/10 bg-[#FBFBF9] p-6 md:p-7"
              >
                <h3 className="font-heading text-lg font-bold text-[#0F4A44]">
                  {item.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-[#223231]/75">
                  {item.text}
                </p>
              </AnimateInView>
            ))}
          </div>

          <p className="mt-5 max-w-3xl font-body text-xs leading-relaxed text-[#223231]/70">
            No prometemos resultados garantizados ni una duración exacta. La
            evolución depende de tu anatomía, tu salud, la técnica y tus hábitos.
          </p>
        </Section>

        <CtaBand
          eyebrow="Tu siguiente paso"
          title="Agenda una valoración con un cirujano plástico"
          text="Revisamos tu rostro por zonas, resolvemos tus dudas y te entregamos un plan realista. Si el lifting no es lo que necesitas, te lo diremos."
          message="Hola, quiero agendar mi valoración médica para rejuvenecimiento facial en Tiffany Esthetic Group."
          secondaryHref="/instalaciones"
          secondaryLabel="Conoce nuestras instalaciones →"
        />

        {/* CLINICA */}
        <Section id="clinica" className="bg-[#FBFBF9]">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <AnimateInView
              variant="fadeLeft"
              className="relative overflow-hidden rounded-3xl bg-[#0F4A44] shadow-xl"
            >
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
            </AnimateInView>

            <div>
              <SectionHeader
                label="Por qué Tiffany"
                title="Una IPS habilitada, no un lugar que solo parece clínica"
                intro="La seguridad no se improvisa. Estos son los datos que puedes verificar antes de confiar tu cirugía a un equipo."
              />

              <StaggerGrid className="grid gap-3 sm:grid-cols-2">
                {trustPoints.map((point) => (
                  <StaggerItem key={point.title}>
                    <div className="h-full rounded-2xl border border-[#0F4A44]/10 bg-white p-5">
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
                  </StaggerItem>
                ))}
              </StaggerGrid>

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

        {/* FAQ */}
        <Section id="faq" className="bg-white">
          <SectionHeader
            label="Preguntas frecuentes"
            title="Dudas reales antes de decidir"
            intro="Respuestas directas sobre lifting, ritidoplastia, blefaroplastia y cuidados."
            centered
          />

          <div className="mx-auto max-w-3xl divide-y divide-[#0F4A44]/10 rounded-3xl border border-[#0F4A44]/10 bg-[#FBFBF9] px-5 md:px-8">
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
          message="Hola, quiero información y agendar una valoración para rejuvenecimiento facial."
          secondaryHref="/preguntas-frecuentes"
          secondaryLabel="Ver más preguntas frecuentes →"
        />

        {/* FUENTES */}
        <Section id="fuentes" className="bg-[#FBFBF9]">
          <SectionHeader
            label="Transparencia"
            title="Fuentes oficiales de esta guía"
            intro="Las afirmaciones sobre técnica, seguridad, cuidados y recuperación se apoyan en sociedades científicas, autoridades sanitarias y normativa colombiana."
          />

          <div className="grid gap-3 md:grid-cols-2">
            {officialSources.map((source, index) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-4 rounded-2xl border border-[#0F4A44]/10 bg-white p-5 no-underline transition-colors hover:border-[#2FA79C]/30 hover:bg-[#F5FBFA]"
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

          <div className="mt-6 rounded-2xl border border-[#0F4A44]/10 bg-white p-5 md:p-6">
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
                  Tu rejuvenecimiento facial empieza con una conversación honesta
                </h2>
                <p className="mt-4 max-w-xl font-body leading-relaxed text-white/75">
                  Cuéntanos qué te molesta y qué te gustaría mejorar. Revisamos si
                  el lifting es una opción segura para ti y te explicamos el plan,
                  los tiempos y los cuidados.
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
