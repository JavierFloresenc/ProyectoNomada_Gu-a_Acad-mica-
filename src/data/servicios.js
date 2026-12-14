import asesoriaTesisImg from "../assets/img/servicios/asesoriaTesis.jpg";
import psicometriaImg from "../assets/img/servicios/psicometria.jpg";
import articuloCientificoImg from "../assets/img/servicios/articuloCientifico.jpeg";
import normasApaImg from "../assets/img/servicios/normasApa.jpeg";
import construccionInstrumentosImg from "../assets/img/servicios/ConstruccionInstrumentos.jpg";
import estadisticaImg from "../assets/img/servicios/estadistica.jpeg";

export const servicios = [
  {
    id: "asesoria-tesis",
    titulo: "Asesoría Integral de Tesis",
    categoria: "Pregrado y Maestría",
    imagen: asesoriaTesisImg,
    descripcion:
      "Te acompañamos de principio a fin en tu tesis: desde aterrizar tu idea y armar la matriz de consistencia hasta levantar las observaciones del jurado y prepararte para sustentar con seguridad.",
    incluye: [
      "Matriz de consistencia y operacionalización",
      "Levantamiento de observaciones del jurado",
      "Simulacro y diapositivas de sustentación",
    ],
    etiquetas: ["Metodología", "APA 7", "Sustentación"],
    modalidad: "Acompañamiento por fases",
    destacado: true,
  },
  {
    id: "psicometria-datos",
    titulo: "Psicometría y Análisis Estadístico",
    categoria: "Especialidad",
    imagen: psicometriaImg,
    descripcion:
      "Procesamos y revisamos tu base de datos con rigor cuantitativo: aplicamos pruebas de hipótesis, análisis factorial y modelos estructurales, y te entregamos cada tabla interpretada para que sepas defender tus resultados.",
    incluye: [
      "Base depurada y scripts reproducibles",
      "Tablas e interpretación listas en APA 7",
      "Explicación en vivo de tus resultados",
    ],
    etiquetas: ["RStudio", "Jamovi", "SPSS", "SmartPLS"],
    modalidad: "Informe técnico + base de datos",
    destacado: true,
  },
  {
    id: "articulos-cientificos",
    titulo: "Artículos Científicos (Scopus / WoS)",
    categoria: "Publicación Q1–Q3",
    imagen: articuloCientificoImg,
    descripcion:
      "Estructuramos contigo tu artículo científico de inicio a fin bajo formato IMRyD o protocolo PRISMA, te orientamos en la elección de la revista indexada adecuada y te respaldamos frente a las observaciones de los revisores.",
    incluye: [
      "Selección estratégica de revistas objetivo",
      "Adecuación a guías de autores y PRISMA",
      "Carta de respuesta a revisores por pares",
    ],
    etiquetas: ["Scopus", "SciELO", "PRISMA", "IMRyD"],
    modalidad: "Asesoría editorial",
    destacado: true,
  },
  {
    id: "redaccion-apa",
    titulo: "Corrección de Estilo y Normas APA 7",
    categoria: "Calidad Editorial",
    imagen: normasApaImg,
    descripcion:
      "Revisamos tu manuscrito línea por línea para dejar la redacción científica, las citas, las referencias y el formato de tablas impecables bajo APA 7ª edición, para que entregues tu trabajo sin preocuparte por detalles de forma.",
    incluye: [
      "Verificación cruzada de citas y referencias",
      "Formato profesional de tablas y figuras",
      "Archivo con control de cambios y ética Turnitin",
    ],
    etiquetas: ["APA 7ª Ed.", "Citas", "Turnitin"],
    modalidad: "Entrega con control de cambios",
    destacado: false,
  },
  {
    id: "instrumentos-encuestas",
    titulo: "Construcción y Validación de Instrumentos",
    categoria: "Medición",
    imagen: construccionInstrumentosImg,
    descripcion:
      "Construimos y validamos contigo escalas y cuestionarios alineados a tus variables de estudio, desde las fichas para el juicio de expertos hasta la prueba piloto con V de Aiken, Alfa de Cronbach y Omega de McDonald.",
    incluye: [
      "Ítems y fichas listas para juicio de expertos",
      "Cálculo de V de Aiken, Alfa y Omega",
      "Informe psicométrico listo para anexos",
    ],
    etiquetas: ["Validez", "Confiabilidad", "Piloto"],
    modalidad: "Informe psicométrico",
    destacado: false,
  },
  {
    id: "taller-herramientas",
    titulo: "Consultoría en Software de Investigación",
    categoria: "Sesiones 1 a 1",
    imagen: estadisticaImg,
    descripcion:
      "Te guiamos paso a paso en el manejo del software que necesita tu proyecto —RStudio, Jamovi, SPSS, SmartPLS o ATLAS.ti— trabajando directamente sobre tus propios datos para que aprendas a analizarlos e interpretarlos con total seguridad.",
    incluye: [
      "Práctica directa con tu propia base de datos",
      "Grabación de la sesión para repasar luego",
      "Guías y scripts paso a paso",
    ],
    etiquetas: ["RStudio", "Jamovi", "SPSS", "ATLAS.ti"],
    modalidad: "Sesiones en vivo",
    destacado: false,
  },
];
