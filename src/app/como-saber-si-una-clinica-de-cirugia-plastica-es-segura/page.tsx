import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import InteractiveChecklist from "@/components/safety/InteractiveChecklist";
import { buildMetadata } from "@/lib/metadata";
import { clinicData } from "@/data/clinic";
import {
  safetySteps,
  safetyRequirements,
  eliminatoryWarningSigns,
  cumulativeWarningSigns,
  safetyChecklist,
  safetyFaqs,
  officialSources,
  medicalReviewer,
  LAST_REVIEWED,
  LAST_REVIEWED_LABEL,
} from "@/data/safety-guide";

const SITE_URL = "https://www.clinicatiffany.com";
const PATH = "/como-saber-si-una-clinica-de-cirugia-plastica-es-segura";
const WHATSAPP =
  "https://wa.me/573202703522?text=Hola%2C%20quiero%20agendar%20mi%20valoraci%C3%B3n%20m%C3%A9dica%20en%20Cl%C3%ADnica%20Tiffany.";

export const metadata: Metadata = buildMetadata({
  title: "Cómo saber si una clínica de cirugía plástica es segura",
  description:
    "Verifica una clínica de cirugía plástica en Colombia paso a paso: REPS, ReTHUS, instalaciones, equipo de anestesia y señales de alerta. Checklist incluido.",
  path: PATH,
  type: "article",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": `${SITE_URL}${PATH}#webpage`,
      url: `${SITE_URL}${PATH}`,
      name: "Cómo saber si una clínica de cirugía plástica es segura",
      description:
        "Guía para verificar si una clínica de cirugía plástica en Colombia está habilitada, si el cirujano es especialista y qué señales de alerta revisar antes de operarse.",
      inLanguage: "es",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      mainEntityOfPage: { "@id": `${SITE_URL}${PATH}#webpage` },
      audience: { "@type": "Patient" },
      spatialCoverage: { "@type": "City", name: "Cali" },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [".respuesta-corta"],
      },
      citation: officialSources.map((source) => source.url),
      dateModified: LAST_REVIEWED,
      lastReviewed: LAST_REVIEWED,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      reviewedBy: medicalReviewer
        ? {
            "@type": "Person",
            name: medicalReviewer.name,
            jobTitle: medicalReviewer.title,
            identifier: medicalReviewer.rethus,
          }
        : { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}${PATH}#faq`,
      url: `${SITE_URL}${PATH}`,
      isPartOf: { "@id": `${SITE_URL}${PATH}#webpage` },
      mainEntity: safetyFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
    {
      "@type": "HowTo",
      "@id": `${SITE_URL}${PATH}#howto`,
      name: "Cómo verificar si una clínica de cirugía plástica es segura",
      description:
        "Seis verificaciones que puedes hacer en registros oficiales y en la visita a la clínica antes de operarte.",
      totalTime: "PT20M",
      step: safetySteps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.title,
        text: step.summary,
        url: `${SITE_URL}${PATH}#${step.id}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}${PATH}#breadcrumb`,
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
          name: "Cómo saber si una clínica de cirugía plástica es segura",
          item: `${SITE_URL}${PATH}`,
        },
      ],
    },
  ],
};

const toc = [
  { href: "#datos-clinica", label: "Datos y ubicación en Cali" },
  { href: "#que-hace-segura", label: "Mínimos de seguridad" },
  { href: "#pasos", label: "Los 6 pasos de verificación" },
  { href: "#requisitos", label: "Requisitos en Colombia" },
  { href: "#alertas", label: "Señales de alerta" },
  { href: "#checklist", label: "Checklist antes de operarte" },
  { href: "#denuncia", label: "Cómo denunciar" },
  { href: "#clinicatiffany", label: "Cómo cumple Clínica Tiffany" },
  { href: "#faq", label: "Preguntas frecuentes" },
  { href: "#fuentes", label: "Fuentes oficiales" },
];

function Block({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 md:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

function BlockHeader({
  label,
  title,
  intro,
}: {
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-12">
      <span className="text-[#1B6E66] font-body font-semibold text-xs tracking-[0.2em] uppercase">
        {label}
      </span>
      <h2 className="mt-3 font-heading font-bold text-3xl md:text-4xl text-text-dark leading-tight text-balance">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-text-main/80 font-body leading-relaxed">
          {intro}
        </p>
      )}
    </div>
  );
}

