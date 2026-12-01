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
                  href: "/Subjects/Fifth/CE/build/CE.pdf",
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
                  name: "Apuntes y casos prácticos",
                  href: "/Subjects/Fifth/FIS/build/FIS.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Guías del Parcial 1",
              resources: [
                {
                  name: "Guía de estudio (Temas 1–4.1 y Prácticas 1–16)",
                  href: "/Subjects/Fifth/FIS/guias/guia-estudio-primer-parcial.pdf",
                  kind: "PDF",
                },
                {
                  name: "Repaso breve y guía de subrayado",
                  href: "/Subjects/Fifth/FIS/guias/repaso-express-primer-parcial.pdf",
                  kind: "PDF",
                },
                {
                  name: "Hoja de ruta de LIRPF y RIRPF",
                  href: "/Subjects/Fifth/FIS/guias/hoja-de-ruta-codigo-primer-parcial.pdf",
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
                  href: "/Subjects/Fifth/DE-1/build/DE-1.pdf",
                  kind: "PDF",
                },
                {
                  name: "Hackathon Puleva Health",
                  href: "/Subjects/Fifth/DE-1/practicas/hackathon-puleva-health.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Caso 1 · Honda",
              resources: [
                {
                  name: "Enunciado oficial",
                  href: "/Subjects/Fifth/DE-1/practicas/01-honda.pdf",
                  kind: "PDF",
                },
                {
                  name: "Resumen de estudio",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/casos/01-honda/resumen.md",
                  kind: "MD",
                },
                {
                  name: "Respuestas trabajadas",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/casos/01-honda/respuestas.md",
                  kind: "MD",
                },
                {
                  name: "Respuestas entregadas",
                  href: "/Subjects/Fifth/DE-1/practicas/01-honda-respuestas.pdf",
                  kind: "PDF",
                },
                {
                  name: "Notas adicionales",
                  href: "/Subjects/Fifth/DE-1/practicas/01-honda-notas.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Caso 2 · Unilever",
              resources: [
                {
                  name: "Enunciado oficial",
                  href: "/Subjects/Fifth/DE-1/practicas/02-unilever.pdf",
                  kind: "PDF",
                },
                {
                  name: "Resumen y análisis",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/casos/02-unilever/resumen.md",
                  kind: "MD",
                },
                {
                  name: "Ideas clave del debate",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/casos/02-unilever/ideas-clave.md",
                  kind: "MD",
                },
                {
                  name: "Respuestas del grupo",
                  href: "/Subjects/Fifth/DE-1/practicas/02-unilever-respuestas.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Caso 3 · LEGO",
              resources: [
                {
                  name: "Resumen del caso",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/casos/03-lego/resumen.md",
                  kind: "MD",
                },
                {
                  name: "Ideas clave y análisis",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/casos/03-lego/ideas-clave.md",
                  kind: "MD",
                },
                {
                  name: "Respuestas entregadas",
                  href: "/Subjects/Fifth/DE-1/practicas/03-lego-respuestas.pdf",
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
                {
                  name: "Relación de problemas",
                  href: "/Subjects/Fifth/DFIN/build/DFIN.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Parcial 1 (Temas 1–4)",
              resources: [
                {
                  name: "Apuntes completos y exámenes resueltos",
                  href: "/Subjects/Fifth/DFIN/parcial1/build/DFIN_Parcial1.pdf",
                  kind: "PDF",
                },
                {
                  name: "Formulario",
                  href: "/Subjects/Fifth/DFIN/formulario1/build/DFIN_Formulario_Parcial1.pdf",
                  kind: "PDF",
                },
                {
                  name: "Problemas tipo resueltos",
                  href: "/Subjects/Fifth/DFIN/problemas1/build/DFIN_Problemas_Tipo_Parcial1.pdf",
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
                  href: "/Subjects/Fifth/DFIN/parcial2/build/DFIN_Parcial2.pdf",
                  kind: "PDF",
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
                  href: "/Subjects/Fifth/NPI/build/NPI.pdf",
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
                  name: "Temario, métodos y exámenes (Temas 1–6)",
                  href: "/Subjects/Fifth/PL/build/PL.pdf",
                  kind: "PDF",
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
                  name: "Temario y cuestiones de examen (Temas 1–3)",
                  href: "/Subjects/Fifth/VC/build/VC.pdf",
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
