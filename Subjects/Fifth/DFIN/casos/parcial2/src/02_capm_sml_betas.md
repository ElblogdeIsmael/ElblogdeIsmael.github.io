# CAPM, Línea del Mercado de Títulos (SML) y betas

Este patrón combina el cálculo de carteras con la valoración de activos mediante la SML, la detección de títulos infravalorados o sobrevalorados y el ajuste de betas cuando cambia la deuda o el sector (Parcial 2 de 2025 Modelos 1 y 2, Ordinaria de 2025, Ordinaria de 2023-24 y Relación 40-47).

## Cómo reconocerlo

Aparecen la tasa libre de riesgo $r_f$, la rentabilidad esperada del mercado $E(R_M)$ o la prima por riesgo de mercado ($\text{PRM} = E(R_M) - r_f$), coeficientes $\beta$ individuales o de cartera, la pregunta de si un activo está infravalorado, sobrevalorado o en equilibrio, o el balance de una empresa comparable con su ratio $D/E$ para sacar la beta económica $\beta_A$.

## Fórmulas base

Recta del equilibrio del CAPM (SML):

$$r_i^{\text{CAPM}} = r_f + \beta_i [E(R_M) - r_f], \qquad \beta_i = \frac{\operatorname{Cov}(R_i, R_M)}{\sigma^2(R_M)} = \frac{\rho_{iM}\sigma_i}{\sigma_M}$$

Beta de una cartera y estructura financiera a valores de mercado ($V = D + E$):

$$\beta_P = \sum_{i=1}^{N} x_i \beta_i, \qquad \beta_A = \frac{D}{V}\beta_D + \frac{E}{V}\beta_E, \qquad r_A = \frac{D}{V}r_D + \frac{E}{V}r_E$$

Si la deuda está libre de riesgo ($\beta_D = 0$):

$$\beta_A = \frac{\beta_E}{1 + D/E} \qquad \Longleftrightarrow \qquad \beta_E = \beta_A\left(1 + \frac{D}{E}\right)$$

## Plan de ataque

1. **Identifica $r_f$, $E(R_M)$ y $\text{PRM}$.** Si no dan $r_f$ ni $E(R_M)$ directamente pero dan dos activos en equilibrio, resta sus dos ecuaciones SML para sacar $\text{PRM} = \Delta E(R)/\Delta \beta$ y despeja $r_f$.
2. **Dictamen de valoración:** compara la rentabilidad esperada ofrecida en el mercado $E(R_i^{\text{ofrecida}})$ con la exigida por el CAPM $r_i^{\text{CAPM}}$:
   - Si $E(R_i^{\text{ofrecida}}) > r_i^{\text{CAPM}}$: está **por encima de la SML**, el título está **infravalorado** (precio bajo, interesa comprar).
   - Si $E(R_i^{\text{ofrecida}}) < r_i^{\text{CAPM}}$: está **por debajo de la SML**, el título está **sobrevalorado** (precio alto, interesa vender).
3. **Para comparables puros**, desapalanca siempre primero la beta de las acciones del comparable ($\beta_E^{\text{comp}} \to \beta_A$) usando su ratio $D/E$, calcula $r_A$ por CAPM y, si piden el coste de las acciones propias, reapalanca $\beta_A$ al ratio $D/E$ de tu empresa.

## Caso 2A. Gestora de fondos con 3 activos, nuevo activo D y CAPM (Parcial 2 de 2025, Modelos 1 y 2)

> Una gestora de fondos analiza 3 activos financieros:
> - Activo A: rentabilidad esperada 12 %, desviación típica 28 %.
> - Activo B: rentabilidad esperada 15 %, desviación típica 18 %.
> - Activo C: rentabilidad esperada 15 %, desviación típica 35 %, sensibilidad respecto al mercado $\beta_C = 1{,}5$.
>
> Correlaciones: $\rho_{AB} = 0{,}25$, $\rho_{AC} = 0{,}10$, $\rho_{BC} = 0{,}40$. El tipo libre de riesgo es $r_f = 3\%$, la rentabilidad esperada del mercado $r_M = 11\%$ y su desviación típica $\sigma_M = 15\%$. La gestora invierte 20.000 € repartidos en 8.000 € en A, 6.000 € en B y 6.000 € en C.
>
> 1. Calcule la rentabilidad esperada y el riesgo de la cartera.
> 2. Determine la contribución de cada título al riesgo sistemático de la cartera en términos relativos (%).
> 3. (Modelo 1) La gestora plantea incluir un nuevo activo D ($E(R_D) = 12\%$, $\sigma_D = 40\%$, correlación con la cartera ABC igual a $-0{,}2$) destinando un 15 % a D y reduciendo proporcionalmente A, B y C al 85 % restante. ¿Cómo afecta a la rentabilidad esperada y al riesgo?
> 4. (Modelo 2) Si un activo tuviera $\beta = 1{,}25$, ¿cuál sería su rentabilidad exigida según el CAPM y cómo estaría valorada la cartera ABC (con $\beta = 1{,}25$ supuesto) respecto al CAPM? Además, calcule rentabilidad y riesgo si la gestora se endeuda al tipo $r_f$ en un 50 % de su presupuesto inicial para invertir más en ABC.

