# Dirección Financiera · Parcial 2 (Temas 5-6 y bloque T7) · Test

* **Autor:** Ismael Sallami Moreno
* **Descripción:** Banco de 55 preguntas tipo test para el Parcial 2 de Dirección Financiera (UGR), extraídas de exámenes reales (2020-2026), la relación oficial de problemas 25-26 y bancos del bloque 2, deduplicadas y verificadas numéricamente. Incluye un bloque aparte con preguntas del Tema 7 por si entra en la prueba.
* **Titulación:** Doble Grado en Ingeniería Informática y ADE (UGR) · Dirección Financiera · Prof. Salvador Rayo Cantón

---

<!-- Tema 5 · Riesgo, Markowitz, CML y CAPM/SML -->

1. Un inversor posee el 50 % de su presupuesto en obligaciones de empresa (rentabilidad esperada del 8 %, desviación típica del 6 %) y el 50 % restante en una cartera de acciones (rentabilidad del 12 %, desviación típica del 10 %), con correlación de 0,2 entre ambas. Se plantea cambiar a una cartera formada por acciones como las anteriores y Letras del Tesoro (rentabilidad del 5 %), manteniendo el mismo riesgo total. Operando en tanto por uno, indique la respuesta correcta:

    - (x) a) Al inversor no le interesa alterar la estrategia porque, para el mismo nivel de riesgo, obtendría una rentabilidad aproximada del 9,4 %, inferior a la actual.
    - ( ) b) Al inversor no le interesa alterar la estrategia porque, para el mismo nivel de riesgo, obtendría una rentabilidad aproximada del 8,5 %, inferior a la actual.
    - ( ) c) No es posible formar una cartera de acciones y Letras del Tesoro sin alterar el riesgo asumido por el inversor.
    - ( ) d) Las respuestas a), b) y c) son incorrectas.

    > Correcta: a. En la cartera inicial $E = 0{,}5(8\%) + 0{,}5(12\%) = 10{,}0\%$ y $\sigma = \sqrt{0{,}5^2\cdot 6^2 + 0{,}5^2\cdot 10^2 + 2(0{,}5)(0{,}5)(0{,}2)(6)(10)} = \sqrt{40} = 6{,}3246\%$. Con Letras ($\sigma = 0$) y acciones ($\sigma = 10\%$), igualar el riesgo exige $x_{\text{acc}} = 6{,}3246/10 = 0{,}6325$ y $x_{\text{LT}} = 0{,}3675$, lo que rinde $0{,}3675(5\%) + 0{,}6325(12\%) = 9{,}43\% < 10\%$. Relación oficial, problema 26.

1. Un inversor busca formar una cartera con el título A ($E = 5{,}75\%$, $\sigma = 6\%$) y el título B ($E = 7\%$, $\sigma = 8\%$), cuya correlación es $\rho_{AB} = 0{,}4$. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) Si pretende minimizar el riesgo de su cartera, deberá invertir un 27,27 % en A y un 72,72 % en B.
    - ( ) b) Si pretende minimizar el riesgo de su cartera, deberá invertir el 100 % en A porque es el título con menor riesgo individual.
    - (x) c) Si pretende minimizar el riesgo de su cartera, deberá invertir un 72,72 % en A y un 27,27 % en B.
    - ( ) d) Las respuestas a), b) y c) son falsas.

    > Correcta: c. La covarianza es $\operatorname{Cov}(R_A, R_B) = 0{,}4 \cdot 6 \cdot 8 = 19{,}2$. En el mínimo de varianza, $x_A = (8^2 - 19{,}2) / (6^2 + 8^2 - 2\cdot 19{,}2) = 44{,}8 / 61{,}6 = 72{,}73\%$ y $x_B = 27{,}27\%$, con $\sigma_{\min} = 5{,}61\% < 6\%$. Relación oficial, problema 27.

1. Todas las acciones de una cartera tienen una desviación típica de 0,5 y una correlación entre cada par de 0,3. Si la cartera invierte la misma cuantía en 100 acciones, la desviación típica aproximada de su rentabilidad es:

    - ( ) a) 0,50
    - ( ) b) 0,250
    - (x) c) 0,277
    - ( ) d) Las respuestas a), b) y c) son falsas.

    > Correcta: c. Con varianza media $VM = 0{,}5^2 = 0{,}25$ y covarianza media $CM = 0{,}3 \cdot 0{,}25 = 0{,}075$, la varianza para $N = 100$ es $0{,}25/100 + 0{,}075(1 - 1/100) = 0{,}0025 + 0{,}07425 = 0{,}07675$. Su raíz es $\sqrt{0{,}07675} = 0{,}2770$. Relación oficial, problema 28.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - (x) a) La desviación típica de una cartera totalmente diversificada formada por acciones con desviación típica individual de 0,2 y correlación entre cada par de 0,3 sería del 10,95 %.
    - ( ) b) Los accionistas de una empresa valoran positivamente que esta diversifique sus inversiones reales, porque ello reduce el riesgo de sus títulos.
    - ( ) c) Para conseguir una cartera bien diversificada es condición necesaria incorporar acciones con correlación perfecta negativa entre sí.
    - ( ) d) Ninguna de las anteriores es correcta.

    > Correcta: a. Al tender $N \to \infty$, la varianza converge a la covarianza media $CM = \rho \sigma^2 = 0{,}3 \cdot 0{,}2^2 = 0{,}012$, y $\sqrt{0{,}012} = 0{,}10954 = 10{,}95\%$. La b) es falsa porque el inversor diversifica más barato en el mercado que la empresa comprando negocios. La c) es falsa porque basta correlación menor que 1 (como 0,3). Banco Bloque 2 / T5-T6, pregunta 11.

1. Considere una cartera de $N$ acciones en la que invertimos la misma cuantía en cada una. La varianza de esta cartera contendrá:

    - ( ) a) $1/N^2$ términos de varianza.
    - ( ) b) $N$ términos de varianza y $N$ términos de covarianza.
    - ( ) c) $N^2 - N$ términos de covarianza distintos.
    - (x) d) Ninguna es correcta.

    > Correcta: d. En la matriz $N \times N$ hay $N$ términos de varianza (diagonal) y $N^2 - N$ términos de covarianza fuera de la diagonal, aunque por simetría $\operatorname{Cov}(R_i, R_j) = \operatorname{Cov}(R_j, R_i)$ solo hay $N(N-1)/2$ pares distintos. Banco Bloque 2, pregunta 2.

1. El coeficiente de correlación entre dos títulos mide:

    - ( ) a) El nivel de riesgo único presente en las desviaciones típicas de un par de acciones.
    - ( ) b) El porcentaje de riesgo sistemático que se elimina al combinar dos carteras.
    - (x) c) El grado y sentido en que las rentabilidades de dos acciones se mueven conjuntamente.
    - ( ) d) La tasa de rentabilidad individual ajustada al mercado.

    > Correcta: c. La correlación $\rho_{ij} = \operatorname{Cov}(R_i, R_j)/(\sigma_i \sigma_j) \in [-1, 1]$ estandariza la covarianza e indica si ambas rentabilidades se mueven en el mismo sentido o en sentido opuesto y con qué intensidad. Banco Bloque 2, pregunta 4.

