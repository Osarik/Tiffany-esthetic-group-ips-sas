export interface SafetyStep {
  id: string;
  number: string;
  title: string;
  summary: string;
  points: string[];
  warning: string;
}

export interface SafetyRequirement {
  standard: string;
  whatToCheck: string;
}

export interface SafetyFaq {
  q: string;
  a: string;
}

export interface OfficialSource {
  entity: string;
  label: string;
  url: string;
}

/**
 * Revisor médico: dejar en null hasta tener nombre, tarjeta profesional y
 * número de ReTHUS. Cuando esté disponible, la página lo mostrará en el
 * bloque de revisión y en el schema como `reviewedBy`.
 */
export const medicalReviewer: {
  name: string;
  title: string;
  rethus: string;
} | null = null;

export const LAST_REVIEWED = "2026-12-04";
export const LAST_REVIEWED_LABEL = "4 de diciembre de 2026";

export const safetySteps: SafetyStep[] = [
  {
    id: "reps",
    number: "01",
    title: "Verifica la habilitación de la clínica en el REPS",
    summary:
      "El REPS es el registro público del Ministerio de Salud donde debe estar inscrita toda IPS que presta servicios de salud en Colombia. Si la clínica no está ahí, no está habilitada para operar.",
    points: [
      "Ingresa a prestadores.minsalud.gov.co/habilitacion y entra como invitado.",
      "Busca por nombre, NIT o código de habilitación.",
      "Confirma que la sede que aparece coincida con la dirección donde te van a operar.",
      "Revisa que el servicio de cirugía plástica esté habilitado en esa sede, no solo en otra.",
    ],
    warning:
      "Si la clínica no aparece, si el servicio no está habilitado o si la dirección no coincide, no es un lugar habilitado para operarte.",
  },
  {
    id: "rethus",
    number: "02",
    title: "Verifica al cirujano en el ReTHUS",
    summary:
      "El ReTHUS es el registro único del talento humano en salud. Allí se ve la profesión, la especialidad y las sanciones ético-disciplinarias del profesional.",
    points: [
      "Consulta en web.sispro.gov.co con el número de cédula del cirujano.",
      "Confirma que la especialidad registrada sea «Cirugía Plástica, Estética y Reconstructiva».",
      "Verifica que no tenga sanciones ético-disciplinarias.",
      "Contrasta el nombre con el que aparece en la publicidad y en el consentimiento.",
      "La SCCP es un gremio científico: pertenecer a él suma, pero no es un requisito legal para ejercer.",
    ],
    warning:
      "Que aparezca como «médico general» no lo habilita para operar cirugía plástica. Si no tiene la especialidad registrada, no es cirujano plástico.",
  },
  {
    id: "instalaciones",
    number: "03",
    title: "Revisa las instalaciones y el quirófano",
    summary:
      "Una cirugía plástica requiere un quirófano habilitado, esterilización, farmacia y área de recuperación. No es un procedimiento de consultorio.",
    points: [
      "Pide ver el quirófano y el área de recuperación.",
      "Confirma que exista esterilización y farmacia habilitada.",
      "Pregunta por la Resolución 3100 de 2019 y el plan de seguridad del paciente.",
      "Desconfía si te proponen operar en un spa, apartamento u oficina sin quirófano.",
    ],
    warning:
      "Un lugar sin quirófano habilitado no puede garantizar condiciones de asepsia, anestesia ni manejo de complicaciones.",
  },
  {
    id: "equipo",
    number: "04",
    title: "Confirma el equipo de anestesia y recuperación",
    summary:
      "La seguridad de una cirugía no depende solo del cirujano. El anestesiólogo, el instrumentador y la enfermería recuperadora son parte del equipo.",
    points: [
      "Pregunta quién administra la anestesia y si es anestesiólogo certificado.",
      "Confirma que haya instrumentador quirúrgico y circulante.",
      "Verifica que exista área de recuperación con enfermería.",
      "Pregunta cómo se maneja una complicación o una urgencia.",
    ],
    warning:
      "Si la anestesia la administra el mismo cirujano o no hay área de recuperación, el riesgo aumenta.",
  },
  {
    id: "valoracion",
    number: "05",
    title: "Exige una valoración presencial y exámenes preoperatorios",
    summary:
      "La decisión no se toma por chat ni por redes sociales. Una valoración presencial permite evaluar tu anatomía, tu historia clínica y los riesgos de tu caso.",
    points: [
      "Exige una consulta presencial antes de cualquier pago.",
      "Confirma que soliciten los exámenes preoperatorios que tu caso requiera.",
      "Pregunta por tus antecedentes y por las contraindicaciones.",
      "Desconfía de cotizaciones por chat sin evaluación médica.",
    ],
    warning:
      "Si te dan un precio cerrado sin verte, o te piden abono antes de la valoración, es una señal de alerta.",
  },
  {
    id: "seguimiento",
    number: "06",
    title: "Revisa el consentimiento, la recuperación y el seguimiento",
    summary:
      "La cirugía no termina en el quirófano. Un plan claro de recuperación y controles programados es parte de la seguridad.",
    points: [
      "Lee el consentimiento informado y pregunta los riesgos.",
      "Pide el plan de recuperación y los signos de alarma.",
      "Confirma quién te atiende si hay una complicación.",
      "Verifica que haya controles postoperatorios programados.",
    ],
    warning:
      "Si no te entregan consentimiento por escrito o no hay un canal claro para urgencias, no avances.",
  },
];

