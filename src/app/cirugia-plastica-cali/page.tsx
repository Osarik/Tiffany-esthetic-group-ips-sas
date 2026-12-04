import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { StaggerGrid, StaggerItem } from "@/components/ui/AnimateInView";
import Container from "@/components/ui/Container";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { clinicData } from "@/data/clinic";
import { services } from "@/data/services";

const siteUrl = "https://www.clinicatiffany.com";
const whatsappUrl = `https://wa.me/${clinicData.whatsapp}?text=${encodeURIComponent(
  "Hola, quiero solicitar información sobre cirugía plástica en Cali y agendar una valoración."
)}`;

const categoryImages: Record<string, { src: string; alt: string }> = {
  "Cirugía Corporal": {
    src: "/images/schema/25-16x9.webp",
    alt: "Sala de cirugía de Clínica Tiffany en Cali",
  },
  "Cirugía Mamaria": {
    src: "/images/Heromamo.webp",
    alt: "Imagen de cirugía mamaria de Tiffany Esthetic Group",
  },
  "Cirugía Facial": {
    src: "/images/Herocara.webp",
    alt: "Imagen de cirugía facial de Tiffany Esthetic Group",
  },
};

const categoryOrder = ["Cirugía Corporal", "Cirugía Mamaria", "Cirugía Facial"];
const categoryDescriptions: Record<string, string> = {
  "Cirugía Corporal":
    "Los procedimientos corporales están orientados al tratamiento quirúrgico del contorno corporal y determinadas condiciones relacionadas con la piel, el tejido adiposo y la región abdominal.",
  "Cirugía Mamaria":
    "La cirugía mamaria comprende diferentes intervenciones orientadas a modificar el volumen, la posición o las características del tejido mamario. Las alternativas dependen de la valoración del cirujano y de las condiciones individuales.",
  "Cirugía Facial":
    "Los procedimientos faciales comprenden intervenciones destinadas a tratar diferentes estructuras del rostro. La indicación depende de una evaluación individual de las características anatómicas, funcionales y de salud del paciente.",
};

const criteria = [
  {
    number: "01",
    title: "Verifica la habilitación de la institución",
    text: "Comprueba que la institución prestadora de servicios de salud se encuentre inscrita en el REPS y que el servicio correspondiente esté habilitado en la sede donde se realizará la atención.",
  },
  {
    number: "02",
    title: "Comprueba la especialidad del cirujano",
    text: "Consulta el Registro de Talento Humano en Salud (ReTHUS) y verifica la formación y especialidad del profesional que realizará la cirugía.",
  },
  {
    number: "03",
    title: "Conoce las instalaciones",
    text: "Infórmate sobre el quirófano, los equipos disponibles, los protocolos de bioseguridad y el área de recuperación.",
  },
  {
    number: "04",
    title: "Pregunta por el equipo asistencial",
    text: "Conoce quiénes participan en la atención, incluyendo el personal de anestesiología, instrumentación y enfermería.",
  },
  {
    number: "05",
    title: "Solicita una valoración médica",
    text: "Una cirugía no debe elegirse únicamente por fotografías, promociones o recomendaciones. El profesional debe evaluar tu estado de salud, antecedentes y expectativas.",
  },
  {
    number: "06",
    title: "Infórmate sobre el postoperatorio",
    text: "Pregunta por los controles, recomendaciones, seguimiento y canales de atención disponibles después del procedimiento.",
  },
];

