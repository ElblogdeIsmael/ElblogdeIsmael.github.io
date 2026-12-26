/**
 * Cuarto Curso - Doble Grado en Ingenieria Informatica y ADE.
 *
 * 13 subjects across 2 semesters.
 * Add a subject by pushing an entry into the matching group.
 *
 * @author Ismael Sallami Moreno
 * @type {import("../../../types.d.ts").Page}
 */
export default {
  slug: "cuarto",
  index: "04",
  title: "Cuarto",
  titleOutline: "Curso",
  meta: [
    "Grado en Ingeniería Informática · ADE",
    "13 asignaturas · 2 semestres",
  ],
  groups: [
    {
      index: "01",
      name: "Primer Semestre",
      entries: [
        {
          code: "CG",
          name: "Contabilidad de Gestión",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/contabilidad-gestion/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Temario",
                  href: "/Subjects/Fourth/CG/TEX/CG.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Exámenes",
              resources: [
                {
                  name: "Tests Parcial 1",
                  href: "/Subjects/Fourth/CG/test/test.html",
                  kind: "HTML",
                },
                {
                  name: "Tests Ordinaria",
                  href: "/Subjects/Fourth/CG/test/ordinaria.html",
                  kind: "HTML",
                },
              ],
            },
          ],
        },
        {
          code: "DO1",
          name: "Dirección de Operaciones I",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/direccion-operaciones-i/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Tests",
                  href: "/Subjects/Fourth/DO-1/test/test.html",
                  kind: "HTML",
                },
                {
                  name: "Temario",
                  href: "/Subjects/Fourth/DO-1/TEX/DO-1.pdf",
                  kind: "PDF",
                },
              ],
            },
          ],
        },
        {
          code: "DDSI",
          name: "Diseño y Desarrollo de Sistemas de Información",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/diseno-y-desarrollo-sistemas-informacion/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Temario",
                  href: "/Subjects/Fourth/DDSI/build/DDSI.pdf",
                  kind: "PDF",
                },
                {
                  name: "Repositorio GitHub de Prácticas",
                  href: "https://github.com/Ismael-Sallami/oracle-dbms-project",
                  kind: "WEB",
                },
              ],
            },
          ],
        },
        {
          code: "EM",
          name: "Economía Mundial",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/economia-mundial/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Temario",
                  href: "/Subjects/Fourth/EM/TEX/EM.pdf",
                  kind: "PDF",
                },
                {
                  name: "Seminario",
                  href: "https://github.com/Leonin04/ModelosComplejosModelosDinamicos",
                  kind: "WEB",
                },
              ],
            },
            {
              label: "Exámenes",
              resources: [
                {
                  name: "Test Tema 1 y 2",
                  href: "/Subjects/Fourth/EM/test/test.html",
                  kind: "HTML",
                },
                {
                  name: "Test Ordinaria",
                  href: "/Subjects/Fourth/EM/test/ordinaria.html",
                  kind: "HTML",
                },
              ],
            },
            {
              label: "Presentaciones",
              resources: [
                {
                  name: "Caso 2.15 · Economía política de la migración",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t2/caso2-15.pdf",
                  kind: "PDF",
                },
                {
                  name: "Caso 2.15 · segunda versión",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t2/caso2-15_v2.pdf",
                  kind: "PDF",
                },
                {
                  name: "Caso 2.19 · Efectos de la migración sobre los salarios",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t2/caso2-19.pdf",
                  kind: "PDF",
                },
                {
                  name: "Caso 2.19 · segunda versión",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t2/caso2-19_v2.pdf",
                  kind: "PDF",
                },
                {
                  name: "Caso 2.22 · Inversión extranjera directa en Singapur",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t2/caso2-22.pdf",
                  kind: "PDF",
                },
                {
                  name: "Caso 3.5 · Aranceles de la Administración Trump",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t3/caso3-5_SALLAMI_MORENO_ISMAEL.pdf",
                  kind: "PDF",
                },
                {
                  name: "Titular 3.2 · La guerra comercial EE. UU.-China",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t3/titular-3-2_SALLAMI_MORENO_ISMAEL.pdf",
                  kind: "PDF",
                },
                {
                  name: "Caso 4.5 · Estándares globales y soberanía nacional",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t4/CASO-4-5-SALLAMI_MORENO_ISMAEL.pdf",
                  kind: "PDF",
                },
                {
                  name: "Caso 4.10 · Alimentos biotecnológicos en Europa",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t4/caso-4-10_SALLAMI_MORENO_ISMAEL.pdf",
                  kind: "PDF",
                },
                {
                  name: "Caso 4.15 · Paneles solares y política ambiental",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t4/caso-4-15-SALLAMI_MORENO_ISMAEL.pdf",
                  kind: "PDF",
                },
                {
                  name: "Titular 4.3 · Los estándares de Walmart y sus proveedores",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t4/titular-4-3-SALLAMI_MORENO_ISMAEL.pdf",
                  kind: "PDF",
                },
                {
                  name: "Práctica del tema 4 · Elasticidad y creación de comercio",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t4/Practica-t4-SALLAMI_MORENO_ISMAEL.pdf",
                  kind: "PDF",
                },
                {
                  name: "Titular 5.1 · Activos financieros internacionales",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t5/titular-5-1-SALLAMI_MORENO_ISMAEL.pdf",
                  kind: "PDF",
                },
                {
                  name: "Caso 5.5 · Paridad de intereses no cubierta",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t5/caso-5-5-SALLAMI_MORENO_ISMAEL.pdf",
                  kind: "PDF",
                },
                {
                  name: "Titular 5.6 · Overshooting del tipo de cambio",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t5/titular-5-6_SALLAMI_MORENO_ISMAEL.pdf",
                  kind: "PDF",
                },
                {
                  name: "Caso 5.10 · Anclas nominales",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t5/caso-5-10-SALLAMI_MORENO_ISMAEL.pdf",
                  kind: "PDF",
                },
                {
                  name: "Caso 5.15 · Régimen cambiario y flujos comerciales",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t5/caso-5-15-SALLAMI_MORENO_ISMAEL.pdf",
                  kind: "PDF",
                },
                {
                  name: "Caso 6.4 · Los primeros años de tipos flexibles",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t6/caso-6-4-SALLAMI_MORENO_ISMAEL.pdf",
                  kind: "PDF",
                },
                {
                  name: "Caso 6.9 · Crisis cambiarias",
                  href: "/Subjects/Fourth/EM/PRESENTACIONES/t6/caso-6-9-SALLAMI_MORENO_ISMAEL.pdf",
                  kind: "PDF",
                },
              ],
            },
          ],
        },
        {
          code: "IG",
          name: "Informática Gráfica",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/informatica-grafica/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Temario",
                  href: "/Subjects/Fourth/IG/build/IG.pdf",
                  kind: "PDF",
                },
                {
                  name: "Código",
                  href: "https://github.com/Ismael-Sallami/godot-graphics-exercises",
                  kind: "WEB",
                },
              ],
            },
          ],
        },
        {
          code: "MC",
          name: "Modelos de Computación",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/modelos-computacion/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Temario",
                  href: "/Subjects/Fourth/MC/TEX/MC.pdf",
                  kind: "PDF",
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
          code: "AEF",
          name: "Análisis de los Estados Financieros",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/analisis-los-estados-financieros/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Temario",
                  href: "/Subjects/Fourth/AEF/AEF.pdf",
                  kind: "PDF",
                },
                {
                  name: "Fundamentos del análisis contable",
                  href: "/viewer/?file=Subjects/Fourth/AEF/src/01_fundamentos.md",
                  kind: "MD",
                },
                {
                  name: "Indicadores y Análisis Financiero",
                  href: "/viewer/?file=Subjects/Fourth/AEF/src/02_indicadores.md",
                  kind: "MD",
                },
                {
                  name: "Formulario",
                  href: "/viewer/?file=Subjects/Fourth/AEF/src/03_formulario.md",
                  kind: "MD",
                },
                {
                  name: "Simulacro de Examen",
                  href: "/viewer/?file=Subjects/Fourth/AEF/src/05_simulacro.md",
                  kind: "MD",
                },
                {
                  name: "Plataforma de Estudio",
                  href: "/Subjects/Fourth/AEF/AEF_Plataforma_Estudio.html",
                  kind: "HTML",
                },
              ],
            },
          ],
        },
        {
          code: "DRH1",
          name: "Dirección de Recursos Humanos I",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/direccion-recursos-humanos-i/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Temario",
                  href: "/Subjects/Fourth/DRH1/DRH1.pdf",
                  kind: "PDF",
                },
                {
                  name: "Portafolio CaixaBank (trabajo en grupo)",
                  href: "/Subjects/Fourth/DRH1/practicas/portafolio-caixabank.pdf",
                  kind: "PDF",
                },
                {
                  name: "Actividad 1",
                  href: "/Subjects/Fourth/DRH1/Actividades/Act1/act1.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Exámenes",
              resources: [
                {
                  name: "Tests Ordinaria",
                  href: "/Subjects/Fourth/DRH1/test/test.html",
                  kind: "HTML",
                },
                {
                  name: "Test unificado",
                  href: "/Subjects/Fourth/DRH1/test/test-unificado.html",
                  kind: "HTML",
                },
                {
                  name: "Test de los cuestionarios de clase (122)",
                  href: "/Subjects/Fourth/DRH1/test/test-quizz.html",
                  kind: "HTML",
                },
                {
                  name: "Examen 2024",
                  href: "/Subjects/Fourth/DRH1/test/examen-2024.html",
                  kind: "HTML",
                },
                {
                  name: "Examen 2023",
                  href: "/Subjects/Fourth/DRH1/test/examen-2023.html",
                  kind: "HTML",
                },
                {
                  name: "Exámenes anteriores",
                  href: "/Subjects/Fourth/DRH1/test/examen-anteriores.html",
                  kind: "HTML",
                },
              ],
            },
          ],
        },
        {
          code: "EE",
          name: "Economía Española",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/economia-espanola/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Tests",
                  href: "/Subjects/Fourth/EE/test/test.html",
                  kind: "HTML",
                },
                {
                  name: "Temario",
                  href: "/Subjects/Fourth/EE/EE.pdf",
                  kind: "PDF",
                },
                {
                  name: "Informe de coyuntura (trabajo en grupo)",
                  href: "/Subjects/Fourth/EE/practicas/informe-coyuntura-economia-espanola.pdf",
                  kind: "PDF",
                },
              ],
            },
          ],
        },
        {
          code: "OE",
          name: "Organización de Empresas",
          blocks: [
            {
              resources: [
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica-ade/docencia/plan-estudios/organizacion-empresas/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Temario",
                  href: "/Subjects/Fourth/OE/build/OE.pdf",
                  kind: "PDF",
                },
                {
                  name: "Informe-diagnóstico CaixaBank (trabajo en grupo)",
                  href: "/Subjects/Fourth/OE/practicas/informe-caixabank.pdf",
                  kind: "PDF",
                },
              ],
            },
            {
              label: "Temas",
              resources: [
                {
                  name: "Tema 1 · La organización. Conceptos básicos",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/01_la_organizacion.md",
                  kind: "MD",
                },
                {
                  name: "Tema 2 · Mecanismos de coordinación y partes de la organización",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/02_coordinacion_partes.md",
                  kind: "MD",
                },
                {
                  name: "Tema 3 · La organización como un sistema de flujos",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/03_sistema_de_flujos.md",
                  kind: "MD",
                },
                {
                  name: "Tema 4 · Diseño de puestos",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/04_diseno_de_puestos.md",
                  kind: "MD",
                },
                {
                  name: "Tema 5 · Diseño de la superestructura",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/05_superestructura.md",
                  kind: "MD",
                },
                {
                  name: "Tema 6 · Diseño de vínculos laterales",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/06_vinculos_laterales.md",
                  kind: "MD",
                },
                {
                  name: "Tema 7 · Diseño del sistema decisor",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/07_sistema_decisor.md",
                  kind: "MD",
                },
                {
                  name: "Tema 8 · Los factores de contingencia",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/08_factores_contingencia.md",
                  kind: "MD",
                },
              ],
            },
            {
              label: "Configuraciones",
              resources: [
                {
                  name: "Tema 9 · La estructura simple",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/09_estructura_simple.md",
                  kind: "MD",
                },
                {
                  name: "Tema 10 · La burocracia maquinal",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/10_burocracia_maquinal.md",
                  kind: "MD",
                },
                {
                  name: "Tema 11 · La burocracia profesional",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/11_burocracia_profesional.md",
                  kind: "MD",
                },
                {
                  name: "Tema 12 · La organización misionaria",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/12_organizacion_misionaria.md",
                  kind: "MD",
                },
                {
                  name: "Tema 13 · La forma divisional",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/13_forma_divisional.md",
                  kind: "MD",
                },
                {
                  name: "Tema 14 · La adhocracia",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/14_adhocracia.md",
                  kind: "MD",
                },
                {
                  name: "Prácticas y trabajo final",
                  href: "/viewer/?file=Subjects/Fourth/OE/src/15_practicas.md",
                  kind: "MD",
                },
              ],
            },
            {
              label: "Exámenes",
              resources: [
                {
                  name: "Test Exámenes Anteriores",
                  href: "/Subjects/Fourth/OE/test/test-examenes-anteriores.html",
                  kind: "HTML",
                },
                {
                  name: "Test de clase",
                  href: "/Subjects/Fourth/OE/test/test-clase.html",
                  kind: "HTML",
                },
                {
                  name: "Test Examen Año Pasado",
                  href: "/Subjects/Fourth/OE/test/test-examen-anio-pasado.html",
                  kind: "HTML",
                },
              ],
            },
          ],
        },
        {
          code: "AA",
          name: "Aprendizaje Automático",
          blocks: [
            {
              resources: [
                // Como Metaheuristicas, Aprendizaje Automatico es optativa de
                // la especialidad de Computacion y Sistemas Inteligentes, asi
                // que su guia cuelga del grado de Informatica.
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica/docencia/plan-estudios/aprendizaje-automatico-especialidad-computacion-y-sistemas-inteligentes/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Test ordinaria",
                  href: "/Subjects/Fourth/AA/test/test.html",
                  kind: "HTML",
                },
                {
                  name: "Temario",
                  href: "/Subjects/Fourth/AA/AA.pdf",
                  kind: "PDF",
                },
                {
                  name: "Repositorio GitHub de Prácticas",
                  href: "https://github.com/Ismael-Sallami/machine-learning-practices",
                  kind: "WEB",
                },
              ],
            },
          ],
        },
        {
          code: "MAC",
          name: "Modelos Avanzados de Computación",
          blocks: [
            {
              resources: [
                // La pagina /guia-docente de MAC da 404 en el grado de
                // Informatica, del que cuelga por ser optativa de Computacion y
                // Sistemas Inteligentes. La guia firmada si existe: 296113D.
                {
                  name: "Guía docente (296113D)",
                  href: "https://grados.ugr.es/sites/grados/default/public/guias-firmadas/2025-2026/296113D.pdf",
                  kind: "GUIA",
                },
                {
                  name: "Temario",
                  href: "/Subjects/Fourth/MAC/MAC.pdf",
                  kind: "PDF",
                },
                {
                  name: "Calculabilidad y modelos de cómputo",
                  href: "/viewer/?file=Subjects/Fourth/MAC/src/01_calculabilidad.md",
                  kind: "MD",
                },
                {
                  name: "Clases de complejidad",
                  href: "/viewer/?file=Subjects/Fourth/MAC/src/02_complejidad.md",
                  kind: "MD",
                },
                {
                  name: "Relaciones 1, 2, 4 y 5 resueltas",
                  href: "/viewer/?file=Subjects/Fourth/MAC/src/03_relaciones.md",
                  kind: "MD",
                },
                {
                  name: "Convocatorias resueltas 2021-2025",
                  href: "/viewer/?file=Subjects/Fourth/MAC/src/04_examenes.md",
                  kind: "MD",
                },
                {
                  name: "NP-completitud de 3-Partition",
                  href: "https://github.com/Ismael-Sallami/3-Partition-NP-Completeness",
                  kind: "WEB",
                },
              ],
            },
          ],
        },
        {
          code: "MH",
          name: "Metaheurísticas",
          blocks: [
            {
              resources: [
                // La guia no esta bajo informatica-ade: Metaheuristicas es
                // optativa de la especialidad de Computacion y Sistemas
                // Inteligentes, asi que cuelga del grado de Informatica.
                {
                  name: "Guía docente",
                  href: "https://grados.ugr.es/informatica/docencia/plan-estudios/metaheuristicas-especialidad-computacion-y-sistemas-inteligentes/guia-docente",
                  kind: "GUIA",
                },
                {
                  name: "Temario",
                  href: "/Subjects/Fourth/MH/build/MH.pdf",
                  kind: "PDF",
                },
                {
                  name: "Repositorio GitHub de Prácticas",
                  href: "https://github.com/Ismael-Sallami/metaheuristics",
                  kind: "WEB",
                },
              ],
            },
            {
              label: "Temas",
              resources: [
                {
                  name: "Tema 1 · Introducción a las metaheurísticas",
                  href: "/viewer/?file=Subjects/Fourth/MH/src/01_introduccion.md",
                  kind: "MD",
                },
                {
                  name: "Tema 2 · Optimización y búsqueda en inteligencia artificial",
                  href: "/viewer/?file=Subjects/Fourth/MH/src/02_optimizacion_busqueda.md",
                  kind: "MD",
                },
                {
                  name: "Tema 3 · Metaheurísticas basadas en poblaciones",
                  href: "/viewer/?file=Subjects/Fourth/MH/src/03_poblaciones.md",
                  kind: "MD",
                },
                {
                  name: "Tema 4 · Algoritmos meméticos",
                  href: "/viewer/?file=Subjects/Fourth/MH/src/04_memeticos.md",
                  kind: "MD",
                },
                {
                  name: "Tema 5 · Metaheurísticas basadas en trayectorias",
                  href: "/viewer/?file=Subjects/Fourth/MH/src/05_trayectorias.md",
                  kind: "MD",
                },
                {
                  name: "Tema 6 · Metaheurísticas basadas en adaptación social",
                  href: "/viewer/?file=Subjects/Fourth/MH/src/06_adaptacion_social.md",
                  kind: "MD",
                },
                {
                  name: "Tema 7 · Aspectos avanzados en metaheurísticas",
                  href: "/viewer/?file=Subjects/Fourth/MH/src/07_avanzados.md",
                  kind: "MD",
                },
                {
                  name: "Tema 8 · Aprendizaje evolutivo",
                  href: "/viewer/?file=Subjects/Fourth/MH/src/08_aprendizaje_evolutivo.md",
                  kind: "MD",
                },
                {
                  name: "Prácticas y seminarios",
                  href: "/viewer/?file=Subjects/Fourth/MH/src/09_practicas.md",
                  kind: "MD",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