**1. Rentabilidad y riesgo de la cartera ABC.** Pesos: $x_A = 8.000/20.000 = 0{,}40$, $x_B = 6.000/20.000 = 0{,}30$, $x_C = 6.000/20.000 = 0{,}30$.

$$E(R_{ABC}) = 0{,}40(12\%) + 0{,}30(15\%) + 0{,}30(15\%) = 4{,}80\% + 4{,}50\% + 4{,}50\% = \mathbf{13{,}80\%}$$

$$\begin{aligned}
\sigma^2(R_{ABC}) &= 0{,}4^2(0{,}28)^2 + 0{,}3^2(0{,}18)^2 + 0{,}3^2(0{,}35)^2 \\
&\quad + 2(0{,}4)(0{,}3)(0{,}25)(0{,}28)(0{,}18) + 2(0{,}4)(0{,}3)(0{,}10)(0{,}28)(0{,}35) \\
&\quad + 2(0{,}3)(0{,}3)(0{,}40)(0{,}18)(0{,}35) \\
&= 0{,}012544 + 0{,}002916 + 0{,}011025 + 0{,}003024 + 0{,}002352 + 0{,}004536 = 0{,}036397
\end{aligned}$$

$$\sigma(R_{ABC}) = \sqrt{0{,}036397} = \mathbf{19{,}08\%}$$

**2. Contribución relativa al riesgo sistemático (beta de la cartera).** Comprobamos primero que C está en equilibrio CAPM: $r_C = 3\% + 1{,}5(11\% - 3\%) = 15\%$, exactamente igual a su rentabilidad esperada. Asumiendo equilibrio CAPM para A y B, despejamos sus betas:

- $\beta_A = \frac{12\% - 3\%}{11\% - 3\%} = \frac{9\%}{8\%} = 1{,}125$.
- $\beta_B = \frac{15\% - 3\%}{11\% - 3\%} = \frac{12\%}{8\%} = 1{,}500$.
- $\beta_C = 1{,}500$.

*(Ojo: suponer que B está en equilibrio da $\beta_B = 1{,}5$, y con $\sigma_B = 18\%$ y $\sigma_M = 15\%$ eso implicaría $\rho_{BM} = 1{,}5 \times 15/18 = 1{,}25 > 1$, que es imposible. Es la vía que sigue la resolución manuscrita del examen; el enunciado original no está claro. Si en el examen no te dan las betas de A y B, indica que las supones en equilibrio CAPM.)*

La beta de la cartera es $\beta_{ABC} = 0{,}40(1{,}125) + 0{,}30(1{,}500) + 0{,}30(1{,}500) = 0{,}45 + 0{,}45 + 0{,}45 = \mathbf{1{,}35}$. Cada título contribuye exactamente con un tercio del riesgo sistemático de la cartera:

$$\text{Contribución}_A = \frac{0{,}40 \times 1{,}125}{1{,}35} = \mathbf{33{,}33\%}, \qquad \text{Contribución}_B = \text{Contribución}_C = \frac{0{,}45}{1{,}35} = \mathbf{33{,}33\%}$$

**3. Incorporación del activo D ($x_D = 15\%$, $x_{ABC} = 85\%$).** Tratamos la cartera previa $ABC$ como un solo bloque de activos con $E = 13{,}80\%$ y $\sigma = 19{,}078\%$:

