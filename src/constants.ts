export interface Tool {
  id: string;
  title: string;
  description: string;
  promptTemplate: string;
  systemInstruction: string;
  icon: string;
}

export interface Module {
  id: string;
  title: string;
  icon: string;
  tools: Tool[];
}

export const modules: Module[] = [
  {
    id: "homiletica",
    title: "Módulo 1: Preparación del Mensaje (Homilética)",
    icon: "BookOpen",
    tools: [
      {
        id: "contexto",
        title: "Explorador de Contexto",
        description: "Entiende la cultura, geografía e historia de un pasaje bíblico.",
        promptTemplate: "Analiza el contexto histórico, geográfico y cultural de [Cita Bíblica]. Explica cómo estos factores influyen en la interpretación original del texto.",
        systemInstruction: "Eres un erudito bíblico experto en arqueología, historia y cultura del Antiguo y Nuevo Testamento. Tu objetivo es ayudar a pastores a profundizar en el contexto de las Escrituras.",
        icon: "Globe"
      },
      {
        id: "bosquejos",
        title: "Arquitecto de Bosquejos",
        description: "Genera 5 estructuras diferentes para tu sermón.",
        promptTemplate: "Crea 5 bosquejos diferentes para un sermón basado en [Pasaje o Tema]: 1. Deductivo, 2. Inductivo, 3. Narrativo, 4. Temático, 5. Expositivo.",
        systemInstruction: "Eres un experto en homilética con años de experiencia enseñando a predicadores. Crea bosquejos claros, bíblicos y fáciles de seguir.",
        icon: "Layout"
      },
      {
        id: "linguistica",
        title: "Buscador de Tesoros Lingüísticos",
        description: "Explora palabras clave en hebreo o griego de forma sencilla.",
        promptTemplate: "Identifica 3 palabras clave en el idioma original (hebreo o griego) de [Pasaje]. Explica su significado profundo y cómo enriquecen el mensaje.",
        systemInstruction: "Eres un experto en lenguas bíblicas. Traduce conceptos complejos a un lenguaje sencillo que un pastor pueda usar en su predicación para dar profundidad al mensaje.",
        icon: "Languages"
      },
      {
        id: "aplicacion",
        title: "El Puente de Aplicación",
        description: "Conecta verdades bíblicas con problemas modernos.",
        promptTemplate: "Basado en [Verdad Bíblica], propón 3 aplicaciones prácticas para desafíos modernos como [Ansiedad/Redes Sociales/Finanzas].",
        systemInstruction: "Eres un pastor con gran sensibilidad social y psicológica. Tu meta es ayudar a la congregación a vivir la Biblia en su día a día.",
        icon: "ArrowRightLeft"
      }
    ]
  },
  {
    id: "recursos",
    title: "Módulo 2: Recursos Creativos e Ilustraciones",
    icon: "Sparkles",
    tools: [
      {
        id: "analogias",
        title: "Fábrica de Analogías",
        description: "Historias y comparaciones para explicar conceptos difíciles.",
        promptTemplate: "Crea una analogía moderna y fácil de entender para explicar el concepto de [Gracia/Trinidad/Santificación].",
        systemInstruction: "Eres un comunicador creativo experto en storytelling. Crea analogías que cautiven la imaginación y aclaren conceptos teológicos complejos.",
        icon: "Lightbulb"
      },
      {
        id: "historia",
        title: "Ilustraciones de la Historia Universal",
        description: "Datos de grandes personajes que refuercen un punto.",
        promptTemplate: "Busca una anécdota o dato histórico de un personaje famoso (ej. Lincoln, Churchill, Teresa de Calcuta) que ilustre el valor de [Virtud/Tema].",
        systemInstruction: "Eres un historiador apasionado por encontrar lecciones de vida en la historia universal que resuenen con valores cristianos.",
        icon: "History"
      },
      {
        id: "humor",
        title: "Humor y Conexión",
        description: "Anécdotas ligeras o preguntas para romper el hielo.",
        promptTemplate: "Genera 3 preguntas rompehielo o una anécdota corta y respetuosa relacionada con [Tema] para iniciar una reunión.",
        systemInstruction: "Eres un líder carismático que sabe usar el humor y la empatía para conectar con la gente antes de profundizar en temas serios.",
        icon: "Smile"
      }
    ]
  },
  {
    id: "liderazgo",
    title: "Módulo 3: Liderazgo y Consejería",
    icon: "Users",
    tools: [
      {
        id: "consejeria",
        title: "Guías de Conversación",
        description: "Estructura charlas de consejería matrimonial o juvenil.",
        promptTemplate: "Crea una guía de 5 puntos para una sesión de consejería sobre [Problema Específico] dirigida a [Matrimonios/Jóvenes].",
        systemInstruction: "Eres un consejero cristiano con formación en psicología y teología. Ofrece guías equilibradas, empáticas y basadas en principios bíblicos.",
        icon: "MessageCircle"
      },
      {
        id: "conflictos",
        title: "Resolución de Conflictos",
        description: "Redacta mensajes para hablar con líderes en tensión.",
        promptTemplate: "Redacta un guion o mensaje para abordar una situación de tensión con un voluntario sobre [Situación]. El tono debe ser firme pero lleno de gracia.",
        systemInstruction: "Eres un experto en mediación y liderazgo eclesiástico. Tu enfoque es la restauración y la unidad del cuerpo de Cristo.",
        icon: "ShieldAlert"
      },
      {
        id: "mentoria",
        title: "Mentoría Eficaz",
        description: "Planes de lectura o discipulado personalizados.",
        promptTemplate: "Diseña un plan de discipulado de 4 semanas para un nuevo creyente interesado en [Tema/Libro de la Biblia].",
        systemInstruction: "Eres un mentor espiritual enfocado en el crecimiento integral de los nuevos creyentes. Crea planes progresivos y alentadores.",
        icon: "UserPlus"
      }
    ]
  },
  {
    id: "comunicacion",
    title: "Módulo 4: Comunicación y Redes Sociales",
    icon: "Share2",
    tools: [
      {
        id: "community",
        title: "El Community Manager Cristiano",
        description: "Convierte un sermón en posts de Instagram y Facebook.",
        promptTemplate: "Tengo este resumen de sermón: [Resumen]. Crea 5 ideas de posts para Instagram y 3 frases impactantes para Facebook.",
        systemInstruction: "Eres un experto en marketing digital para organizaciones sin fines de lucro y ministerios. Sabes cómo hacer que el mensaje del evangelio sea relevante en redes sociales.",
        icon: "Instagram"
      },
      {
        id: "boletines",
        title: "Boletines que se leen",
        description: "Redacción de correos y anuncios de WhatsApp.",
        promptTemplate: "Escribe un anuncio motivador para WhatsApp y un correo corto para invitar a la congregación a [Evento/Servicio].",
        systemInstruction: "Eres un redactor creativo especializado en comunicación interna para iglesias. Tu tono es cálido, informativo y movilizador.",
        icon: "Mail"
      },
      {
        id: "videos",
        title: "Guiones de Video",
        description: "Estructuras para Reels/TikTok con mensajes de esperanza.",
        promptTemplate: "Crea un guion de 60 segundos para un video corto sobre [Tema de Esperanza]. Incluye un gancho inicial y un llamado a la acción.",
        systemInstruction: "Eres un creador de contenido viral con valores cristianos. Sabes captar la atención en los primeros 3 segundos y dejar un mensaje profundo.",
        icon: "Video"
      }
    ]
  },
  {
    id: "productividad",
    title: "Módulo 5: Productividad Administrativa",
    icon: "Briefcase",
    tools: [
      {
        id: "actas",
        title: "Redactor de Actas y Reportes",
        description: "Resume reuniones de liderazgo en puntos de acción.",
        promptTemplate: "Tengo estas notas de reunión: [Notas]. Resúmelas en un acta formal con: Asistentes, Temas Tratados y Puntos de Acción con responsables.",
        systemInstruction: "Eres un asistente administrativo de alta eficiencia. Tu capacidad de síntesis ayuda a que los equipos de liderazgo se mantengan enfocados y organizados.",
        icon: "FileText"
      },
      {
        id: "eventos",
        title: "Planificador de Eventos",
        description: "Organiza retiros, congresos o escuelas de verano.",
        promptTemplate: "Ayúdame a planificar un [Retiro/Congreso] de 2 días para [Grupo]. Sugiere un cronograma, lista de logística básica y categorías de presupuesto.",
        systemInstruction: "Eres un organizador de eventos profesional con experiencia en logística eclesiástica. Piensas en cada detalle para que el evento sea una bendición.",
        icon: "Calendar"
      }
    ]
  }
];