export const safetyRequirements: SafetyRequirement[] = [
  {
    standard: "Talento humano",
    whatToCheck:
      "Cirujano con especialidad registrada en el ReTHUS, anestesiólogo y personal de apoyo.",
  },
  {
    standard: "Infraestructura",
    whatToCheck:
      "Quirófano, área de recuperación, esterilización y áreas limpias.",
  },
  {
    standard: "Dotación",
    whatToCheck:
      "Equipos quirúrgicos y de monitoreo disponibles y funcionales.",
  },
  {
    standard: "Medicamentos y dispositivos",
    whatToCheck:
      "Farmacia habilitada e insumos con registro sanitario vigente.",
  },
  {
    standard: "Procesos prioritarios",
    whatToCheck:
      "Protocolos de cirugía segura, consentimiento informado y manejo de complicaciones.",
  },
  {
    standard: "Historia clínica",
    whatToCheck:
      "Registro completo de la valoración, la cirugía y el seguimiento.",
  },
  {
    standard: "Interdependencia",
    whatToCheck:
      "Servicios de apoyo y referencia para complicaciones.",
  },
];

export const eliminatoryWarningSigns: string[] = [
  "No aparece en el REPS o el servicio de cirugía plástica no está habilitado en esa sede.",
  "El cirujano no aparece en el ReTHUS con la especialidad de cirugía plástica.",
  "Te proponen operar en un spa, apartamento, oficina o consultorio sin quirófano habilitado.",
  "No hay anestesiólogo ni área de recuperación para el procedimiento.",
  "No hacen valoración presencial ni solicitan exámenes preoperatorios antes de cobrar.",
];

export const cumulativeWarningSigns: string[] = [
  "Te presionan con descuentos, cupos limitados u ofertas que vencen hoy.",
  "Te piden pagos en efectivo sin factura.",
  "Todo se maneja por redes sociales, sin dirección verificable.",
  "No te entregan consentimiento informado ni historia clínica.",
  "Prometen resultados garantizados o «cero riesgos».",
  "Evitan responder por escrito quién es el cirujano y qué registros tiene.",
];

export const safetyChecklist: string[] = [
  "Consulté la clínica en el REPS y el servicio está habilitado.",
  "La dirección de la sede coincide con el lugar donde me van a operar.",
  "Consulté al cirujano en el ReTHUS y tiene la especialidad registrada.",
  "El cirujano no registra sanciones ético-disciplinarias.",
  "Verifiqué si el cirujano está certificado por la SCCP.",
  "Conocí el quirófano y el área de recuperación.",
  "Confirmé que hay anestesiólogo, instrumentador y enfermería.",
  "Me hicieron valoración presencial antes de pagar.",
  "Me solicitaron exámenes preoperatorios.",
  "Leí y entendí el consentimiento informado.",
  "Tengo claro el plan de recuperación y los controles.",
  "La clínica me dio factura y un canal de contacto formal.",
];