1. De acuerdo con la teoría de carteras, ¿qué tipo de riesgo se puede eliminar mediante la diversificación de una cartera?

    - ( ) a) La varianza total de la rentabilidad del mercado.
    - ( ) b) El riesgo de inflación general.
    - (x) c) El riesgo específico o único.
    - ( ) d) El riesgo sistemático o de mercado.

    > Correcta: c. Al aumentar $N$, las desviaciones propias de cada empresa se compensan entre sí y el término $VM/N$ tiende a cero, mientras que el riesgo sistemático ligado a la covarianza media $CM$ no desaparece. Examen Ordinario 2025-26, pregunta 8.

1. Cuando se considera la posibilidad de añadir un título a una cartera bien diversificada, el inversor se interesa:

    - ( ) a) En aquellas proporciones del riesgo del título que se pueden diversificar.
    - (x) b) En aquellas proporciones del riesgo del título que no se pueden diversificar.
    - ( ) c) En la totalidad del riesgo del título.
    - ( ) d) En la calificación crediticia de la empresa emisora.

    > Correcta: b. En una cartera bien diversificada el riesgo único ya se ha anulado, así que la aportación marginal del título depende solo de su riesgo sistemático (medido por $\beta_i$ o por la covarianza con el mercado). Relación oficial, problema 30.

1. La contribución de un título al riesgo de una cartera bien diversificada:

    - (x) a) Es directamente proporcional a la covarianza del rendimiento del título con el rendimiento del mercado.
    - ( ) b) Es directamente proporcional a la varianza del rendimiento del título.
    - ( ) c) Es directamente proporcional a la varianza del rendimiento del mercado.
    - ( ) d) Ninguna de las respuestas anteriores es cierta.

    > Correcta: a. La contribución relativa de un título $i$ al riesgo de la cartera de mercado es $x_i \beta_i = x_i \frac{\operatorname{Cov}(R_i, R_M)}{\sigma^2(R_M)}$, directamente proporcional a $\operatorname{Cov}(R_i, R_M)$. Relación oficial, problema 37.

1. Considere una cartera $P$ compuesta por 1.000 acciones de A (precio 20 €, rentabilidad esperada 10 %), 2.000 acciones de B (precio 10 €, rentabilidad esperada 2 %) y 1.500 acciones de C (precio 40 €, rentabilidad esperada 18 %). ¿Cuál es la rentabilidad esperada de la cartera $P$?

    - (x) a) 13,20 %
    - ( ) b) 8,80 %
    - ( ) c) 10,00 %
    - ( ) d) Ninguna es correcta.

    > Correcta: a. El valor total es $20\cdot 1.000 + 10\cdot 2.000 + 40\cdot 1.500 = 20.000 + 20.000 + 60.000 = 100.000$ €. Las ponderaciones son $x_A = 0{,}20$, $x_B = 0{,}20$ y $x_C = 0{,}60$, luego $E(R_P) = 0{,}20(10\%) + 0{,}20(2\%) + 0{,}60(18\%) = 2\% + 0{,}4\% + 10{,}8\% = 13{,}20\%$. Examen Julio 2020, pregunta 4.

1. Un inversor decide combinar el activo libre de riesgo ($r_f = 7\%$) con la cartera con riesgo $B$ ($E(R_B) = 18\%$, $\sigma(R_B) = 25\%$). Si desea obtener una rentabilidad esperada del 13,6 % con una desviación típica del 15 %, la cartera deberá formarse:

    - ( ) a) Invirtiendo un 60 % en el activo libre de riesgo y un 40 % en la cartera $B$.
    - (x) b) Invirtiendo un 40 % en el activo libre de riesgo y un 60 % en la cartera $B$.
    - ( ) c) Invirtiendo todo el presupuesto en la cartera $B$ para no diluir la rentabilidad.
    - ( ) d) Ninguna de las respuestas es correcta.

    > Correcta: b. Por riesgo: $x_2 = 15\% / 25\% = 0{,}60$ en $B$ y $x_1 = 0{,}40$ en $r_f$. Comprobación por rentabilidad: $0{,}40(7\%) + 0{,}60(18\%) = 2{,}8\% + 10{,}8\% = 13{,}6\%$. Banco T5-T6, pregunta 4.

1. Ante buenas perspectivas bursátiles, un inversor se endeuda a la tasa libre de riesgo por un importe igual al 150 % de su presupuesto inicial para invertirlo todo en una cartera de renta variable. La composición de esta cartera mixta es:

    - ( ) a) $x_1 = 1{,}5$ y $x_2 = -2{,}5$
    - (x) b) $x_1 = -1{,}5$ y $x_2 = 2{,}5$
    - ( ) c) $x_1 = 2{,}5$ y $x_2 = -1{,}5$
    - ( ) d) $x_1 = 0$ y $x_2 = 2{,}5$

    > Correcta: b. Endeudarse por 1,5 veces la riqueza propia implica un peso negativo $x_1 = -1{,}5$ en el activo libre de riesgo y un peso $x_2 = 1 + 1{,}5 = 2{,}5$ en la cartera de renta variable (la suma $x_1 + x_2 = 1$ siempre se cumple). Banco T5-T6, pregunta 5.

1. Un inversor tiene un presupuesto total de 4.000 €, que repartirá entre Letras del Tesoro y la cartera de mercado. Indique cuál de las siguientes afirmaciones sobre la beta de la cartera resultante es correcta:

    - ( ) a) Si invierte 1.000 € en Letras del Tesoro y 3.000 € en la cartera de mercado, la beta de su cartera será de 1/3.
    - ( ) b) Si invierte los 4.000 € en Letras del Tesoro, la beta de su cartera será de 1.
    - (x) c) Si invierte 2.000 € en Letras del Tesoro y 2.000 € en la cartera de mercado, la beta de su cartera será de 1/2.
    - ( ) d) Todas las respuestas anteriores son incorrectas.

    > Correcta: c. Con $\beta_{\text{LT}} = 0$ y $\beta_M = 1$, la beta de la cartera es $\beta_P = x_M \cdot 1 = 2.000/4.000 = 1/2$. En a) sería $3.000/4.000 = 3/4$ y en b) sería 0. Banco Bloque 2, pregunta 11 / T6 resuelto, pregunta 4.

1. Determine cuál de las siguientes afirmaciones sobre el equilibrio de carteras y el CAPM es correcta:

    - ( ) a) Si un inversor con tolerancia al riesgo pide prestado para invertir en renta variable, asume solo el riesgo de la cartera de mercado.
    - (x) b) En un mercado donde todos los inversores tienen la misma información, la cartera con riesgo más diversificada que toman como referencia para diseñar su estrategia es la cartera de mercado.
    - ( ) c) Si un inversor con aversión al riesgo reparte su presupuesto entre la cartera de mercado y Letras del Tesoro, asume solo el riesgo de la cartera de mercado.
    - ( ) d) La sensibilidad de una cartera ante variaciones del mercado se aproxima por la varianza de su rentabilidad.

    > Correcta: b. Por el teorema de separación de Tobin bajo expectativas homogéneas, la cartera tangente común en la CML es la cartera de mercado $M$. En a) asume más riesgo que $M$ ($x_2 > 1$), en c) menos ($x_2 < 1$), y en d) la sensibilidad es la beta, no la varianza. Relación oficial, problema 36.

