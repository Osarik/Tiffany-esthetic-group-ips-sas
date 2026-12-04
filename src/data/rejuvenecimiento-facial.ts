export interface OfficialSource {
  entity: string;
  label: string;
  url: string;
  note: string;
}

export interface ZoneOption {
  title: string;
  signs: string[];
  technique: string;
  href: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export interface ComparisonRow {
  label: string;
  lifting: string;
  nonsurgical: string;
}

export interface ProcedureStep {
  number: string;
  title: string;
  description: string;
}

export interface CarePhase {
  period: string;
  title: string;
  items: string[];
}

export interface FacialFaq {
  q: string;
  a: string;
}

export const LAST_REVIEWED = "2026-12-02";

export const SCCP_URL =
  "https://cirugiaplastica.org.co/procedimientos/estiramiento-facial-o-ritidoplastia";
export const ISAPS_FACELIFT_URL =
  "https://isaps.org/discover/patients-home/procedures/face-head-procedures/facelift";
export const ASPS_FACELIFT_URL =
  "https://www.plasticsurgery.org/cosmetic-procedures/facelift";
export const ASPS_FACELIFT_RISKS_URL =
  "https://www.plasticsurgery.org/cosmetic-procedures/facelift/safety";
export const REPS_URL = "https://prestadores.minsalud.gov.co/habilitacion";
export const RETHUS_URL =
  "https://web.sispro.gov.co/THS/Cliente/ConsultasPublicas/ConsultaPublicaDeTHxIdentificacion.aspx";

export const zoneOptions: ZoneOption[] = [
  {
    title: "Mirada y párpados",
    signs: [
      "Exceso de piel en el párpado superior",
      "Bolsas de grasa en el párpado inferior",
      "Sensación de cansancio aunque hayas dormido",
    ],
    technique: "Blefaroplastia superior, inferior o combinada",
    href: "/blefaroplastia",
  },
  {
    title: "Tercio medio",
    signs: [
      "Pómulos y mejillas descendidos",
      "Surcos nasogenianos marcados",
      "Pérdida de volumen en la zona central",
    ],
    technique: "Lifting de tercio medio",
    href: "/ritidoplastia-tercio-medio",
  },
  {
    title: "Tercio inferior y cuello",
    signs: [
      "Mandíbula sin definición",
      "Papada y flacidez bajo el mentón",
      "Piel laxa en el cuello",
    ],
    technique: "Lifting de tercio inferior",
    href: "/ritidoplastia-tercio-inferior",
  },
  {
    title: "Rostro y cuello",
    signs: [
      "Flacidez generalizada del óvalo facial",
      "Descenso de mejillas y surcos profundos",
      "Cuello y papada con pérdida de contorno",
    ],
    technique: "Ritidoplastia completa o lifting facial",
    href: "/lifting-facial",
    secondaryHref: "/ritidoplastia-completa",
    secondaryLabel: "Ver ritidoplastia completa →",
  },
];

export const comparisonRows: ComparisonRow[] = [
  {
    label: "Qué hace",
    lifting:
      "Reposiciona los tejidos profundos, retira el exceso de piel y redefine el contorno facial y cervical.",
    nonsurgical:
      "Hilos, láser, radiofrecuencia o rellenos actúan sobre la piel o el volumen, pero no retiran el exceso de piel.",
  },
  {
    label: "Cuándo puede tener sentido",
    lifting:
      "Flacidez moderada o avanzada, exceso de piel, pérdida de definición mandibular o cervical.",
    nonsurgical:
      "Flacidez leve, calidad de piel, arrugas finas o pérdida de volumen, según valoración.",
  },
  {
    label: "Límite principal",
    lifting:
      "Es una cirugía: requiere anestesia, exámenes, recuperación y aceptar cicatrices.",
    nonsurgical:
      "No reemplaza un lifting cuando hay ptosis y exceso de piel significativos.",
  },
  {
    label: "Resultado",
    lifting:
      "Duradero, pero no permanente: el envejecimiento continúa.",
    nonsurgical:
      "Puede ser temporal y depende del tratamiento; no corrige la laxitud profunda.",
  },
];

export const procedureSteps: ProcedureStep[] = [
  {
    number: "01",
    title: "Valoración y análisis facial",
    description:
      "Revisamos tu historia clínica, la calidad de la piel, la flacidez por zonas, la posición de los pómulos y el contorno mandibular. Tomamos registros fotográficos y hablamos de expectativas.",
  },
  {
    number: "02",
    title: "Plan quirúrgico personalizado",
    description:
      "El cirujano define la técnica: lifting facial, ritidoplastia completa, tercio medio, tercio inferior o blefaroplastia complementaria. La edad no decide la técnica; la anatomía sí.",
  },
  {
    number: "03",
    title: "Preparación y exámenes",
    description:
      "Solicitamos los exámenes preoperatorios y la valoración de anestesia. Se suspende el tabaco, se revisan medicamentos que aumentan el sangrado y se indica el ayuno.",
  },
  {
    number: "04",
    title: "Cirugía",
    description:
      "Se realizan las incisiones en los pliegues naturales y la línea del cabello, se reposicionan los tejidos profundos, se reseca el exceso de piel y se cierra por planos. Puede dejar drenajes y vendaje compresivo.",
  },
  {
    number: "05",
    title: "Seguimiento y cuidados",
    description:
      "Retiramos drenajes y puntos según la zona, revisamos la cicatrización y ajustamos el retorno a la actividad. La recuperación se acompaña con controles programados.",
  },
];

export const candidateYes: string[] = [
  "Tienes flacidez facial o cervical visible.",
  "Hay exceso de piel o pérdida de definición del óvalo facial.",
  "Buscas un resultado duradero, no un cambio temporal.",
  "Tu estado de salud permite una cirugía y tienes exámenes.",
  "No fumas o puedes suspender la nicotina antes y después.",
  "Tienes expectativas realistas y aceptas el plan de recuperación.",
];

export const candidateReview: string[] = [
  "Tu flacidez es leve y prefieres empezar por opciones no quirúrgicas.",
  "Tienes una enfermedad no controlada o un trastorno de coagulación.",
  "Fumas y no puedes suspender la nicotina en el periodo perioperatorio.",
  "Buscas eliminar todas las arrugas finas solo con lifting.",
  "Esperas un resultado sin cicatrices o sin tiempo de recuperación.",
  "No puedes cumplir los controles ni el cuidado de las incisiones.",
];

export const carePhases: CarePhase[] = [
  {
    period: "Antes de la cirugía",
    title: "Prepara tu salud y tu agenda",
    items: [
      "Suspende el tabaco al menos 2 semanas antes, como recomienda la SCCP.",
      "Informa si tomas aspirina, antiinflamatorios, vitamina E, omega 3, ginkgo u otros productos naturistas.",
      "Asegura el control de tu presión arterial y sigue los exámenes preoperatorios indicados.",
      "Organiza acompañante, transporte y un espacio cómodo para dormir con la cabeza elevada.",
    ],
  },
  {
    period: "Primeras 24 a 48 horas",
    title: "Drenaje, compresión y cabeza elevada",
    items: [
      "Usa el vendaje compresivo y los drenajes indicados; la SCCP describe su retiro al día siguiente.",
      "Mantén la cabecera elevada a unos 30° para favorecer el drenaje de la inflamación.",
      "Levántate y deambula al día siguiente; evita estar acostado todo el tiempo.",
      "Aplica frío según indicación y toma estrictamente los medicamentos formulados.",
    ],
  },
  {
    period: "Primera semana",
    title: "Puntos, edema y cicatrices",
    items: [
      "Los puntos de párpados suelen retirarse entre el día 3 y 5; el resto entre el día 8 y 14.",
      "El edema y los moretones alcanzan su pico y empiezan a ceder hacia las dos semanas.",
      "Duerme con la cabeza elevada; evita agacharte, hacer esfuerzos o mover la cabeza bruscamente.",
      "Puedes lavar el cabello y ducharte según la indicación; usa maquillaje después de la primera semana.",
    ],
  },
  {
    period: "Primer mes",
    title: "Retorno gradual y protección solar",
    items: [
      "La SCCP describe el regreso a las labores cotidianas entre los días 10 y 15, según tu ocupación.",
      "Evita por un mes ejercicio fuerte, tintura, tabaco, piscinas y saunas.",
      "Usa protector solar durante 6 meses y evita la exposición directa al sol por al menos 3 meses.",
      "Asiste a los controles y reporta cambios de color, dolor intenso o secreción.",
    ],
  },
  {
    period: "Meses 1 a 6",
    title: "Maduración del resultado",
    items: [
      "La sensibilidad puede tardar hasta 6 meses en recuperarse por completo.",
      "Las cicatrices continúan madurando; el resultado se aprecia mejor entre los 3 y 6 meses.",
      "Mantén una rutina de cuidado de la piel y protección solar.",
      "El envejecimiento continúa: el lifting mejora el aspecto, no detiene el paso del tiempo.",
    ],
  },
];

export const careKit: string[] = [
  "Almohadas para dormir con la cabeza elevada",
  "Gasas y solución antiséptica indicada",
  "Medicamentos formulados",
  "Compresas frías o vendaje según indicación",
  "Protector solar facial",
  "Sombrero o gorra de ala ancha",
  "Acompañante y transporte el día de la cirugía",
];

export const careAvoid: string[] = [
  "Tabaco y nicotina durante la recuperación",
  "Ejercicio fuerte, agacharte o levantar peso",
  "Sol directo, piscinas y saunas",
  "Tinturas y tratamientos capilares durante el primer mes",
  "Aspirina o antiinflamatorios sin autorización",
  "Dormir plano o retirar puntos por tu cuenta",
];

export const redFlags: string[] = [
  "Aumento rápido del volumen facial o del cuello.",
  "Dolor que no cede con los analgésicos formulados.",
  "Cambio de coloración de la piel o aparición de ampollas.",
  "Visión borrosa permanente.",
  "Vómito incontrolable.",
  "Alteración de la respiración.",
];

export const riskItems: Array<{ title: string; description: string }> = [
  {
    title: "Hematoma",
    description:
      "Acumulación de sangre bajo la piel. Puede requerir drenaje y es una de las complicaciones que exige valoración oportuna.",
  },
  {
    title: "Lesión del nervio facial",
    description:
      "Puede causar debilidad temporal o, en casos raros, permanente de algunos músculos de la cara. La técnica y la experiencia del cirujano importan.",
  },
  {
    title: "Infección",
    description:
      "Fiebre, enrojecimiento, calor, pus o dolor intenso requieren evaluación médica inmediata.",
  },
  {
    title: "Necrosis cutánea",
    description:
      "Pérdida de piel por compromiso de la circulación. El tabaquismo aumenta el riesgo de forma importante.",
  },
  {
    title: "Asimetría y irregularidades",
    description:
      "Puede presentarse por diferencias anatómicas o cicatrización. Los controles permiten evaluar su evolución.",
  },
  {
    title: "Pérdida de cabello o cicatrices",
    description:
      "Puede aparecer caída temporal o permanente de cabello en las incisiones y cicatrices gruesas o ensanchadas.",
  },
  {
    title: "Revisión quirúrgica",
    description:
      "Algunos casos requieren retoques o revisión por cicatrices, asimetría o resultado insuficiente.",
  },
  {
    title: "Riesgos de la anestesia",
    description:
      "Toda cirugía con anestesia general o sedación implica riesgos cardiovasculares y respiratorios. La valoración preanestésica es obligatoria.",
  },
];

export const trustPoints: Array<{ title: string; description: string }> = [
  {
    title: "IPS habilitada",
    description:
      "Tiffany Esthetic Group IPS SAS está inscrita en el REPS con el código 7600113199-01 y cumple la Resolución 3100 de 2019.",
  },
  {
    title: "Quirófanos y recuperación",
    description:
      "Contamos con 3 quirófanos equipados, área de recuperación, esterilización y farmacia para el proceso quirúrgico.",
  },
  {
    title: "Equipo especializado",
    description:
      "Cirujanos plásticos miembros de la SCCP y anestesiólogos con formación certificada acompañan tu procedimiento.",
  },
  {
    title: "Valoración y seguimiento",
    description:
      "La indicación se confirma en consulta presencial, con exámenes preoperatorios, consentimiento informado y controles.",
  },
];

export const faqs: FacialFaq[] = [
  {
    q: "¿Qué es el rejuvenecimiento facial quirúrgico?",
    a: "Es el conjunto de procedimientos que tratan la flacidez y el exceso de piel del rostro y el cuello. Incluye el lifting facial o ritidectomía, las ritidoplastias por zonas y la blefaroplastia como complemento de la mirada. No es un único procedimiento ni todos los pacientes necesitan lo mismo.",
  },
  {
    q: "¿Lifting facial y ritidoplastia son lo mismo?",
    a: "Sí. La SCCP denomina el procedimiento «estiramiento facial o ritidoplastia» y también lo llama lifting facial o ritidectomía. El objetivo es reposicionar los tejidos, retirar el exceso de piel y mejorar los ángulos del rostro y el cuello.",
  },
  {
    q: "¿Qué lifting necesito?",
    a: "Depende de la zona de flacidez. Si el problema está en los párpados, se valora blefaroplastia; si está en pómulos y surcos, un lifting de tercio medio; si está en mandíbula, papada y cuello, un lifting de tercio inferior; si es generalizado, una ritidoplastia completa. La valoración presencial define la técnica.",
  },
  {
    q: "¿A qué edad se recomienda un lifting facial?",
    a: "La edad no es el criterio principal. La SCCP describe como candidatos a hombres y mujeres mayores de 40 años con exceso de piel y pérdida de tono, pero la indicación depende del grado de flacidez, la calidad de la piel y tu estado de salud. Hay personas que se benefician antes o después.",
  },
  {
    q: "¿El lifting elimina las arrugas finas?",
    a: "No del todo. El lifting reposiciona los tejidos y retira el exceso de piel, pero las arrugas finas y la calidad de la piel pueden requerir tratamientos complementarios. La SCCP aclara que la cirugía mejora el aspecto, pero no detiene el envejecimiento.",
  },
  {
    q: "¿Quedan cicatrices visibles?",
    a: "Las incisiones se ubican en la línea del cabello y en los pliegues alrededor de la oreja. Las cicatrices maduran y se atenúan, pero no desaparecen por completo. La SCCP advierte que algunas personas pueden desarrollar cicatrices gruesas o ensanchadas que requieren manejo.",
  },
  {
    q: "¿Cuánto dura el resultado del lifting facial?",
    a: "Es un resultado duradero, pero no permanente. La ISAPS explica que el lifting mejora los signos de envejecimiento, pero no interrumpe el proceso natural. La duración depende de tu genética, calidad de piel, exposición solar, peso y hábitos.",
  },
  {
    q: "¿Cuándo puedo volver a trabajar?",
    a: "La SCCP describe el regreso a las labores cotidianas entre los días 10 y 15 después de la cirugía, según tu ocupación y evolución. El ejercicio fuerte, la tintura, el tabaco, las piscinas y las saunas deben evitarse durante el primer mes.",
  },
  {
    q: "¿Puedo combinar el lifting con blefaroplastia?",
    a: "Sí, es una combinación frecuente cuando hay envejecimiento de la mirada y flacidez facial. La indicación y la seguridad de combinarlas dependen de tu estado de salud, la extensión de la cirugía y la valoración de anestesia. El plan se define en consulta.",
  },
  {
    q: "¿Es seguro operarme si tengo hipertensión?",
    a: "La SCCP señala que una persona hipertensa puede operarse si la presión está controlada. También es importante informar enfermedades cardiovasculares, diabetes, problemas de coagulación, glaucoma u ojo seco. La valoración preoperatoria y la aprobación de anestesia son obligatorias.",
  },
  {
    q: "¿Cuánto cuesta un rejuvenecimiento facial en Cali?",
    a: "El valor depende de la técnica, las zonas tratadas, la anestesia, los exámenes y el seguimiento. Se entrega después de la valoración médica, porque no todos los casos requieren el mismo plan. Desconfía de precios cerrados por chat sin evaluación presencial.",
  },
  {
    q: "¿Atienden pacientes de otras ciudades?",
    a: "Sí. Puedes agendar tu valoración en Cali y coordinar los controles según tu evolución. El cirujano define cuándo puedes viajar y cómo hacer seguimiento si vives fuera de la ciudad.",
  },
  {
    q: "¿Dónde se realiza el rejuvenecimiento facial en Cali?",
    a: "En Tiffany Esthetic Group IPS SAS, Carrera 85C # 13A-1-25, Comuna 17, Cali, Valle del Cauca. La valoración y la cirugía se realizan en una IPS habilitada con quirófanos y área de recuperación. Puedes verificar la sede y el servicio en el REPS antes de pagar.",
  },
];

export const officialSources: OfficialSource[] = [
  {
    entity: "Sociedad Colombiana de Cirugía Plástica Estética y Reconstructiva (SCCP)",
    label: "Estiramiento facial o ritidoplastia",
    url: SCCP_URL,
    note: "Indicaciones, preparación, cuidados, signos de alarma y complicaciones del lifting facial.",
  },
  {
    entity: "ISAPS",
    label: "Facelift: Rhytidectomy",
    url: ISAPS_FACELIFT_URL,
    note: "Guía para pacientes sobre técnica, recuperación, riesgos y duración de los resultados.",
  },
  {
    entity: "American Society of Plastic Surgeons (ASPS)",
    label: "Facelift Surgery",
    url: ASPS_FACELIFT_URL,
    note: "Información general sobre el lifting facial, candidatos y expectativas.",
  },
  {
    entity: "American Society of Plastic Surgeons (ASPS)",
    label: "Facelift: risks and safety",
    url: ASPS_FACELIFT_RISKS_URL,
    note: "Riesgos de la cirugía, incluidos hematoma, lesión nerviosa, necrosis y revisión.",
  },
  {
    entity: "Ministerio de Salud y Protección Social",
    label: "Resolución 3100 de 2019: habilitación de servicios de salud",
    url: "https://www.minsalud.gov.co/Normatividad_Nuevo/Resoluci%C3%B3n%20No.%203100%20de%202019.pdf",
    note: "Condiciones de habilitación de la IPS y de los servicios quirúrgicos.",
  },
  {
    entity: "Ministerio de Salud y Protección Social",
    label: "REPS: consulta de prestadores y servicios habilitados",
    url: REPS_URL,
    note: "Consulta pública para verificar la habilitación de la IPS.",
  },
  {
    entity: "Ministerio de Salud y Protección Social",
    label: "ReTHUS: consulta pública del talento humano en salud",
    url: RETHUS_URL,
    note: "Permite verificar la especialidad y las sanciones del cirujano.",
  },
];