export const safetyFaqs: SafetyFaq[] = [
  {
    q: "¿Cómo saber si una clínica de cirugía plástica es segura?",
    a: "Debe cumplir unos mínimos verificables: IPS habilitada en el REPS, cirujano con la especialidad de cirugía plástica registrada en el ReTHUS y procedimiento en un quirófano habilitado con anestesiólogo y área de recuperación. Si falta uno de esos mínimos, no avances. Cumplirlos reduce el riesgo, pero no garantiza por sí solo un resultado ni elimina todos los riesgos.",
  },
  {
    q: "¿Cómo verificar si una clínica está habilitada en Colombia?",
    a: "Entra a prestadores.minsalud.gov.co/habilitacion como invitado y busca por nombre, NIT o código. Revisa que la sede coincida con la dirección real y que el servicio de cirugía plástica aparezca habilitado en esa sede. La habilitación se rige por la Resolución 3100 de 2019.",
  },
  {
    q: "¿Qué es el REPS y cómo consultarlo?",
    a: "El REPS es el Registro Especial de Prestadores de Servicios de Salud del Ministerio de Salud. Allí se inscriben las IPS y los servicios que pueden prestar. La consulta es pública y gratuita en prestadores.minsalud.gov.co/habilitacion, sin necesidad de usuario propio.",
  },
  {
    q: "¿Qué es el ReTHUS y cómo verificar un médico?",
    a: "El ReTHUS es el Registro Único Nacional del Talento Humano en Salud, creado por la Ley 1164 de 2007. Se consulta en web.sispro.gov.co con la cédula. Muestra la profesión, la especialidad y las sanciones ético-disciplinarias del profesional.",
  },
  {
    q: "¿Cómo saber si un cirujano plástico es certificado?",
    a: "En el ReTHUS debe aparecer la especialidad «Cirugía Plástica, Estética y Reconstructiva». La certificación de la SCCP es un reconocimiento adicional del gremio, no un requisito legal. Un médico general sin esa especialidad no es cirujano plástico, aunque realice procedimientos estéticos.",
  },
  {
    q: "¿Qué requisitos debe cumplir una clínica de cirugía plástica?",
    a: "Debe cumplir los estándares de la Resolución 3100 de 2019: talento humano, infraestructura, dotación, medicamentos y dispositivos, procesos prioritarios, historia clínica e interdependencia. En la práctica, eso se traduce en quirófano habilitado, anestesiólogo, esterilización, farmacia y área de recuperación. La acreditación en salud es un nivel superior voluntario, no un requisito legal.",
  },
  {
    q: "¿Cómo identificar una clínica clandestina?",
    a: "Hay señales eliminatorias: no aparece en el REPS, el cirujano no tiene la especialidad en el ReTHUS, o te proponen operar sin quirófano habilitado, anestesiólogo y recuperación. Cualquiera de ellas basta para no operarte allí. Otras señales, como presión comercial, pagos sin factura o promesas de «cero riesgos», suman riesgo y no se compensan con una buena fachada.",
  },
  {
    q: "¿Qué revisar antes de una cirugía plástica?",
    a: "Revisa la habilitación de la clínica, la especialidad del cirujano, las instalaciones, el equipo de anestesia, los exámenes preoperatorios, el consentimiento informado y el plan de recuperación. Si algo no te lo pueden demostrar por escrito, no avances.",
  },
  {
    q: "¿Es obligatorio que el cirujano pertenezca a la SCCP?",
    a: "No. La SCCP es un gremio científico voluntario. La obligación legal es tener el título de especialista y estar inscrito en el ReTHUS. Pertenecer a la SCCP suma en actualización y compromiso ético, pero no es un requisito para ejercer ni reemplaza el registro oficial.",
  },
  {
    q: "¿Cómo denunciar una clínica irregular en Colombia?",
    a: "Puedes radicar una PQRD en la Superintendencia Nacional de Salud a través de supersalud.gov.co, o acudir a la Secretaría de Salud de tu ciudad. Guarda publicidad, recibos, mensajes y cualquier documento que sirva como evidencia.",
  },
  {
    q: "¿Cómo verificar una clínica de cirugía plástica en Cali?",
    a: "Además de consultar el REPS y el ReTHUS, verifica que la dirección de la sede coincida con la dirección publicada, que el servicio de cirugía plástica esté habilitado en esa sede y que puedas visitar el quirófano y el área de recuperación. En Cali, la Secretaría de Salud municipal es la autoridad de vigilancia; también puedes radicar una PQRD en la Superintendencia Nacional de Salud.",
  },
];

export const officialSources: OfficialSource[] = [
  {
    entity: "Ministerio de Salud y Protección Social",
    label: "ReTHUS: Registro Único Nacional del Talento Humano en Salud",
    url: "https://www.minsalud.gov.co/salud/PO/Paginas/registro-unico-nacional-del-talento-humano-en-salud-rethus.aspx",
  },
  {
    entity: "Ministerio de Salud y Protección Social",
    label: "Consulta pública del ReTHUS (SISPRO)",
    url: "http://web.sispro.gov.co/THS/Cliente/ConsultasPublicas/ConsultaPublicaDeTHxIdentificacion.aspx",
  },
  {
    entity: "Ministerio de Salud y Protección Social",
    label: "REPS: consulta de prestadores y servicios habilitados",
    url: "https://prestadores.minsalud.gov.co/habilitacion",
  },
  {
    entity: "Ministerio de Salud y Protección Social",
    label: "Resolución 3100 de 2019: habilitación de servicios de salud",
    url: "https://www.minsalud.gov.co/Normatividad_Nuevo/Resoluci%C3%B3n%20No.%203100%20de%202019.pdf",
  },
  {
    entity: "Ministerio de Salud y Protección Social",
    label: "Instituciones Prestadoras de Salud acreditadas",
    url: "https://minsalud.gov.co/salud/CAS/Paginas/instituciones-prestadoras-de-salud-ips-acreditadas.aspx",
  },
  {
    entity: "Ministerio de Salud y Protección Social",
    label: "Seguridad del paciente",
    url: "https://www.minsalud.gov.co/salud/CAS/paginas/seguridad-del-paciente.aspx",
  },
  {
    entity: "Superintendencia Nacional de Salud",
    label: "Peticiones, quejas, reclamos y denuncias (PQRD)",
    url: "https://www.supersalud.gov.co/es-co/atencion-ciudadano/pqrd",
  },
  {
    entity: "Superintendencia Nacional de Salud",
    label: "Derechos y deberes del paciente",
    url: "https://www.supersalud.gov.co/es-co/atencion-ciudadano/derechos-y-deberes",
  },
  {
    entity: "Sociedad Colombiana de Cirugía Plástica Estética y Reconstructiva",
    label: "Directorio de cirujanos miembros (gremio científico, no requisito legal)",
    url: "https://cirugiaplastica.org.co/buscar-cirujano/",
  },
];