$$E(R') = 0{,}15(12\%) + 0{,}85(13{,}80\%) = 1{,}80\% + 11{,}73\% = \mathbf{13{,}53\%}$$

$$\begin{aligned}
\sigma^2(R') &= 0{,}15^2(0{,}40)^2 + 0{,}85^2(0{,}036397) + 2(0{,}15)(0{,}85)(-0{,}2)(0{,}40)(0{,}19078) \\
&= 0{,}003600 + 0{,}026297 - 0{,}003892 = 0{,}026005
\end{aligned}$$

$$\sigma(R') = \sqrt{0{,}026005} = \mathbf{16{,}13\%}$$

Al incorporar D la rentabilidad esperada baja ligeramente (de 13,80 % a 13,53 %, un $-0{,}27$ pp), pero la volatilidad cae con fuerza (de 19,08 % a 16,13 %, casi 3 puntos menos) gracias a la correlación negativa ($\rho = -0{,}2$) que actúa como cobertura.

**4. Valoración CAPM para $\beta = 1{,}25$ y apalancamiento del 50 %.**

- Rentabilidad exigida por el CAPM para $\beta = 1{,}25$: $r = 3\% + 1{,}25(11\% - 3\%) = \mathbf{13{,}00\%}$. Si la cartera ABC ofreciese el $13{,}80\% > 13{,}00\%$ con esa beta, estaría **infravalorada** (por encima de la SML, su precio es bajo y conviene comprar).
- Con endeudamiento del 50 % a $r_f = 3\%$ ($x_1 = -0{,}50$, $x_2 = 1{,}50$ sobre ABC):

$$E(R_{\text{apal}}) = -0{,}50(3\%) + 1{,}50(13{,}80\%) = \mathbf{19{,}20\%}, \qquad \sigma(R_{\text{apal}}) = 1{,}50 \times 19{,}078\% = \mathbf{28{,}62\%}$$

## Caso 2B. SML en exámenes reales: Inversiones Gama (Ordinaria 2025) y Mercado de capitales (Ordinaria 2023-24)

**Parte 1. Inversiones Gama (Ordinaria de enero de 2025, problema 2).**

> La empresa Inversiones Gama analiza tres acciones ($r_M = 9\%$, $r_f = 3\%$): A ($E = 8\%$, $\sigma = 12\%$, $\beta = 1{,}2$), B ($E = 10\%$, $\sigma = 18\%$, $\beta = 0{,}9$) y C ($E = 6\%$, $\sigma = 8\%$, $\beta = 0{,}7$). Correlaciones: $\rho_{AB} = 0{,}3$, $\rho_{AC} = 0{,}5$, $\rho_{BC} = 0{,}4$.
>
> a) Rentabilidad esperada y riesgo de la cartera con pesos 40 % en A, 30 % en B y 30 % en C.
> b) Determine si cada acción está correctamente valorada según el CAPM.

- **a)** $E(R_P) = 0{,}4(8\%) + 0{,}3(10\%) + 0{,}3(6\%) = \mathbf{8{,}00\%}$. La varianza vale:

$$\begin{aligned}
\sigma^2(R_P) &= 0{,}4^2(0{,}12)^2 + 0{,}3^2(0{,}18)^2 + 0{,}3^2(0{,}08)^2 \\
&\quad + 2(0{,}4)(0{,}3)(0{,}3)(0{,}12)(0{,}18) + 2(0{,}4)(0{,}3)(0{,}5)(0{,}12)(0{,}08) + 2(0{,}3)(0{,}3)(0{,}4)(0{,}18)(0{,}08) \\
&= 0{,}002304 + 0{,}002916 + 0{,}000576 + 0{,}001555 + 0{,}001152 + 0{,}001037 = 0{,}009540
\end{aligned}$$

$$\sigma(R_P) = \sqrt{0{,}009540} = \mathbf{9{,}77\%}$$

- **b)** Comparamos la rentabilidad esperada de mercado $E(R_i)$ con la exigida por la SML ($3\% + \beta_i \cdot 6\%$):

| Acción | $E(R_i)$ ofrecida | $r_i^{\text{CAPM}} = 3\% + \beta_i(6\%)$ | Posición respecto a SML | Dictamen |
| :---: | :---: | :---: | :--- | :--- |
| A ($\beta = 1{,}2$) | 8,00 % | $3 + 1{,}2(6) = \mathbf{10{,}20\%}$ | Por debajo ($8\% < 10{,}2\%$) | **Sobrevalorada** (vender) |
| B ($\beta = 0{,}9$) | 10,00 % | $3 + 0{,}9(6) = \mathbf{8{,}40\%}$ | Por encima ($10\% > 8{,}4\%$) | **Infravalorada** (comprar) |
| C ($\beta = 0{,}7$) | 6,00 % | $3 + 0{,}7(6) = \mathbf{7{,}20\%}$ | Por debajo ($6\% < 7{,}2\%$) | **Sobrevalorada** (vender) |

**Parte 2. Mercado en equilibrio y cartera mixta objetivo (Ordinaria 2023-24, problema 2).**

> En un mercado de capitales, $E(R_M) = 15\%$ y $\sigma_M = 4\%$. La beta de A es 1,5 y la de B es 2.
> 1) Si A está en equilibrio y rinde el 20 %, halle $r_f$.
> 2) Si B ofrece el 22 %, ¿está infravalorada, sobrevalorada o en equilibrio?
> 3) Rentabilidad de equilibrio de C con $\beta_C = 1{,}25$.
> 4) Caracterice una cartera D en equilibrio con rentabilidad esperada del 10 %.
> 5-6) Riesgo y composición de una cartera mixta que logre una rentabilidad esperada del 20 %.

