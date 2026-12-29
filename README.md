# Sitio Web Académico — Dr. Raúl Vladimir Gómez Díaz

Sitio web académico personal desarrollado con **React + Vite + Tailwind CSS**, con contenido desacoplado en archivos JSON y listo para despliegue automático en **GitHub Pages**.

## Estructura del proyecto

```text
├── .github/workflows/deploy.yml  # Flujo de despliegue automático en GitHub Pages
├── index.html                    # Fuentes tipográficas (Newsreader + Inter) y metadatos
├── vite.config.js                # Configuración de Vite (base: '/personal/')
└── src/
    ├── data/
    │   ├── profile.json          # Hero, enlaces, presentación, líneas, destacados y biografía
    │   ├── publications.json     # Artículos, capítulos, working papers y ponencias
    │   └── courses.json          # Docencia CUGDL y libro en GitHub
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── HomeSection.jsx
    │   ├── PublicationsSection.jsx
    │   ├── CoursesSection.jsx
    │   └── BiographySection.jsx
    ├── App.jsx
    ├── main.jsx
    └── index.css
```

## Cómo actualizar el contenido (sin tocar código React)

### 1. Enlaces personales, presentación y biografía (`src/data/profile.json`)
- Reemplaza los placeholders `[ENLACE_GITHUB]`, `[ENLACE_SCHOLAR]` y `[ENLACE_CV]` con tus URLs reales y cambia `"isPlaceholder": true` a `false`.
- Edita `researchLines`, `intro`, `featured` o `biography` directamente en este archivo.

### 2. Agregar publicaciones o ponencias (`src/data/publications.json`)
Agrega un nuevo objeto dentro del arreglo `"items"` (el sitio ordena automáticamente de más reciente a más antiguo por `"year"`):

```json
{
  "id": "identificador-unico-2026",
  "category": "articulos",
  "year": 2026,
  "title": "Título de la publicación",
  "coauthors": "Coautor 1, Coautor 2",
  "venue": "Revista o Congreso",
  "award": "Opcional: distinción o premio",
  "abstract": "Opcional: resumen breve",
  "links": {
    "pdf": "https://...",
    "doi": "https://doi.org/...",
    "code": "https://github.com/...",
    "presentation": "https://..."
  },
  "visible": true
}
```

- Valores válidos para `"category"`: `"articulos"`, `"capitulos"`, `"working-papers"`, `"presentaciones"`.
- Las subcategorías que aún no tienen entradas incluyen un ejemplo con `"visible": false`; para activarlo, completa sus campos y cambia `"visible"` a `true`.

### 3. Cursos y libro en GitHub (`src/data/courses.json`)
- En `"courses"`, actualiza los enlaces de `resources` (syllabus, notas, datasets, notebooks) cambiando `"isPlaceholder": true` a `false` y colocando tu URL.
- En `"book"`, reemplaza `[TÍTULO_DEL_LIBRO]` y `[ENLACE_REPO_LIBRO]`.

## Desarrollo local

```bash
npm install
npm run dev
```

## Despliegue en GitHub Pages

1. En tu repositorio de GitHub, ve a **Settings → Pages**.
2. En **Build and deployment → Source**, selecciona **GitHub Actions**.
3. Haz `git push` a la rama `main`: el workflow `.github/workflows/deploy.yml` compilará y publicará el sitio automáticamente.

> **Nota sobre `base` en `vite.config.js`:** Actualmente está configurado como `base: '/personal/'` para coincidir con `https://rvgomezdiaz.github.io/personal/`. Si usas un dominio personalizado o un repositorio raíz (`usuario.github.io`), cámbialo a `base: '/'`.
