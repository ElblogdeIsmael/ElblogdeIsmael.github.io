/**
 * Quinto Curso - Doble Grado en Ingenieria Informatica y ADE.
 *
 * 10 subjects across 2 semesters.
 * Add a subject by pushing an entry into the matching group.
 *
 * @author Ismael Sallami Moreno
 * @type {import("../../../types.d.ts").Page}
 */
export default {
  slug: "quinto",
  index: "05",
  title: "Quinto",
  titleOutline: "Curso",
  meta: [
    "Grado en Ingeniería Informática · ADE",
    "10 asignaturas · 2 semestres",
  ],
  groups: [
    {
      index: "01",
      name: "Primer Semestre",
      entries: [
        {
          code: "CE",
          name: "Creación de Empresas",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/creacion-empresas/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Libro de teoría y casos (Temas 1–10)",
                  href: "/Subjects/Fifth/CE/libro/build/CE_Libro.pdf",
                  kind: "PDF",
                },
              ],
            },
          ],
        },
        {
          code: "DF",
          name: "Derecho Fiscal",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/derecho-fiscal/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Libro de teoría (Tema 1 y Temas 2–4.1)",
                  href: "/Subjects/Fifth/FIS/libro/build/FIS_Libro.pdf",
                  kind: "PDF",
                },
                {
                  name: "Resumen (Temas 1–9)",
                  href: "/Subjects/Fifth/FIS/resumen/build/FIS_Resumen.pdf",
                  kind: "PDF",
                },
                {
                  name: "Hoja de ruta del código",
                  href: "/Subjects/Fifth/FIS/resumen/build/FIS_Hoja_Ruta_Codigo.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test de la ordinaria (90 preguntas)",
                  href: "/Subjects/Fifth/FIS/test/test-ordinaria.html",
                  kind: "HTML",
                },
                {
                  name: "Cuestiones T1 y supuestos prácticos de IRPF (1–28)",
                  href: "/Subjects/Fifth/FIS/casos/build/FIS_Casos.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Guías del Parcial 1",
              resources: [
                {
                  name: "Guía de estudio (Temas 1–4.1 y Prácticas 1–16)",
                  href: "/Subjects/Fifth/FIS/resumen/build/guia-estudio-primer-parcial.pdf",
                  kind: "PDF",
                },
                {
                  name: "Repaso breve y guía de subrayado",
                  href: "/Subjects/Fifth/FIS/resumen/build/repaso-express-primer-parcial.pdf",
                  kind: "PDF",
                },
                {
                  name: "Hoja de ruta de LIRPF y RIRPF",
                  href: "/Subjects/Fifth/FIS/resumen/build/hoja-de-ruta-codigo-primer-parcial.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Exámenes",
              resources: [
                {
                  name: "Test de teoría · Parcial 1",
                  href: "/Subjects/Fifth/FIS/test/test-teoria-primer-parcial.html",
                  kind: "HTML",
                },
                {
                  name: "Casos prácticos tipo test · Parcial 1",
                  href: "/Subjects/Fifth/FIS/test/casos-practicos-primer-parcial.html",
                  kind: "HTML",
                },
                {
                  name: "Banco de preguntas tipo test · Parcial 1",
                  href: "/Subjects/Fifth/FIS/test/banco-test-primer-parcial.html",
                  kind: "HTML",
                },
              ],
            },
          ],
        },
        {
          code: "DEE1",
          name: "Dirección Estratégica de la Empresa I",
          blocks: [
            {
              label: "Material general",
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/direccion-estrategica-la-empresa-i/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Actividades prácticas y casos de debate",
                  href: "/Subjects/Fifth/DE-1/casos/build/DE-1_Casos.pdf",
                  kind: "PDF",
                },
                {
                  name: "Libro de teoría (Temas 1–7)",
                  href: "/Subjects/Fifth/DE-1/libro/build/DE-1_Libro.pdf",
                  kind: "PDF",
                },
                {
                  name: "Resumen (Temas 1–7)",
                  href: "/Subjects/Fifth/DE-1/resumen/build/DE-1_Resumen.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test de la ordinaria (94 preguntas)",
                  href: "/Subjects/Fifth/DE-1/test/test-ordinaria.html",
                  kind: "HTML",
                },
                {
                  name: "Hackathon Puleva Health",
                  href: "/Subjects/Fifth/DE-1/practicas/build/hackathon-puleva-health.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Caso 1 · Honda",
              resources: [
                {
                  name: "Enunciado oficial",
                  href: "/Subjects/Fifth/DE-1/practicas/build/01-honda.pdf",
                  kind: "PDF",
                },
                {
                  name: "Resumen de estudio",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/src/01-honda/resumen.md",
                  kind: "MD",
                },
                {
                  name: "Respuestas trabajadas",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/src/01-honda/respuestas.md",
                  kind: "MD",
                },
                {
                  name: "Respuestas entregadas",
                  href: "/Subjects/Fifth/DE-1/practicas/build/01-honda-respuestas.pdf",
                  kind: "PDF",
                },
                {
                  name: "Notas adicionales",
                  href: "/Subjects/Fifth/DE-1/practicas/build/01-honda-notas.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Caso 2 · Unilever",
              resources: [
                {
                  name: "Enunciado oficial",
                  href: "/Subjects/Fifth/DE-1/practicas/build/02-unilever.pdf",
                  kind: "PDF",
                },
                {
                  name: "Resumen y análisis",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/src/02-unilever/resumen.md",
                  kind: "MD",
                },
                {
                  name: "Ideas clave del debate",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/src/02-unilever/ideas-clave.md",
                  kind: "MD",
                },
                {
                  name: "Respuestas del grupo",
                  href: "/Subjects/Fifth/DE-1/practicas/build/02-unilever-respuestas.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Caso 3 · LEGO",
              resources: [
                {
                  name: "Resumen del caso",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/src/03-lego/resumen.md",
                  kind: "MD",
                },
                {
                  name: "Ideas clave y análisis",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/src/03-lego/ideas-clave.md",
                  kind: "MD",
                },
                {
                  name: "Respuestas entregadas",
                  href: "/Subjects/Fifth/DE-1/practicas/build/03-lego-respuestas.pdf",
                  kind: "PDF",
                },
              ],
            },
          ],
        },
        {
          code: "DFIN",
          name: "Dirección Financiera",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/direccion-financiera/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Libro de teoría y problemas (Temas 1–8)",
                  href: "/Subjects/Fifth/DFIN/libro/build/DFIN_Libro.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Parcial 1 (Temas 1–4)",
              resources: [
                {
                  name: "Apuntes completos y exámenes resueltos",
                  href: "/Subjects/Fifth/DFIN/resumen/parcial1/build/DFIN_Parcial1.pdf",
                  kind: "PDF",
                },
                {
                  name: "Formulario",
                  href: "/Subjects/Fifth/DFIN/resumen/formulario1/build/DFIN_Formulario_Parcial1.pdf",
                  kind: "PDF",
                },
                {
                  name: "Problemas tipo resueltos",
                  href: "/Subjects/Fifth/DFIN/casos/build/DFIN_Casos.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test de autoevaluación (236 preguntas)",
                  href: "/Subjects/Fifth/DFIN/test/test-parcial1.html",
                  kind: "HTML",
                },
              ],
            },
            {
              label: "Parcial 2 (Temas 5–8)",
              resources: [
                {
                  name: "Apuntes consolidados: teoría y ejercicios resueltos",
                  href: "/Subjects/Fifth/DFIN/resumen/parcial2/build/DFIN_Parcial2.pdf",
                  kind: "PDF",
                },
                {
                  name: "Formulario",
                  href: "/Subjects/Fifth/DFIN/resumen/formulario2/build/DFIN_Formulario_Parcial2.pdf",
                  kind: "PDF",
                },
                {
                  name: "Problemas de examen resueltos",
                  href: "/Subjects/Fifth/DFIN/casos/parcial2/build/DFIN_Casos_Parcial2.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test de autoevaluación (55 preguntas)",
                  href: "/Subjects/Fifth/DFIN/test/test-parcial2.html",
                  kind: "HTML",
                },
              ],
            },
          ],
        },
        {
          code: "NPI",
          name: "Nuevos Paradigmas de Interacción",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://www.ugr.es/estudiantes/grados/grado-ingenieria-informatica/nuevos-paradigmas-interaccion-ecompsist/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Libro de teoría (Temas 1–6)",
                  href: "/Subjects/Fifth/NPI/libro/build/NPI_Libro.pdf",
                  kind: "PDF",
                },
              ],
            },
          ],
        },
        {
          code: "PL",
          name: "Procesadores de Lenguajes",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica/pages/docencia/guias-docentes",
                  kind: "GUIA",
                },
                {
                  name: "Libro de teoría (Temas 1–6)",
                  href: "/Subjects/Fifth/PL/libro/build/PL_Libro.pdf",
                  kind: "PDF",
                },
                {
                  name: "Hoja esquemática y guía práctica LR (Temas 1–6)",
                  href: "/Subjects/Fifth/PL/resumen/build/PL_Resumen.pdf",
                  kind: "PDF",
                },
                {
                  name: "Relaciones y ejercicios de examen (Temas 1–6)",
                  href: "/Subjects/Fifth/PL/casos/build/PL_Casos.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test de teoría, segunda parte (40 preguntas)",
                  href: "/Subjects/Fifth/PL/test/test-teoria-p2.html",
                  kind: "HTML",
                },
              ],
            },
          ],
        },
        {
          code: "VC",
          name: "Visión por Computador",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica/pages/docencia/guias-docentes",
                  kind: "GUIA",
                },
                {
                  name: "Libro de teoría (Temas 1–2)",
                  href: "/Subjects/Fifth/VC/libro/build/VC_Libro.pdf",
                  kind: "PDF",
                },
                {
                  name: "Resumen de teoría",
                  href: "/Subjects/Fifth/VC/resumen/build/VC_Resumen.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test de teoría (90 preguntas)",
                  href: "/Subjects/Fifth/VC/test/test-teoria.html",
                  kind: "HTML",
                },
                {
                  name: "Cuestiones y problemas resueltos (Temas 2–3)",
                  href: "/Subjects/Fifth/VC/casos/build/VC_Casos.pdf",
                  kind: "PDF",
                },
                {
                  name: "Práctica 1 · OpenCV, filtros y gradientes",
                  href: "/ipynb/?file=Subjects/Fifth/VC/practicas/practica1.ipynb",
                  kind: "IPYNB",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      index: "02",
      name: "Segundo Semestre",
      entries: [
        {
          code: "DEE2",
          name: "Dirección Estratégica de la Empresa II",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/direccion-estrategica-la-empresa-ii/guia-docente",
                  kind: "GUIA",
                },
              ],
            },
          ],
        },
        {
          code: "PFG",
          name: "Proyecto Fin de Grado",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/proyecto-fin-grado/guia-docente",
                  kind: "GUIA",
                },
              ],
            },
          ],
        },
        {
          code: "TFG",
          name: "Trabajo Fin de Grado",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/trabajo-fin-grado/guia-docente",
                  kind: "GUIA",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
