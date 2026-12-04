export interface OfficialSource {
  entity: string;
  label: string;
  url: string;
  note: string;
}

export interface ComparisonRow {
  label: string;
  implants: string;
  fat: string;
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

export interface GluteoplastiaFaq {
  q: string;
  a: string;
}

export const LAST_REVIEWED = "2026-12-02";

export const SCCP_URL =
  "https://cirugiaplastica.org.co/procedimientos/aumento-de-gluteos";
export const ISAPS_IMPLANTS_URL =
  "https://isaps.org/discover/patients-home/procedures/body-procedures/buttock-augmentation-with-gluteal-implants";
export const ASPS_BUTTOCK_URL =
  "https://www.plasticsurgery.org/cosmetic-procedures/buttock-enhancement";
export const ASPS_RISKS_URL =
  "https://www.plasticsurgery.org/cosmetic-procedures/buttock-enhancement/safety";
export const INVIMA_URL =
  "https://www.invima.gov.co/consulta-registros-sanitarios";
export const REPS_URL = "https://prestadores.minsalud.gov.co/habilitacion";
export const RETHUS_URL =
  "https://web.sispro.gov.co/THS/Cliente/ConsultasPublicas/ConsultaPublicaDeTHxIdentificacion.aspx";
export const LEY_2316_URL =
  "https://funcionpublica.gov.co/eva/gestornormativo/norma.php?i=216790";

export const comparisonRows: ComparisonRow[] = [
  {
    label: "Qué se usa",
    implants:
      "Implantes de silicona diseñados para la región glútea, con registro sanitario.",
    fat: "Grasa autóloga purificada, extraída de tu propio cuerpo.",
  },
  {
    label: "Volumen",
    implants:
      "Permite planear una proyección más predecible, limitada por la cobertura de tus tejidos.",
    fat: "Depende de la grasa disponible y del porcentaje que logre integrarse.",
  },
  {
    label: "Zonas de trabajo",
    implants:
      "El foco es el glúteo. No retira grasa de abdomen, flancos ni espalda.",
    fat: "Puede moldear zonas donantes y glúteos en una misma cirugía.",
  },
  {
    label: "Recuperación",
    implants:
      "Faja, posibles drenajes, restricción de presión y de sedestación prolongada.",
    fat: "Faja, dormir boca abajo la primera semana y evitar presión sobre los glúteos.",
  },
  {
    label: "Riesgos propios",
    implants:
      "Seroma, dehiscencia, infección, desplazamiento, contractura, rotura y necesidad de revisión.",
    fat: "Reabsorción, irregularidades, necrosis grasa y, de forma rara pero grave, embolia grasa.",
  },
  {
    label: "Puede ser preferible si…",
    implants:
      "Tienes poca grasa disponible o prefieres una proyección central más predecible.",
    fat: "Tienes grasa suficiente y quieres usar tu propio tejido, con contorno de zonas donantes.",
  },
];

export const procedureSteps: ProcedureStep[] = [
  {
    number: "01",
    title: "Valoración presencial",
    description:
      "Revisamos tu anatomía, la cobertura de tejidos, la calidad de la piel, tus antecedentes y tus expectativas. La indicación se confirma con una evaluación médica, no por chat.",
  },
  {
    number: "02",
    title: "Selección del implante",
    description:
      "El cirujano elige tamaño, forma y perfil según tu marco corporal y la capacidad de tus tejidos. Un implante demasiado grande aumenta el riesgo de tensión y complicaciones.",
  },
  {
    number: "03",
    title: "Preparación y exámenes",
    description:
      "Solicitamos los exámenes preoperatorios y la valoración de anestesia. Se suspende el tabaco, se ajustan medicamentos y se indica el ayuno.",
  },
  {
    number: "04",
    title: "Incisión y creación del bolsillo",
    description:
      "La incisión suele ubicarse en el pliegue interglúteo. Se crea un bolsillo para cada implante; el plano puede ser intramuscular o subfascial según tu anatomía y la técnica del cirujano.",
  },
  {
    number: "05",
    title: "Colocación y cierre",
    description:
      "Se colocan los implantes buscando simetría y proporción. Pueden dejarse drenajes temporales y se aplican vendajes; luego pasas a recuperación monitorizada.",
  },
  {
    number: "06",
    title: "Faja, controles y seguimiento",
    description:
      "Usas una faja de compresión y sigues las indicaciones de presión, sedestación y actividad. Los controles permiten revisar la herida, el drenaje y la posición de los implantes.",
  },
];

export const candidateYes: string[] = [
  "Quieres aumentar el volumen o la proyección de tus glúteos.",
  "Tienes poca grasa disponible para una lipoinyección.",
  "Prefieres una proyección central más predecible con implantes.",
  "Tienes cobertura de tejidos adecuada para el tamaño del implante.",
  "Estás en un peso estable y tu salud permite una cirugía.",
  "No fumas o puedes suspender la nicotina antes y después de la cirugía.",
  "Entiendes que puede requerir revisión, recambio o retiro en el futuro.",
];

export const candidateReview: string[] = [
  "Tienes flacidez importante o descenso glúteo: puede requerir un lifting.",
  "La cobertura de tejidos es insuficiente para el tamaño que deseas.",
  "Tienes una infección activa o una enfermedad no controlada.",
  "Fumas y no puedes suspender la nicotina en el periodo perioperatorio.",
  "Buscas un resultado garantizado o un implante para toda la vida.",
  "Quieres aumentar los glúteos con rellenos o biopolímeros: no es seguro ni legal.",
];

export const carePhases: CarePhase[] = [
  {
    period: "Primeras 24 a 48 horas",
    title: "Recuperación y control",
    items: [
      "Permanece acompañado y sigue las indicaciones de medicamentos al horario formulado.",
      "Moviliza las piernas y camina suavemente para favorecer la circulación.",
      "No te apoyes directamente sobre los glúteos ni permanezcas sentado por periodos largos.",
      "Vigila fiebre, sangrado, dificultad para respirar o dolor intenso y contacta a la clínica.",
    ],
  },
  {
    period: "Primera semana",
    title: "Protege la herida y los implantes",
    items: [
      "Usa la faja de compresión indicada por tu cirujano.",
      "Duerme boca abajo o de lado, evitando presión directa sobre los glúteos.",
      "Si necesitas sentarte, usa un cojín de alivio y sigue la técnica que te enseñe el equipo.",
      "Cuida los drenajes y la herida según las instrucciones; no los retires por tu cuenta.",
      "No levantes peso ni practiques ejercicio, deporte o sentadillas.",
    ],
  },
  {
    period: "Semanas 2 a 4",
    title: "Retorno gradual",
    items: [
      "Retoma la sedestación de forma progresiva solo con autorización médica.",
      "Camina y aumenta la actividad lentamente, sin presión sobre la zona.",
      "Mantén la faja y los cuidados de la piel según tu evolución.",
      "Asiste a los controles para revisar herida, simetría y posición de los implantes.",
    ],
  },
  {
    period: "Mes 1 a 3",
    title: "Adaptación y resultado",
    items: [
      "La inflamación disminuye y los implantes se adaptan a los tejidos.",
      "Evita entrenamientos de fuerza, sentadillas y actividades de impacto hasta que te autoricen.",
      "No masajees ni apliques calor sobre los glúteos sin indicación.",
      "Mantén un peso estable y reporta dolor nuevo, cambios de forma o secreción.",
    ],
  },
];

export const careKit: string[] = [
  "Faja de compresión indicada",
  "Cojín de alivio para sentarte",
  "Medicamentos formulados",
  "Ropa suelta y cómoda",
  "Termómetro para vigilar fiebre",
  "Número de contacto directo de la clínica",
  "Acompañante durante las primeras 24 horas",
];

export const careAvoid: string[] = [
  "Sentarte directamente o por periodos largos",
  "Hacer ejercicio, sentadillas o levantar peso antes de la autorización",
  "Dormir boca arriba o presionar los glúteos",
  "Fumar o consumir alcohol durante la recuperación",
  "Masajear fuerte o aplicar calor en la zona",
  "Retirar drenajes o cambiar apósitos sin indicación",
];

export const riskItems: Array<{ title: string; description: string }> = [
  {
    title: "Seroma",
    description:
      "Acumulación de líquido alrededor del implante. Puede requerir drenaje, controles adicionales y, en algunos casos, revisión.",
  },
  {
    title: "Infección",
    description:
      "Fiebre, enrojecimiento, calor, pus o dolor intenso. Alrededor de un implante glúteo puede ser grave y requerir antibióticos o retiro del implante.",
  },
  {
    title: "Dehiscencia o exposición",
    description:
      "La herida puede abrirse y dejar el implante expuesto. Es una urgencia quirúrgica que requiere valoración inmediata.",
  },
  {
    title: "Contractura capsular",
    description:
      "Formación de una cápsula firme alrededor del implante que puede cambiar su forma o consistencia y requerir manejo.",
  },
  {
    title: "Desplazamiento o rotación",
    description:
      "El implante puede moverse de su posición prevista. Puede necesitar corrección quirúrgica si afecta la simetría o causa molestias.",
  },
  {
    title: "Lesión del nervio ciático",
    description:
      "Puede generar dolor, adormecimiento o cambios de sensibilidad en la pierna. Requiere evaluación médica oportuna.",
  },
  {
    title: "Rotura del implante",
    description:
      "Aunque no siempre da síntomas, puede requerir estudios y recambio. Los implantes no son dispositivos para toda la vida.",
  },
  {
    title: "Necesidad de revisión",
    description:
      "Cambios de tamaño, malposición, complicaciones o preferencias pueden llevar a una cirugía de revisión, recambio o retiro.",
  },
];

export const redFlags: string[] = [
  "Fiebre alta, escalofríos o malestar general.",
  "Enrojecimiento que se extiende, calor, pus o mal olor en la herida.",
  "Herida que se abre o implante visible.",
  "Dolor intenso que no mejora con la analgesia formulada.",
  "Hinchazón súbita de una pierna, dolor en la pantorrilla o dificultad para caminar.",
  "Dificultad repentina para respirar, dolor en el pecho o palpitaciones.",
];

export const traceabilityItems: Array<{ title: string; description: string }> = [
  {
    title: "Marca y referencia",
    description:
      "Pide el nombre del fabricante, la referencia y el tamaño del implante que se va a usar.",
  },
  {
    title: "Lote y serial",
    description:
      "Guarda la etiqueta del implante con lote y serial. Es la trazabilidad de lo que quedó en tu cuerpo.",
  },
  {
    title: "Registro sanitario",
    description:
      "Verifica que el implante tenga registro sanitario vigente en la consulta pública del INVIMA.",
  },
  {
    title: "Documentación y garantía",
    description:
      "Solicita el registro en tu historia clínica y la información de garantía o seguimiento del fabricante, si aplica.",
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

export const faqs: GluteoplastiaFaq[] = [
  {
    q: "¿Qué es la gluteoplastia con implantes?",
    a: "Es una cirugía de aumento de glúteos que coloca implantes de silicona para mejorar el volumen y la proyección. La SCCP la describe como una de las opciones de aumento de glúteos, junto con la lipoinyección. La elección depende de tu anatomía, la grasa disponible y tus objetivos.",
  },
  {
    q: "¿Es mejor el implante o la lipoinyección glútea?",
    a: "No hay una opción mejor para todos. La ISAPS explica que los implantes pueden ser preferibles cuando hay poca grasa para transferir o cuando se busca una proyección central más predecible; la transferencia de grasa puede ser mejor cuando hay grasa suficiente y se desea moldear zonas donantes con tejido propio. La valoración médica define cuál es la opción más segura para ti.",
  },
  {
    q: "¿Cuánto dura un implante de glúteos?",
    a: "No debe considerarse un dispositivo para toda la vida. La ISAPS señala que puede requerir cirugía futura por complicaciones, cambios en la preferencia estética, envejecimiento, cambios de peso o modificaciones de los tejidos. El seguimiento y la revisión periódica son parte del plan.",
  },
  {
    q: "¿Dónde queda la cicatriz de la gluteoplastia?",
    a: "La incisión suele ubicarse en el pliegue interglúteo, en la línea media. La SCCP describe una incisión de aproximadamente 5 centímetros en esa zona para ubicar los implantes. El cirujano te explicará la técnica y el cuidado de la cicatriz en tu caso.",
  },
  {
    q: "¿Es cierto que el implante va dentro del músculo?",
    a: "En la gluteoplastia con implantes, el implante se aloja en un bolsillo que puede ser intramuscular o subfascial, según tu anatomía y la técnica. Esto es distinto de inyectar grasa dentro del músculo, práctica que las sociedades internacionales asocian con embolia grasa en la transferencia de grasa. No confundas los dos procedimientos.",
  },
  {
    q: "¿Cuándo me puedo sentar después de la cirugía?",
    a: "La presión directa sobre los glúteos se limita durante la recuperación inicial. La ISAPS indica que los pacientes pueden descansar boca abajo o de lado y usar posiciones modificadas o soportes especiales cuando sentarse es inevitable. El tiempo exacto lo define tu cirujano según la técnica y la evolución.",
  },
  {
    q: "¿Cuándo puedo volver a trabajar o hacer ejercicio?",
    a: "Depende de tu trabajo y de la evolución. La ISAPS señala que muchas personas necesitan aproximadamente dos semanas o más para volver a un trabajo de oficina, y más tiempo si el trabajo es físicamente exigente. El ejercicio, las sentadillas y el levantamiento de peso se retoman solo con autorización.",
  },
  {
    q: "¿La gluteoplastia con implantes corrige la flacidez?",
    a: "No. La ISAPS explica que los implantes mejoran volumen y proyección central, pero no eliminan piel flácida ni corrigen por sí solos un descenso importante de los glúteos. Si tienes flacidez marcada, el cirujano puede valorar un lifting o un plan combinado.",
  },
  {
    q: "¿Puedo combinar implantes y lipoinyección?",
    a: "La ISAPS menciona que algunos pacientes pueden beneficiarse de un enfoque combinado, pero debe evaluarse con cuidado por seguridad, anatomía y extensión quirúrgica. No es un plan que se decida por redes sociales; requiere valoración presencial y explicación de riesgos.",
  },
  {
    q: "¿Cómo verifico el implante que me van a poner?",
    a: "Pide marca, referencia, tamaño, lote y serial, y verifica que el registro sanitario esté vigente en la consulta pública del INVIMA. Guarda la etiqueta y asegúrate de que la información quede en tu historia clínica. Un implante sin trazabilidad no debería usarse.",
  },
  {
    q: "¿Cuánto cuesta el aumento de glúteos con implantes en Cali?",
    a: "El valor depende del tipo de implante, los exámenes, la anestesia, la tecnología, los drenajes y el seguimiento. Se entrega después de la valoración médica, porque no todos los casos requieren lo mismo. Desconfía de precios cerrados por chat sin evaluación presencial.",
  },
];

export const officialSources: OfficialSource[] = [
  {
    entity: "Sociedad Colombiana de Cirugía Plástica Estética y Reconstructiva (SCCP)",
    label: "Aumento de glúteos: lipoinyección e implantes",
    url: SCCP_URL,
    note: "Describe las dos opciones de aumento de glúteos, la incisión en la línea media y los cuidados con faja.",
  },
  {
    entity: "ISAPS",
    label: "Buttock Augmentation with Gluteal Implants",
    url: ISAPS_IMPLANTS_URL,
    note: "Guía para pacientes sobre indicaciones, técnica, riesgos, recuperación y duración de los implantes.",
  },
  {
    entity: "American Society of Plastic Surgeons (ASPS)",
    label: "Buttock Enhancement: risks and safety",
    url: ASPS_RISKS_URL,
    note: "Riesgos de la cirugía de glúteos, incluidos seroma, infección, dehiscencia y revisión.",
  },
  {
    entity: "American Society of Plastic Surgeons (ASPS)",
    label: "Buttock Enhancement: procedures and recovery",
    url: ASPS_BUTTOCK_URL,
    note: "Panorama de implantes, transferencia de grasa y cuidados de recuperación.",
  },
  {
    entity: "Instituto Nacional de Vigilancia de Medicamentos y Alimentos (INVIMA)",
    label: "Consulta de registros sanitarios",
    url: INVIMA_URL,
    note: "Consulta pública para verificar el registro sanitario de dispositivos médicos, incluidos implantes.",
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
    url: LEY_2316_URL,
    note: "Crea el tipo penal por lesiones con biopolímeros y regula su uso.",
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
