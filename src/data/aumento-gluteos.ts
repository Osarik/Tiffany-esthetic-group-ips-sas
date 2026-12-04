export interface OfficialSource {
  entity: string;
  label: string;
  url: string;
  note: string;
}

export interface ComparisonRow {
  label: string;
  injection: string;
  liposculpture: string;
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

export interface GluteosFaq {
  q: string;
  a: string;
}

export const LAST_REVIEWED = "2026-12-02";

export const SCCP_URL =
  "https://cirugiaplastica.org.co/procedimientos/aumento-de-gluteos";
export const REPS_URL = "https://prestadores.minsalud.gov.co/habilitacion";
export const RETHUS_URL =
  "https://web.sispro.gov.co/THS/Cliente/ConsultasPublicas/ConsultaPublicaDeTHxIdentificacion.aspx";

export const comparisonRows: ComparisonRow[] = [
  {
    label: "Objetivo principal",
    injection:
      "Aumentar el volumen y la proyección de los glúteos con grasa de tu propio cuerpo.",
    liposculpture:
      "Moldear el contorno corporal completo; los glúteos pueden formar parte del plan o no.",
  },
  {
    label: "Punto de partida",
    injection:
      "Necesitas grasa disponible en zonas donantes como abdomen, flancos o espalda.",
    liposculpture:
      "Se indica cuando hay exceso de grasa localizada y un objetivo de contorno corporal.",
  },
  {
    label: "Alcance",
    injection:
      "La zona receptora es el glúteo; la extracción se hace en las áreas donantes.",
    liposculpture:
      "Puede abordar abdomen, flancos, espalda, muslos y glúteos en una misma cirugía.",
  },
  {
    label: "Relación entre ambas",
    injection:
      "Es una técnica que puede formar parte de una lipoescultura con transferencia glútea.",
    liposculpture:
      "Es un plan integral de liposucción y moldeamiento que puede incluir la lipoinyección glútea.",
  },
  {
    label: "Cómo se nombra",
    injection:
      "Lipoinyección glútea o transferencia de grasa autóloga a los glúteos.",
    liposculpture:
      "Lipoescultura o liposucción con transferencia de grasa para contorno corporal.",
  },
];

export const procedureSteps: ProcedureStep[] = [
  {
    number: "01",
    title: "Valoración médica presencial",
    description:
      "Revisamos tu historia clínica, tu anatomía, la grasa disponible y tus expectativas. También explicamos riesgos, alternativas y el plan de recuperación. La candidatura no se confirma por chat.",
  },
  {
    number: "02",
    title: "Preparación y exámenes",
    description:
      "Solicitamos los exámenes preoperatorios y la valoración de anestesia que correspondan a tu caso. Se ajustan medicamentos, se suspende el tabaco y se indica el ayuno.",
  },
  {
    number: "03",
    title: "Extracción de grasa",
    description:
      "Bajo anestesia, se aspira tejido adiposo de las zonas donantes seleccionadas. La técnica y el volumen se definen según tu anatomía y los límites de seguridad.",
  },
  {
    number: "04",
    title: "Purificación de la grasa",
    description:
      "La grasa se procesa para separar el tejido adiposo viable de líquidos, aceite y restos. Así se obtiene material adecuado para el injerto.",
  },
  {
    number: "05",
    title: "Transferencia a los glúteos",
    description:
      "La grasa se injerta con cánulas en el plano subcutáneo, por encima de la fascia glútea. Las sociedades internacionales recomiendan evitar la inyección intramuscular y confirmar la posición de la cánula con ecografía.",
  },
  {
    number: "06",
    title: "Recuperación y seguimiento",
    description:
      "Usas faja de compresión, evitas presión sobre los glúteos y cumples los controles. La evolución de la grasa transferida se observa durante los primeros meses.",
  },
];

export const candidateYes: string[] = [
  "Tienes grasa suficiente en abdomen, flancos o espalda para transferir.",
  "Quieres mejorar la proyección de tus glúteos sin implantes.",
  "Tu peso es estable y tu estado de salud permite una cirugía.",
  "Puedes cumplir el reposo, la faja, la postura y los controles.",
  "Entiendes que parte de la grasa transferida puede reabsorberse.",
];

export const candidateReview: string[] = [
  "No tienes grasa disponible suficiente: se puede valorar otra técnica.",
  "Estás embarazada o en periodo de lactancia: la cirugía se pospone.",
  "Tienes una enfermedad no controlada o un trastorno de coagulación.",
  "Fumas y no puedes suspender el tabaco en el periodo perioperatorio.",
  "Buscas un resultado garantizado, inmediato o «sin riesgos».",
  "Quieres aumentar los glúteos con rellenos o biopolímeros: no es seguro ni legal.",
];

export const carePhases: CarePhase[] = [
  {
    period: "Primeras 24 a 48 horas",
    title: "Reposo y control de síntomas",
    items: [
      "Permanece acompañado y sigue las indicaciones de medicamentos al horario formulado.",
      "Hidrátate, alimenta bien y moviliza las piernas suavemente para favorecer la circulación.",
      "No conduzcas ni tomes decisiones importantes mientras estés bajo los efectos de la anestesia.",
      "Vigila sangrado, fiebre o dificultad para respirar y contacta a la clínica si aparecen.",
    ],
  },
  {
    period: "Primera semana",
    title: "Protege la grasa transferida",
    items: [
      "Usa la faja de compresión indicada por tu cirujano.",
      "Duerme boca abajo y evita sentarte sobre superficies duras, como recomienda la SCCP.",
      "No levantes peso ni practiques ejercicio o deporte.",
      "Evita el sol directo, la playa y la piscina.",
      "Toma los medicamentos a las horas correctas y asiste al control.",
    ],
  },
  {
    period: "Semanas 2 a 4",
    title: "Retorno gradual",
    items: [
      "Usa un cojín de alivio cuando necesites sentarte y evita periodos prolongados de presión.",
      "Retoma caminatas suaves solo con autorización médica.",
      "Mantén la faja y los cuidados de la piel según tu evolución.",
      "El drenaje linfático se realiza únicamente si tu cirujano lo indica.",
    ],
  },
  {
    period: "Mes 1 a 3",
    title: "Integración y resultado",
    items: [
      "La grasa que se integra se mantiene; parte puede reabsorberse en las primeras semanas.",
      "No masajees los glúteos con fuerza ni uses calor local sin indicación.",
      "Asiste a los controles para evaluar simetría, sensibilidad y contorno.",
      "Mantén un peso estable: los cambios bruscos modifican el resultado.",
    ],
  },
];

export const careKit: string[] = [
  "Faja de compresión del tamaño indicado",
  "Cojín de alivio para sentarte",
  "Medicamentos formulados",
  "Ropa suelta y cómoda",
  "Termómetro para vigilar fiebre",
  "Número de contacto directo de la clínica",
  "Acompañante durante las primeras 24 horas",
];

export const careAvoid: string[] = [
  "Sentarte directamente sobre superficies duras",
  "Levantar peso o hacer ejercicio antes de la autorización",
  "Exponerte al sol, playa o piscina",
  "Fumar o consumir alcohol durante la recuperación",
  "Masajear fuerte o aplicar calor en los glúteos",
  "Automedicarte o suspender los controles",
];

export const riskItems: Array<{ title: string; description: string }> = [
  {
    title: "Embolia grasa",
    description:
      "Es la complicación más grave y puede ser fatal. Se relaciona con la inyección profunda en el músculo; por eso el estándar internacional es permanecer en el plano subcutáneo y verificar la cánula con ecografía.",
  },
  {
    title: "Infección",
    description:
      "Puede aparecer fiebre, enrojecimiento que se extiende, calor, pus o dolor intenso. Requiere valoración inmediata y, según el caso, antibióticos o drenaje.",
  },
  {
    title: "Hematoma o seroma",
    description:
      "Acumulación de sangre o líquido en las zonas tratadas. Puede necesitar drenaje y controles adicionales.",
  },
  {
    title: "Necrosis grasa o bultos",
    description:
      "Parte de la grasa no se integra y forma nódulos o áreas duras. Puede mejorar con el tiempo o requerir manejo médico.",
  },
  {
    title: "Asimetría o irregularidades",
    description:
      "Puede presentarse por diferencias anatómicas o por la reabsorción desigual de la grasa. La valoración y los controles permiten seguimiento.",
  },
  {
    title: "Riesgos de la anestesia",
    description:
      "Toda cirugía con anestesia general o regional implica riesgos cardiovasculares y respiratorios. La valoración preanestésica es obligatoria.",
  },
];

export const redFlags: string[] = [
  "Dificultad repentina para respirar, dolor en el pecho o palpitaciones.",
  "Confusión, desmayo o sensación de desmayo.",
  "Fiebre alta, escalofríos o enrojecimiento que se extiende.",
  "Salida de pus, mal olor o sangrado que no se detiene.",
  "Dolor intenso que no mejora con la analgesia formulada.",
  "Hinchazón súbita y asimétrica de una pierna o del glúteo.",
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

export const faqs: GluteosFaq[] = [
  {
    q: "¿Cuál es la diferencia entre lipoinyección glútea y lipoescultura?",
    a: "La lipoinyección glútea es la transferencia de grasa de tu propio cuerpo a los glúteos para aumentar su volumen o proyección. La lipoescultura es un concepto más amplio: un plan de liposucción y moldeamiento corporal que puede incluir la lipoinyección glútea. En publicidad a veces se usan como sinónimos, pero no lo son. La SCCP describe el aumento de glúteos con lipoinyección o con implantes, y la lipoescultura como una técnica de contorno corporal.",
  },
  {
    q: "¿La lipoinyección glútea es lo mismo que un BBL?",
    a: "BBL («Brazilian Butt Lift») es el nombre popular en inglés para la transferencia de grasa a los glúteos. Las sociedades científicas la denominan transferencia o injerto de grasa glútea. El nombre no cambia el procedimiento ni sus riesgos: lo importante es que se realice en el plano subcutáneo, con cirujano plástico y en una sede habilitada.",
  },
  {
    q: "¿Es segura la lipoinyección glútea?",
    a: "Como toda cirugía tiene riesgos. La transferencia de grasa glútea es considerada de mayor riesgo que otras cirugías estéticas por la posibilidad de embolia grasa. La declaración conjunta de ASPS, ISAPS, The Aesthetic Society y ASERF recomienda inyectar la grasa solo en el espacio subcutáneo, por encima de la fascia glútea, y usar ecografía en tiempo real para confirmar la posición de la cánula. Estos estándares, junto con una valoración médica y una sede habilitada, reducen el riesgo, pero no lo eliminan.",
  },
  {
    q: "¿Cuánta grasa se reabsorbe después de la lipoinyección?",
    a: "No existe un porcentaje único. Parte de la grasa transferida no se integra y se reabsorbe; la cantidad depende de la técnica, la vascularización de la zona, tu anatomía y tus hábitos. El cirujano lo considera al planificar el volumen y te explica que el resultado final se valora con el paso de los meses.",
  },
  {
    q: "¿Cuánto dura el resultado del aumento de glúteos con grasa?",
    a: "La grasa que logra integrarse permanece y se comporta como grasa corporal. Los cambios de peso, el embarazo y el envejecimiento pueden modificar el contorno. Mantener un peso estable y los hábitos de vida ayuda a conservar el resultado.",
  },
  {
    q: "¿Cuándo puedo sentarme después de la lipoinyección glútea?",
    a: "La SCCP recomienda dormir boca abajo la primera semana y evitar sentarse sobre superficies duras. En la práctica se usa un cojín de alivio y se evitan periodos prolongados de presión. El momento exacto para retomar la sedestación normal lo define tu cirujano según tu evolución.",
  },
  {
    q: "¿Cuándo puedo volver a trabajar o hacer ejercicio?",
    a: "Depende de tu tipo de trabajo, de la extensión de la cirugía y de tu evolución. La SCCP recomienda suspender el ejercicio y evitar levantar peso durante la recuperación. El retorno a la actividad física se autoriza en los controles; no lo apresures por tu cuenta.",
  },
  {
    q: "¿Puedo elegir implantes de glúteos en lugar de lipoinyección?",
    a: "Sí, es otra opción que la SCCP describe para el aumento de glúteos. La elección depende de la grasa disponible, tu anatomía, tus expectativas y los riesgos de cada técnica. La valoración presencial con un cirujano plástico es la forma de decidir con información completa.",
  },
  {
    q: "¿Qué exámenes necesito antes de la cirugía?",
    a: "Se definen en la valoración según tu edad, antecedentes y el tipo de anestesia. Habitualmente incluyen laboratorio, pruebas de coagulación, función renal, valoración preanestésica y prueba de embarazo cuando aplica. No se debe operar sin la valoración y los exámenes indicados.",
  },
  {
    q: "¿Puedo aumentar los glúteos con rellenos o biopolímeros?",
    a: "No. La Ley 2316 de 2023 creó el tipo penal de lesiones personales con sustancias modelantes no permitidas (biopolímeros) y regula su uso. Además, la FDA no ha aprobado rellenos dérmicos para aumentar los glúteos. En nuestra IPS no se usan sustancias modelantes ni rellenos para este fin.",
  },
  {
    q: "¿Cuánto cuesta el aumento de glúteos en Cali?",
    a: "El valor depende del plan quirúrgico, los exámenes, la anestesia, la tecnología y el seguimiento. Se entrega después de la valoración médica, porque no todos los casos requieren lo mismo. Desconfía de precios cerrados por chat sin evaluación presencial.",
  },
];

export const officialSources: OfficialSource[] = [
  {
    entity: "Sociedad Colombiana de Cirugía Plástica Estética y Reconstructiva (SCCP)",
    label: "Aumento de glúteos: lipoinyección e implantes",
    url: SCCP_URL,
    note: "Describe las opciones de aumento de glúteos y las recomendaciones de cuidado después de la lipoinyección.",
  },
  {
    entity: "ASPS, PSF, The Aesthetic Society y ASERF",
    label: "Gluteal Fat Grafting: A Joint Safety Statement (2022)",
    url: "https://www.plasticsurgery.org/for-medical-professionals/publications/psn-extra/news/gluteal-fat-grafting-a-joint-safety-statement",
    note: "Estándar de inyección solo subcutánea, control ecográfico, entrenamiento y cuidado pre y postoperatorio.",
  },
  {
    entity: "ISAPS",
    label: "Endorsed Statement: Patient Safety During Gluteal Fat Grafting (2023)",
    url: "https://isaps.org/articles/statements-guidelines/endorsed-statement-patient-safety-during-gluteal-fat-grafting",
    note: "Declaración internacional sobre seguridad en la transferencia de grasa glútea.",
  },
  {
    entity: "ASERF Task Force / Aesthetic Surgery Journal",
    label: "Report on Mortality from Gluteal Fat Grafting",
    url: "https://doi.org/10.1093/asj/sjx004",
    note: "Recomendaciones sobre cánulas, plano de inyección y estimación del riesgo de mortalidad.",
  },
  {
    entity: "Ministerio de Salud y Protección Social",
    label: "Resolución 3100 de 2019: habilitación de servicios de salud",
    url: "https://www.minsalud.gov.co/Normatividad_Nuevo/Resoluci%C3%B3n%20No.%203100%20de%202019.pdf",
    note: "Condiciones de habilitación de la IPS y de los servicios quirúrgicos.",
  },
  {
    entity: "Congreso de la República de Colombia",
    label: "Ley 2316 de 2023: sustancias modelantes no permitidas",
    url: "https://funcionpublica.gov.co/eva/gestornormativo/norma.php?i=216790",
    note: "Crea el tipo penal por lesiones con biopolímeros y regula su uso.",
  },
  {
    entity: "U.S. Food and Drug Administration (FDA)",
    label: "Dermal Fillers (Soft Tissue Fillers)",
    url: "https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers",
    note: "La FDA no ha aprobado rellenos dérmicos para aumentar los glúteos.",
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
