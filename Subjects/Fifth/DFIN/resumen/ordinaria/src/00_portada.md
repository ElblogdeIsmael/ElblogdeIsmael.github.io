---
subject: "Dirección Financiera: examen ordinario"
tema: kaobook
type: ade
about: "Temas 1 a 8: teoría condensada, fórmulas, supuestos y formulario para el examen ordinario"
header-includes:
  - \raggedbottom
  - \AtBeginDocument{\setlength{\headheight}{28pt}}
  - \renewcommand{\theHchapter}{\thepart.\thechapter}
  - \unaccentedoperators
---

\decimalpoint
\nocite{*}

# Alcance y estructura de estos apuntes {.unnumbered}

Este cuaderno condensa el temario completo de **Dirección Financiera** (UGR, Departamento de Economía Financiera y Contabilidad) para el examen ordinario de enero. Cubre los ocho temas del programa oficial:

1. **Tema 1.** La empresa y el director financiero: objetivo financiero, decisiones básicas, mercados e instituciones.
2. **Tema 2.** Valor actual, coste de oportunidad del capital y valoración de activos: Fisher, bonos, ETTI, duración, acciones, Gordon y VAOC.
3. **Tema 3.** Criterios de valoración de inversiones: VAN, TIR, plazo de recuperación, rentabilidad contable media y coste anual equivalente.
4. **Tema 4.** Variables que intervienen en la decisión de inversión: flujos incrementales, fondo de maniobra, impuestos, inflación y valor residual.
5. **Tema 5.** Riesgo, rentabilidad y coste de oportunidad del capital: diversificación, Markowitz, CML, CAPM y SML.
6. **Tema 6.** Presupuesto de capital y riesgo: betas de activos y capital propio, CMPC frente a CAPM, apalancamiento operativo, proyectos por fases y equivalentes ciertos.
7. **Tema 7.** Política de endeudamiento: proposiciones de Modigliani-Miller, posición tradicional, escudo fiscal, costes de insolvencia, trade-off y jerarquía financiera.
8. **Tema 8.** Interrelación de las decisiones de inversión y financiación: CMPC después de impuestos, método de los tres pasos, Valor Actual Ajustado y opciones reales.

Cada tema mantiene la teoría mínima necesaria, las definiciones, las fórmulas y los supuestos que hay que declarar en el examen. Al final se incluye un formulario consolidado con todos los bloques y una lista de comprobación rápida.

## Convenciones de notación {.unnumbered}

- $r_f$: tipo libre de riesgo; $E(R_M)$ o $r_M$: rentabilidad esperada del mercado; $PRM = E(R_M)-r_f$: prima por riesgo del mercado.
- $\sigma(R_p)$ y $\sigma^2(R_p)$: desviación típica y varianza de una cartera; $\rho_{ij}$: correlación; $\operatorname{Cov}(R_i,R_j)$: covarianza.
- $r_A$, $r_D$, $r_E$: rentabilidades exigidas a los activos, la deuda y los fondos propios; $\beta_A$, $\beta_D$, $\beta_E$: sus betas, con valores de mercado $V=D+E$.
- $CMPC^*$ o $K_{mpc,di}$: coste medio ponderado del capital después de impuestos; $t_c$: tipo del Impuesto sobre Sociedades; $EC_t$: equivalente cierto del flujo $C_t$.
- $VAA$: Valor Actual Ajustado ($VAA_{DF}$ con deuda fija y $VAA_{DR}$ con deuda reequilibrada); $VAOC$: valor actual de las oportunidades de crecimiento.
