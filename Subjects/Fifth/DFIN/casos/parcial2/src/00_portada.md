---
subject: "Dirección Financiera: Problemas tipo del Parcial 2"
tema: cambridge
type: ade
about: "Patrones prácticos del segundo parcial resueltos paso a paso con exámenes reales de la UGR"
header-includes:
  - \raggedbottom
  - \AtBeginDocument{\setlength{\headheight}{28pt}}
---

\decimalpoint

\input{src/tex/estilo_ejes.tex}

# Cómo usar este cuaderno {.unnumbered}

En la parte práctica del segundo parcial de Dirección Financiera (UGR, temas 5 y 6, más el bloque del tema 7 sobre endeudamiento) los ejercicios siguen cuatro patrones claros en los exámenes de GADE, Doble Grado y FICO (2019-2026):

| N.º | Patrón | Exámenes y fuentes reales | Capítulo |
| :---: | :--- | :--- | :---: |
| 1 | **Carteras de 2 o 3 títulos, mínima varianza y carteras mixtas** | Ordinarias ene-2026 (FICO y ADE), Relación P. 32 y 35 | 1 |
| 2 | **CAPM, SML, beta de cartera y comparables** | Parcial 2 2025 (Mod. 1-2), Ordinarias 2025 y 2023-24 | 2 |
| 3 | **Proyectos por fases, riesgo específico y equivalentes ciertos** | Propuestos T6 (Vegetron), Relación P. 46 y 48 | 3 |
| 4 | **WACC ($CMPC^*$), VAA y Modigliani-Miller (bloque T7)** | Parcial 2 dic-2024, Parcial 2 2025 (Mod. 3), Ord. 2026 ADE, Extr. 2023 | 4 |

Cada capítulo sigue el mismo orden: señales para reconocer el problema en el enunciado, plan de resolución paso a paso, casos reales de examen con todas las operaciones intermedias comprobadas, verificaciones rápidas y errores frecuentes. Al cierre se incluyen una lista de control para el examen y una hoja con los enunciados sin resolver junto a una tabla de soluciones finales.

**Notación.** $E(R_i)$ y $\sigma_i$: rentabilidad esperada y desviación típica. $\rho_{ij}$ y $\operatorname{Cov}(R_i, R_j)$: correlación y covarianza. $r_f$: tasa libre de riesgo; $r_M$ o $E(R_M)$: rentabilidad esperada del mercado. $\beta_i$: sensibilidad sistemática. $r_A, r_D, r_E$: costes exigidos a activos, deuda y fondos propios ($V = D + E$ siempre a valores de mercado). $EC_t$ y $\alpha_t$: equivalente cierto y coeficiente equivalente cierto. $CMPC^*$: coste medio ponderado del capital después de impuestos; $VAA$: Valor Actual Ajustado; $t_c$: tipo del Impuesto sobre Sociedades.
