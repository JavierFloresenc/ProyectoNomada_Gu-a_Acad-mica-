# 🎓 Guía Académica — Centro de Investigación

Sitio web multipágina (MPA) desarrollado con **Astro** y **Tailwind CSS** para **Guía Académica**, centro de investigación y consultoría metodológica en Lima, Perú. Diseñado con enfoque _mobile-first_, rendimiento ultrarrápido y arquitectura modular.

🌐 **Sitio en vivo:** [guia-academica-peru.netlify.app](https://guia-academica-peru.netlify.app)

---

## ✨ Características principales

- **Arquitectura Astro (0 KB de JS por defecto):** HTML y CSS estáticos optimizados, usando JavaScript solo donde aporta interactividad real (menú móvil y modo oscuro).
- **Diseño responsivo y Modo Claro / Oscuro:** Adaptado a móvil y escritorio con persistencia de tema sin parpadeo (_anti-FOUC_) y logo adaptable.
- **Datos centralizados (`src/data/`):** Servicios, navegación, herramientas, metodología y artículos separados de las vistas para un mantenimiento limpio.
- **Catálogo de servicios y proceso metodológico:** Tarjetas con fotografía editorial, checklist de entregables, carrusel infinito de herramientas estadísticas y línea de tiempo en 4 fases.
- **Blog académico con rutas dinámicas (`/blog/[slug]`):** 4 artículos de fondo con índice interactivo, tablas comparativas, citas y referencias en formato APA 7.
- **SEO técnico integrado:** Metadatos dinámicos, Open Graph para vistas previas en redes, datos estructurados JSON-LD, `robots.txt` y favicon personalizado.

---

## 🛠️ Tecnologías

![Astro](https://img.shields.io/badge/Astro-0C1222?style=flat-square&logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![pnpm](https://img.shields.io/badge/pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

---

## 📁 Estructura del proyecto

```text
├── public/                 # Imágenes, favicon y robots.txt
└── src/
    ├── components/         # Header, Footer, Cards, Timeline, Marquee, ThemeToggle
    ├── data/               # Datos centralizados (servicios, articulos, proceso, etc.)
    ├── layouts/            # BaseLayout.astro (SEO, estructura y tema)
    ├── pages/              # Rutas: /, /nosotros, /servicios, /contacto, /blog y /blog/[slug]
    └── styles/             # Configuración global y tokens de Tailwind
```