const faqs = [
  {
    q: "¿Cómo elegir una clínica de cirugía plástica en Cali?",
    a: "Para elegir una clínica de cirugía plástica en Cali debes verificar su inscripción y habilitación en el REPS, comprobar las credenciales del cirujano en el ReTHUS, conocer las instalaciones quirúrgicas y preguntar por el acompañamiento médico antes y después del procedimiento.",
  },
  {
    q: "¿Clínica Tiffany está habilitada para realizar procedimientos quirúrgicos?",
    a: "Tiffany Esthetic Group IPS SAS publica información sobre su habilitación como institución prestadora de servicios de salud bajo la Resolución 3100 de 2019 y su código REPS 7600113199-01. Puedes contrastar estos datos en el registro oficial del Ministerio de Salud y verificar que el servicio y la sede correspondan a tu atención.",
  },
  {
    q: "¿Qué procedimientos de cirugía plástica ofrece Clínica Tiffany?",
    a: "El catálogo institucional contempla procedimientos de cirugía corporal, mamaria y facial. Entre ellos se encuentran lipoescultura, lipectomía, mamoplastia de aumento, pexia mamaria, rinoplastia, ritidoplastia y diferentes procedimientos combinados. La disponibilidad y la indicación deben confirmarse mediante valoración médica.",
  },
  {
    q: "¿Cómo puedo verificar si un cirujano plástico está autorizado para ejercer en Colombia?",
    a: "Puedes consultar el ReTHUS, plataforma oficial del Ministerio de Salud y Protección Social. Debes comprobar la identidad del profesional y revisar que su especialidad de cirugía plástica se encuentre registrada. También es importante solicitar información sobre su formación y experiencia.",
  },
  {
    q: "¿Qué debo tener en cuenta antes de realizarme una cirugía plástica?",
    a: "Debes conocer los riesgos, beneficios y alternativas del procedimiento, informar tus antecedentes médicos, realizarte las valoraciones solicitadas y recibir una explicación clara del proceso de recuperación. La decisión debe tomarse después de una valoración médica individual.",
  },
  {
    q: "¿Cuánto cuesta una cirugía plástica en Cali?",
    a: "El costo depende del procedimiento, la complejidad del caso, las condiciones clínicas y los servicios incluidos en la atención. No existe un precio único aplicable a todas las personas. Para conocer un presupuesto debes solicitar información y una valoración con la institución.",
  },
  {
    q: "¿Puedo conocer las instalaciones de Clínica Tiffany antes de mi procedimiento?",
    a: "Puedes consultar con la institución la posibilidad de programar una visita para conocer sus salas de cirugía, área de recuperación y farmacia habilitada. La disponibilidad de estas visitas debe confirmarse directamente.",
  },
  {
    q: "¿Cómo puedo solicitar una valoración en Clínica Tiffany?",
    a: "Puedes comunicarte mediante el WhatsApp institucional +57 320 2703522 o el correo info@clinicatiffany.com para consultar el proceso y coordinar una valoración médica presencial.",
  },
  {
    q: "¿Clínica Tiffany cuenta con área de recuperación?",
    a: "La institución publica que cuenta con un área de recuperación destinada a la atención postoperatoria inmediata, con recursos de monitorización y personal asistencial.",
  },
  {
    q: "¿Qué profesional determina si puedo realizarme una cirugía plástica?",
    a: "La indicación debe establecerla un médico competente después de revisar tu historia clínica, antecedentes, estado de salud, expectativas y posibles contraindicaciones. No es posible determinar la idoneidad para una cirugía únicamente por fotografías o una consulta comercial.",
  },
];

const proceduresByCategory = categoryOrder.map((category) => ({
  category,
  image: categoryImages[category],
  services: services.filter((service) => service.category === category && service.href),
}));

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/cirugia-plastica-cali#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Cirugía plástica en Cali",
          item: `${siteUrl}/cirugia-plastica-cali`,
        },
      ],
    },
    {
      "@type": "MedicalWebPage",
      "@id": `${siteUrl}/cirugia-plastica-cali#webpage`,
      url: `${siteUrl}/cirugia-plastica-cali`,
      name: "Cirugía plástica en Cali: conoce Clínica Tiffany",
      description:
        "Información sobre cirugía plástica en Cali, procedimientos, instalaciones y criterios para elegir una institución de salud.",
      inLanguage: "es",
      medicalAudience: "Patient",
      about: { "@id": `${siteUrl}/#business` },
      isPartOf: { "@id": `${siteUrl}/#website` },
      primaryImageOfPage: `${siteUrl}/images/schema/25-16x9.webp`,
    },
    {
      "@type": "ItemList",
      "@id": `${siteUrl}/cirugia-plastica-cali#procedimientos`,
      name: "Procedimientos de cirugía plástica disponibles en Clínica Tiffany",
      numberOfItems: services.filter((service) => service.href).length,
      itemListElement: services
        .filter((service) => service.href)
        .map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.title,
          url: `${siteUrl}${service.href}`,
          description: service.description,
        })),
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/cirugia-plastica-cali#faq`,
      url: `${siteUrl}/cirugia-plastica-cali`,
      isPartOf: { "@id": `${siteUrl}/cirugia-plastica-cali#webpage` },
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