1. Indique cuál de las siguientes afirmaciones es incorrecta respecto a la frontera eficiente de Markowitz:

    - (x) a) La frontera eficiente de Markowitz está constituida por las carteras que resultan óptimas simultáneamente para cualquier inversor que se considere.
    - ( ) b) Una cartera es eficiente si ofrece la máxima rentabilidad esperada para un nivel de riesgo dado y el mínimo riesgo para una rentabilidad esperada dada.
    - ( ) c) No existe una única cartera sobre la frontera eficiente de solo acciones que sea óptima para todos los inversores sin introducir un activo libre de riesgo.
    - ( ) d) Para elegir la cartera óptima sobre la frontera eficiente hay que tener en cuenta la actitud de cada inversor ante el riesgo.

    > Correcta: a. Sobre la frontera eficiente de activos con riesgo cada inversor elige un punto distinto según sus curvas de indiferencia (aversión al riesgo); no hay una cartera única ni todas las de la frontera sirven igual a todos. Banco T5-T6, pregunta 12.

1. Las acciones de la empresa X cotizan hoy a 10 € y tienen una covarianza con el mercado de 0,034; las de Y cotizan a 5 € y tienen una covarianza con el mercado de 0,015. La desviación típica de la cartera de mercado es del 21 %. Si un inversor posee 5.000 acciones de X y 5.000 acciones de Y, ¿cuál es la beta de su cartera?

    - ( ) a) 0,151
    - (x) b) 0,627
    - ( ) c) 0,718
    - ( ) d) Ninguna es correcta.

    > Correcta: b. El valor en X es $5.000\cdot 10 = 50.000$ € ($x_X = 2/3$) y en Y es $5.000\cdot 5 = 25.000$ € ($x_Y = 1/3$). Con $\sigma_M^2 = 0{,}21^2 = 0{,}0441$, $\beta_X = 0{,}034/0{,}0441 = 0{,}7710$ y $\beta_Y = 0{,}015/0{,}0441 = 0{,}3401$, luego $\beta_P = (2/3)(0{,}7710) + (1/3)(0{,}3401) = 0{,}6274$. Banco Bloque 2, pregunta 21.

1. Sea un mercado en el que la línea de equilibrio viene dada por $r_i = 4\% + \beta_i \cdot 12\%$. Si un título con $\beta = 0{,}6$ ofrece una rentabilidad esperada del 12,5 %, ¿qué recomendaría?

    - ( ) a) Está infravalorado; por tanto, no aconsejaría comprar.
    - (x) b) Está infravalorado; por tanto, aconsejaría comprar.
    - ( ) c) Está sobrevalorado; por tanto, aconsejaría comprar.
    - ( ) d) Está sobrevalorado; por tanto, no aconsejaría comprar.

    > Correcta: b. Según la SML debería rendir $4\% + 0{,}6(12\%) = 11{,}2\%$. Como ofrece el $12{,}5\% > 11{,}2\%$, se sitúa por encima de la SML: su precio actual es bajo (infravalorado) y conviene comprar. Examen Ordinario 2023-24, pregunta 5.

1. Si un título tiene una combinación de rendimiento esperado y beta que se sitúa por debajo de la Línea del Mercado de Títulos (SML), significa que:

    - ( ) a) El título no pertenece a la cartera de mercado.
    - ( ) b) Su precio de mercado es demasiado bajo.
    - (x) c) Su precio de mercado es demasiado alto.
    - ( ) d) Su precio de mercado no es relevante.

    > Correcta: c. Por debajo de la SML ofrece menos rentabilidad esperada de la que exige su beta según el CAPM; está sobrevalorado, es decir, su precio es demasiado alto y conviene venderlo. Relación oficial, problema 38.

1. La acción A tiene una beta de 0,5 y una rentabilidad esperada del 7 %, y la acción B tiene una beta de 1,5 y una rentabilidad esperada del 15 %. Suponiendo que ambas están en equilibrio, la rentabilidad esperada del mercado y la prima por riesgo del mercado son, respectivamente:

    - ( ) a) 10,0 % y 5,0 %
    - ( ) b) 10,0 % y 4,0 %
    - (x) c) 11,0 % y 8,0 %
    - ( ) d) 11,0 % y 3,5 %

    > Correcta: c. Restando ambas ecuaciones SML: $\text{PRM} = (15\% - 7\%) / (1{,}5 - 0{,}5) = 8{,}0\%$. Luego $r_f = 7\% - 0{,}5(8\%) = 3{,}0\%$, y $E(R_M) = r_f + \text{PRM} = 3\% + 8\% = 11{,}0\%$. Relación oficial, problema 40.

1. De acuerdo con el modelo CAPM, indique cuál de las siguientes afirmaciones es correcta:

    - (x) a) La prima por riesgo esperada para una inversión con beta de 0,5 es la mitad de la prima por riesgo esperada del mercado.
    - ( ) b) La rentabilidad esperada para una inversión con beta 2 es el doble de la prima por riesgo esperada del mercado.
    - ( ) c) La rentabilidad del mercado es la mitad de la rentabilidad esperada de una inversión con beta 0,5.
    - ( ) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: a. La prima por riesgo de un título es $r_i - r_f = \beta_i [E(R_M) - r_f]$, proporcional a $\beta_i$, así que para $\beta = 0{,}5$ es exactamente la mitad de la prima de mercado. La b) y la c) confunden prima de riesgo con rentabilidad total (que incluye $r_f$). Examen Enero 2022, pregunta 1.

1. Considere dos carteras: A con $\beta_A = 2{,}5$ y B con $\beta_B = -2{,}5$. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) Ante una variación en la rentabilidad del mercado, A experimentaría variaciones de mayor orden que B.
    - ( ) b) Ante una variación en la rentabilidad del mercado, B experimentaría variaciones de mayor orden que A.
    - (x) c) Ante una variación en la rentabilidad del mercado, A y B experimentarían variaciones de idéntico orden.
    - ( ) d) Ante una variación en la rentabilidad del mercado, ninguna experimentaría variación.

    > Correcta: c. El signo de la beta marca el sentido del movimiento respecto al mercado, pero la amplitud ("orden") depende de $|\beta|$. Como $|2{,}5| = |-2{,}5| = 2{,}5$, ambas sufren variaciones de igual magnitud en sentido opuesto. Relación oficial, problema 39.

1. Indique cuál de las siguientes afirmaciones es incorrecta respecto al CAPM y sus alternativas:

    - ( ) a) La evidencia empírica muestra que la SML real es más plana de lo que predice el CAPM teórico y existen anomalías de tamaño y valor (Fama y French).
    - ( ) b) En la Teoría de Valoración por Arbitraje (APT) de Ross, la rentabilidad depende de varios factores macroeconómicos comunes y no exige identificar la cartera de mercado.
    - (x) c) El CAPM implica que si existiera una inversión con beta negativa, su rentabilidad esperada de equilibrio sería mayor que la tasa libre de riesgo.
    - ( ) d) El CAPM de consumo (Breeden) mide el riesgo por la sensibilidad de la rentabilidad ante cambios en el consumo agregado.

    > Correcta: c. Si $\beta_i < 0$ y la prima de mercado es positiva ($E(R_M) - r_f > 0$), la SML predice $r_i = r_f + \beta_i [E(R_M) - r_f] < r_f$, menor que la tasa sin riesgo porque actúa como seguro frente a caídas del mercado. Banco Bloque 2, pregunta 8.