1. **Despeje de $r_f$:** como $M$ tiene $\beta_M = 1$ y $E(R_M) = 15\%$, restando $A$ y $M$ sacamos $\text{PRM} = \frac{20\% - 15\%}{1{,}5 - 1} = \mathbf{10{,}00\%}$. Luego $r_f = 15\% - 10\% = \mathbf{5{,}00\%}$.
2. **Activo B:** según el CAPM debería ofrecer $5\% + 2(10\%) = 25{,}00\%$. Como solo rinde el $22\% < 25\%$, está **sobrevalorado**.
3. **Cartera C ($\beta_C = 1{,}25$):** $r_C = 5\% + 1{,}25(10\%) = \mathbf{17{,}50\%}$.
4. **Cartera D ($E = 10\%$):** despejamos su beta: $10\% = 5\% + \beta_D(10\%) \Rightarrow \beta_D = \mathbf{0{,}50}$. Como $0 < \beta_D < 1$, es una cartera **defensiva**.
5-6. **Cartera mixta para $E(R_P) = 20\%$:** $20\% = (1 - x_M)\cdot 5\% + x_M \cdot 15\% \Rightarrow 15\% = 10\%\,x_M \Rightarrow x_M = \mathbf{1{,}50}$ (150 % en la cartera de mercado) y $x_f = \mathbf{-0{,}50}$ (endeudamiento a $r_f$ por el 50 % del presupuesto inicial). Su riesgo es $\sigma_P = 1{,}50 \times 4\% = \mathbf{6{,}00\%}$.

## Caso 2C. Desapalancamiento de beta con empresas comparables (Relación, problemas 44 y 47)

**Comparable puro (Problema 47).** La empresa X evalúa fabricar calderas de calefacción. La beta media de las acciones de fabricantes comparables es $\beta_E^{\text{comp}} = 1{,}6$ con ratio $D/E = 0{,}4$. La empresa X planea mantener $D/E = 0{,}3$. Con $r_f = 5\%$, $\text{PRM} = 10\%$ y $\beta_D = 0$:

1. **Desapalancar la beta del sector:** con $D/E = 0{,}4$, los pesos son $E/V = \frac{1}{1 + 0{,}4} = \frac{1}{1{,}4}$ y $D/V = \frac{0{,}4}{1{,}4}$. Como $\beta_D = 0$:

$$\beta_A = \frac{1{,}6}{1{,}4} = \mathbf{1{,}1429} \quad (\approx 1{,}142 \text{ en el solucionario})$$

2. **Tasa económica del proyecto ($r_A$):**

$$r_A = 5\% + 1{,}1429(10\%) = \mathbf{16{,}43\%} \quad (16{,}42\% \text{ con } \beta_A = 1{,}142)$$

3. **Reapalancar al ratio propio $D/E = 0{,}3$ para hallar $r_E$:**

$$\beta_E = 1{,}1429(1 + 0{,}3) = \mathbf{1{,}4857} \quad \Longrightarrow \quad r_E = 5\% + 1{,}4857(10\%) = \mathbf{19{,}86\%}$$

**Cambio de estructura sin cambiar los activos (Problema 44).** La empresa Z vale $V = 300$ ($D = 150$, $E = 150$), con $\beta_D = 0{,}3$, $r_M = 16\%$, $r_f = 4\%$ y $r_A = 22\%$. Sustituye 15 de fondos propios por deuda y $\beta_D$ sube a $0{,}4$.

1. **$r_A$ no cambia** porque los activos son los mismos: sigue en el $22\%$.
2. **Nuevo coste de la deuda:** $r'_D = 4\% + 0{,}4(16\% - 4\%) = \mathbf{8{,}80\%}$.
3. **Nuevo coste de los fondos propios** con $D' = 165$ y $E' = 135$:

$$r'_E = 22\% + \frac{165}{135}(22\% - 8{,}80\%) = 22\% + 16{,}13\% = \mathbf{38{,}13\%} \quad (\text{respuesta c})$$

## Errores típicos

- **Invertir el sentido de infravalorado y sobrevalorado:** una rentabilidad esperada superior a la SML implica que el precio de mercado actual es **bajo** (infravalorado), porque rentabilidad y precio se mueven en sentido contrario.
- **Usar $r_E$ de una empresa endeudada para descontar el proyecto sin desapalancar:** si la empresa tiene deuda ($D > 0$), $r_E$ incluye riesgo financiero y siempre supera a $r_A$.
- **Confundir $D/V$ con $D/E$:** en la fórmula $\beta_A = \frac{D}{V}\beta_D + \frac{E}{V}\beta_E$ van pesos sobre el total $V = D + E$; en $\beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D)$ va el ratio deuda/fondos propios.
