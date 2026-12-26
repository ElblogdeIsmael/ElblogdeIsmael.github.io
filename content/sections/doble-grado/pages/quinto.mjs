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
              label: "Material general",
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/creacion-empresas/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Libro · temas 1-10",
                  href: "/Subjects/Fifth/CE/libro/build/CE_Libro.pdf",
                  kind: "PDF",
                },
                {
                  name: "Resumen",
                  href: "/Subjects/Fifth/CE/resumen/build/CE_Resumen.pdf",
                  kind: "PDF",
                },
                {
                  name: "Casos prácticos resueltos (15)",
                  href: "/Subjects/Fifth/CE/casos/build/CE_Casos.pdf",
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
              label: "Material general",
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/derecho-fiscal/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Libro · temas 1-9",
                  href: "/Subjects/Fifth/FIS/libro/build/FIS_Libro.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "1.er parcial (temas 1-4.1)",
              resources: [
                {
                  name: "Repaso rápido del 1.er parcial",
                  href: "/Subjects/Fifth/FIS/resumen/build/repaso-express-primer-parcial.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test · exámenes anteriores (102)",
                  href: "/Subjects/Fifth/FIS/test/banco-test-primer-parcial.html",
                  kind: "HTML",
                },
                {
                  name: "Test · teoría (80)",
                  href: "/Subjects/Fifth/FIS/test/test-teoria-primer-parcial.html",
                  kind: "HTML",
                },
                {
                  name: "Test · supuestos prácticos (40)",
                  href: "/Subjects/Fifth/FIS/test/casos-practicos-primer-parcial.html",
                  kind: "HTML",
                },
              ],
            },
            {
              label: "Convocatoria ordinaria (temas 1-9)",
              resources: [
                {
                  name: "Apuntes de la ordinaria · IRPF 2026",
                  href: "/Subjects/Fifth/FIS/ordinaria/apuntes/build/FIS_Apuntes_Ordinaria.pdf",
                  kind: "PDF",
                },
                {
                  name: "Supuestos resueltos y simulacro",
                  href: "/Subjects/Fifth/FIS/ordinaria/supuestos/build/FIS_Supuestos_Ordinaria.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test de liquidación del IRPF (60)",
                  href: "/Subjects/Fifth/FIS/ordinaria/apuntes/test/test-liquidacion-irpf.html",
                  kind: "HTML",
                },
                {
                  name: "Resumen · temas 1-9",
                  href: "/Subjects/Fifth/FIS/resumen/build/FIS_Resumen.pdf",
                  kind: "PDF",
                },
                {
                  name: "Hoja de ruta de la LIRPF (qué subrayar)",
                  href: "/Subjects/Fifth/FIS/resumen/build/FIS_Hoja_Ruta_Codigo.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test de la ordinaria · temas 1-9 (90)",
                  href: "/Subjects/Fifth/FIS/test/test-ordinaria.html",
                  kind: "HTML",
                },
                {
                  name: "Supuestos prácticos resueltos (prácticas 1-28)",
                  href: "/Subjects/Fifth/FIS/casos/build/FIS_Casos.pdf",
                  kind: "PDF",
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
                  name: "Libro · temas 1-7",
                  href: "/Subjects/Fifth/DE-1/libro/build/DE-1_Libro.pdf",
                  kind: "PDF",
                },
                {
                  name: "Resumen · temas 1-7",
                  href: "/Subjects/Fifth/DE-1/resumen/build/DE-1_Resumen.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test de la ordinaria · temas 1-7 (94)",
                  href: "/Subjects/Fifth/DE-1/test/test-ordinaria.html",
                  kind: "HTML",
                },
                {
                  name: "Test de los temas 1-5 (24)",
                  href: "/Subjects/Fifth/DE-1/test/test-temas-1-5.html",
                  kind: "HTML",
                },
                {
                  name: "Test de los temas 6-7 (20)",
                  href: "/Subjects/Fifth/DE-1/test/test-temas-6-7.html",
                  kind: "HTML",
                },
                {
                  name: "Simulacro de la ordinaria (20)",
                  href: "/Subjects/Fifth/DE-1/test/simulacro-ordinaria.html",
                  kind: "HTML",
                },
                {
                  name: "Actividades de clase resueltas (1-15)",
                  href: "/Subjects/Fifth/DE-1/casos/build/DE-1_Casos.pdf",
                  kind: "PDF",
                },
                {
                  name: "Hackathon Puleva Health · propuesta de portfolio",
                  href: "/Subjects/Fifth/DE-1/practicas/build/hackathon-puleva-health.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Caso 1 · Honda",
              resources: [
                {
                  name: "Exposición (diapositivas)",
                  href: "/Subjects/Fifth/DE-1/practicas/build/01-honda.pdf",
                  kind: "PDF",
                },
                {
                  name: "Resumen del caso",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/src/01-honda/resumen.md",
                  kind: "MD",
                },
                {
                  name: "Respuestas a las cuestiones",
                  href: "/Subjects/Fifth/DE-1/practicas/build/01-honda-respuestas.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Caso 2 · Unilever",
              resources: [
                {
                  name: "Exposición (diapositivas)",
                  href: "/Subjects/Fifth/DE-1/practicas/build/02-unilever.pdf",
                  kind: "PDF",
                },
                {
                  name: "Resumen del caso",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/src/02-unilever/resumen.md",
                  kind: "MD",
                },
                {
                  name: "Ideas clave",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/src/02-unilever/ideas-clave.md",
                  kind: "MD",
                },
                {
                  name: "Respuestas a las cuestiones",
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
                  name: "Ideas clave",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/src/03-lego/ideas-clave.md",
                  kind: "MD",
                },
                {
                  name: "Respuestas a las cuestiones",
                  href: "/Subjects/Fifth/DE-1/practicas/build/03-lego-respuestas.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Caso 4 · El Celler de Can Roca",
              resources: [
                {
                  name: "Exposición (diapositivas)",
                  href: "/Subjects/Fifth/DE-1/practicas/build/04-celler-can-roca.pdf",
                  kind: "PDF",
                },
                {
                  name: "Ideas clave",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/src/04-celler-can-roca/ideas-clave.md",
                  kind: "MD",
                },
                {
                  name: "Respuestas a las cuestiones",
                  href: "/Subjects/Fifth/DE-1/practicas/build/04-celler-can-roca-respuestas.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Caso 5 · Aldi",
              resources: [
                {
                  name: "Ideas clave",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/src/05-aldi/ideas-clave.md",
                  kind: "MD",
                },
                {
                  name: "Respuestas a las cuestiones",
                  href: "/Subjects/Fifth/DE-1/practicas/build/05-aldi-respuestas.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Caso 6 · Uber",
              resources: [
                {
                  name: "Ideas clave",
                  href: "/viewer/?file=Subjects/Fifth/DE-1/practicas/src/06-uber/ideas-clave.md",
                  kind: "MD",
                },
                {
                  name: "Respuestas a las cuestiones",
                  href: "/Subjects/Fifth/DE-1/practicas/build/06-uber-respuestas.pdf",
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
              label: "Material general",
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/direccion-financiera/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Libro · temas 1-8",
                  href: "/Subjects/Fifth/DFIN/libro/build/DFIN_Libro.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "1.er parcial (temas 1-4)",
              resources: [
                {
                  name: "Resumen del 1.er parcial",
                  href: "/Subjects/Fifth/DFIN/resumen/parcial1/build/DFIN_Parcial1.pdf",
                  kind: "PDF",
                },
                {
                  name: "Formulario del 1.er parcial",
                  href: "/Subjects/Fifth/DFIN/resumen/formulario1/build/DFIN_Formulario_Parcial1.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test del 1.er parcial (236)",
                  href: "/Subjects/Fifth/DFIN/test/test-parcial1.html",
                  kind: "HTML",
                },
                {
                  name: "Problemas resueltos del 1.er parcial",
                  href: "/Subjects/Fifth/DFIN/casos/build/DFIN_Casos.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "2.º parcial (temas 5-8, hasta el problema 58)",
              resources: [
                {
                  name: "Resumen del 2.º parcial",
                  href: "/Subjects/Fifth/DFIN/resumen/parcial2/build/DFIN_Parcial2.pdf",
                  kind: "PDF",
                },
                {
                  name: "Formulario del 2.º parcial",
                  href: "/Subjects/Fifth/DFIN/resumen/formulario2/build/DFIN_Formulario_Parcial2.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test del 2.º parcial (164)",
                  href: "/Subjects/Fifth/DFIN/test/test-parcial2.html",
                  kind: "HTML",
                },
                {
                  name: "Problemas resueltos del 2.º parcial",
                  href: "/Subjects/Fifth/DFIN/casos/parcial2/build/DFIN_Casos_Parcial2.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Convocatoria ordinaria (temas 1-8)",
              resources: [
                {
                  name: "Resumen de la ordinaria",
                  href: "/Subjects/Fifth/DFIN/resumen/ordinaria/build/DFIN_Ordinaria.pdf",
                  kind: "PDF",
                },
                {
                  name: "Problemas de exámenes de ordinaria resueltos",
                  href: "/Subjects/Fifth/DFIN/casos/ordinaria/build/DFIN_Casos_Ordinaria.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test de la ordinaria (123)",
                  href: "/Subjects/Fifth/DFIN/test/test-ordinaria.html",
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
              label: "Material general",
              resources: [
                {
                  name: "Guía docente",
                  href: "https://www.ugr.es/estudiantes/grados/grado-ingenieria-informatica/nuevos-paradigmas-interaccion-ecompsist/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Libro · temas 1-6",
                  href: "/Subjects/Fifth/NPI/libro/build/NPI_Libro.pdf",
                  kind: "PDF",
                },
                {
                  name: "Resumen",
                  href: "/Subjects/Fifth/NPI/resumen/build/NPI_Resumen.pdf",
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
              label: "Material general",
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/ramas/ingenieria-arquitectura/grado-ingenieria-informatica/procesadores-lenguajes-especialidad-computacion-y-sistemas-inteligentes/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Libro · temas 1-12",
                  href: "/Subjects/Fifth/PL/libro/build/PL_Libro.pdf",
                  kind: "PDF",
                },
                {
                  name: "Apuntes de la ordinaria · temas 7-12",
                  href: "/Subjects/Fifth/PL/ordinaria/apuntes/build/PL_Apuntes_Ordinaria.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test de la ordinaria · temas 7-12 (50)",
                  href: "/Subjects/Fifth/PL/ordinaria/apuntes/test/test-ordinaria-pl.html",
                  kind: "HTML",
                },
                {
                  name: "Resumen · temas 4-12",
                  href: "/Subjects/Fifth/PL/resumen/build/PL_Resumen.pdf",
                  kind: "PDF",
                },
                {
                  name: "Cuestiones de la 2.ª parte · temas 7-12 (40)",
                  href: "/Subjects/Fifth/PL/test/test-teoria-p2.html",
                  kind: "HTML",
                },
                {
                  name: "Problemas resueltos · temas 1-12",
                  href: "/Subjects/Fifth/PL/casos/build/PL_Casos.pdf",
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
              label: "Material general",
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/ramas/ingenieria-arquitectura/grado-ingenieria-informatica/vision-computador-especialidad-computacion-y-sistemas-inteligentes/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Libro · temas 1-4",
                  href: "/Subjects/Fifth/VC/libro/build/VC_Libro.pdf",
                  kind: "PDF",
                },
                {
                  name: "Apuntes explicados · temas 1-4",
                  href: "/Subjects/Fifth/VC/resumen/build/VC_Resumen.pdf",
                  kind: "PDF",
                },
                {
                  name: "Test de teoría · temas 1-4 (139)",
                  href: "/Subjects/Fifth/VC/test/test-teoria.html",
                  kind: "HTML",
                },
                {
                  name: "Cuestiones resueltas · temas 2 y 3",
                  href: "/Subjects/Fifth/VC/casos/build/VC_Casos.pdf",
                  kind: "PDF",
                },
                {
                  name: "Práctica 1 · filtros y gradientes con OpenCV",
                  href: "/ipynb/?file=Subjects/Fifth/VC/practicas/practica1.ipynb",
                  kind: "IPYNB",
                },
                {
                  name: "Práctica 2 · filtrado gaussiano, pirámides e imágenes híbridas",
                  href: "/ipynb/?file=Subjects/Fifth/VC/practicas/practica2.ipynb",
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