<!-- Tema 6 · Presupuesto de capital con riesgo, betas y equivalentes ciertos -->

1. Una empresa presenta $r_D = 12\%$, $\beta_E = 1{,}5$, $r_f = 10\%$, $E(R_M) = 18\%$ y ratio $D/V = 0{,}5$. Indique cuáles son la rentabilidad exigida a las acciones ($r_E$), la beta de la deuda ($\beta_D$), el coste económico ($r_A$) y la beta de los activos ($\beta_A$):

    - ( ) a) $r_E = 22\%$, $\beta_D = 0{,}5$, $r_A = 17\%$, $\beta_A = 1{,}00$
    - (x) b) $r_E = 22\%$, $\beta_D = 0{,}25$, $r_A = 17\%$, $\beta_A = 0{,}875$
    - ( ) c) $r_E = 25\%$, $\beta_D = 0{,}25$, $r_A = 18{,}5\%$, $\beta_A = 0{,}875$
    - ( ) d) Ninguna de las anteriores es correcta.

    > Correcta: b. Por CAPM, $r_E = 10\% + 1{,}5(18\% - 10\%) = 22\%$ y $12\% = 10\% + \beta_D(8\%) \Rightarrow \beta_D = 0{,}25$. Con $D/V = E/V = 0{,}5$: $r_A = 0{,}5(12\%) + 0{,}5(22\%) = 17\%$ y $\beta_A = 0{,}5(0{,}25) + 0{,}5(1{,}5) = 0{,}875$. Relación oficial, problema 42.

1. La empresa Z presenta a valores de mercado un activo total de 300 (deuda $D = 150$, capital propio $E = 150$), con $\beta_D = 0{,}3$, $r_M = 16\%$, $r_f = 4\%$ y $r_A = 22\%$. Si decide sustituir 15 u.m. de fondos propios por deuda (de modo que $D' = 165$ y $E' = 135$) y $\beta_D$ pasa a ser 0,4, señale la respuesta correcta:

    - ( ) a) $r_A$ cae al 16,87 % y $r_D$ sube al 8,80 %.
    - ( ) b) $r_D$ pasa a ser del 7,60 % y $r_E$ sube al 38,13 %.
    - (x) c) $r_A$ sigue siendo el 22 %, $r_D$ sube al 8,80 % y $r_E$ sube al 38,13 %.
    - ( ) d) Ninguna de las anteriores es correcta.

    > Correcta: c. Los activos no cambian, luego $r_A = 22\%$ no varía. Con $\beta'_D = 0{,}4$, $r'_D = 4\% + 0{,}4(16\% - 4\%) = 8{,}80\%$. Aplicando la expresión de apalancamiento, $r'_E = 22\% + (165/135)(22\% - 8{,}80\%) = 22\% + 16{,}133\% = 38{,}13\%$. Relación oficial, problema 44.

1. Cuando una empresa modifica su estructura de capital incrementando la proporción de deuda sobre capital propio, permaneciendo constantes sus activos reales, podemos afirmar que:

    - ( ) a) La beta del activo ($\beta_A$) deberá incrementarse.
    - ( ) b) El coste de capital de la empresa ($r_A$) debe incrementarse porque aumenta la prima por riesgo del mercado.
    - ( ) c) El riesgo de mercado del capital propio y de la deuda no se verá afectado por esta medida.
    - (x) d) Ninguna de las anteriores es correcta.

    > Correcta: d. Si los activos no cambian, $\beta_A$ y $r_A$ permanecen constantes (fallan a y b). La prima de mercado tampoco depende de la empresa. Sí aumenta el riesgo financiero que soportan los accionistas ($\beta_E$ sube) y, con deuda elevada, también $\beta_D$ (falla c). Relación oficial, problema 45.

1. Una empresa del sector de alimentación evalúa desarrollar un nuevo producto que tiene una beta superior a la beta media de los activos de la empresa. Si descuenta los flujos de caja esperados de ese proyecto al coste de capital medio de la empresa ($CMPC$), estará:

    - (x) a) Sobrevalorando el proyecto.
    - ( ) b) Infravalorando el proyecto.
    - ( ) c) Valorándolo correctamente porque el $CMPC$ sirve para cualquier producto de la empresa.
    - ( ) d) Usando una tasa independiente del riesgo sistemático.

    > Correcta: a. Como $\beta_{\text{proy}} > \beta_{\text{empresa}}$, el proyecto exige una tasa mayor por la SML que el $CMPC$ medio. Al descontar con una tasa demasiado baja, se infla el VA y se sobrevalora el proyecto (riesgo de aceptar proyectos arriesgados malos). Banco Bloque 2, pregunta 6.

1. Las acciones de Martian S.A. tienen una beta de 1,5 y una rentabilidad esperada de equilibrio del 15 %. La empresa estudia un proyecto cuya beta es de 2. Si la tasa libre de riesgo es del 6 %, debería aceptar el proyecto siempre que ofrezca una rentabilidad esperada superior al:

    - ( ) a) 20 %
    - ( ) b) 15 %
    - (x) c) 18 %
    - ( ) d) 12 %

    > Correcta: c. De los datos de la acción en equilibrio obtenemos la prima de mercado: $15\% = 6\% + 1{,}5\cdot \text{PRM} \Rightarrow \text{PRM} = 6\%$. Para el proyecto con $\beta = 2$, el CAPM exige $6\% + 2(6\%) = 18\%$. Examen Julio 2020, pregunta 6.

1. Una empresa va a realizar un nuevo proyecto. El coste del capital propio de la empresa ($r_E$) será una buena tasa de descuento para valorar el proyecto si:

    - ( ) a) El nuevo proyecto y la empresa se financian exclusivamente con fondos propios, con independencia del riesgo del proyecto.
    - ( ) b) El nuevo proyecto tiene un riesgo menor que el de los activos actuales de la empresa.
    - ( ) c) El nuevo proyecto tiene un riesgo similar al de los activos actuales, cualquiera que sea la deuda de la empresa.
    - (x) d) El nuevo proyecto tiene el mismo riesgo económico que los activos actuales y la empresa se financia al 100 % con fondos propios.

    > Correcta: d. Si la empresa tiene deuda ($D > 0$), $r_E > r_A$ por el apalancamiento financiero y no sirve como tasa de descuento del proyecto; solo cuando $FT = FP$ coinciden $r_A$ y $r_E$, y además el proyecto debe tener el mismo riesgo económico que los activos actuales. Adaptada de Banco Bloque 2, preguntas 34 y 38.

1. En empresas que presentan un apalancamiento operativo mayor (mayor proporción de costes fijos sobre el valor de los activos):

    - ( ) a) La beta de sus costes fijos es mayor que la beta de los ingresos, reduciendo $\beta_A$.
    - (x) b) Como los costes fijos son ciertos respecto al volumen de actividad ($\beta_{\text{CF}} = 0$), amplifican la sensibilidad del beneficio operativo y elevan $\beta_{\text{activos}}$.
    - ( ) c) La beta de los activos coincide siempre con la beta de los ingresos.
    - ( ) d) El apalancamiento operativo solo afecta al coste de la deuda, nunca a $\beta_A$.

    > Correcta: b. En las diapositivas del Tema 6 se deduce $\beta_{\text{activos}} = \beta_{\text{ingresos}} \left(1 + \frac{\text{VA}(\text{Costes Fijos})}{\text{VA}(\text{Activos})}\right)$ bajo $\beta_{\text{CF}} = 0$: cuanto mayores son los costes fijos, mayor es la beta económica del negocio. Relación oficial y Tema 6, diapositiva 23.