const baseMetadata = buildMetadata({
  title: "Cirugía Plástica en Cali | Clínica Tiffany",
  description:
    "Conoce Clínica Tiffany en Cali: procedimientos de cirugía plástica, instalaciones, información institucional y recomendaciones para elegir una clínica y solicitar una valoración médica.",
  path: "/cirugia-plastica-cali",
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    title: "Cirugía Plástica en Cali | Tiffany Esthetic Group IPS",
    description:
      "Conoce los servicios, procedimientos e instalaciones de Clínica Tiffany en Cali y recibe información para iniciar tu proceso de valoración médica.",
  },
  twitter: {
    ...baseMetadata.twitter,
    title: "Cirugía Plástica en Cali | Tiffany Esthetic Group IPS",
    description:
      "Conoce los servicios, procedimientos e instalaciones de Clínica Tiffany en Cali y recibe información para iniciar tu proceso de valoración médica.",
  },
};

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="mb-12 max-w-3xl">
      <span
        className={`font-body text-xs font-semibold uppercase tracking-[0.2em] ${
          light ? "text-accent-light" : "text-primary"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-3 font-heading text-3xl font-bold leading-tight text-balance md:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-text-dark"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 font-body text-base leading-relaxed md:text-lg ${
            light ? "text-white/70" : "text-text-main/75"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default function CirugiaPlasticaCaliPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0F4A44] via-[#17675E] to-[#2FA79C] pt-28 pb-20 md:pt-36 md:pb-28">
          <div className="absolute inset-0" aria-hidden="true">
            <Image
              src="/images/schema/25-16x9.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-25 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F4A44]/95 via-[#0F4A44]/80 to-[#0F4A44]/40" />
            <div className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-white/[0.06] blur-3xl" />
            <div className="absolute -bottom-48 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#2FA79C]/20 blur-3xl" />
          </div>
          <Container>
            <div className="relative z-10 max-w-3xl">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-light" />
                <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                  Clínica Tiffany · Cali, Colombia
                </span>
              </div>
              <h1 className="font-heading text-4xl font-bold leading-[1.08] text-white text-balance md:text-5xl lg:text-6xl">
                Cirugía plástica en Cali: conoce Clínica Tiffany
              </h1>
              <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-white/75 md:text-xl">
                Encontrar una institución adecuada para realizarse una cirugía
                plástica es una decisión que requiere información, orientación
                profesional y verificación de las condiciones de atención.
                <br /><br />
                En Clínica Tiffany, también conocida como Tiffany Esthetic Group
                IPS SAS, reunimos servicios de cirugía corporal, mamaria y
                facial, instalaciones quirúrgicas, área de recuperación y
                acompañamiento profesional en Cali, Colombia.
                <br /><br />
                Conoce nuestros procedimientos, instalaciones e información
                institucional antes de tomar una decisión sobre tu atención.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-body text-base font-bold text-[#0F4A44] shadow-lg transition-all hover:bg-white/90 hover:shadow-xl"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Solicitar valoración médica
                </a>
                <a
                  href="#procedimientos"
                  className="inline-flex items-center justify-center rounded-full border-2 border-white/30 px-7 py-3.5 font-body text-base font-semibold text-white transition-all hover:bg-white/10"
                >
                  Conocer procedimientos
                </a>
              </div>
              <p className="mt-5 max-w-xl font-body text-xs leading-relaxed text-white/50">
                La información de esta página es general y no sustituye una
                valoración médica presencial.
              </p>
            </div>
          </Container>
        </section>

        <section className="border-b border-primary/10 bg-white py-14 md:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
              <div>
                <SectionHeading
                  eyebrow="Información para pacientes"
                  title="¿Dónde encontrar una clínica de cirugía plástica en Cali?"
                />
                <p className="max-w-3xl font-body text-lg leading-relaxed text-text-main">
                  Para elegir una clínica de cirugía plástica en Cali es
                  importante comprobar que la institución esté habilitada en el
                  Registro Especial de Prestadores de Servicios de Salud (REPS),
                  verificar que el cirujano tenga su especialidad registrada en
                  el ReTHUS y conocer las condiciones de las instalaciones
                  donde se realizará el procedimiento. Clínica Tiffany,
                  Tiffany Esthetic Group IPS SAS, ofrece servicios quirúrgicos
                  corporales, mamarios y faciales en Cali.
                </p>
              </div>
              <div className="rounded-3xl bg-primary-soft p-7 md:p-9">
                <p className="font-heading text-2xl font-semibold leading-snug text-primary-deep">
                  Una decisión informada empieza por revisar la institución, el
                  equipo y el plan de atención.
                </p>
                <Link
                  href="/como-saber-si-una-clinica-de-cirugia-plastica-es-segura"
                  className="mt-5 inline-flex items-center font-body text-sm font-bold text-primary-dark underline decoration-primary/30 underline-offset-4 hover:text-primary"
                >
                  Aprende cómo verificar una clínica de cirugía plástica
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-clinic-bg py-16 md:py-24">
          <Container>
            <SectionHeading
              eyebrow="La institución"
              title="Clínica Tiffany · Tiffany Esthetic Group IPS, Cali"
              description="Una institución local para conocer, evaluar y planear tu atención quirúrgica con información clara."
            />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {[
                ["Nombre institucional", clinicData.legalName],
                ["Ubicación", `${clinicData.streetAddress}, ${clinicData.locality}`],
                ["Habilitación", "IPS habilitada por la Secretaría de Salud de Cali"],
                ["Servicios e instalaciones", "Cirugía, recuperación y farmacia habilitada"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-silver/20 bg-white p-6 shadow-sm"
                >
                  <span className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                    {label}
                  </span>
                  <p className="mt-3 font-body text-sm leading-relaxed text-text-main">
                    {value}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 overflow-hidden rounded-3xl border border-silver/20 bg-white shadow-sm">
              <div className="border-b border-silver/15 px-6 py-5 md:px-8">
                <h3 className="font-heading text-2xl font-bold text-text-dark">
                  Datos institucionales
                </h3>
                <p className="mt-2 font-body text-sm text-text-main/65">
                  Información publicada por la institución para consulta de pacientes.
                </p>
              </div>
              <dl className="grid md:grid-cols-2">
                {[
                  ["Nombre", "Clínica Tiffany"],
                  ["Razón social", clinicData.legalName],
                  ["NIT", clinicData.nit],
                  ["Código REPS publicado", clinicData.reps],
                  ["Ciudad", `${clinicData.locality}, ${clinicData.region}`],
                  ["Dirección", `${clinicData.streetAddress}, Comuna 17`],
                  ["Teléfono", clinicData.phone],
                  ["Correo", clinicData.email],
                ].map(([label, value]) => (
                  <div key={label} className="border-b border-silver/10 px-6 py-4 md:px-8">
                    <dt className="font-body text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      {label}
                    </dt>
                    <dd className="mt-1 font-body text-sm leading-relaxed text-text-main">
                      {label === "Correo" ? (
                        <a href={`mailto:${value}`} className="text-primary-dark underline underline-offset-4">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-col gap-3 border-t border-silver/10 px-6 py-5 font-body text-sm md:flex-row md:items-center md:justify-between md:px-8">
                <p className="text-text-main/65">
                  Contrasta la habilitación en los registros oficiales antes de tomar una decisión.
                </p>
                <a
                  href="https://prestadores.minsalud.gov.co/habilitacion/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-bold text-primary-dark underline underline-offset-4"
                >
                  Consultar REPS →
                </a>
              </div>
            </div>
            <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div className="rounded-3xl bg-white p-7 shadow-sm md:p-9">
                <h3 className="font-heading text-2xl font-bold text-text-dark">
                  ¿Qué puedes encontrar en la institución?
                </h3>
                <ul className="mt-6 space-y-4 font-body text-text-main/80">
                  {[
                    "Tres salas de cirugía.",
                    "Área de recuperación postoperatoria.",
                    "Farmacia institucional habilitada.",
                    "Equipo asistencial para el proceso quirúrgico.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/instalaciones"
                  className="mt-7 inline-flex font-body text-sm font-bold text-primary-dark underline decoration-primary/30 underline-offset-4 hover:text-primary"
                >
                  Conocer las instalaciones →
                </Link>
              </div>
              <div className="relative min-h-[300px] overflow-hidden rounded-3xl">
                <Image
                  src="/images/schema/23-4x3.webp"
                  alt="Consultorio de Clínica Tiffany en Cali"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Container>
        </section>

        <section id="procedimientos" className="bg-white py-16 md:py-24">
          <Container>
            <SectionHeading
              eyebrow="Catálogo de atención"
              title="¿Qué procedimientos de cirugía plástica puedes conocer en Clínica Tiffany?"
              description="Los procedimientos de cirugía plástica se agrupan según la región anatómica y el objetivo de cada intervención. En Clínica Tiffany, el catálogo institucional contempla procedimientos corporales, mamarios y faciales, además de diferentes alternativas quirúrgicas combinadas. La elección depende de una valoración médica individual."
            />
            <div className="space-y-16">
              {proceduresByCategory.map(({ category, image, services: categoryServices }) => (
                <div key={category} id={category.toLowerCase().replaceAll(" ", "-")}>
                  <div className="mb-6 border-b border-primary/10 pb-4">
                    <div className="flex items-end justify-between gap-4">
                      <h3 className="font-heading text-2xl font-bold text-text-dark md:text-3xl">
                        {category} en Cali
                      </h3>
                      <span className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                        {categoryServices.length} opciones
                      </span>
                    </div>
                    <p className="mt-3 max-w-3xl font-body text-sm leading-relaxed text-text-main/70">
                      {categoryDescriptions[category]}
                    </p>
                  </div>
                  <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.05}>
                    {categoryServices.map((service) => (
                      <StaggerItem key={service.id}>
                        <Link
                          href={service.href!}
                          className="group flex h-full flex-col overflow-hidden rounded-2xl border border-silver/20 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
                        >
                          <div className="relative h-40 overflow-hidden bg-primary-soft">
                            <Image
                              src={image.src}
                              alt={`${image.alt} relacionada con ${service.title}`}
                              fill
                              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0F4A44]/60 to-transparent" />
                          </div>
                          <div className="flex flex-1 flex-col p-5">
                            <h4 className="font-heading text-xl font-bold text-text-dark group-hover:text-primary-dark">
                              {service.title}
                            </h4>
                            <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-text-main/70">
                              {service.description}
                            </p>
                            <span className="mt-5 font-body text-sm font-bold text-primary-dark">
                              Ver información →
                            </span>
                          </div>
                        </Link>
                      </StaggerItem>
                    ))}
                  </StaggerGrid>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link
                href="/servicios"
                className="inline-flex rounded-full border-2 border-primary px-7 py-3.5 font-body text-sm font-bold text-primary-dark transition-colors hover:bg-primary hover:text-white"
              >
                Ver todos los procedimientos
              </Link>
            </div>
          </Container>
        </section>

        <section className="bg-primary-deep py-16 text-white md:py-24">
          <Container>
            <SectionHeading
              eyebrow="Decisión informada"
              title="Cómo elegir una clínica de cirugía plástica en Cali"
              description="Comparar instituciones con criterios verificables ayuda a orientar la conversación médica y a tomar decisiones responsables."
              light
            />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {criteria.map((item) => (
                <div
                  key={item.number}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] p-6"
                >
                  <span className="font-heading text-3xl text-accent-light">
                    {item.number}
                  </span>
                  <h3 className="mt-5 font-heading text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-white/65">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-4xl font-body text-sm leading-relaxed text-white/65">
              Estos criterios son útiles para comparar instituciones y tomar
              decisiones informadas. Cumplir los requisitos de habilitación no
              significa que una cirugía esté libre de riesgos ni garantiza un
              resultado determinado.
            </p>
            <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 font-body text-sm text-white/65 md:flex-row md:items-center md:justify-between">
              <p>
                Fuentes oficiales para consulta:{" "}
                <a
                  href="https://prestadores.minsalud.gov.co/habilitacion/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4"
                >
                  REPS
                </a>{" "}
                y{" "}
                <a
                  href="https://web.sispro.gov.co/THS/Cliente/ConsultasPublicas/ConsultaPublicaDeTHS.aspx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4"
                >
                  ReTHUS
                </a>
                .
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/como-saber-si-una-clinica-de-cirugia-plastica-es-segura"
                  className="font-bold text-accent-light underline underline-offset-4"
                >
                  Aprende a verificar una clínica →
                </Link>
                <Link
                  href="/instalaciones"
                  className="font-bold text-accent-light underline underline-offset-4"
                >
                  Revisar instalaciones →
                </Link>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-clinic-bg py-16 md:py-24">
          <Container>
            <SectionHeading
              eyebrow="Infraestructura publicada"
              title="Instalaciones para cirugía plástica en Cali"
              description="Conocer el lugar donde se realizará una cirugía es una parte importante del proceso de elección de una institución. Tiffany Esthetic Group IPS cuenta, según la información institucional publicada, con tres salas de cirugía, un área de recuperación y una farmacia habilitada."
            />
            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  title: "Salas de cirugía",
                  text: "Tres salas quirúrgicas equipadas para los servicios ofrecidos por la institución. Su infraestructura incluye equipos de anestesia, monitorización, iluminación quirúrgica y sistemas de apoyo.",
                  image: "/images/schema/25-16x9.webp",
                  alt: "Sala de cirugía de Clínica Tiffany en Cali",
                },
                {
                  title: "Área de recuperación",
                  text: "Espacio destinado a la recuperación postoperatoria inmediata, con atención de enfermería, monitorización de signos vitales y recursos de apoyo asistencial.",
                  image: "/images/schema/23-4x3.webp",
                  alt: "Área de atención de Clínica Tiffany en Cali",
                },
                {
                  title: "Farmacia habilitada",
                  text: "Servicio farmacéutico institucional para la gestión de medicamentos e insumos utilizados durante la atención.",
                  image: "/images/schema/11-1x1.webp",
                  alt: "Área de farmacia e insumos de Clínica Tiffany",
                },
              ].map((facility) => (
                <div
                  key={facility.title}
                  className="overflow-hidden rounded-2xl border border-silver/20 bg-white shadow-sm"
                >
                  <div className="relative h-44">
                    <Image
                      src={facility.image}
                      alt={facility.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-bold text-text-dark">
                      {facility.title}
                    </h3>
                    <p className="mt-3 font-body text-sm leading-relaxed text-text-main/70">
                      {facility.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                ["/images/schema/25-16x9.webp", "Sala quirúrgica"],
                ["/images/schema/23-4x3.webp", "Consultorio"],
                ["/images/schema/22-1x1.webp", "Sala de espera"],
                ["/images/schema/14-4x3.webp", "Equipo asistencial"],
              ].map(([src, alt]) => (
                <div key={src} className="relative h-32 overflow-hidden rounded-xl md:h-40">
                  <Image
                    src={src}
                    alt={`${alt} de Clínica Tiffany en Cali`}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link
                href="/instalaciones"
                className="inline-flex rounded-full border-2 border-primary px-7 py-3 font-body text-sm font-bold text-primary-dark transition-colors hover:bg-primary hover:text-white"
              >
                Conoce nuestras instalaciones
              </Link>
            </div>
          </Container>
        </section>

        <section className="bg-white py-16 md:py-24">
          <Container>
            <SectionHeading
              eyebrow="Proceso de atención"
              title="¿Cómo iniciar un proceso de cirugía plástica en Clínica Tiffany?"
              description="El proceso comienza con una consulta de valoración médica presencial. Durante esta consulta se revisan las condiciones individuales del paciente, sus antecedentes, sus objetivos y las alternativas de tratamiento que pueden considerarse."
            />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
              {[
                ["01", "Solicitud de información", "Comunícate con la institución para conocer los servicios, consultar disponibilidad y resolver dudas iniciales."],
                ["02", "Valoración médica", "El profesional realiza la evaluación clínica y determina si existe una indicación para el procedimiento solicitado."],
                ["03", "Evaluación preoperatoria", "Cuando existe una indicación quirúrgica, se establecen los exámenes, valoraciones y requisitos médicos correspondientes a cada paciente."],
                ["04", "Planificación del procedimiento", "El equipo organiza la atención de acuerdo con el plan médico establecido, las condiciones del paciente y los recursos necesarios."],
                ["05", "Recuperación y seguimiento", "Después del procedimiento se realizan las indicaciones y controles establecidos por el equipo médico."],
              ].map(([number, title, text]) => (
                <div key={number} className="rounded-2xl border border-primary/15 bg-clinic-bg p-5">
                  <span className="font-heading text-3xl text-primary">{number}</span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-text-dark">{title}</h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-text-main/70">{text}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-clinic-bg py-16 md:py-24">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <SectionHeading
                  eyebrow="Ubicación y contacto"
                  title="Conoce la sede de Clínica Tiffany en Cali"
                  description="La sede está ubicada en la Comuna 17. Consulta la dirección, horarios y mapa antes de programar tu visita."
                />
                <div className="space-y-4 font-body text-sm text-text-main/80">
                  <p>
                    <strong className="text-text-dark">Dirección:</strong>{" "}
                    {clinicData.streetAddress}, {clinicData.locality},{" "}
                    {clinicData.region}.
                  </p>
                <p>
                  <strong className="text-text-dark">Teléfono:</strong>{" "}
                  <a href={`tel:${clinicData.phone}`} className="text-primary-dark underline">
                    {clinicData.phone}
                  </a>
                </p>
                <p>
                  <strong className="text-text-dark">Correo:</strong>{" "}
                  <a
                    href={`mailto:${clinicData.email}`}
                    className="text-primary-dark underline"
                  >
                    {clinicData.email}
                  </a>
                </p>
                  <p>
                    <strong className="text-text-dark">Horario:</strong>{" "}
                    Lunes a viernes de 8:00 a. m. a 5:00 p. m.; sábado de 8:00
                    a. m. a 12:00 p. m.
                  </p>
                </div>
                <a
                  href={clinicData.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex rounded-full bg-primary px-6 py-3 font-body text-sm font-bold text-white transition-colors hover:bg-primary-dark"
                >
                  Abrir ubicación en Google Maps
                </a>
                <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 font-body text-sm">
                  <Link href="/equipo" className="font-bold text-primary-dark underline underline-offset-4">
                    Conocer el equipo
                  </Link>
                  <Link href="/resultados" className="font-bold text-primary-dark underline underline-offset-4">
                    Ver resultados
                  </Link>
                  <Link href="/preguntas-frecuentes" className="font-bold text-primary-dark underline underline-offset-4">
                    Preguntas frecuentes
                  </Link>
                </div>
              </div>
              <div className="overflow-hidden rounded-3xl border border-silver/20 bg-white shadow-sm">
                <iframe
                  src={clinicData.mapEmbedUrl}
                  title="Ubicación de Clínica Tiffany · Tiffany Esthetic Group IPS en Cali"
                  width="100%"
                  height="390"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full"
                  style={{ border: 0 }}
                />
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-white py-16 md:py-24">
          <Container>
            <SectionHeading
              eyebrow="Preguntas frecuentes"
              title="Preguntas sobre cirugía plástica en Cali"
              description="Respuestas generales para orientar la búsqueda de una institución y la preparación de una valoración médica."
            />
            <div className="grid gap-5 md:grid-cols-2">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-2xl border border-silver/20 bg-clinic-bg p-6 open:border-primary/30 open:bg-primary-soft/40"
                >
                  <summary className="cursor-pointer list-none pr-8 font-heading text-lg font-bold text-text-dark marker:hidden">
                    <span className="relative">
                      {faq.q}
                      <span className="absolute -right-7 top-1 text-primary transition-transform group-open:rotate-45">
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-4 font-body text-sm leading-relaxed text-text-main/75">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-gradient-to-br from-primary-soft via-white to-primary/10 py-16 md:py-24">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Siguiente paso
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold text-text-dark md:text-5xl">
                Recibe información sobre tu proceso
              </h2>
              <p className="mx-auto mt-5 max-w-2xl font-body text-base leading-relaxed text-text-main/75 md:text-lg">
                Comunícate con Clínica Tiffany para resolver tus preguntas y
                solicitar información sobre una valoración médica en Cali.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-body font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:shadow-xl"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Escribir por WhatsApp
              </a>
              <p className="mt-5 font-body text-xs text-text-main/50">
                La indicación, los riesgos y el plan de atención se determinan
                durante la valoración médica.
              </p>
            </div>
          </Container>
        </section>
      </article>
    </>
  );
}
