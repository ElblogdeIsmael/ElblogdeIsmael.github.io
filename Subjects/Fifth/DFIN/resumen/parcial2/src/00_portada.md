---
subject: "Dirección Financiera — Parcial 2"
tema: kaobook
type: ade
about: "Temas 5 a 8: teoría, ejercicios prácticos resueltos y formulario"
header-includes:
  - \raggedbottom
  - \AtBeginDocument{\setlength{\headheight}{28pt}}
  - \renewcommand{\theHchapter}{\thepart.\thechapter}
  - \unaccentedoperators
---

\decimalpoint
\nocite{*}

# Alcance y estructura de estos apuntes {.unnumbered}

Este cuaderno reúne el bloque restante de **Dirección Financiera** (UGR, Departamento de Economía Financiera y Contabilidad) de cara al segundo parcial y al examen final. Abarca los **temas 5 a 8** del programa oficial:

1. **Tema 5.** Riesgo, rentabilidad y coste de oportunidad del capital (diversificación, teoría de carteras de Markowitz, CML, CAPM/SML y modelos alternativos).
2. **Tema 6.** Presupuesto de capital y riesgo (betas de activos y capital propio, estructura de capital, CMPC frente a CAPM, apalancamiento operativo, proyectos por fases y equivalentes ciertos).
3. **Tema 7.** Política de endeudamiento (Proposiciones I y II de Modigliani y Miller sin impuestos, posición tradicional, escudo fiscal, costes de insolvencia, teoría del equilibrio y jerarquía financiera).
4. **Tema 8.** Interrelación de las decisiones de inversión y financiación (CMPC después de impuestos, método de los tres pasos, Valor Actual Ajustado bajo deuda fija y reequilibrada).

En lugar de separar teoría y práctica en compartimentos aislados, cada apartado desarrolla primero el modelo financiero con las convenciones de las diapositivas de clase y resuelve a continuación los ejercicios de la relación oficial (problemas 26 a 58, que es lo que entra en el parcial; las opciones y los problemas largos del Tema 8 no entran) y los casos reales de examen. Al final se incluyen el banco razonado de preguntas tipo test de la relación, las recetas operativas por tipo de problema y un formulario consolidado para repaso rápido.

## Convenciones de notación usadas en el texto {.unnumbered}

Se respeta íntegramente la notación de la cátedra de la UGR para que el salto entre apuntes, relación de problemas y examen sea inmediato:

- $r_f$: tipo de interés libre de riesgo; $E(R_M)$ o $r_M$: rentabilidad esperada del mercado; $\text{PRM} = E(R_M) - r_f$: prima por riesgo del mercado.
- $\sigma(R_p)$ y $\sigma^2(R_p)$: desviación típica y varianza de una cartera; $\rho_{ij}$: coeficiente de correlación; $\text{Cov}(R_i, R_j)$: covarianza.
- $r_A, r_D, r_E$: rentabilidades exigidas a los activos, a la deuda y a los fondos propios; $\beta_A, \beta_D, \beta_E$: sus betas respectivas (a valores de mercado $V = D + E$).
- $FT = FP$ frente a $FT = FP + FA$: financiación total exclusivamente con fondos propios o con mezcla de fondos propios y ajenos.
- $CMPC^*$ (o $K_{mpc,di}$): coste medio ponderado del capital después de impuestos; $t_c$: tipo impositivo del Impuesto sobre Sociedades; $EC_t$: equivalente cierto del flujo $C_t$.
- $VAA$: Valor Actual Ajustado ($VAA_{DF}$ con hipótesis de deuda fija y $VAA_{DR}$ con deuda reequilibrada).