1. Una empresa farmacéutica con una cartera de proyectos bien diversificada evalúa un nuevo fármaco cuyo riesgo económico de mercado es igual al normal de la empresa, pero existe un 5 % de probabilidad de que las autoridades sanitarias no lo autoricen. La forma correcta de valorar el proyecto es:

    - ( ) a) Sumar una prima por riesgo específico a la tasa de descuento del negocio y mantener los flujos de éxito.
    - ( ) b) Descontar al tipo libre de riesgo porque el riesgo regulatorio es diversificable.
    - (x) c) Descontar a la tasa correspondiente al riesgo sistemático del negocio y corregir los flujos esperados en el numerador incorporando la probabilidad de fracaso.
    - ( ) d) Aumentar el tipo impositivo efectivo en los flujos operativos.

    > Correcta: c. El riesgo regulatorio es específico (diversificable) y no se remunera en la tasa de descuento; se incorpora reduciendo la esperanza de los flujos de caja en el numerador. Banco Bloque 2, pregunta 36 / Caso farmacéutica Tema 6.

1. DUUSA S.A. estudia lanzar un software con una prueba piloto inicial de 2 años que cuesta 500.000 € hoy y no genera ingresos. Hay un 60 % de probabilidad de demanda satisfactoria; en ese caso, en $t = 2$ invertirá 5.000.000 € para obtener 700.000 €/año a perpetuidad (en caso contrario se retira). La fase piloto exige un 40 % de rentabilidad y la fase comercial un 12 %. ¿Cuál es el VAN del proyecto hoy?

    - ( ) a) -101.403,06 €
    - ( ) b) -1.839.285,71 €
    - ( ) c) -1.494.997,96 €
    - (x) d) -244.897,96 €

    > Correcta: d. Evaluando hacia atrás: si hay éxito en $t=2$, $VAN_2 = -5.000.000 + 700.000/0{,}12 = 833.333{,}33$ € (si fracasa, 0). Trayendo la esperanza a $t=0$ al 40 %: $VAN_0 = -500.000 + (0{,}60 \cdot 833.333{,}33)/1{,}40^2 = -500.000 + 255.102{,}04 = -244.897{,}96$ €. Banco Bloque 2, pregunta 40.

1. Un proyecto genera flujos esperados de 150 € en el año 1 y 225 € en el año 2. La tasa libre de riesgo es del 5 %, la beta del proyecto es 2 y la rentabilidad esperada del mercado es del 15 %. Indique cuál de las siguientes afirmaciones es incorrecta:

    - (x) a) El equivalente cierto del flujo del año 1 es de 178,57 €.
    - ( ) b) El coste de capital del proyecto es del 25 %.
    - ( ) c) El equivalente cierto del flujo del año 2 es de 158,76 €.
    - ( ) d) El coeficiente equivalente cierto $\alpha_1$ del año 1 es del 84 %.

    > Correcta: a. Por CAPM, $r = 5\% + 2(15\% - 5\%) = 25\%$. El equivalente cierto es menor que el flujo arriesgado: $EC_1 = 150 \cdot (1{,}05/1{,}25) = 150 \cdot 0{,}84 = 126{,}00$ €, no $178{,}57$ € (que sale de invertir el cociente). Para el año 2, $EC_2 = 225 \cdot (1{,}05/1{,}25)^2 = 158{,}76$ €. Relación oficial, problema 46.

1. Los equivalentes ciertos de un proyecto son 102 € en el año 1 y 95 € en el año 2. Con $r_f = 2\%$, $\text{PRM} = 5\%$ y $\beta = 0{,}9$, indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) El coeficiente equivalente cierto del año 2 es $\alpha_2 = 0{,}917$.
    - ( ) b) Los flujos esperados arriesgados son 106,50 € en el año 1 y 103,57 € en el año 2.
    - ( ) c) El valor actual del proyecto es de 191,31 €.
    - (x) d) Todas las afirmaciones anteriores son correctas.

    > Correcta: d. $r = 2\% + 0{,}9(5\%) = 6{,}5\%$. Así $\alpha_2 = (1{,}02/1{,}065)^2 = 0{,}9173$, $C_1 = 102 \cdot (1{,}065/1{,}02) = 106{,}50$ €, $C_2 = 95 / 0{,}9173 = 103{,}57$ € y $VA = 102/1{,}02 + 95/1{,}02^2 = 100 + 91{,}31 = 191{,}31$ €. Banco Bloque 2, pregunta 41.

1. Si el riesgo de mercado de un proyecto de inversión es el mismo a lo largo de todo su horizonte temporal ($\beta$ constante), podemos afirmar que:

    - ( ) a) La tasa de actualización ajustada al riesgo es la misma para todos los flujos y sus equivalentes ciertos crecen a una tasa constante.
    - ( ) b) La tasa de actualización ajustada al riesgo es la misma para todos los flujos, siendo constantes sus equivalentes ciertos.
    - (x) c) La tasa de actualización ajustada al riesgo es la misma para todos los flujos y los coeficientes equivalentes ciertos decrecen a una tasa constante por periodo.
    - ( ) d) La tasa de actualización ajustada al riesgo es creciente en el tiempo porque los flujos lejanos soportan mayor incertidumbre.

    > Correcta: c. Una tasa única $r > r_f$ implica $\alpha_t = [(1+r_f)/(1+r)]^t$, que decrece exponencialmente (a tasa constante) porque el riesgo acumulado crece de forma regular con el tiempo. Relación oficial, problema 43 / Banco Bloque 2, pregunta 37.

1. Indique cuál de las siguientes afirmaciones sobre la evaluación de un proyecto con riesgo distinto al de la empresa es correcta:

    - ( ) a) Si no hay empresas comparables cotizadas, basta con usar el $CMPC$ histórico de la empresa.
    - ( ) b) Si el proyecto cambia tanto el riesgo económico como el financiero frente a la empresa actual, es válido aplicar el $CMPC$ medio sectorial directamente sin ajustar el endeudamiento.
    - (x) c) Cuando el riesgo económico y financiero del proyecto difiere del de la empresa, hay que estimar el coste de oportunidad de activos de riesgo equivalente en el mercado de capitales y ajustar al endeudamiento objetivo.
    - ( ) d) Siempre se debe descontar al tipo de interés del préstamo que financia el proyecto.

    > Correcta: c. Con distinto riesgo económico y financiero no valen ni el $CMPC$ histórico propio ni una media sectorial sin desapalancar; se busca el coste económico en el mercado mediante comparables puros. Relación oficial, problema 56.

<!-- Tema 6 y WACC · Coste medio ponderado del capital (CMPC*) y VAA -->

