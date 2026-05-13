/* ============================================================
   GAC-Bot - Asistente de Gestion Academica
   Universidad Tecnologica de los Andes
   Motor: DEMO (sin API key — respuestas predefinidas)
   ============================================================ */

(function () {
  "use strict";

  // ============================================================
  // MOTOR DEMO — tabla de respuestas predefinidas por palabras clave
  // Reemplaza motorDemo() por la integracion de IA cuando tengas
  // tu API key lista.
  // ============================================================
  // ============================================================
  // BASE DE CONOCIMIENTO — UTAN (Universidad Tecnologica de los Andes)
  // 9 Facultades · 45 Carreras · Docentes · Tramites · Estudiantes
  // Datos extraidos de sep.md
  // ============================================================
  var RESPUESTAS_DEMO = [
    // ---- SALUDO ----
    {
      claves: ["hola", "buenas", "buenos", "saludos", "hi", "hey"],
      texto: "¡Hola! 👋 Soy **GAC-Bot**, asistente académico de la UTAN.\n\nPuedo ayudarte con:\n🏛️ Facultades y carreras · 📝 Trámites · ⏰ Horarios · 👨‍🏫 Docentes · 🗂️ Materias por semestre · 🎓 Diplomados\n\n¿En qué puedo ayudarte hoy?"
    },
    {
      claves: ["gracias", "perfecto", "excelente", "genial", "listo", "ok"],
      texto: "¡Con mucho gusto! 😊 Estoy aquí siempre que lo necesites. ¿Hay algo más en lo que pueda orientarte?"
    },

    // ---- FACULTADES (resumen) ----
    {
      claves: ["facultad", "facultades", "todas las facultades", "cuántas facultades"],
      texto: "🏛️ **Facultades de la UTAN (9 en total):**\n\n1. **FIT** — Ingeniería y Tecnología\n2. **FCS** — Ciencias de la Salud\n3. **FCE** — Ciencias Empresariales\n4. **FCI** — Ciencias e Innovación\n5. **FAD** — Arquitectura y Diseño\n6. **FEH** — Educación y Humanidades\n7. **FAA** — Agroindustria y Ambiente\n8. **FDG** — Derecho y Gobernanza\n9. **FITD** — Innovación y Transformación Digital\n\n¿Quieres detalles de alguna facultad?"
    },

    // ---- CARRERAS (resumen general) ----
    {
      claves: ["carrera", "carreras", "oferta", "estudiar", "programa"],
      texto: "📚 **45 carreras disponibles — 5 por facultad:**\n\n🔧 **FIT:** Sistemas (SIS), Industrial (IND), Electrónica (ELE), Mecatrónica (MEC), Ciberseguridad (CBR)\n🏥 **FCS:** Medicina (MED), Enfermería (ENF), Biotecnología (BIO), Salud Pública (SPU), Nutrición (NUT)\n💼 **FCE:** Administración (ADM), Contabilidad (CON), Marketing (MKT), Talento Humano (TAL), Economía (ECO)\n🔬 **FCI:** Ciencia de Datos (DAT), Física, Química, Biología, Matemáticas\n🏛️ **FAD:** Arquitectura (ARQ), Diseño Gráfico, Urbanismo, Diseño Industrial, Fotografía\n📖 **FEH:** Psicología (PSI), Educación, Comunicación, Filosofía, Historia\n🌾 **FAA:** Agroindustria (AGR), Ambiental, Forestal, Veterinaria, Acuicultura\n⚖️ **FDG:** Derecho (DER), Ciencia Política, RRII, Criminología, Notaría\n💡 **FITD:** IA y Analítica (IAD), Transformación Digital, Blockchain, Cloud, Ciberseg. Empresarial\n\n¿Te interesa alguna en particular?"
    },

    // ==============================================================
    // FACULTAD 1 — FIT (Ingeniería y Tecnología)
    // ==============================================================
    {
      claves: ["fit", "ingeniería y tecnología", "ingenieria y tecnologia", "facultad de ingenieria", "facultad ingenieria"],
      texto: "🔧 **Facultad de Ingeniería y Tecnología (FIT)**\n\nDecano: Magister Oscar | oscar@decano.utan.edu\n\n**Carreras:**\n1. Ingeniería de Sistemas y Computación (SIS) — Dir: M.Sc. Carlos Rojas\n2. Ingeniería Industrial (IND) — Dir: M.Sc. Laura Torres\n3. Ingeniería Electrónica y Telecomunicaciones (ELE) — Dir: Dr. Roberto Castillo\n4. Ingeniería Mecatrónica (MEC) — Dir: M.Sc. Ana Paz\n5. Ciberseguridad y Redes (CBR) — Dir: M.Sc. Carlos Ruiz\n\n🎓 **Diplomado:** Computación en la Nube (6 meses) — Coord: Lic. Ana Torres"
    },

    // ---- SIS ----
    {
      claves: ["sistemas", "sis", "ingeniería de sistemas", "ingenieria de sistemas", "computacion"],
      texto: "💻 **Ingeniería de Sistemas y Computación (SIS)**\nFacultad: FIT | Director: M.Sc. Carlos Rojas\n\n**Sem 1:** SIS-101 Fundamentos de Programación (4cr · M.Sc. Pedro Gómez · Lun/Mar/Mié 08-10) | SIS-102 Matemática Discreta (4cr · Dra. Ana Torres · Mar/Jue 10-12) | SIS-103 Introducción a Redes (3cr · M.Sc. Luis Chen) | SIS-104 Álgebra Lineal (4cr · Dr. Roberto Díaz) | SIS-105 Metodología de Investigación (3cr · M.Sc. Elena Ríos)\n\n**Sem 2:** SIS-201 Estructura de Datos | SIS-202 Base de Datos I | SIS-203 Sistemas Operativos | SIS-204 Cálculo Diferencial | SIS-205 Ética Profesional\n\n**Sem 3:** SIS-301 Algoritmos Avanzados | SIS-302 Base de Datos II | SIS-303 Redes I | SIS-304 Cálculo Integral | SIS-305 Inglés Técnico I\n\n**Sem 4-6:** POO · Administración BD · Redes II · Seguridad Básica · Criptografía · Data Warehousing\n\n**Sem 7-10:** Apps Móviles · Big Data · Ethical Hacking · Machine Learning · Cloud Computing · DevOps · IA Avanzada · Trabajo de Grado"
    },

    // ---- IND ----
    {
      claves: ["industrial", "ind", "ingeniería industrial", "ingenieria industrial", "manufactura", "logistica"],
      texto: "🏭 **Ingeniería Industrial (IND)**\nFacultad: FIT | Director: M.Sc. Laura Torres\n\n**Sem 1:** IND-101 Fundamentos de Ing. Industrial (4cr · M.Sc. Laura Torres · Lun/Mar/Mié 08-10) | IND-102 Matemáticas Básicas (4cr · Dr. Ana Torres) | IND-103 Dibujo Técnico (3cr) | IND-104 Estadística Descriptiva (4cr) | IND-105 Comunicación Efectiva (3cr · M.Sc. Elena Ríos)\n\n**Sem 2:** IND-201 Procesos de Manufactura | IND-202 Investigación de Operaciones I | IND-203 Ergonomía | IND-204 Probabilidad e Inferencia | IND-205 Gestión de Calidad\n\n**Sem 3:** IND-301 Investigación de Operaciones II | IND-302 Logística y Cadena de Suministro | IND-303 Simulación de Sistemas | IND-304 Gestión de Proyectos | IND-305 Planta Industrial"
    },

    // ---- ELE ----
    {
      claves: ["electrónica", "electronica", "ele", "telecomunicaciones", "circuitos"],
      texto: "⚡ **Ingeniería Electrónica y Telecomunicaciones (ELE)**\nFacultad: FIT | Director: Dr. Roberto Castillo\n\n**Sem 1:** ELE-101 Circuitos Eléctricos I (4cr · Dr. Roberto Castillo · Lun/Mar/Mié 08-10) | ELE-102 Cálculo Diferencial (4cr · Dr. Ana Torres) | ELE-103 Física I Mecánica (4cr · M.Sc. Luis Chen) | ELE-104 Álgebra Lineal (4cr) | ELE-105 Introducción a la Electrónica (3cr · M.Sc. Elena Ríos)\n\n**Sem 2:** ELE-201 Circuitos Eléctricos II | ELE-202 Cálculo Integral | ELE-203 Física II Electromagnetismo | ELE-204 Electrónica Analógica | ELE-205 Señales y Sistemas\n\n**Sem 3:** ELE-301 Electrónica Digital | ELE-302 Comunicaciones Analógicas | ELE-303 Microcontroladores | ELE-304 Redes de Telecomunicaciones | ELE-305 Proyecto en Electrónica"
    },

    // ---- MEC ----
    {
      claves: ["mecatrónica", "mecatronica", "mec", "robótica", "robotica", "automatizacion"],
      texto: "🤖 **Ingeniería Mecatrónica (MEC)**\nFacultad: FIT | Director: M.Sc. Ana Paz\n\n**Sem 1:** MEC-101 Fundamentos de Mecatrónica (4cr · M.Sc. Ana Paz · Lun/Mar/Mié 08-10) | MEC-102 Matemáticas Básicas (4cr) | MEC-103 Física I Mecánica (4cr · M.Sc. Luis Chen) | MEC-104 Dibujo Asistido por Computadora (3cr) | MEC-105 Introducción a la Robótica (3cr · M.Sc. Elena Ríos)\n\n**Sem 2:** MEC-201 Mecánica de Materiales | MEC-202 Cálculo Diferencial | MEC-203 Circuitos Eléctricos (Dr. Roberto Castillo) | MEC-204 Programación para Mecatrónica | MEC-205 Sensores y Actuadores\n\n**Sem 3:** MEC-301 Control Automático | MEC-302 Robótica Avanzada | MEC-303 Electrónica de Potencia | MEC-304 Sistemas Embebidos | MEC-305 Proyecto Mecatrónico"
    },

    // ---- CBR ----
    {
      claves: ["ciberseguridad", "cbr", "seguridad informática", "seguridad informatica", "hacking", "ethical hacking", "redes"],
      texto: "🔐 **Ciberseguridad y Redes (CBR)**\nFacultad: FIT | Director: M.Sc. Carlos Ruiz\n\n**Sem 1:** CBR-101 Fundamentos de Ciberseguridad (4cr · M.Sc. Carlos Ruiz · Lun/Mar/Mié 08-10) | CBR-102 Redes de Computadoras I (4cr · M.Sc. Luis Chen) | CBR-103 Sistemas Operativos (4cr · Dr. Carlos Méndez) | CBR-104 Programación Básica (4cr · M.Sc. Pedro Gómez) | CBR-105 Matemáticas Discretas (3cr · Dr. Ana Torres)\n\n**Sem 2:** CBR-201 Redes II | CBR-202 Seguridad en Redes | CBR-203 Criptografía (Dr. Roberto Castillo) | CBR-204 Ethical Hacking | CBR-205 Administración de Servidores\n\n**Sem 3:** CBR-301 Forense Digital | CBR-302 Gestión de Incidentes | CBR-303 Seguridad en la Nube | CBR-304 Análisis de Malware | CBR-305 Auditoría de Seguridad"
    },

    // ==============================================================
    // FACULTAD 2 — FCS (Ciencias de la Salud)
    // ==============================================================
    {
      claves: ["fcs", "ciencias de la salud", "facultad de salud", "facultad salud"],
      texto: "🏥 **Facultad de Ciencias de la Salud (FCS)**\n\nDecano: Dr. Ricardo Salazar | ricardo.salazar@utan.edu\n\n**Carreras:**\n1. Medicina Humana (MED) — Dir: Dr. Jorge Ramírez\n2. Enfermería (ENF) — Dir: M.Sc. María López\n3. Biotecnología (BIO) — Dir: Dr. Felipe Mendoza\n4. Salud Pública (SPU) — Dir: Dra. Elena Castro\n5. Nutrición y Dietética (NUT) — Dir: M.Sc. Gabriela Ríos\n\n🎓 **Diplomado:** Gestión Hospitalaria (6 meses) — Coord: Dr. María Fernández"
    },

    // ---- MED ----
    {
      claves: ["medicina", "med", "médico", "medico", "anatomia", "fisiología"],
      texto: "⚕️ **Medicina Humana (MED)**\nFacultad: FCS | Director: Dr. Jorge Ramírez\n\n**Sem 1:** MED-101 Anatomía Humana I (5cr · Dr. Jorge Ramírez · Lun/Mar/Mié 08-11 · Cupo: 25) | MED-102 Biología Celular (4cr · Dra. Laura Peña) | MED-103 Bioquímica (5cr · Dr. Andrés Mora · Lun/Mié 14-17) | MED-104 Histología (4cr · M.Sc. Carmen Ríos) | MED-105 Salud Pública Básica (3cr · Dra. Sofía Torres)\n\n**Sem 2:** MED-201 Anatomía II | MED-202 Fisiología (5cr) | MED-203 Microbiología | MED-204 Embriología | MED-205 Psicología Médica\n\n**Sem 3:** MED-301 Farmacología (5cr) | MED-302 Patología General (5cr) | MED-303 Semiología (5cr) | MED-304 Epidemiología | MED-305 Ética Médica"
    },

    // ---- ENF ----
    {
      claves: ["enfermería", "enfermeria", "enf"],
      texto: "🩺 **Enfermería (ENF)**\nFacultad: FCS | Director: M.Sc. María López\n\n**Sem 1:** ENF-101 Fundamentos de Enfermería (5cr · M.Sc. María López · Lun/Mar/Mié 08-11 · Cupo: 30) | ENF-102 Anatomía y Fisiología (5cr · Dra. Laura Peña) | ENF-103 Microbiología (4cr · Dr. Andrés Mora) | ENF-104 Nutrición Básica (3cr) | ENF-105 Comunicación en Salud (3cr · Dra. Sofía Torres)\n\n**Sem 2:** ENF-201 Enfermería Clínica I | ENF-202 Farmacología en Enfermería (Dr. Jorge Ramírez) | ENF-203 Cuidados del Adulto | ENF-204 Enfermería Materno Infantil | ENF-205 Salud Comunitaria\n\n**Sem 3:** ENF-301 Enfermería Clínica II | ENF-302 Cuidados Críticos | ENF-303 Salud Mental | ENF-304 Gestión en Enfermería | ENF-305 Práctica Profesional"
    },

    // ---- BIO ----
    {
      claves: ["biotecnología", "biotecnologia", "bio", "genética", "genetica", "biología molecular"],
      texto: "🧬 **Biotecnología (BIO)**\nFacultad: FCS | Director: Dr. Felipe Mendoza\n\n**Sem 1:** BIO-101 Biología Molecular (5cr · Dr. Felipe Mendoza · Lun/Mar/Mié 08-11 · Cupo: 25) | BIO-102 Química Orgánica (4cr · Dra. Laura Peña) | BIO-103 Matemáticas Aplicadas (4cr) | BIO-104 Introducción a la Biotecnología (3cr) | BIO-105 Técnicas de Laboratorio (4cr · Dr. Andrés Mora · Cupo: 20)\n\n**Sem 2:** BIO-201 Genética (5cr) | BIO-202 Bioquímica Avanzada (5cr) | BIO-203 Cultivo Celular | BIO-204 Bioprocesos | BIO-205 Bioinformática (Dr. Roberto Díaz)\n\n**Sem 3:** BIO-301 Ingeniería Genética (5cr) | BIO-302 Fermentaciones | BIO-303 Biotecnología Vegetal | BIO-304 Bioseguridad | BIO-305 Proyecto Biotecnológico"
    },

    // ---- SPU ----
    {
      claves: ["salud pública", "salud publica", "spu", "epidemiología", "epidemiologia"],
      texto: "🌍 **Salud Pública (SPU)**\nFacultad: FCS | Director: Dra. Elena Castro\n\n**Sem 1:** SPU-101 Introducción a la Salud Pública (4cr · Dra. Elena Castro · Lun/Mar/Mié 08-10 · Cupo: 30) | SPU-102 Epidemiología Básica (4cr · Dr. Jorge Ramírez) | SPU-103 Estadística en Salud (4cr) | SPU-104 Promoción de la Salud (3cr) | SPU-105 Determinantes Sociales (3cr · Dra. Sofía Torres)\n\n**Sem 2:** SPU-201 Epidemiología Avanzada (5cr) | SPU-202 Bioestadística (4cr) | SPU-203 Gestión en Salud | SPU-204 Salud Ambiental | SPU-205 Políticas de Salud\n\n**Sem 3:** SPU-301 Vigilancia Epidemiológica (5cr) | SPU-302 Planificación Sanitaria | SPU-303 Economía de la Salud | SPU-304 Salud Internacional | SPU-305 Proyecto de Intervención"
    },

    // ---- NUT ----
    {
      claves: ["nutrición", "nutricion", "nut", "dietética", "dietetica", "alimentacion", "alimentos"],
      texto: "🥗 **Nutrición y Dietética (NUT)**\nFacultad: FCS | Director: M.Sc. Gabriela Ríos\n\n**Sem 1:** NUT-101 Fundamentos de Nutrición (4cr · M.Sc. Gabriela Ríos · Lun/Mar/Mié 08-10 · Cupo: 30) | NUT-102 Bioquímica Nutricional (4cr · Dr. Andrés Mora) | NUT-103 Anatomía y Fisiología (4cr · Dra. Laura Peña) | NUT-104 Microbiología de Alimentos (4cr · Dr. Felipe Mendoza) | NUT-105 Tecnología de Alimentos (3cr)\n\n**Sem 2:** NUT-201 Nutrición Humana (5cr) | NUT-202 Dietoterapia I (4cr) | NUT-203 Evaluación Nutricional (4cr) | NUT-204 Alimentación Colectiva | NUT-205 Nutrición Deportiva (Dr. Jorge Ramírez)\n\n**Sem 3:** NUT-301 Dietoterapia II (5cr) | NUT-302 Nutrición en Ciclo Vital (5cr) | NUT-303 Seguridad Alimentaria | NUT-304 Educación Nutricional | NUT-305 Práctica Clínica (Cupo: 20)"
    },

    // ==============================================================
    // FACULTAD 3 — FCE (Ciencias Empresariales)
    // ==============================================================
    {
      claves: ["fce", "empresariales", "ciencias empresariales", "facultad empresarial", "negocios"],
      texto: "💼 **Facultad de Ciencias Empresariales (FCE)**\n\nDecano: M.Sc. Patricia Ríos | patricia.rios@utan.edu\n\n**Carreras:**\n1. Administración y Dirección de Empresas (ADM) — Dir: MBA. Carlos Alvarado\n2. Contabilidad y Finanzas (CON) — Dir: M.Sc. Juan Pérez\n3. Marketing y Negocios Digitales (MKT) — Dir: M.Sc. Ana María Ríos\n4. Gestión del Talento Humano (TAL) — Dir: Dra. Patricia Ríos\n5. Economía y Desarrollo (ECO) — Dir: Dr. Carlos Rojas\n\n🎓 **Diplomado:** Liderazgo y Gestión de Equipos — Coord: MBA. Carlos Alvarado"
    },

    // ---- ADM ----
    {
      claves: ["administración", "administracion", "adm", "empresa", "gerencia", "dirección de empresas"],
      texto: "🏢 **Administración y Dirección de Empresas (ADM)**\nFacultad: FCE | Director: MBA. Carlos Alvarado\n\n**Sem 1:** ADM-101 Fundamentos de Administración (4cr · MBA. Carlos Alvarado · Lun/Mar/Mié 08-10 · Cupo: 35) | ADM-102 Matemáticas Financieras (4cr · M.Sc. Laura Torres) | ADM-103 Comportamiento Organizacional (4cr · Dra. Patricia Ríos) | ADM-104 Contabilidad Básica (4cr · M.Sc. Juan Pérez) | ADM-105 Comunicación Empresarial (3cr · Lic. Ana Torres)\n\n**Sem 2:** ADM-201 Planeación Estratégica | ADM-202 Finanzas Corporativas | ADM-203 Marketing Estratégico | ADM-204 Gestión del Talento | ADM-205 Costos y Presupuestos\n\n**Sem 3:** ADM-301 Dirección de Operaciones | ADM-302 Evaluación de Proyectos | ADM-303 Responsabilidad Social Empresarial | ADM-304 Comercio Internacional | ADM-305 Emprendimiento"
    },

    // ---- CON ----
    {
      claves: ["contabilidad", "con", "finanzas", "auditoría", "auditoria", "impuestos"],
      texto: "📊 **Contabilidad y Finanzas (CON)**\nFacultad: FCE | Director: M.Sc. Juan Pérez\n\n**Sem 1:** CON-101 Contabilidad General (5cr · M.Sc. Juan Pérez · Lun/Mar/Mié 08-11 · Cupo: 35) | CON-102 Matemáticas Financieras (4cr · M.Sc. Laura Torres) | CON-103 Economía General (4cr · Dr. Carlos Rojas) | CON-104 Introducción al Derecho (3cr · Dra. Silvia Castro) | CON-105 Estadística Básica (4cr)\n\n**Sem 2:** CON-201 Contabilidad Financiera (5cr) | CON-202 Costos I (4cr · MBA. Carlos Alvarado) | CON-203 Finanzas Corporativas (5cr) | CON-204 Presupuestos Empresariales | CON-205 Legislación Comercial\n\n**Sem 3:** CON-301 Contabilidad Avanzada (5cr) | CON-302 Auditoría Financiera (5cr) | CON-303 Análisis de Estados Financieros | CON-304 Impuestos | CON-305 Gestión Financiera (5cr)"
    },

    // ---- MKT ----
    {
      claves: ["marketing", "mkt", "mercadeo", "publicidad", "seo", "community manager", "ecommerce"],
      texto: "📱 **Marketing y Negocios Digitales (MKT)**\nFacultad: FCE | Director: M.Sc. Ana María Ríos\n\n**Sem 1:** MKT-101 Fundamentos de Marketing (4cr · M.Sc. Ana María Ríos · Lun/Mar/Mié 08-10 · Cupo: 35) | MKT-102 Comportamiento del Consumidor (4cr · Dra. Patricia Ríos) | MKT-103 Marketing Digital I (4cr · M.Sc. Pedro Gómez) | MKT-104 Comunicación Publicitaria (3cr) | MKT-105 Herramientas Digitales (4cr · M.Sc. Luis Chen)\n\n**Sem 2:** MKT-201 Marketing Estratégico | MKT-202 Redes Sociales y Community Manager | MKT-203 SEO y SEM | MKT-204 Email Marketing y CRM | MKT-205 Investigación de Mercados\n\n**Sem 3:** MKT-301 Marketing de Contenidos | MKT-302 E-commerce y Marketplace | MKT-303 Analítica Digital | MKT-304 Branding Digital | MKT-305 Proyecto de Marketing Digital (5cr)"
    },

    // ---- TAL ----
    {
      claves: ["talento humano", "tal", "recursos humanos", "rrhh", "gestión humana", "reclutamiento"],
      texto: "👥 **Gestión del Talento Humano (TAL)**\nFacultad: FCE | Director: Dra. Patricia Ríos\n\n**Sem 1:** TAL-101 Introducción a la Gestión Humana (4cr · Dra. Patricia Ríos · Lun/Mar/Mié 08-10 · Cupo: 35) | TAL-102 Psicología Organizacional (4cr · M.Sc. Ana María Ríos) | TAL-103 Legislación Laboral (4cr · Dra. Silvia Castro) | TAL-104 Comunicación Interna (3cr) | TAL-105 Administración de Personal (4cr · MBA. Carlos Alvarado)\n\n**Sem 2:** TAL-201 Reclutamiento y Selección | TAL-202 Evaluación del Desempeño | TAL-203 Capacitación y Desarrollo | TAL-204 Compensaciones y Beneficios | TAL-205 Clima Organizacional\n\n**Sem 3:** TAL-301 Gestión por Competencias | TAL-302 People Analytics (M.Sc. Luis Chen) | TAL-303 Desarrollo Organizacional | TAL-304 Liderazgo y Trabajo en Equipo | TAL-305 Ética y RSE en Gestión Humana"
    },

    // ---- ECO ----
    {
      claves: ["economía", "economia", "eco", "microeconomía", "macroeconomía", "econometría"],
      texto: "📈 **Economía y Desarrollo (ECO)**\nFacultad: FCE | Director: Dr. Carlos Rojas\n\n**Sem 1:** ECO-101 Introducción a la Economía (4cr · Dr. Carlos Rojas · Lun/Mar/Mié 08-10 · Cupo: 35) | ECO-102 Microeconomía I (5cr · M.Sc. Laura Torres) | ECO-103 Macroeconomía I (5cr · Dr. Carlos Rojas · Lun/Mié 14-17) | ECO-104 Matemáticas para Economistas (4cr) | ECO-105 Estadística Económica (4cr · M.Sc. Juan Pérez)\n\n**Sem 2:** ECO-201 Microeconomía II (5cr) | ECO-202 Macroeconomía II (5cr) | ECO-203 Econometría Básica (5cr) | ECO-204 Desarrollo Económico | ECO-205 Política Económica (MBA. Carlos Alvarado)\n\n**Sem 3:** ECO-301 Economía Internacional (5cr) | ECO-302 Economía Pública | ECO-303 Proyectos de Inversión | ECO-304 Economía del Comportamiento | ECO-305 Trabajo de Grado"
    },

    // ==============================================================
    // FACULTAD 4 — FCI (Ciencias e Innovación)
    // ==============================================================
    {
      claves: ["fci", "ciencias e innovación", "ciencias e innovacion", "ciencia de datos", "dat", "data science"],
      texto: "🔬 **Facultad de Ciencias e Innovación (FCI)**\n\nDecano: Dr. Fernando Lima | fernando.lima@utan.edu\n\n**Carreras:** Ciencia de Datos (DAT), Física, Química, Biología, Matemáticas\n\n**Sem 1 — Ciencia de Datos (DAT):**\nDAT-101 Python para Data Science | DAT-102 Estadística Descriptiva | DAT-103 Álgebra Matricial | DAT-104 Visualización de Datos | DAT-105 Ética de Datos\n\n🎓 **Diplomado:** Investigación Científica — Coord: Dra. Rosa Martínez"
    },

    // ==============================================================
    // FACULTAD 5 — FAD (Arquitectura y Diseño)
    // ==============================================================
    {
      claves: ["fad", "arquitectura", "diseño", "arq", "urbanismo", "diseño gráfico"],
      texto: "🏛️ **Facultad de Arquitectura y Diseño (FAD)**\n\nDecano: Arq. Luisa Gómez | luisa.gomez@utan.edu\n\n**Carreras:** Arquitectura (ARQ), Diseño Gráfico, Urbanismo, Diseño Industrial, Fotografía\n\n**Sem 1 — Arquitectura (ARQ):**\nARQ-101 Dibujo Arquitectónico | ARQ-102 Historia de la Arquitectura | ARQ-103 Geometría Descriptiva | ARQ-104 Materiales de Construcción | ARQ-105 Teoría del Diseño\n\n🎓 **Diplomado:** BIM y Construcción 4.0 — Coord: Arq. Manuel Díaz"
    },

    // ==============================================================
    // FACULTAD 6 — FEH (Educación y Humanidades)
    // ==============================================================
    {
      claves: ["feh", "educación", "educacion", "humanidades", "psicología", "psicologia", "psi", "neuroeducacion"],
      texto: "📖 **Facultad de Educación y Humanidades (FEH)**\n\nDecano: M.Sc. Clara Vélez | clara.velez@utan.edu\n\n**Carreras:** Psicología (PSI), Educación, Comunicación, Filosofía, Historia\n\n**Sem 1 — Psicología (PSI):**\nPSI-101 Introducción a la Psicología | PSI-102 Neurociencia Básica | PSI-103 Estadística para Ciencias Sociales | PSI-104 Psicología del Desarrollo | PSI-105 Historia de la Psicología\n\n🎓 **Diplomado:** Neuroeducación — Coord: Dr. Andrés Peña"
    },

    // ==============================================================
    // FACULTAD 7 — FAA (Agroindustria y Ambiente)
    // ==============================================================
    {
      claves: ["faa", "agroindustria", "agr", "ambiente", "forestal", "veterinaria", "agricultura"],
      texto: "🌾 **Facultad de Agroindustria y Ambiente (FAA)**\n\nDecano: Ing. Juan Pablo Ríos | juan.rios@utan.edu\n\n**Carreras:** Ingeniería Agroindustrial (AGR), Ambiental, Forestal, Veterinaria, Acuicultura\n\n**Sem 1 — Agroindustria (AGR):**\nAGR-101 Química General | AGR-102 Biología General | AGR-103 Matemáticas Aplicadas | AGR-104 Introducción a la Agroindustria | AGR-105 Dibujo Técnico\n\n🎓 **Diplomado:** Agricultura de Precisión — Coord: M.Sc. Teresa Molina"
    },

    // ==============================================================
    // FACULTAD 8 — FDG (Derecho y Gobernanza)
    // ==============================================================
    {
      claves: ["fdg", "derecho", "der", "gobernanza", "leyes", "abogado", "jurídico", "juridico"],
      texto: "⚖️ **Facultad de Derecho y Gobernanza (FDG)**\n\nDecano: Dr. Oscar Hernández | oscar.hernandez@utan.edu\n\n**Carreras:** Derecho (DER), Ciencia Política, Relaciones Internacionales, Criminología, Notaría\n\n**Sem 1 — Derecho (DER):**\nDER-101 Introducción al Derecho | DER-102 Teoría del Estado | DER-103 Derecho Romano | DER-104 Sociología Jurídica | DER-105 Técnicas de Argumentación\n\n🎓 **Diplomado:** Litigación Oral — Coord: Dra. Silvia Castro"
    },

    // ==============================================================
    // FACULTAD 9 — FITD (Innovación y Transformación Digital)
    // ==============================================================
    {
      claves: ["fitd", "transformación digital", "transformacion digital", "iad", "inteligencia artificial", "blockchain", "cloud computing"],
      texto: "💡 **Facultad de Innovación y Transformación Digital (FITD)**\n\nDecano: M.Sc. David Mora | david.mora@utan.edu\n\n**Carreras:** IA y Analítica (IAD), Transformación Digital, Blockchain, Ciberseguridad Empresarial, Cloud Computing\n\n**Sem 1 — IA y Analítica (IAD):**\nIAD-101 Fundamentos de IA | IAD-102 Programación en R | IAD-103 Matemáticas para IA | IAD-104 Ética en IA | IAD-105 Procesamiento de Datos\n\n🎓 **Diplomado:** Transformación Digital Empresarial — Coord: MBA. Karina López"
    },

    // ==============================================================
    // DOCENTES
    // ==============================================================
    {
      claves: ["docente", "profesor", "maestro", "catedratico", "plantel"],
      texto: "👨‍🏫 **Plantel Docente (Ingeniería de Sistemas — SIS):**\n\n| Docente | Grado | Materias |\n|---|---|---|\n| Pedro Gómez | M.Sc. | Programación, Web, Cloud, DevOps (Sem 1,2,4,5,6,7,8,9,10) |\n| Laura Ortega | M.Sc. | Bases de Datos, Big Data, Machine Learning |\n| Carlos Ruiz | M.Sc. | Seguridad, Ethical Hacking, Gobierno TI |\n| Luis Chen | M.Sc. | Redes, Simulación |\n| Roberto Díaz | Dr. | Álgebra Lineal, Cálculo |\n| Ana Torres | Dra. | Matemática Discreta, Estadística |\n| Elena Ríos | M.Sc. | Metodología, Ética, Trabajo de Grado |\n| Carlos Alvarado | MBA | Emprendimiento, Gestión Proyectos TI |\n| Martha Suárez | M.Sc. | Inglés Técnico I y II |\n| Silvia Castro | Dra. | Legislación Informática |\n\nConsulta por carrera específica para ver su plantel completo."
    },

    // ==============================================================
    // DIPLOMADOS
    // ==============================================================
    {
      claves: ["diploma", "diplomado", "complementario", "posgrado", "especializacion"],
      texto: "🎓 **Programas Complementarios — Diplomados UTAN:**\n\n- **FIT:** Computación en la Nube (6 meses) · Lic. Ana Torres\n- **FCS:** Gestión Hospitalaria (6 meses) · Dr. María Fernández\n- **FCE:** Liderazgo y Gestión de Equipos · MBA. Carlos Alvarado\n- **FCI:** Investigación Científica · Dra. Rosa Martínez\n- **FAD:** BIM y Construcción 4.0 · Arq. Manuel Díaz\n- **FEH:** Neuroeducación · Dr. Andrés Peña\n- **FAA:** Agricultura de Precisión · M.Sc. Teresa Molina\n- **FDG:** Litigación Oral · Dra. Silvia Castro\n- **FITD:** Transformación Digital Empresarial · MBA. Karina López\n\n¿Te interesa alguno? Consulta en Secretaría de tu Facultad."
    },

    // ==============================================================
    // TRAMITES
    // ==============================================================
    {
      claves: ["tramite", "trámite", "tramites", "proceso", "gestión"],
      texto: "📋 **Trámites disponibles:**\n\n1. 📝 Inscripción Regular — Primera semana del semestre\n2. 📄 Certificado de Estudios — Bs. 30 · Entrega 3 días hábiles\n3. 🔄 Convalidación de Materias — Bs. 10 por materia\n4. 🔀 Cambio de Carrera — Gratuito (cita en Decanato)\n5. 📋 Retiro de Materia — Gratuito (hasta 4ta semana)\n\n¿Cuál necesitas realizar?"
    },
    {
      claves: ["inscripcion", "inscripción", "inscribir", "registrar", "matrícula", "matricula"],
      texto: "📝 **Inscripción Regular**\n\n**Requisitos:**\n- Libreta universitaria\n- Carnet de identidad vigente\n- Comprobante de pago del arancel\n\n**Plazo:** Primera semana de cada semestre\n**Oficina:** Secretaría de Carrera\n**Horario:** Lun-Vie 8:00-12:00 y 14:00-18:00"
    },
    {
      claves: ["certificado", "constancia", "documento"],
      texto: "📄 **Certificado de Estudios**\n\n**Requisitos:**\n- Formulario de solicitud (ventanilla)\n- Pago de Bs. 30\n\n**Entrega:** 3 días hábiles\n**Oficina:** Secretaría General\n**Horario:** Lun-Vie 8:30-12:00 y 14:30-17:30"
    },
    {
      claves: ["convalidacion", "convalidación", "convalidar", "equivalencia"],
      texto: "🔄 **Convalidación de Materias**\n\n**Requisitos:**\n- Certificado de notas original con sello\n- Plan de estudios de origen\n- Sílabo de cada materia\n\n**Plazo:** Primera semana del semestre\n**Costo:** Bs. 10 por materia\n**Oficina:** Secretaría Académica"
    },
    {
      claves: ["retiro", "retirar", "baja"],
      texto: "📋 **Retiro de Materia**\n\n**Plazo:** Hasta la 4ta semana del semestre\n**Costo:** Gratuito\n**Oficina:** Secretaría de Carrera\n\n⚠️ Pasado este plazo no se aceptan retiros."
    },
    {
      claves: ["cambio de carrera", "transferencia", "trasladar"],
      texto: "🔀 **Cambio de Carrera**\n\n**Requisitos:** Solicitud escrita al Decano · Historial académico completo · Mínimo 1 gestión cursada\n**Plazo:** Hasta la 2da semana del semestre\n**Costo:** Gratuito\n**Oficina:** Decanato (solo con cita previa)"
    },

    // ==============================================================
    // HORARIOS / CALENDARIO / NOTAS / MALLA
    // ==============================================================
    {
      claves: ["horario", "atencion", "atención", "oficina", "secretaria", "cuando"],
      texto: "⏰ **Horarios de Atención**\n\n🏢 **Secretaría de Carrera:** Lun-Vie 8:00-18:00 | Sáb 9:00-12:00\n📚 **Biblioteca:** Lun-Vie 7:00-21:00 | Sáb 8:00-18:00\n🏛️ **Decanato:** Lun-Vie 9:00-12:00 (cita previa)\n💰 **Tesorería:** Lun-Vie 9:00-12:00 y 14:00-17:00\n🖥️ **Sistemas/CAI:** Lun-Vie 8:00-18:00"
    },
    {
      claves: ["calendario", "fecha", "inicio", "examen", "examenes", "semestre"],
      texto: "📅 **Calendario Académico 2026**\n\n📌 Inicio de semestre: **Marzo 2026**\n📌 Inscripciones: **24 Feb – 6 Mar 2026**\n📌 Fin de semestre: **Agosto 2026**\n📌 Exámenes finales: **21 Jul – 1 Ago 2026**\n📌 Inicio 2do semestre: **Septiembre 2026**"
    },
    {
      claves: ["nota", "notas", "calificacion", "promedio", "rendimiento", "historial"],
      texto: "📊 **Consulta de Notas**\n\n1. Inicia sesión en el Sistema Académico\n2. Haz clic en **\"Ver mi Historial Académico\"**\n3. Tus notas se cargan en tiempo real\n\nProblemas de acceso → **Sistemas/CAI:** Lun-Vie 8:00-18:00"
    },
    {
      claves: ["malla", "pensum", "plan de estudios", "materias", "semestre 1", "primer semestre"],
      texto: "🗂️ **Malla Curricular**\n\nPregunta por el nombre o sigla de tu carrera para ver sus materias. Ejemplos:\n- *\"Materias de Sistemas\"* → SIS (10 semestres: SIS-101 a SIS-1005)\n- *\"Materias de Medicina\"* → MED (3 semestres detallados)\n- *\"Materias de Administración\"* → ADM\n- *\"Materias de Ciberseguridad\"* → CBR\n\n¿De qué carrera necesitas la malla?"
    },

    // ==============================================================
    // ESTUDIANTES / ACCESO
    // ==============================================================
    {
      claves: ["estudiante", "alumno", "acceso", "contraseña", "password", "login", "credenciales"],
      texto: "🎓 **Acceso al Sistema Académico**\n\nUsa tu correo institucional (@est.utan.edu) y tu contraseña.\n\n**Cuentas de prueba:**\n- carlos.perez@est.utan.edu · sis123456 (Sistemas - FIT)\n- laura.torres@est.utan.edu · ind123456 (Industrial - FIT)\n- miguel.castillo@est.utan.edu · ele123456 (Electrónica - FIT)\n- ana.villamizar@est.utan.edu · med123456 (Medicina - FCS)\n- marcela.restrepo@est.utan.edu · enf123456 (Enfermería - FCS)\n- juan.alvarado@est.utan.edu · adm123456 (Administración - FCE)\n- maria.perez@est.utan.edu · con123456 (Contabilidad - FCE)\n- valentina.rios@est.utan.edu · mkt123456 (Marketing - FCE)\n\n¿Problemas de acceso? → Sistemas/CAI Lun-Vie 8:00-18:00"
    },
  ];

  var RESPUESTA_DEFAULT =
    "Entiendo tu consulta 🤔 Puedo ayudarte con:\n\n" +
    "🏛️ **Facultades:** FIT, FCS, FCE, FCI, FAD, FEH, FAA, FDG, FITD\n" +
    "📚 **Carreras:** SIS, IND, ELE, MEC, CBR, MED, ENF, BIO, ADM, CON, MKT, TAL, ECO y más\n" +
    "📝 **Trámites:** inscripción, certificados, convalidación, cambio de carrera\n" +
    "👨‍🏫 **Docentes** · 🎓 **Diplomados** · ⏰ **Horarios** · 📅 **Calendario**\n\n" +
    "Para atención personalizada: **Secretaría de Carrera** Lun-Vie 8:00-18:00";

  function motorDemo(texto) {
    var t = texto.toLowerCase();
    for (var i = 0; i < RESPUESTAS_DEMO.length; i++) {
      var item = RESPUESTAS_DEMO[i];
      for (var j = 0; j < item.claves.length; j++) {
        if (t.indexOf(item.claves[j]) !== -1) {
          return item.texto;
        }
      }
    }
    return RESPUESTA_DEFAULT;
  }

  // ============================================================
  // DATOS SIMULADOS DEL SISTEMA ACADEMICO
  // (En produccion se obtienen desde MySQL / API REST)
  // ============================================================
  var DATOS = {
    universidad: "Universidad Tecnologica de los Andes (UTAN)",
    facultades: [
      { sigla: "FIT", nombre: "Ingenieria y Tecnologia", decano: "Magister Oscar", email: "oscar@decano.utan.edu",
        carreras: ["SIS","IND","ELE","MEC","CBR"], diplomado: "Computacion en la Nube" },
      { sigla: "FCS", nombre: "Ciencias de la Salud", decano: "Dr. Ricardo Salazar", email: "ricardo.salazar@utan.edu",
        carreras: ["MED","ENF","BIO","SPU","NUT"], diplomado: "Gestion Hospitalaria" },
      { sigla: "FCE", nombre: "Ciencias Empresariales", decano: "M.Sc. Patricia Rios", email: "patricia.rios@utan.edu",
        carreras: ["ADM","CON","MKT","TAL","ECO"], diplomado: "Liderazgo y Gestion de Equipos" },
      { sigla: "FCI", nombre: "Ciencias e Innovacion", decano: "Dr. Fernando Lima", email: "fernando.lima@utan.edu",
        carreras: ["DAT","FIS","QUI","BIO2","MAT"], diplomado: "Investigacion Cientifica" },
      { sigla: "FAD", nombre: "Arquitectura y Diseno", decano: "Arq. Luisa Gomez", email: "luisa.gomez@utan.edu",
        carreras: ["ARQ","DGR","URB","DIN","FOT"], diplomado: "BIM y Construccion 4.0" },
      { sigla: "FEH", nombre: "Educacion y Humanidades", decano: "M.Sc. Clara Velez", email: "clara.velez@utan.edu",
        carreras: ["PSI","EDU","COM","FIL","HIS"], diplomado: "Neuroeducacion" },
      { sigla: "FAA", nombre: "Agroindustria y Ambiente", decano: "Ing. Juan Pablo Rios", email: "juan.rios@utan.edu",
        carreras: ["AGR","AMB","FOR","VET","ACU"], diplomado: "Agricultura de Precision" },
      { sigla: "FDG", nombre: "Derecho y Gobernanza", decano: "Dr. Oscar Hernandez", email: "oscar.hernandez@utan.edu",
        carreras: ["DER","CIP","RII","CRI","NOT"], diplomado: "Litigacion Oral" },
      { sigla: "FITD", nombre: "Innovacion y Transformacion Digital", decano: "M.Sc. David Mora", email: "david.mora@utan.edu",
        carreras: ["IAD","TRD","BLC","CBE","CLD"], diplomado: "Transformacion Digital Empresarial" },
    ],
    carreras: [
      { sigla: "SIS", nombre: "Ingenieria de Sistemas y Computacion", facultad: "FIT", director: "M.Sc. Carlos Rojas",
        sem1: ["SIS-101 Fundamentos de Programacion 4cr Pedro Gomez Lun/Mar/Mie 08-10",
               "SIS-102 Matematica Discreta 4cr Ana Torres Mar/Jue 10-12",
               "SIS-103 Introduccion a Redes 3cr Luis Chen Lun/Mie 14-16",
               "SIS-104 Algebra Lineal 4cr Roberto Diaz Mar/Vie 08-10",
               "SIS-105 Metodologia de Investigacion 3cr Elena Rios Jue 08-12"],
        sem2: ["SIS-201 Estructura de Datos","SIS-202 Base de Datos I","SIS-203 Sistemas Operativos",
               "SIS-204 Calculo Diferencial","SIS-205 Etica Profesional"],
        sem3: ["SIS-301 Algoritmos Avanzados","SIS-302 Base de Datos II","SIS-303 Redes I",
               "SIS-304 Calculo Integral","SIS-305 Ingles Tecnico I"] },
      { sigla: "IND", nombre: "Ingenieria Industrial", facultad: "FIT", director: "M.Sc. Laura Torres",
        sem1: ["IND-101 Fundamentos de Ing Industrial 4cr","IND-102 Matematicas Basicas 4cr",
               "IND-103 Dibujo Tecnico 3cr","IND-104 Estadistica Descriptiva 4cr","IND-105 Comunicacion Efectiva 3cr"] },
      { sigla: "ELE", nombre: "Ingenieria Electronica y Telecomunicaciones", facultad: "FIT", director: "Dr. Roberto Castillo",
        sem1: ["ELE-101 Circuitos Electricos I 4cr","ELE-102 Calculo Diferencial 4cr",
               "ELE-103 Fisica I 4cr","ELE-104 Algebra Lineal 4cr","ELE-105 Introduccion a la Electronica 3cr"] },
      { sigla: "MEC", nombre: "Ingenieria Mecatronica", facultad: "FIT", director: "M.Sc. Ana Paz",
        sem1: ["MEC-101 Fundamentos de Mecatronica 4cr","MEC-102 Matematicas Basicas 4cr",
               "MEC-103 Fisica I 4cr","MEC-104 Dibujo Asistido 3cr","MEC-105 Introduccion a la Robotica 3cr"] },
      { sigla: "CBR", nombre: "Ciberseguridad y Redes", facultad: "FIT", director: "M.Sc. Carlos Ruiz",
        sem1: ["CBR-101 Fundamentos de Ciberseguridad 4cr","CBR-102 Redes I 4cr",
               "CBR-103 Sistemas Operativos 4cr","CBR-104 Programacion Basica 4cr","CBR-105 Matematicas Discretas 3cr"] },
      { sigla: "MED", nombre: "Medicina Humana", facultad: "FCS", director: "Dr. Jorge Ramirez",
        sem1: ["MED-101 Anatomia Humana I 5cr Dr. Jorge Ramirez","MED-102 Biologia Celular 4cr",
               "MED-103 Bioquimica 5cr","MED-104 Histologia 4cr","MED-105 Salud Publica Basica 3cr"] },
      { sigla: "ENF", nombre: "Enfermeria", facultad: "FCS", director: "M.Sc. Maria Lopez" },
      { sigla: "BIO", nombre: "Biotecnologia", facultad: "FCS", director: "Dr. Felipe Mendoza" },
      { sigla: "SPU", nombre: "Salud Publica", facultad: "FCS", director: "Dra. Elena Castro" },
      { sigla: "NUT", nombre: "Nutricion y Dietetica", facultad: "FCS", director: "M.Sc. Gabriela Rios" },
      { sigla: "ADM", nombre: "Administracion y Direccion de Empresas", facultad: "FCE", director: "MBA. Carlos Alvarado" },
      { sigla: "CON", nombre: "Contabilidad y Finanzas", facultad: "FCE", director: "M.Sc. Juan Perez" },
      { sigla: "MKT", nombre: "Marketing y Negocios Digitales", facultad: "FCE", director: "M.Sc. Ana Maria Rios" },
      { sigla: "TAL", nombre: "Gestion del Talento Humano", facultad: "FCE", director: "Dra. Patricia Rios" },
      { sigla: "ECO", nombre: "Economia y Desarrollo", facultad: "FCE", director: "Dr. Carlos Rojas" },
      { sigla: "DAT", nombre: "Ciencia de Datos", facultad: "FCI", director: "Dr. Fernando Lima" },
      { sigla: "ARQ", nombre: "Arquitectura", facultad: "FAD", director: "Arq. Luisa Gomez" },
      { sigla: "PSI", nombre: "Psicologia", facultad: "FEH", director: "M.Sc. Clara Velez" },
      { sigla: "AGR", nombre: "Ingenieria Agroindustrial", facultad: "FAA", director: "Ing. Juan Pablo Rios" },
      { sigla: "DER", nombre: "Derecho", facultad: "FDG", director: "Dr. Oscar Hernandez" },
      { sigla: "IAD", nombre: "IA y Analitica", facultad: "FITD", director: "M.Sc. David Mora" },
    ],
    tramites: [
      { nombre: "Inscripcion Regular", requisitos: ["Libreta universitaria","Carnet de identidad","Comprobante de pago"],
        plazo: "Primera semana de cada semestre", oficina: "Secretaria de Carrera", costo: "Segun arancel" },
      { nombre: "Certificado de Estudios", requisitos: ["Formulario (ventanilla)","Pago Bs. 30"],
        plazo: "Entrega en 3 dias habiles", oficina: "Secretaria General", costo: "Bs. 30" },
      { nombre: "Convalidacion de Materias", requisitos: ["Certificado de notas con sello","Plan de estudios de origen","Silabo de materia"],
        plazo: "Primera semana del semestre", oficina: "Secretaria Academica", costo: "Bs. 10 por materia" },
      { nombre: "Cambio de Carrera", requisitos: ["Solicitud escrita al Decano","Historial academico","Min 1 gestion cursada"],
        plazo: "Hasta 2da semana del semestre", oficina: "Decanato (cita previa)", costo: "Gratuito" },
      { nombre: "Retiro de Materia", requisitos: ["Formulario firmado","Justificacion documentada"],
        plazo: "Hasta 4ta semana del semestre", oficina: "Secretaria de Carrera", costo: "Gratuito" },
    ],
    horarios: {
      secretaria: "Lun-Vie 8:00-18:00 | Sab 9:00-12:00",
      biblioteca: "Lun-Vie 7:00-21:00 | Sab 8:00-18:00",
      sistemas: "Lun-Vie 8:00-18:00",
      decanato: "Lun-Vie 9:00-12:00 (solo con cita previa)",
      tesoreria: "Lun-Vie 9:00-12:00 y 14:00-17:00",
    },
    calendario: {
      inicio_semestre: "Marzo 2026",
      fin_semestre: "Agosto 2026",
      inscripciones: "24 Febrero - 6 Marzo 2026",
      examenes_finales: "21 Julio - 1 Agosto 2026",
      inicio_2do_semestre: "Septiembre 2026",
    },
  };

  // ============================================================
  // PROMPT DEL SISTEMA - Personalidad del agente
  // ============================================================
  var SYSTEM_PROMPT =
    "Eres GAC-Bot, asistente virtual de la Universidad Tecnologica de los Andes (UTAN). " +
    "Tu personalidad: amigable, paciente, profesional, usas emojis moderadamente, " +
    "respondes en espanol latinoamericano (Bolivia), eres conciso pero completo. " +
    "La UTAN tiene 9 facultades (FIT, FCS, FCE, FCI, FAD, FEH, FAA, FDG, FITD) con 45 carreras en total (5 por facultad). " +
    "Cada facultad tiene un diplomado complementario. " +
    "Cuando uses listas usa saltos de linea. " +
    "Si no sabes algo, orienta al estudiante a Secretaria de Carrera Lun-Vie 8:00-18:00. " +
    "Nunca inventes datos que no esten en el sistema.\n\n" +
    "DATOS DEL SISTEMA ACADEMICO:\n" +
    JSON.stringify(DATOS, null, 2);

  // ============================================================
  // ESTADO DEL COMPONENTE (equivalente a useState de React)
  // ============================================================
  var state = {
    isOpen: false,
    messages: [], // [{ role: "user"|"bot", text: "", time: "" }]
    inputValue: "",
    isLoading: false,
  };

  var hasGreeted = false;

  // ============================================================
  // CONTEXTO LOCAL (simula consulta a MySQL)
  // Enriquece el prompt con datos relevantes antes de llamar a IA
  // ============================================================
  function obtenerContexto(texto) {
    var t = texto.toLowerCase();
    var ctx = [];

    DATOS.carreras.forEach(function (c) {
      if (
        t.includes(c.nombre.toLowerCase()) ||
        t.includes(c.sigla.toLowerCase())
      ) {
        ctx.push("[CARRERA]: " + JSON.stringify(c));
      }
    });

    var palabrasTramite = [
      "certificado",
      "convalidacion",
      "retiro",
      "inscripcion",
      "cambio",
      "tramite",
    ];
    palabrasTramite.forEach(function (pal) {
      if (t.includes(pal)) {
        var tr = DATOS.tramites.find(function (x) {
          return x.nombre.toLowerCase().includes(pal);
        });
        if (tr) ctx.push("[TRAMITE]: " + JSON.stringify(tr));
      }
    });

    if (
      t.includes("horario") ||
      t.includes("atencion") ||
      t.includes("secretaria") ||
      t.includes("biblioteca")
    ) {
      ctx.push("[HORARIOS]: " + JSON.stringify(DATOS.horarios));
    }

    if (
      t.includes("calendario") ||
      t.includes("inicio") ||
      t.includes("examen") ||
      t.includes("semestre")
    ) {
      ctx.push("[CALENDARIO]: " + JSON.stringify(DATOS.calendario));
    }

    return ctx.length ? "\n\n[DATOS RELEVANTES DEL SISTEMA]\n" + ctx.join("\n") : "";
  }

  // ============================================================
  // UTILIDADES
  // ============================================================
  function getTime() {
    return new Date().toLocaleTimeString("es-BO", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  // Parseo de markdown basico: **negrita**, *cursiva*, \n -> <br>
  function parseMd(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/\n/g, "<br>");
  }

  // ============================================================
  // RENDER - reconstruye el HTML del widget
  // (equivalente al return JSX del componente React)
  // ============================================================
  function render() {
    var root = document.getElementById("gacbot-root");
    if (!root) return;

    // Mensajes
    var msgsHtml = state.messages
      .map(function (m) {
        var isUser = m.role === "user";
        return (
          '<div class="gb-msg-row ' +
          (isUser ? "gb-row-user" : "") +
          '">' +
          '<div class="gb-msg-avatar ' +
          (isUser ? "gb-avatar-user" : "") +
          '">' +
          (isUser ? "👤" : "🤖") +
          "</div>" +
          '<div class="gb-bubble ' +
          (isUser ? "gb-bubble-user" : "gb-bubble-bot" + (m.isError ? " gb-bubble-error" : "")) +
          '">' +
          parseMd(m.text) +
          '<span class="gb-bubble-time">' +
          m.time +
          "</span>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    // Indicador de escritura
    var typingHtml = state.isLoading
      ? '<div class="gb-msg-row">' +
        '<div class="gb-msg-avatar">🤖</div>' +
        '<div class="gb-typing-bubble"><span></span><span></span><span></span></div>' +
        "</div>"
      : "";

    // Chips de sugerencia (solo al inicio)
    var chipsHtml =
      state.messages.length <= 1
        ? '<div class="gb-suggestions">' +
          '<button class="gb-chip" data-msg="¿Cuáles son las facultades de la UTAN?">🏛️ Facultades</button>' +
          '<button class="gb-chip" data-msg="¿Qué carreras tienen disponibles?">📚 Carreras</button>' +
          '<button class="gb-chip" data-msg="¿Cuáles son los horarios de secretaría?">⏰ Horarios</button>' +
          '<button class="gb-chip" data-msg="¿Cuáles son los diplomados disponibles?">🎓 Diplomados</button>' +
          '<button class="gb-chip" data-msg="¿Cuáles son las materias del primer semestre de Sistemas?">🗂️ Malla SIS</button>' +
          "</div>"
        : "";

    var sendDisabled =
      state.isLoading || !state.inputValue.trim() ? "disabled" : "";

    root.innerHTML =
      // Ventana del chat
      '<div class="gb-window ' +
      (state.isOpen ? "gb-window-open" : "") +
      '">' +
      // Header
      '<div class="gb-header">' +
      '<div class="gb-header-info">' +
      '<div class="gb-header-avatar">🤖</div>' +
      "<div>" +
      '<div class="gb-header-name">GAC-Bot</div>' +
      '<div class="gb-header-status"><span class="gb-status-dot"></span>Asistente Académico · En línea</div>' +
      "</div></div>" +
      '<button class="gb-close-btn" id="gb-close">✕</button>' +
      "</div>" +
      // Cuerpo
      '<div class="gb-body" id="gb-body">' +
      msgsHtml +
      typingHtml +
      "</div>" +
      // Chips
      chipsHtml +
      // Footer / Input
      '<div class="gb-footer">' +
      '<input type="text" id="gb-input" class="gb-input" placeholder="Escribe tu consulta..." maxlength="500" autocomplete="off"' +
      (state.isLoading ? " disabled" : "") +
      ' value="' +
      state.inputValue.replace(/"/g, "&quot;") +
      '">' +
      '<button id="gb-send" class="gb-send-btn" ' +
      sendDisabled +
      " aria-label=\"Enviar\">" +
      (state.isLoading ? "⏳" : "➤") +
      "</button>" +
      "</div>" +
      "</div>" +
      // Boton flotante (FAB)
      '<button class="gb-fab ' +
      (state.isOpen ? "gb-fab-open" : "") +
      '" id="gb-fab" aria-label="Abrir chat">' +
      (state.isOpen ? "✕" : "🤖") +
      (!state.isOpen && state.messages.length === 0
        ? '<span class="gb-fab-badge">1</span>'
        : "") +
      "</button>";

    attachListeners();
    scrollToBottom();
  }

  // ============================================================
  // SCROLL AUTOMATICO (equivalente a useEffect + useRef scroll)
  // ============================================================
  function scrollToBottom() {
    requestAnimationFrame(function () {
      var body = document.getElementById("gb-body");
      if (body) body.scrollTop = body.scrollHeight;
    });
  }

  // ============================================================
  // VINCULAR EVENTOS (equivalente a useEffect con addEventListener)
  // ============================================================
  function attachListeners() {
    var fab = document.getElementById("gb-fab");
    if (fab) fab.addEventListener("click", toggleChat);

    var closeBtn = document.getElementById("gb-close");
    if (closeBtn) closeBtn.addEventListener("click", toggleChat);

    var input = document.getElementById("gb-input");
    if (input) {
      input.addEventListener("input", function (e) {
        state.inputValue = e.target.value;
        var btn = document.getElementById("gb-send");
        if (btn) btn.disabled = !e.target.value.trim() || state.isLoading;
      });
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          sendMessage();
        }
      });
      if (state.isOpen) {
        requestAnimationFrame(function () {
          input.focus();
        });
      }
    }

    var sendBtn = document.getElementById("gb-send");
    if (sendBtn) sendBtn.addEventListener("click", sendMessage);

    document.querySelectorAll(".gb-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.inputValue = chip.getAttribute("data-msg");
        sendMessage();
      });
    });
  }

  // ============================================================
  // ABRIR / CERRAR CHAT
  // ============================================================
  function toggleChat() {
    state.isOpen = !state.isOpen;
    render();

    if (state.isOpen && !hasGreeted) {
      hasGreeted = true;
      setTimeout(function () {
        addMessage(
          "bot",
          "¡Hola! 👋 Soy **GAC-Bot**, tu asistente de gestión académica.\n\n" +
            "Puedo ayudarte con:\n" +
            "📚 Información sobre carreras y mallas curriculares\n" +
            "📝 Trámites: inscripciones, certificados, convalidaciones\n" +
            "⏰ Horarios de clases y atención administrativa\n" +
            "📅 Calendario académico\n\n" +
            "¿En qué puedo ayudarte hoy?"
        );
      }, 300);
    }
  }

  // ============================================================
  // AGREGAR MENSAJE AL ESTADO Y RE-RENDERIZAR
  // ============================================================
  function addMessage(role, text, isError) {
    state.messages.push({
      role: role,
      text: text,
      time: getTime(),
      isError: !!isError,
    });
    render();
  }

  // ============================================================
  // ENVIAR MENSAJE
  // ============================================================
  function sendMessage() {
    var texto = state.inputValue.trim();
    if (!texto || state.isLoading) return;

    addMessage("user", texto);
    state.inputValue = "";
    state.isLoading = true;
    render();

    // Delay simulado entre 600ms y 1200ms para imitar procesamiento de IA
    var delay = 600 + Math.floor(Math.random() * 600);
    setTimeout(function () {
      var respuesta = motorDemo(texto);
      addMessage("bot", respuesta);
      state.isLoading = false;
      render();
    }, delay);
  }

  // ============================================================
  // INICIALIZACION (equivalente a useEffect(fn, []) - solo al montar)
  // ============================================================
  function init() {
    var root = document.createElement("div");
    root.id = "gacbot-root";
    document.body.appendChild(root);
    render();
    console.log(
      "%c[GAC-Bot] Listo ✓",
      "color:#667eea;font-weight:bold;font-size:13px;"
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