export default function ClinicaSeguraPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0F4A44] via-[#17675E] to-[#2FA79C] pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="absolute inset-0" aria-hidden="true">
            <Image
              src="/images/19.webp"
              alt="Quirófano habilitado de Tiffany Esthetic Group IPS en Cali"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(15,74,68,0.97) 0%, rgba(15,74,68,0.95) 45%, rgba(15,74,68,0.88) 72%, rgba(15,74,68,0.72) 100%)",
              }}
            />
            <div className="absolute inset-0 bg-[#0A2A26]/35" />
          </div>
          <div
            className="absolute inset-0 opacity-[0.06]"
            aria-hidden="true"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, #ffffff 0, transparent 45%), radial-gradient(circle at 80% 70%, #ffffff 0, transparent 40%)",
            }}
          />
          <Container>
            <div className="relative max-w-4xl">
              <nav
                aria-label="Ruta de navegación"
                className="mb-6 text-xs font-body text-white/60"
              >
                <Link href="/" className="text-white/60 no-underline hover:text-white">
                  Inicio
                </Link>
                <span className="mx-2">/</span>
                <span className="text-white/80">Guía de seguridad</span>
              </nav>

              <span className="inline-block text-white/70 font-body font-semibold text-[11px] tracking-[0.2em] uppercase mb-4 border border-white/20 rounded-full px-4 py-1.5">
                Guía para pacientes
              </span>

              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight text-balance">
                Cómo saber si una clínica de cirugía plástica es segura
              </h1>

              <p className="mt-6 text-lg md:text-xl text-white/80 font-body leading-relaxed max-w-3xl">
                Elegir dónde operarte es una decisión de salud, no de precio.
                Antes de pagar una reserva o firmar un consentimiento, puedes
                verificar en registros públicos si la clínica está habilitada y
                si quien te va a operar es realmente cirujano plástico. Esta guía
                reúne los controles mínimos que deberías comprobar antes de
                operarte.
              </p>

              <div className="respuesta-corta mt-8 max-w-3xl rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm p-6">
                <p className="font-body font-bold text-white text-xs uppercase tracking-[0.16em]">
                  Respuesta corta
                </p>
                <p className="mt-2 text-white/85 font-body leading-relaxed">
                  Estos son los mínimos que debe cumplir una clínica: IPS
                  habilitada en el REPS, cirujano con la especialidad registrada
                  en el ReTHUS y procedimiento en un quirófano habilitado con
                  anestesiólogo y área de recuperación. Si falta uno, no avances.
                  Cumplirlos reduce riesgos, pero no garantiza un resultado ni
                  elimina todos los riesgos.
                </p>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="#pasos"
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#0F4A44] font-body font-bold px-8 py-3.5 rounded-full hover:bg-white/90 transition-all duration-300 text-base shadow-lg shadow-black/20 no-underline"
                >
                  Empezar la verificación
                </a>
                <a
                  href="#datos-clinica"
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white font-body font-semibold px-8 py-3.5 rounded-full hover:bg-white/10 transition-all duration-300 text-base no-underline"
                >
                  Ver datos de la clínica
                </a>
              </div>

              <p className="mt-5 max-w-2xl text-xs text-white/65 font-body leading-relaxed">
                <strong className="text-white/85">Transparencia:</strong> esta
                guía la escribe Tiffany Esthetic Group IPS, una clínica de
                cirugía plástica en Cali. Los criterios se aplican a cualquier
                clínica, incluida la nuestra.
              </p>
              <p className="mt-2 text-xs text-white/70 font-body">
                Contenido educativo, actualizado el {LAST_REVIEWED_LABEL}. No
                sustituye una valoración médica presencial.
              </p>
            </div>
          </Container>
        </section>

        {/* TOC */}
        <section className="border-b border-silver/20 bg-white py-8">
          <Container>
            <nav aria-label="Contenido de la guía">
              <ul className="flex flex-wrap gap-2 justify-center">
                {toc.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-block rounded-full border border-silver/30 px-4 py-2 text-xs font-body text-text-main/70 no-underline transition-colors hover:border-primary/40 hover:text-[#1B6E66]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
        </section>

        {/* DATOS Y TRANSPARENCIA */}
        <section
          id="datos-clinica"
          className="scroll-mt-24 border-b border-silver/20 bg-[#FBFBF9] py-12 md:py-16"
        >
          <Container>
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
              <div className="rounded-2xl border border-silver/20 bg-white p-6 md:p-8">
                <span className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-[#1B6E66]">
                  Transparencia y datos verificables
                </span>
                <h2 className="mt-3 font-heading text-2xl font-bold text-text-dark md:text-3xl">
                  Quién escribe esta guía y dónde estamos en Cali
                </h2>
                <p className="mt-3 text-sm text-text-main/80 font-body leading-relaxed">
                  Esta guía la escribe Tiffany Esthetic Group IPS, una clínica de{" "}
                  <Link
                    href="/servicios"
                    className="font-semibold text-[#1B6E66] underline decoration-[#1B6E66]/30 underline-offset-2 hover:text-[#0F4A44]"
                  >
                    cirugía plástica en Cali
                  </Link>
                  . Los criterios se aplican a cualquier clínica, incluida la
                  nuestra. Publicamos nuestros datos para que puedas contrastarlos
                  en los registros oficiales.
                </p>

                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-text-main/75">
                      Dirección
                    </dt>
                    <dd className="mt-1 text-sm font-body text-text-dark leading-relaxed">
                      <a
                        href={clinicData.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-text-dark no-underline hover:text-[#1B6E66]"
                      >
                        {clinicData.streetAddress}, {clinicData.city}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-text-main/75">
                      Teléfono
                    </dt>
                    <dd className="mt-1 text-sm font-body text-text-dark">
                      <a
                        href={`tel:${clinicData.phone.replace(/\s+/g, "")}`}
                        className="text-text-dark no-underline hover:text-[#1B6E66]"
                      >
                        {clinicData.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-text-main/75">
                      Correo
                    </dt>
                    <dd className="mt-1 text-sm font-body text-text-dark">
                      <a
                        href={`mailto:${clinicData.email}`}
                        className="break-all text-text-dark no-underline hover:text-[#1B6E66]"
                      >
                        {clinicData.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-text-main/75">
                      Horario
                    </dt>
                    <dd className="mt-1 space-y-0.5 text-sm font-body text-text-dark">
                      {clinicData.hours.map((hour) => (
                        <p key={hour.day}>
                          <span className="text-text-main/70">{hour.day}:</span>{" "}
                          {hour.time}
                        </p>
                      ))}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-silver/20 pt-4">
                  <a
                    href="https://prestadores.minsalud.gov.co/habilitacion"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-xs font-semibold text-[#1B6E66] no-underline hover:text-[#0F4A44]"
                  >
                    Verificar en REPS ↗
                  </a>
                  <a
                    href="http://web.sispro.gov.co/THS/Cliente/ConsultasPublicas/ConsultaPublicaDeTHxIdentificacion.aspx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-xs font-semibold text-[#1B6E66] no-underline hover:text-[#0F4A44]"
                  >
                    Verificar en ReTHUS ↗
                  </a>
                  <a
                    href={clinicData.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-xs font-semibold text-[#1B6E66] no-underline hover:text-[#0F4A44]"
                  >
                    Abrir en Google Maps ↗
                  </a>
                </div>
              </div>

              <div className="min-h-[320px] overflow-hidden rounded-2xl border border-silver/20 bg-white shadow-sm">
                <iframe
                  src={clinicData.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  className="block min-h-[320px] w-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación de Tiffany Esthetic Group IPS en Cali"
                />
              </div>
            </div>
          </Container>
        </section>

        {/* QUÉ HACE SEGURA */}
        <Block id="que-hace-segura" className="bg-white">
          <BlockHeader
            label="El punto de partida"
            title="La seguridad se verifica, no se percibe"
            intro="Una fachada moderna, un buen video o muchos seguidores no dicen nada sobre la habilitación sanitaria. La seguridad en cirugía plástica se comprueba en tres capas distintas."
          />

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                title: "La institución",
                text: "Debe estar habilitada como IPS y tener el servicio de cirugía plástica inscrito en el REPS, en la sede donde te van a operar.",
              },
              {
                title: "El profesional",
                text: "Debe ser médico con la especialidad de cirugía plástica registrada en el ReTHUS, y no tener sanciones ético-disciplinarias.",
              },
              {
                title: "El proceso",
                text: "Valoración presencial, exámenes preoperatorios, consentimiento informado, quirófano habilitado y seguimiento postoperatorio.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-silver/20 bg-[#FBFBF9] p-6"
              >
                <h3 className="font-heading font-bold text-text-dark text-lg">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-text-main/80 font-body leading-relaxed">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto mt-10 rounded-2xl border border-primary/20 bg-primary/5 p-6">
            <p className="text-sm md:text-base text-text-main/85 font-body leading-relaxed">
              El Ministerio de Salud define la seguridad del paciente como el
              conjunto de elementos, procesos e instrumentos que buscan
              minimizar el riesgo de un evento adverso durante la atención. No es
              una promesa comercial: es una obligación verificable.{" "}
              <a
                href="https://www.minsalud.gov.co/salud/CAS/paginas/seguridad-del-paciente.aspx"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1B6E66] font-semibold hover:underline"
              >
                Consultar la definición oficial
              </a>
              .
            </p>
            <p className="mt-3 text-sm md:text-base text-text-main/85 font-body leading-relaxed">
              La habilitación es el mínimo legal, no una garantía de resultado.
              La acreditación en salud es un nivel superior voluntario: si la
              clínica la tiene, es una señal adicional que puedes consultar.{" "}
              <a
                href="https://minsalud.gov.co/salud/CAS/Paginas/instituciones-prestadoras-de-salud-ips-acreditadas.aspx"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1B6E66] font-semibold hover:underline"
              >
                Ver instituciones acreditadas
              </a>
              .
            </p>
          </div>
        </Block>

        {/* PASOS */}
        <Block id="pasos" className="bg-[#FBFBF9]">
          <BlockHeader
            label="Verificación paso a paso"
            title="Los 6 pasos para verificar una clínica"
            intro="Hazlos en este orden. Cada paso descarta un riesgo distinto y todos se pueden comprobar sin conocimientos técnicos."
          />

          <div className="max-w-4xl mx-auto space-y-6">
            {safetySteps.map((step) => (
              <article
                key={step.id}
                id={step.id}
                className="scroll-mt-24 rounded-2xl border border-silver/20 bg-white p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0F4A44] text-white font-heading font-bold text-sm">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-text-dark text-xl md:text-2xl leading-tight">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm md:text-base text-text-main/80 font-body leading-relaxed">
                      {step.summary}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 md:pl-14">
                  {step.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-text-main/80 font-body leading-relaxed"
                    >
                      <svg
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1B6E66]"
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
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <p className="flex items-start gap-2 text-sm text-amber-900 font-body leading-relaxed">
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                      <line x1="12" y1="9" x2="12" y2="13" />
                      <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                    <span>
                      <strong className="font-semibold">Señal de alerta:</strong>{" "}
                      {step.warning}
                    </span>
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="max-w-4xl mx-auto mt-8 rounded-2xl border border-silver/20 bg-white p-6 text-center md:p-8">
            <h3 className="font-heading font-bold text-text-dark text-xl">
              Ya tienes los seis controles
            </h3>
            <p className="mt-2 max-w-2xl mx-auto text-sm text-text-main/80 font-body leading-relaxed">
              El siguiente paso es el checklist interactivo. Marca lo que ya
              verificaste, guarda tu progreso y comparte el resultado si quieres
              orientación.
            </p>
            <Link
              href="#checklist"
              className="mt-4 inline-flex items-center justify-center rounded-full border border-[#0F4A44]/25 px-6 py-3 text-sm font-body font-semibold text-[#0F4A44] no-underline transition-colors hover:bg-[#0F4A44]/5"
            >
              Ir al checklist →
            </Link>
          </div>
        </Block>

        {/* REQUISITOS */}
        <Block id="requisitos" className="bg-white">
          <BlockHeader
            label="Marco legal"
            title="Qué requisitos debe cumplir una clínica de cirugía plástica en Colombia"
            intro="La Resolución 3100 de 2019 del Ministerio de Salud define los estándares mínimos de habilitación. Estos son los siete que puedes verificar tú mismo."
          />

          <div className="max-w-4xl mx-auto overflow-x-auto rounded-2xl border border-silver/20">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#0F4A44] text-white">
                  <th className="p-4 text-xs md:text-sm font-body font-semibold uppercase tracking-wider">
                    Estándar
                  </th>
                  <th className="p-4 text-xs md:text-sm font-body font-semibold uppercase tracking-wider">
                    Qué debes poder verificar
                  </th>
                </tr>
              </thead>
              <tbody>
                {safetyRequirements.map((row, index) => (
                  <tr
                    key={row.standard}
                    className={index % 2 === 0 ? "bg-white" : "bg-[#FBFBF9]"}
                  >
                    <td className="border-b border-silver/20 p-4 align-top text-sm font-body font-semibold text-text-dark">
                      {row.standard}
                    </td>
                    <td className="border-b border-silver/20 p-4 align-top text-sm font-body text-text-main/80 leading-relaxed">
                      {row.whatToCheck}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="max-w-4xl mx-auto mt-4 text-xs text-text-main/70 font-body">
            Fuente:{" "}
            <a
              href="https://www.minsalud.gov.co/Normatividad_Nuevo/Resoluci%C3%B3n%20No.%203100%20de%202019.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1B6E66] hover:underline"
            >
              Resolución 3100 de 2019, Ministerio de Salud y Protección Social
            </a>
            .
          </p>

          <div className="max-w-4xl mx-auto mt-6 rounded-2xl border border-silver/20 bg-[#FBFBF9] p-5 md:p-6">
            <p className="font-body text-sm text-text-main/80 leading-relaxed">
              Si ya estás comparando procedimientos concretos, revisa también{" "}
              <Link
                href="/rinoplastia"
                className="font-semibold text-[#1B6E66] underline decoration-[#1B6E66]/30 underline-offset-2 hover:text-[#0F4A44]"
              >
                rinoplastia en Cali
              </Link>
              ,{" "}
              <Link
                href="/lipoescultura-lipoinyeccion-glutea-cali"
                className="font-semibold text-[#1B6E66] underline decoration-[#1B6E66]/30 underline-offset-2 hover:text-[#0F4A44]"
              >
                lipoescultura con lipoinyección glútea
              </Link>
              ,{" "}
              <Link
                href="/mamoplastia-aumento"
                className="font-semibold text-[#1B6E66] underline decoration-[#1B6E66]/30 underline-offset-2 hover:text-[#0F4A44]"
              >
                aumento mamario
              </Link>{" "}
              o las{" "}
              <Link
                href="/preguntas-frecuentes"
                className="font-semibold text-[#1B6E66] underline decoration-[#1B6E66]/30 underline-offset-2 hover:text-[#0F4A44]"
              >
                preguntas frecuentes
              </Link>
              . La seguridad de la sede se verifica antes de decidir el
              procedimiento.
            </p>
          </div>
        </Block>

        {/* ALERTAS */}
        <Block id="alertas" className="bg-[#FBFBF9]">
          <BlockHeader
            label="Señales de alerta"
            title="Separa lo eliminatorio de lo acumulativo"
            intro="No todas las señales pesan igual. Algunas bastan para detenerte; otras suman riesgo y no se compensan con una fachada moderna. No uses una regla de «tres o más»."
          />

          <div className="max-w-4xl mx-auto grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 md:p-7">
              <span className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-red-700">
                Eliminatorias
              </span>
              <h3 className="mt-2 font-heading text-xl font-bold text-red-950">
                Si aparece una sola, no te operes ahí
              </h3>
              <ul className="mt-4 space-y-3">
                {eliminatoryWarningSigns.map((sign) => (
                  <li
                    key={sign}
                    className="flex items-start gap-2.5 text-sm text-red-900 font-body leading-relaxed"
                  >
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-500"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 md:p-7">
              <span className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-amber-800">
                Riesgo acumulativo
              </span>
              <h3 className="mt-2 font-heading text-xl font-bold text-amber-950">
                No son eliminatorias por sí solas, pero suman
              </h3>
              <ul className="mt-4 space-y-3">
                {cumulativeWarningSigns.map((sign) => (
                  <li
                    key={sign}
                    className="flex items-start gap-2.5 text-sm text-amber-950 font-body leading-relaxed"
                  >
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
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
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="max-w-4xl mx-auto mt-5 font-body text-xs leading-relaxed text-text-main/70">
            Una clínica que no está en el REPS ya queda descartada por sí sola.
            No necesitas sumar tres señales para decidir no operarte allí.
          </p>
        </Block>

        {/* CHECKLIST */}
        <Block id="checklist" className="bg-white">
          <BlockHeader
            label="Antes de decidir"
            title="Checklist interactivo antes de una cirugía plástica"
            intro="Marca las verificaciones que ya hiciste. Tu progreso se guarda en este navegador y puedes descargarlo o enviarlo por WhatsApp para orientar tu caso."
          />

          <div className="max-w-4xl mx-auto">
            <InteractiveChecklist items={safetyChecklist} />
          </div>
        </Block>

        {/* DENUNCIA */}
        <Block id="denuncia" className="bg-[#FBFBF9]">
          <BlockHeader
            label="Si algo no cuadra"
            title="Cómo denunciar una clínica irregular en Colombia"
            intro="Si detectas que una clínica no está habilitada o que un profesional no tiene la especialidad, puedes reportarlo. No necesitas ser paciente para hacerlo."
          />

          <div className="max-w-3xl mx-auto space-y-4 text-sm md:text-base text-text-main/80 font-body leading-relaxed">
            <p>
              Radica una PQRD en la Superintendencia Nacional de Salud. Es el
              canal oficial para peticiones, quejas, reclamos y denuncias del
              sector salud. También puedes acudir a la Secretaría de Salud de tu
              ciudad, que es la autoridad que habilita y vigila los prestadores.
            </p>
            <p>
              Guarda la publicidad, los recibos, los mensajes y cualquier
              documento que sirva como evidencia. Cuanto más concreto sea el
              reporte, más fácil es la verificación.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="https://www.supersalud.gov.co/es-co/atencion-ciudadano/pqrd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4A44] px-6 py-3 text-sm font-body font-bold text-white no-underline transition-colors hover:bg-[#17675E]"
              >
                Radicar PQRD en SuperSalud
              </a>
              <a
                href="https://www.supersalud.gov.co/es-co/atencion-ciudadano/derechos-y-deberes"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0F4A44]/25 px-6 py-3 text-sm font-body font-semibold text-[#0F4A44] no-underline transition-colors hover:bg-[#0F4A44]/5"
              >
                Derechos y deberes del paciente
              </a>
            </div>
          </div>
        </Block>

        {/* CLÍNICA TIFFANY */}
        <Block id="clinicatiffany" className="bg-white">
          <BlockHeader
            label="Verificación aplicada"
            title="Cómo cumple estos criterios Clínica Tiffany"
            intro="No pedimos que nos creas: estos son los datos que puedes contrastar en los registros oficiales."
          />

          <div className="max-w-4xl mx-auto">
            <dl className="grid sm:grid-cols-2 gap-px overflow-hidden rounded-2xl border border-silver/20 bg-silver/20">
              {[
                { label: "Razón social", value: clinicData.legalName },
                { label: "NIT", value: clinicData.nit },
                { label: "Código REPS", value: clinicData.reps },
                {
                  label: "Dirección",
                  value: `${clinicData.streetAddress}, ${clinicData.locality}, ${clinicData.region}`,
                },
                {
                  label: "Instalaciones",
                  value: `${clinicData.operatingRooms} salas de cirugía, ${clinicData.recoveryAreas} área de recuperación y farmacia habilitada`,
                },
                {
                  label: "Habilitación",
                  value: "Secretaría de Salud de Cali, Resolución 3100 de 2019",
                },
                {
                  label: "Equipo",
                  value:
                    "Cirujanos plásticos con especialidad registrada en el ReTHUS y anestesiólogos de la S.C.A.R.E.",
                },
                {
                  label: "Contacto",
                  value: `${clinicData.phone} · ${clinicData.email}`,
                },
                {
                  label: "Horario",
                  value:
                    "Lunes a viernes, 8:00 a. m. – 5:00 p. m. · Sábado, 8:00 a. m. – 12:00 m.",
                },
              ].map((item) => (
                <div key={item.label} className="bg-white p-5">
                  <dt className="text-[11px] font-body font-semibold uppercase tracking-wider text-[#1B6E66]">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-body text-text-dark leading-relaxed">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { href: "/instalaciones", label: "Ver instalaciones" },
                { href: "/equipo", label: "Conocer al equipo" },
                { href: "/servicios", label: "Ver procedimientos" },
                { href: "/resultados", label: "Ver resultados" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center justify-center rounded-xl border border-silver/30 bg-[#FBFBF9] px-4 py-3 text-sm font-body font-semibold text-text-dark no-underline transition-colors hover:border-primary/40 hover:text-[#1B6E66]"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`tel:${clinicData.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4A44] px-7 py-3 text-sm font-body font-bold text-white no-underline transition-colors hover:bg-[#17675E]"
              >
                Llamar a la clínica
              </a>
              <Link
                href="/preguntas-frecuentes"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0F4A44]/25 px-7 py-3 text-sm font-body font-semibold text-[#0F4A44] no-underline transition-colors hover:bg-[#0F4A44]/5"
              >
                Ver preguntas frecuentes
              </Link>
            </div>

            <div className="mt-6 rounded-xl border border-silver/30 bg-[#FBFBF9] p-5">
              <p className="text-[11px] font-body font-semibold uppercase tracking-wider text-[#1B6E66]">
                Revisión médica
              </p>
              <p className="mt-2 text-sm text-text-main/80 font-body leading-relaxed">
                {medicalReviewer
                  ? `Revisado por ${medicalReviewer.name}, ${medicalReviewer.title}. ReTHUS ${medicalReviewer.rethus}.`
                  : `Contenido revisado por el equipo médico de ${clinicData.legalName}. Última actualización: ${LAST_REVIEWED_LABEL}.`}
              </p>
            </div>
          </div>
        </Block>

        {/* FAQ */}
        <Block id="faq" className="bg-[#FBFBF9]">
          <BlockHeader
            label="Preguntas frecuentes"
            title="Dudas habituales antes de elegir clínica"
          />

          <div className="max-w-3xl mx-auto divide-y divide-silver/20">
            {safetyFaqs.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading font-semibold text-text-dark text-base md:text-lg">
                  <span>{faq.q}</span>
                  <svg
                    className="h-5 w-5 shrink-0 text-[#1B6E66] transition-transform duration-300 group-open:rotate-180"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <p className="mt-3 text-sm md:text-base text-text-main/80 font-body leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </Block>

        {/* FUENTES */}
        <Block id="fuentes" className="bg-white">
          <BlockHeader
            label="Transparencia"
            title="Fuentes oficiales"
            intro="Toda la información de esta guía se puede contrastar en los siguientes documentos y registros públicos."
          />

          <ul className="max-w-3xl mx-auto space-y-3">
            {officialSources.map((source) => (
              <li key={source.url} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <div>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm md:text-base font-body font-semibold text-text-dark hover:text-[#1B6E66] transition-colors"
                  >
                    {source.label}
                  </a>
                  <p className="text-xs text-text-main/75 font-body mt-0.5">
                    {source.entity}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Block>

        {/* CTA FINAL */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0F4A44] via-[#17675E] to-[#2FA79C] py-20 md:py-28">
          <Container>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight text-balance">
                Si ya verificaste los criterios, el siguiente paso es una valoración
              </h2>
              <p className="mt-4 text-white/80 font-body text-lg leading-relaxed">
                Una consulta presencial permite evaluar tu caso, revisar tus
                exámenes y explicarte riesgos y alternativas. Sin presión y con
                toda la información.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-body font-bold text-[#0F4A44] no-underline shadow-xl shadow-black/20 transition-all duration-300 hover:bg-white/90"
                >
                  Agendar valoración por WhatsApp
                </a>
                <a
                  href={`tel:${clinicData.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-8 py-3.5 text-base font-body font-semibold text-white no-underline transition-colors hover:bg-white/10"
                >
                  Llamar a la clínica
                </a>
              </div>
              <p className="mt-6 text-sm text-white/70 font-body">
                {clinicData.legalName} · NIT {clinicData.nit} · REPS{" "}
                {clinicData.reps} · {clinicData.locality}, {clinicData.region}
              </p>
            </div>
          </Container>
        </section>

        {/* DISCLAIMER */}
        <section className="bg-white py-10">
          <Container>
            <p className="max-w-4xl mx-auto text-xs text-text-main/75 font-body leading-relaxed text-center">
              Esta guía es educativa y no sustituye una consulta médica. La
              verificación de registros debe hacerse en las fuentes oficiales
              enlazadas. Los resultados de cualquier procedimiento varían según
              las condiciones de cada paciente y no se garantizan.
            </p>
          </Container>
        </section>
      </article>
    </>
  );
}