1. La empresa Lauson S.A. se financia hoy al 100 % con fondos propios, exigiendo los accionistas un 14 %. El director financiero plantea cambiar la estructura a un 45 % de deuda con coste del 9,5 % y un 55 % de fondos propios, con tipo impositivo del 25 %. Tras la alteración de la estructura de capital, indique la afirmación correcta:

    - ( ) a) La rentabilidad exigida por el accionista ascenderá al 14 %.
    - ( ) b) El coste de oportunidad del capital ($r_A$) será del 12,93 %.
    - ( ) c) El coste medio ponderado del capital después de impuestos ($CMPC^{\ast}$) será del 17,68 %.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d. Con el método de los tres pasos: $r_A = 14\%$ no varía; $r'_E = 14\% + (0{,}45/0{,}55)(14\% - 9{,}5\%) = 17{,}68\%$; $CMPC^{\ast} = 0{,}45(9{,}5\%)(1 - 0{,}25) + 0{,}55(17{,}68\%) = 3{,}21\% + 9{,}725\% = 12{,}93\%$. La b) atribuye el 12,93 % a $r_A$ y la c) atribuye el 17,68 % al $CMPC^{\ast}$: las etiquetas están cruzadas. Examen Ordinario 2023-24, pregunta 1.

1. Blue Corp, que cotiza en mercados secundarios, presenta la siguiente estructura de capital deducida de su balance **a valores contables**: deuda $D = 4.095.000$ €, acciones preferentes $P = 2.002.000$ € y acciones ordinarias $E = 3.003.000$ €, con costes respectivos $r_D = 3\%$, $r_P = 8\%$ y $r_E = 12\%$. Si el tipo del Impuesto sobre Sociedades es del 35 %, el $CMPC^{\ast}$ de Blue Corp es aproximadamente:

    - ( ) a) 6,60 %
    - ( ) b) 7,07 %
    - ( ) c) 6,45 %
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d. El cálculo del $CMPC^{\ast}$ exige ponderaciones **a valores de mercado**, no contables. Con los pesos contables dados saldría $(4.095/9.100)\cdot 3\% \cdot 0{,}65 + (2.002/9.100)\cdot 8\% + (3.003/9.100)\cdot 12\% = 0{,}8775\% + 1{,}76\% + 3{,}96\% = 6{,}60\%$ (distractor de la opción a), pero sin la capitalización bursátil y el valor de mercado de la deuda y preferentes no se puede determinar el $CMPC^{\ast}$. Examen Enero 2022, pregunta 5 (no hay clave oficial en las fuentes; la pista del enunciado es que la empresa cotiza y aun así da valores contables).

1. A una empresa financiada al 50 % con deuda y fondos propios se le plantea un proyecto de idéntico riesgo económico, pero financiado en un 60 % con deuda. Indique la afirmación correcta para evaluar el proyecto incluyendo efectos financieros:

    - ( ) a) Basta con usar el $CMPC^{\ast}$ actual porque el riesgo económico es el mismo.
    - ( ) b) Debe descontarse únicamente al coste de oportunidad del capital $r_A$.
    - (x) c) No se puede aplicar directamente el $CMPC^{\ast}$ actual de la empresa porque el proyecto presenta distinto riesgo financiero (ratio $D/V$ distinto); hay que recalcularlo con los tres pasos o usar el $VAA$.
    - ( ) d) Basta con cambiar las ponderaciones $D/V$ y $E/V$ en el $CMPC^{\ast}$ dejando fijos $r_D$ y $r_E$.

    > Correcta: c. El $CMPC^{\ast}$ actual solo vale si coinciden riesgo económico y proporción $D/V$. Al cambiar $D/V$ del 50 % al 60 %, también cambia $r_E$ por MM-II, por lo que es obligatorio aplicar el método de los tres pasos (o valorar por $VAA$). Banco Bloque 2, pregunta 33.

1. Indique cuál de las siguientes afirmaciones sobre el $CMPC$ después de impuestos ($CMPC^{\ast}$) es correcta:

    - (x) a) Su utilización supone que la empresa reequilibra la cuantía de deuda en cada periodo, de forma que el ratio deuda sobre valor del proyecto ($D/V$) permanezca constante durante toda su vida económica.
    - ( ) b) Su utilización supone que el proyecto soporta una cuantía absoluta de deuda constante en euros durante toda su vida económica.
    - ( ) c) Incluye automáticamente costes de emisión de acciones, subvenciones y costes de insolvencia sin ajustes adicionales.
    - ( ) d) Coincide siempre con el $VAA$ calculado bajo la hipótesis de deuda fija.

    > Correcta: a. La fórmula del $CMPC^{\ast}$ asume $D/V$ constante (deuda reequilibrada en cada periodo) y que el único efecto financiero es el escudo fiscal de los intereses. Examen Ordinario 2024-25, pregunta 8.

1. En relación con el método del Valor Actual Ajustado ($VAA$) y el $CMPC^{\ast}$, señale la afirmación correcta:

    - ( ) a) El $VA$ de los ahorros fiscales bajo deuda fija es menor que bajo deuda reequilibrada.
    - ( ) b) El $VAN$ descontado al $CMPC^{\ast}$ coincide con el $VAA$ calculado bajo deuda fija.
    - (x) c) El $VAA$ calculado bajo deuda reequilibrada es menor que el $VAA$ calculado bajo deuda fija (para igual deuda inicial) y coincide con el $VAN$ obtenido al descontar al $CMPC^{\ast}$.
    - ( ) d) En el $VAA$, el $VAN_{\text{caso base}}$ se descuenta al tipo libre de riesgo $r_f$.

    > Correcta: c. Bajo deuda fija el ahorro fiscal tiene riesgo similar a la deuda y se descuenta a $r_D$; bajo deuda reequilibrada tiene el riesgo de los activos y se descuenta a $r_A > r_D$, resultando un $VA(AF)$ menor que coincide con la hipótesis del $CMPC^{\ast}$. Relación oficial, problemas 57 y 58 / Examen Ordinario 2024-25, pregunta 7.

1. Un proyecto de inversión con un coste de oportunidad del capital $r_A = 25\%$ se financia con un préstamo americano de 1.000.000 € a 2 años. Si el valor actual de los ahorros fiscales ($VAAF$) es de 12.960 € bajo la hipótesis de deuda reequilibrada y el tipo impositivo es del 30 %, ¿cuál es el coste de la deuda $r_D$?

    - ( ) a) 10 %
    - ( ) b) 5 %
    - (x) c) 3 %
    - ( ) d) Ninguna de las anteriores es correcta.

    > Correcta: c. Bajo deuda reequilibrada, los ahorros fiscales anuales $AF = t_c \cdot r_D \cdot D = 0{,}30 \cdot r_D \cdot 1.000.000 = 300.000\, r_D$ se descuentan a $r_A = 25\%$ durante 2 años: $12.960 = 300.000\,r_D \left(\frac{1}{1{,}25} + \frac{1}{1{,}25^2}\right) = 300.000\,r_D (0{,}80 + 0{,}64) = 432.000\,r_D$, luego $r_D = 12.960 / 432.000 = 0{,}03 = 3\%$. Banco Bloque 2, pregunta 67.

1. Si una empresa asume un endeudamiento permanente de 10.000 € al 7 % de interés y la tasa impositiva es del 25 %, el valor actual de los ahorros fiscales por intereses será:

    - ( ) a) 175 €
    - (x) b) 2.500 €
    - ( ) c) 700 €
    - ( ) d) La información suministrada es insuficiente para calcularlo.

    > Correcta: b. "Endeudamiento permanente" es deuda fija perpetua: el ahorro fiscal anual $10.000 \cdot 0{,}07 \cdot 0{,}25 = 175$ € es tan seguro como la deuda y se descuenta a $r_D$: $VA(AF) = 175 / 0{,}07 = t_c \cdot D = 0{,}25 \cdot 10.000 = 2.500$ € (fórmula $V_L = V_U + t_c D$ del Tema 7). La a) da solo el ahorro de un año y la c) son los intereses. La d) sería la respuesta si la deuda fuese reequilibrada (habría que descontar a $r_A$), pero el enunciado dice permanente. Banco Bloque 2, pregunta 68 (el banco no trae clave oficial).

1. En un contexto de empresas con impuestos, un incremento en el coeficiente de endeudamiento manteniendo el mismo riesgo económico y la hipótesis de $D/V$ constante provoca:

    - (x) a) Una disminución del $CMPC^{\ast}$ debido al mayor ahorro fiscal por intereses (en ausencia de costes de insolvencia).
    - ( ) b) Un aumento del $CMPC^{\ast}$ porque la deuda aumenta el riesgo financiero.
    - ( ) c) Ninguna variación en el $CMPC^{\ast}$ porque en Modigliani-Miller el coste de capital es siempre invariante.
    - ( ) d) Una reducción del coste de los recursos propios $r_E$.

    > Correcta: a. Al sustituir capital propio por deuda en presencia de impuestos societarios, el escudo fiscal $r_D(1 - t_c)$ rebaja el $CMPC^{\ast}$: por el método de tres pasos $CMPC^{\ast} = r_A - t_c r_D (D/V)$ cuando se usa la convención sin $t_c$ en $r_E$, o en todo caso disminuye por el ahorro fiscal neto. Test 2.º parcial DF-II, pregunta 5.

<!-- Bloque aparte (por si entra) · Tema 7 · Política de endeudamiento y Modigliani-Miller -->

1. [Bloque T7] Indique cuál de las siguientes afirmaciones sobre las Proposiciones de Modigliani y Miller (1958, sin impuestos) es correcta:

    - (x) a) La Proposición I afirma que el apalancamiento financiero no altera la riqueza del accionista, pero la Proposición II indica que la rentabilidad esperada del capital propio ($r_E$) crece con el ratio $D/E$ debido al mayor riesgo financiero que soportan los accionistas.
    - ( ) b) La Proposición I afirma que el apalancamiento financiero aumenta el valor de mercado de la empresa porque la deuda es más barata que las acciones.
    - ( ) c) La Proposición II afirma que $r_E$ crece con el ratio $D/V$ mientras $r_D$ sea distinto de cero.
    - ( ) d) La Proposición I exige que las empresas puedan endeudarse a un tipo menor que los particulares.

    > Correcta: a. En mercados perfectos sin impuestos $V_L = V_U$ (MM-I) y $r_E = r_A + \frac{D}{E}(r_A - r_D)$ (MM-II), donde el término $D/E$ (no $D/V$) recoge el mayor riesgo financiero de los accionistas. Relación oficial, problema 49 y Examen Ordinario 2023-24, pregunta 3.

1. [Bloque T7] Bajo las hipótesis de Modigliani y Miller sin impuestos, si $r_A = 8\%$ y $r_D = 9\%$, ¿qué ocurre con la rentabilidad exigida al capital propio ($r_E$) al aumentar el ratio deuda/fondos propios ($D/E$)?

    - ( ) a) Aumenta linealmente porque la deuda siempre eleva $r_E$.
    - (x) b) Decrece, porque el diferencial $(r_A - r_D)$ en la Proposición II es negativo.
    - ( ) c) Permanece constante e igual al 8 %.
    - ( ) d) Se hace igual al 9 % independientemente del nivel de deuda.

    > Correcta: b. En $r_E = r_A + \frac{D}{E}(r_A - r_D)$, si $r_A = 8\% < r_D = 9\%$, la pendiente $(r_A - r_D) = -1\%$ es negativa, así que $r_E$ disminuye al subir $D/E$ para mantener $r_A$ constante en el 8 %. Relación oficial, problema 50.

1. [Bloque T7] En mercados perfectos sin impuestos, las empresas A ($D/V = 10\%$) y B ($D/V = 30\%$) son idénticas en todo salvo en su estructura de capital. Un inversor compra el 40 % de las acciones de B. ¿Qué estrategia alternativa en A le proporciona exactamente los mismos flujos de caja?

    - ( ) a) Invertir el 40 % en acciones de A y prestar el 4 % de $V$ a la tasa libre de riesgo.
    - (x) b) Invertir el 40 % en acciones de A y endeudarse personalmente por un 8 % de $V$ a la tasa libre de riesgo.
    - ( ) c) Invertir el 40 % en acciones de A y endeudarse por un 4 % de $V$ a la tasa libre de riesgo.
    - ( ) d) Invertir el 40 % en acciones de A y prestar el 8 % de $V$ a la tasa libre de riesgo.

    > Correcta: b. En B posee el 40 % de $E_B = 0{,}70V$, es decir, $0{,}28V$, con deuda implícita $0{,}40(0{,}30V) = 0{,}12V$. Comprando el 40 % de $E_A = 0{,}90V$ desembolsa $0{,}36V$ con deuda implícita $0{,}04V$; para igualar la deuda (y recibir los mismos flujos $0{,}40\,\text{BAIT} - r_D \cdot 0{,}12V$), debe endeudarse personalmente en $0{,}12V - 0{,}04V = 0{,}08V$ (desembolso neto: $0{,}36V - 0{,}08V = 0{,}28V$). Banco Bloque 2, pregunta 48.

1. [Bloque T7] Indique cuál de las siguientes afirmaciones respecto a la Proposición I de Modigliani y Miller (sin impuestos) es falsa:

    - ( ) a) La financiación mediante deuda en lugar de capital propio no influye sobre el valor de mercado total de la empresa.
    - ( ) b) La estructura financiera no altera el coste de oportunidad del capital ($r_A$) de los activos de la empresa.
    - (x) c) La elección entre deuda a corto plazo y deuda a largo plazo influye sobre el valor de la empresa.
    - ( ) d) La decisión de inversión puede separarse de la decisión de financiación.

    > Correcta: c. En mercados perfectos sin impuestos, ni el ratio deuda/capital ni el vencimiento o tipo de deuda (corto frente a largo plazo) afectan al valor total de la empresa. Banco Bloque 2, pregunta 47.

1. [Bloque T7] Según los defensores de la Posición Tradicional sobre la estructura de capital, indique la respuesta correcta:

    - (x) a) $r_E$ crece primero más despacio que lo predicho por MM-II (porque con deuda moderada los accionistas apenas perciben el riesgo financiero) y después más rápido; $r_D$ permanece estable hasta cierto umbral y luego sube.
    - ( ) b) $r_E$ crece desde el principio a mayor ritmo que en MM-II y $r_D$ decrece de forma continua.
    - ( ) c) No existe estructura financiera óptima porque el coste medio del capital $r_A$ es plano en forma de recta horizontal.
    - ( ) d) La estructura óptima se alcanza en el punto donde se maximiza el coste de capital $r_A$.

    > Correcta: a. Bajo la Posición Tradicional, $r_A$ describe una curva en U gracias a la reacción lenta inicial de $r_E$ y constante de $r_D$, generando una estructura óptima donde $r_A$ es mínimo y $V$ es máximo. Relación oficial, problema 51 / Examen Enero 2022, pregunta 3.

1. [Bloque T7] De acuerdo con la Posición Tradicional, señale cuál de las siguientes afirmaciones es correcta:

    - ( ) a) La estructura financiera óptima se alcanza cuando se maximiza el coste de capital $r_A$.
    - ( ) b) Para cualquier nivel de endeudamiento, aumentar la deuda reduce siempre el valor de la empresa.
    - (x) c) Una disminución del endeudamiento reduce el valor de mercado de la empresa cuando el nivel de endeudamiento previo es bajo (por debajo del óptimo).
    - ( ) d) Ninguna de las anteriores es correcta.

    > Correcta: c. Cuando el endeudamiento es bajo (a la izquierda del óptimo donde $r_A$ alcanza su mínimo), reducir deuda sube $r_A$ hacia el nivel sin deuda y por tanto reduce el valor de mercado de la empresa. Examen Ordinario 2024-25, pregunta 4.

1. [Bloque T7] En una economía con Impuesto sobre Sociedades (MM 1963), indique cuál de las siguientes afirmaciones es correcta respecto a los ahorros fiscales de la deuda:

    - (x) a) El valor actual de los ahorros fiscales es un activo con valor para la empresa, y en el caso de deuda fija perpetua asciende a $t_c \cdot D$.
    - ( ) b) El valor actual de los ahorros fiscales es un pasivo exigible frente a Hacienda.
    - ( ) c) El valor actual de los ahorros fiscales perpetuos equivale simplemente a $t_c \cdot r_D$.
    - ( ) d) La inclusión del Impuesto sobre Sociedades hace que $V_L = V_U$ siga siendo válida.

    > Correcta: a. Los intereses deducibles generan un ahorro anual $t_c r_D D$ que, descontado a $r_D$ en deuda fija perpetua, aporta un activo adicional de valor $t_c D$, de modo que $V_L = V_U + t_c D$. Banco Bloque 2, pregunta 53.

1. [Bloque T7] Según la Teoría del Equilibrio (*Trade-Off*), el nivel de endeudamiento óptimo de una empresa se alcanza cuando:

    - ( ) a) El valor actual acumulado de los ahorros fiscales supera al valor actual de los costes de insolvencia.
    - ( ) b) El valor actual de los ahorros fiscales es menor que el de los costes de insolvencia.
    - (x) c) El ahorro fiscal marginal de un euro adicional de deuda iguala exactamente al incremento del valor actual de los costes esperados de insolvencia provocado por ese endeudamiento adicional.
    - ( ) d) La deuda representa el 100 % del pasivo de la empresa.

    > Correcta: c. El máximo de la función $V_L = V_U + VA(\text{AF}) - VA(\text{Costes insolvencia})$ se produce en el punto de igualdad marginal, no cuando las cuantías acumuladas se igualan o superan. Relación oficial, problema 53.

1. [Bloque T7] Una empresa presenta un valor de mercado de sus activos de 75 € (circulante 50 €, fijo 25 €), deuda de mercado 50 € (nominal al vencimiento en un año de 100 €) y capital propio de 25 €. El directivo decide emprender un proyecto muy arriesgado que consume la tesorería y ofrece 20 € (5 %) o 10 € (95 %) dentro de un año, con $VAN = -12$ €. Esta decisión ilustra:

    - ( ) a) El problema de subinversión que beneficia a los obligacionistas.
    - ( ) b) Una decisión que aumenta la riqueza total de la empresa gracias al escudo fiscal.
    - (x) c) El juego de traslación de riesgos en insolvencia técnica, que enfrenta a accionistas y obligacionistas perjudicando la garantía de estos últimos.
    - ( ) d) El teorema de separación de Fisher.

    > Correcta: c. En insolvencia financiera ($V = 75 < 100$ nominal), los accionistas tienen incentivos a apostar con proyectos muy arriesgados aunque tengan $VAN < 0$ ("cara gano yo, cruz pierdes tú"), trasladando el riesgo de pérdida a los acreedores. Relación oficial, problema 55.

1. [Bloque T7] Cuando una empresa se encuentra en situación próxima a la insolvencia financiera, podemos afirmar que:

    - ( ) a) A los obligacionistas les interesan proyectos con elevado riesgo económico.
    - ( ) b) A los accionistas les interesan proyectos seguros con bajo riesgo económico aunque exijan aportar nuevo capital.
    - ( ) c) Accionistas y obligacionistas tienen exactamente los mismos intereses gracias a MM-I.
    - (x) d) A los accionistas les interesan proyectos de inversión con elevado riesgo económico, mientras que los obligacionistas prefieren proyectos conservadores.

    > Correcta: d. El capital propio de una empresa endeudada actúa como una opción call sobre los activos: en proximidad de quiebra, mayor volatilidad beneficia a los accionistas y perjudica a los obligacionistas (conflicto de agencia). Relación oficial, problema 54 y Examen Ordinario 2024-25, pregunta 5.

1. [Bloque T7] En una empresa en insolvencia financiera, si existe tesorería disponible, ¿qué postura mantienen los accionistas respecto a repartir un dividendo extraordinario en efectivo?

    - ( ) a) No les interesa repartirlo porque descapitalizaría la empresa y perjudicaría por igual a accionistas y obligacionistas.
    - (x) b) Les interesa repartirlo (juego de "ordeñar la propiedad" o "toma el dinero y corre"), ya que cobran efectivo hoy mientras la pérdida de garantía recae principalmente sobre los obligacionistas.
    - ( ) c) Prefieren destinarla íntegramente a proyectos seguros de $VAN$ reducido que aseguren el cobro de la deuda.
    - ( ) d) Es indiferente porque la política de dividendos siempre es irrelevante incluso en quiebra.

    > Correcta: b. Repartir un dividendo extraordinario en liquidez ("ordeñar la propiedad") extrae valor de la empresa en favor de los accionistas reduciendo los activos que respaldan a los acreedores. Banco Bloque 2, pregunta 46.

1. [Bloque T7] Indique la afirmación falsa respecto a la estructura financiera y la Teoría de la Jerarquía Financiera (*Pecking Order*, Myers 1984):

    - ( ) a) Las empresas con flujos de caja estables y activos tangibles liquidables suelen soportar mayores ratios de endeudamiento que las empresas con muchos intangibles.
    - ( ) b) Debido a la asimetría informativa, las empresas prefieren financiar primero con beneficios retenidos, después con deuda y solo en último término emitiendo nuevas acciones.
    - (x) c) Las empresas tecnológicas de alto crecimiento suelen utilizar más deuda financiera que las empresas industriales maduras.
    - ( ) d) Una emisión de acciones ordinarias suele interpretarse por el mercado como señal de que los directivos creen que las acciones están sobrevaloradas.

    > Correcta: c. Las empresas tecnológicas tienen flujos volátiles y activos intangibles (I+D) con alto coste de insolvencia, por lo que mantienen poca deuda; además, si son muy rentables se financian internamente según la jerarquía financiera. Test Ordinaria UGR, tema 7.
