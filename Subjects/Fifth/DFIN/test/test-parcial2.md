# Dirección Financiera · Parcial 2 (Temas 5 a 8) · Test

* **Autor:** Ismael Sallami Moreno
* **Descripción:** Banco de 164 preguntas tipo test para el Parcial 2 de Dirección Financiera (UGR). Las 55 primeras son el test base, extraído de exámenes reales (2020-2026), la relación oficial de problemas 25-26 y bancos del bloque 2, deduplicado y verificado numéricamente. Las 109 siguientes son la ampliación, procedente del dossier de los temas 5-8, de bancos de preguntas de Wuolah y de exámenes de 2020 a 2025; cada respuesta se ha resuelto de nuevo y se ha corregido cuando la clave de origen era errónea. Cubre los temas 5 a 8 hasta el problema 58 de la relación (sin opciones ni problemas largos del Tema 8).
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

1. Suponga que el tipo de interés sin riesgo es del 7 % y la rentabilidad esperada del mercado es del 15 %. Según el CAPM: 1.º) ¿cuál es la prima por riesgo del mercado?; 2.º) ¿qué rentabilidad se exige a una inversión con beta 1,25?; 3.º) si el mercado espera que una empresa ofrezca un 11 %, ¿cuál es su beta?; 4.º) si una inversión tiene beta 1,5 y rentabilidad esperada del 20 %, ¿su VAN es positivo o negativo?

    - ( ) a) 9 % / 15 % / 1,0 / VAN > 0
    - ( ) b) 8 % / 14 % / 0,7 / VAN < 0
    - ( ) c) 7 % / 15 % / 1,3 / VAN < 0
    - (x) d) 8 % / 17 % / 0,5 / VAN > 0

    > Correcta: d. $\text{PRM} = 15\% - 7\% = 8\%$; $r = 7\% + 1{,}25(8\%) = 17\%$; $\beta = (11\% - 7\%)/8\% = 0{,}5$; con $\beta = 1{,}5$ se exige $7\% + 1{,}5(8\%) = 19\% < 20\%$, luego está por encima de la SML y su VAN es positivo. Relación oficial, problema 41.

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

<!-- Tema 7 · Política de endeudamiento y Modigliani-Miller -->

1. Indique cuál de las siguientes afirmaciones sobre las Proposiciones de Modigliani y Miller (1958, sin impuestos) es correcta:

    - (x) a) La Proposición I afirma que el apalancamiento financiero no altera la riqueza del accionista, pero la Proposición II indica que la rentabilidad esperada del capital propio ($r_E$) crece con el ratio $D/E$ debido al mayor riesgo financiero que soportan los accionistas.
    - ( ) b) La Proposición I afirma que el apalancamiento financiero aumenta el valor de mercado de la empresa porque la deuda es más barata que las acciones.
    - ( ) c) La Proposición II afirma que $r_E$ crece con el ratio $D/V$ mientras $r_D$ sea distinto de cero.
    - ( ) d) La Proposición I exige que las empresas puedan endeudarse a un tipo menor que los particulares.

    > Correcta: a. En mercados perfectos sin impuestos $V_L = V_U$ (MM-I) y $r_E = r_A + \frac{D}{E}(r_A - r_D)$ (MM-II), donde el término $D/E$ (no $D/V$) recoge el mayor riesgo financiero de los accionistas. Relación oficial, problema 49 y Examen Ordinario 2023-24, pregunta 3.

1. Bajo las hipótesis de Modigliani y Miller sin impuestos, si $r_A = 8\%$ y $r_D = 9\%$, ¿qué ocurre con la rentabilidad exigida al capital propio ($r_E$) al aumentar el ratio deuda/fondos propios ($D/E$)?

    - ( ) a) Aumenta linealmente porque la deuda siempre eleva $r_E$.
    - (x) b) Decrece, porque el diferencial $(r_A - r_D)$ en la Proposición II es negativo.
    - ( ) c) Permanece constante e igual al 8 %.
    - ( ) d) Se hace igual al 9 % independientemente del nivel de deuda.

    > Correcta: b. En $r_E = r_A + \frac{D}{E}(r_A - r_D)$, si $r_A = 8\% < r_D = 9\%$, la pendiente $(r_A - r_D) = -1\%$ es negativa, así que $r_E$ disminuye al subir $D/E$ para mantener $r_A$ constante en el 8 %. Relación oficial, problema 50.

1. En mercados perfectos sin impuestos, las empresas A ($D/V = 10\%$) y B ($D/V = 30\%$) son idénticas en todo salvo en su estructura de capital. Un inversor compra el 40 % de las acciones de B. ¿Qué estrategia alternativa en A le proporciona exactamente los mismos flujos de caja?

    - ( ) a) Invertir el 40 % en acciones de A y prestar el 4 % de $V$ a la tasa libre de riesgo.
    - (x) b) Invertir el 40 % en acciones de A y endeudarse personalmente por un 8 % de $V$ a la tasa libre de riesgo.
    - ( ) c) Invertir el 40 % en acciones de A y endeudarse por un 4 % de $V$ a la tasa libre de riesgo.
    - ( ) d) Invertir el 40 % en acciones de A y prestar el 8 % de $V$ a la tasa libre de riesgo.

    > Correcta: b. En B posee el 40 % de $E_B = 0{,}70V$, es decir, $0{,}28V$, con deuda implícita $0{,}40(0{,}30V) = 0{,}12V$. Comprando el 40 % de $E_A = 0{,}90V$ desembolsa $0{,}36V$ con deuda implícita $0{,}04V$; para igualar la deuda (y recibir los mismos flujos $0{,}40\,\text{BAIT} - r_D \cdot 0{,}12V$), debe endeudarse personalmente en $0{,}12V - 0{,}04V = 0{,}08V$ (desembolso neto: $0{,}36V - 0{,}08V = 0{,}28V$). Banco Bloque 2, pregunta 48.

1. Indique cuál de las siguientes afirmaciones respecto a la Proposición I de Modigliani y Miller (sin impuestos) es falsa:

    - ( ) a) La financiación mediante deuda en lugar de capital propio no influye sobre el valor de mercado total de la empresa.
    - ( ) b) La estructura financiera no altera el coste de oportunidad del capital ($r_A$) de los activos de la empresa.
    - (x) c) La elección entre deuda a corto plazo y deuda a largo plazo influye sobre el valor de la empresa.
    - ( ) d) La decisión de inversión puede separarse de la decisión de financiación.

    > Correcta: c. En mercados perfectos sin impuestos, ni el ratio deuda/capital ni el vencimiento o tipo de deuda (corto frente a largo plazo) afectan al valor total de la empresa. Banco Bloque 2, pregunta 47.

1. Según los defensores de la Posición Tradicional sobre la estructura de capital, indique la respuesta correcta:

    - (x) a) $r_E$ crece primero más despacio que lo predicho por MM-II (porque con deuda moderada los accionistas apenas perciben el riesgo financiero) y después más rápido; $r_D$ permanece estable hasta cierto umbral y luego sube.
    - ( ) b) $r_E$ crece desde el principio a mayor ritmo que en MM-II y $r_D$ decrece de forma continua.
    - ( ) c) No existe estructura financiera óptima porque el coste medio del capital $r_A$ es plano en forma de recta horizontal.
    - ( ) d) La estructura óptima se alcanza en el punto donde se maximiza el coste de capital $r_A$.

    > Correcta: a. Bajo la Posición Tradicional, $r_A$ describe una curva en U gracias a la reacción lenta inicial de $r_E$ y constante de $r_D$, generando una estructura óptima donde $r_A$ es mínimo y $V$ es máximo. Relación oficial, problema 51 / Examen Enero 2022, pregunta 3.

1. De acuerdo con la Posición Tradicional, señale cuál de las siguientes afirmaciones es correcta:

    - ( ) a) La estructura financiera óptima se alcanza cuando se maximiza el coste de capital $r_A$.
    - ( ) b) Para cualquier nivel de endeudamiento, aumentar la deuda reduce siempre el valor de la empresa.
    - (x) c) Una disminución del endeudamiento reduce el valor de mercado de la empresa cuando el nivel de endeudamiento previo es bajo (por debajo del óptimo).
    - ( ) d) Ninguna de las anteriores es correcta.

    > Correcta: c. Cuando el endeudamiento es bajo (a la izquierda del óptimo donde $r_A$ alcanza su mínimo), reducir deuda sube $r_A$ hacia el nivel sin deuda y por tanto reduce el valor de mercado de la empresa. Examen Ordinario 2024-25, pregunta 4.

1. En una economía con Impuesto sobre Sociedades (MM 1963), indique cuál de las siguientes afirmaciones es correcta respecto a los ahorros fiscales de la deuda:

    - (x) a) El valor actual de los ahorros fiscales es un activo con valor para la empresa, y en el caso de deuda fija perpetua asciende a $t_c \cdot D$.
    - ( ) b) El valor actual de los ahorros fiscales es un pasivo exigible frente a Hacienda.
    - ( ) c) El valor actual de los ahorros fiscales perpetuos equivale simplemente a $t_c \cdot r_D$.
    - ( ) d) La inclusión del Impuesto sobre Sociedades hace que $V_L = V_U$ siga siendo válida.

    > Correcta: a. Los intereses deducibles generan un ahorro anual $t_c r_D D$ que, descontado a $r_D$ en deuda fija perpetua, aporta un activo adicional de valor $t_c D$, de modo que $V_L = V_U + t_c D$. Banco Bloque 2, pregunta 53.

1. Según la Teoría del Equilibrio (*Trade-Off*), el nivel de endeudamiento óptimo de una empresa se alcanza cuando:

    - ( ) a) El valor actual acumulado de los ahorros fiscales supera al valor actual de los costes de insolvencia.
    - ( ) b) El valor actual de los ahorros fiscales es menor que el de los costes de insolvencia.
    - (x) c) El ahorro fiscal marginal de un euro adicional de deuda iguala exactamente al incremento del valor actual de los costes esperados de insolvencia provocado por ese endeudamiento adicional.
    - ( ) d) La deuda representa el 100 % del pasivo de la empresa.

    > Correcta: c. El máximo de la función $V_L = V_U + VA(\text{AF}) - VA(\text{Costes insolvencia})$ se produce en el punto de igualdad marginal, no cuando las cuantías acumuladas se igualan o superan. Relación oficial, problema 53.

1. Una empresa presenta un valor de mercado de sus activos de 75 € (circulante 50 €, fijo 25 €), deuda de mercado 50 € (nominal al vencimiento en un año de 100 €) y capital propio de 25 €. El directivo decide emprender un proyecto muy arriesgado que consume la tesorería y ofrece 20 € (5 %) o 10 € (95 %) dentro de un año, con $VAN = -12$ €. Esta decisión ilustra:

    - ( ) a) El problema de subinversión que beneficia a los obligacionistas.
    - ( ) b) Una decisión que aumenta la riqueza total de la empresa gracias al escudo fiscal.
    - (x) c) El juego de traslación de riesgos en insolvencia técnica, que enfrenta a accionistas y obligacionistas perjudicando la garantía de estos últimos.
    - ( ) d) El teorema de separación de Fisher.

    > Correcta: c. En insolvencia financiera ($V = 75 < 100$ nominal), los accionistas tienen incentivos a apostar con proyectos muy arriesgados aunque tengan $VAN < 0$ ("cara gano yo, cruz pierdes tú"), trasladando el riesgo de pérdida a los acreedores. Relación oficial, problema 55.

1. Cuando una empresa se encuentra en situación próxima a la insolvencia financiera, podemos afirmar que:

    - ( ) a) A los obligacionistas les interesan proyectos con elevado riesgo económico.
    - ( ) b) A los accionistas les interesan proyectos seguros con bajo riesgo económico aunque exijan aportar nuevo capital.
    - ( ) c) Accionistas y obligacionistas tienen exactamente los mismos intereses gracias a MM-I.
    - (x) d) A los accionistas les interesan proyectos de inversión con elevado riesgo económico, mientras que los obligacionistas prefieren proyectos conservadores.

    > Correcta: d. El capital propio de una empresa endeudada actúa como una opción call sobre los activos: en proximidad de quiebra, mayor volatilidad beneficia a los accionistas y perjudica a los obligacionistas (conflicto de agencia). Relación oficial, problema 54 y Examen Ordinario 2024-25, pregunta 5.

1. En una empresa en insolvencia financiera, si existe tesorería disponible, ¿qué postura mantienen los accionistas respecto a repartir un dividendo extraordinario en efectivo?

    - ( ) a) No les interesa repartirlo porque descapitalizaría la empresa y perjudicaría por igual a accionistas y obligacionistas.
    - (x) b) Les interesa repartirlo (juego de "ordeñar la propiedad" o "toma el dinero y corre"), ya que cobran efectivo hoy mientras la pérdida de garantía recae principalmente sobre los obligacionistas.
    - ( ) c) Prefieren destinarla íntegramente a proyectos seguros de $VAN$ reducido que aseguren el cobro de la deuda.
    - ( ) d) Es indiferente porque la política de dividendos siempre es irrelevante incluso en quiebra.

    > Correcta: b. Repartir un dividendo extraordinario en liquidez ("ordeñar la propiedad") extrae valor de la empresa en favor de los accionistas reduciendo los activos que respaldan a los acreedores. Banco Bloque 2, pregunta 46.

<!-- Tema 8 · Coste medio ponderado del capital después de impuestos (CMPC*) y VAA corto -->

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

    > Correcta: d. El cálculo del $CMPC^{\ast}$ exige ponderaciones **a valores de mercado**, no contables. Con los pesos contables dados saldría $(4.095/9.100)\cdot 3\% \cdot 0{,}65 + (2.002/9.100)\cdot 8\% + (3.003/9.100)\cdot 12\% = 0{,}8775\% + 1{,}76\% + 3{,}96\% = 6{,}60\%$ (distractor de la opción a), pero sin la capitalización bursátil y el valor de mercado de la deuda y preferentes no se puede determinar el $CMPC^{\ast}$. Examen Enero 2022, pregunta 5 (la hoja de soluciones del examen marca la d; la pista del enunciado es que la empresa cotiza y aun así da valores contables).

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

<!-- Ampliación · Tema 5 · Riesgo, diversificación, Markowitz, CML y CAPM/SML -->

1. ¿Qué mide el riesgo en un proyecto de inversión?

    - (x) a) La variabilidad de los flujos de caja esperados.
    - ( ) b) Los beneficios contables de la empresa.
    - ( ) c) La relación entre ingresos y costes operativos.
    - ( ) d) El crecimiento esperado de la inversión.

    > Correcta: a. El riesgo es la incertidumbre sobre los resultados futuros y se mide por la dispersión (varianza o desviación típica) de los rendimientos o flujos respecto a su valor esperado. Las demás opciones son magnitudes contables o de crecimiento, no medidas de riesgo. Origen: Banco Wuolah, tema 5.

1. A medida que aumentamos el número de títulos incluidos en una cartera:

    - ( ) a) El riesgo total se aproxima a cero.
    - ( ) b) El riesgo de mercado disminuye.
    - (x) c) El riesgo único disminuye y se aproxima a cero.
    - ( ) d) El riesgo único disminuye y se hace igual al riesgo de mercado.

    > Correcta: c. Con $x_i = 1/N$, $\sigma^2(R_P) = VM/N + CM(1 - 1/N)$: el término $VM/N$ (riesgo único) tiende a cero, mientras que la varianza converge a la covarianza media $CM$ (riesgo de mercado), que no desaparece. Por eso el riesgo total no llega a cero. Origen: Banco de preguntas, tema 5.

1. Indique cuál de las siguientes afirmaciones sobre la diversificación es falsa:

    - (x) a) Se entiende por diversificación la combinación de títulos con iguales niveles de riesgo, con la finalidad de que los riesgos de unos títulos sean compensados con los de otros, de manera que se obtenga una rentabilidad relativamente estable en comparación con las rentabilidades individuales de cada título.
    - ( ) b) La información sobre los límites de la diversificación se encuentra en las covarianzas de la matriz de varianzas-covarianzas.
    - ( ) c) La diversificación de una cartera solamente puede reducir el riesgo único, con independencia del número de títulos que conforme dicha cartera.
    - ( ) d) El riesgo de mercado explica la mayoría del riesgo de una cartera bien diversificada.

    > Correcta: a. Diversificar consiste en combinar títulos con distintos niveles de riesgo y correlación menor que 1, no con iguales niveles de riesgo. Las demás son ciertas: el límite de la diversificación es la covarianza media $CM$, que no se elimina por mucho que crezca $N$ y domina el riesgo de una cartera bien diversificada. Origen: Banco de preguntas, tema 5.

1. Si consideramos una cartera formada por 40 acciones individuales seleccionadas al azar, indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) La variabilidad de la cartera refleja la variabilidad media de las acciones que la componen.
    - ( ) b) El riesgo único o propio de esta cartera representa la fracción más importante de su riesgo total.
    - (x) c) La variabilidad de la cartera es menor que la media ponderada de las variabilidades de sus componentes.
    - ( ) d) Ninguna es correcta.

    > Correcta: c. Mientras las correlaciones sean menores que 1, $\sigma(R_P) < \sum x_i \sigma(R_i)$ (efecto diversificación). Con 40 títulos el riesgo único está casi eliminado, así que el riesgo de mercado es la fracción dominante (falla b). Origen: Banco de preguntas, tema 5.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) Según la ley de la covarianza media, cuando una cartera tiene un número de títulos que tiende a infinito y las covarianzas entre pares de títulos son coincidentes, el riesgo de dicha cartera puede aproximarse por la varianza media.
    - (x) b) Según la ley de la covarianza media, cuando una cartera tiene un número de títulos que tiende a infinito y las covarianzas entre pares de títulos son coincidentes, el riesgo de dicha cartera puede aproximarse por la covarianza media.
    - ( ) c) Ninguna es correcta.
    - ( ) d) Ambas son correctas.

    > Correcta: b. De $\sigma^2(R_P) = VM/N + CM(1 - 1/N)$ se obtiene $\lim_{N \to \infty} \sigma^2(R_P) = CM$: el término de la varianza media desaparece y queda la covarianza media. Origen: Banco de preguntas, tema 5.

1. Indique la respuesta correcta:

    - ( ) a) El Modelo de Equilibrio de Activos Financieros (CAPM) predice que un título con beta igual a cero ofrecerá una rentabilidad esperada nula.
    - (x) b) La información sobre los límites de la diversificación se encuentra en las covarianzas de la matriz de varianzas-covarianzas.
    - ( ) c) Para un inversor con perfil conservador, la cartera de mercado siempre tendrá mejor combinación rentabilidad-riesgo que una cartera de préstamo, ya que la primera siempre es la más diversificada.
    - ( ) d) Las respuestas a), b) y c) son falsas.

    > Correcta: b. La varianza de la cartera converge a la covarianza media, que marca el límite de la diversificación. La a) es falsa porque con $\beta = 0$ el CAPM da $r = r_f$, no cero; la c) es falsa porque un inversor conservador puede preferir una cartera de préstamo sobre la CML, con menos riesgo que $M$. Origen: Banco de preguntas, tema 5.

1. Si el coeficiente de correlación entre las acciones de Santander y BBVA es 0,93, podemos afirmar que:

    - ( ) a) Estas acciones están incorreladas.
    - ( ) b) Estas acciones están positiva y casi perfectamente correlacionadas, de modo que al aumentar la rentabilidad de una disminuiría la de la otra en la misma proporción.
    - ( ) c) Esta correlación no nos aporta información, porque las dos acciones pertenecen al mismo sector.
    - (x) d) Ninguna es correcta.

    > Correcta: d. Un $\rho = 0{,}93$ indica correlación positiva muy fuerte (no incorrelación), pero entonces ambas rentabilidades tienden a moverse en el mismo sentido; la b) describe un movimiento opuesto, propio de una correlación negativa. Origen: Banco de preguntas, tema 5.

1. La desviación típica de las acciones A y B es del 20 % y del 12 %, respectivamente, y la covarianza entre ambas es de 0,0096. Con la información disponible, el coeficiente de correlación entre las acciones A y B es:

    - ( ) a) 0,21
    - ( ) b) 0,24
    - ( ) c) 0,32
    - (x) d) 0,40

    > Correcta: d. $\rho_{AB} = \operatorname{Cov}(R_A, R_B)/(\sigma_A \sigma_B) = 0{,}0096/(0{,}20 \cdot 0{,}12) = 0{,}0096/0{,}024 = 0{,}40$. Origen: Banco de preguntas, tema 5.

1. Dos acciones A y B presentan una desviación típica anual de su rentabilidad del 10 % y del 20 %, respectivamente, y un coeficiente de correlación entre rentabilidades igual a $-1$. ¿Cuál será la desviación típica de una cartera que contenga ambos títulos equiponderados?

    - ( ) a) 15 %
    - (x) b) 5 %
    - ( ) c) 2,5 %
    - ( ) d) Ninguna de las otras respuestas es correcta.

    > Correcta: b. Con $\rho = -1$, $\sigma(R_P) = |x_A \sigma_A - x_B \sigma_B| = |0{,}5(10\%) - 0{,}5(20\%)| = |5\% - 10\%| = 5\%$. Origen: Banco de preguntas, tema 5.

1. Las acciones de la empresa X tienen una rentabilidad esperada del 14 % y una desviación típica del 34 %. Se espera que las acciones de la empresa Y tengan una desviación típica del 14,6 % y una rentabilidad del 29 % si la economía está en expansión, del 16 % si la situación es normal y del $-15$ % si entra en recesión, con probabilidades del 20 %, 60 % y 20 %, respectivamente. El coeficiente de correlación entre X e Y es de 0,36. Calcule la rentabilidad esperada y la desviación típica de una cartera compuesta por un 40 % de acciones de X y un 60 % de acciones de Y.

    - ( ) a) Rentabilidad esperada de la cartera = 11,73 %; desviación típica de la cartera = 18,73 %
    - ( ) b) Rentabilidad esperada de la cartera = 16,67 %; desviación típica de la cartera = 18,91 %
    - ( ) c) Ninguna de las otras respuestas propuestas es correcta.
    - (x) d) Rentabilidad esperada de la cartera = 13,04 %; desviación típica de la cartera = 18,64 %

    > Correcta: d. $E(R_Y) = 0{,}2(29\%) + 0{,}6(16\%) + 0{,}2(-15\%) = 12{,}4\%$ y $E(R_P) = 0{,}4(14\%) + 0{,}6(12{,}4\%) = 13{,}04\%$. $\sigma^2(R_P) = 0{,}4^2(34)^2 + 0{,}6^2(14{,}6)^2 + 2(0{,}4)(0{,}6)(0{,}36)(34)(14{,}6) = 184{,}96 + 76{,}74 + 85{,}78 = 347{,}48$, luego $\sigma(R_P) = 18{,}64\%$. Origen: Banco de preguntas, tema 5.

1. Sean dos títulos X e Y. El primero presenta una rentabilidad esperada del 12 % y el segundo del 9 %. La desviación típica de la rentabilidad de X es del 20 % y la de Y del 10 %. Indique cuál de los dos títulos tiene una combinación rentabilidad-riesgo más eficiente.

    - ( ) a) La acción Y, puesto que presenta un menor riesgo.
    - (x) b) Ninguna de las otras respuestas es correcta.
    - ( ) c) La acción X, puesto que el cociente rentabilidad-riesgo es menor.
    - ( ) d) La acción X, puesto que presenta una mayor rentabilidad esperada.

    > Correcta: b. La rentabilidad por unidad de riesgo es $12/20 = 0{,}6$ para X y $9/10 = 0{,}9$ para Y, así que Y es más eficiente, pero no por tener menos riesgo (también rinde menos), sino por su mejor cociente. Ni la c) ni la d) se sostienen y la a) da un motivo insuficiente. Origen: Banco de preguntas, tema 5.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) La frontera eficiente de Markowitz está constituida por todas las carteras que resultan óptimas para un determinado inversor.
    - (x) b) A lo largo de la frontera eficiente no existe una cartera que pueda ser considerada óptima por cualquier inversor.
    - ( ) c) Para determinar las carteras eficientes habrá que tener en cuenta, ineludiblemente, las preferencias de cada inversor.
    - ( ) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: b. Sin activo libre de riesgo, cada inversor elige un punto distinto de la frontera según su aversión al riesgo. La a) es falsa porque para un inversor concreto solo hay una cartera óptima; la c) confunde eficiencia (criterio media-varianza, independiente de preferencias) con optimalidad (que sí depende de ellas). Origen: Banco de preguntas, tema 5.

1. En una cartera formada por Letras del Tesoro (título 1) y una cartera de renta variable (título 2), la proporción del presupuesto que se destina a Letras del Tesoro es $x_1 = -1$. Indique cuál de las siguientes afirmaciones es correcta:

    - (x) a) Se trata de una cartera con endeudamiento: el inversor se endeuda en una cantidad igual a su riqueza inicial y la proporción destinada a la cartera de renta variable es $x_2 = 2$.
    - ( ) b) Se trata de una cartera con endeudamiento: el inversor se endeuda en la mitad de su riqueza inicial y la proporción destinada a la cartera de renta variable es $x_2 = 1$.
    - ( ) c) Se trata de una cartera de préstamo: el inversor pide prestada una cantidad igual a su riqueza inicial y la proporción destinada a la cartera de renta variable es $x_2 = 2$.
    - ( ) d) Todas son incorrectas.

    > Correcta: a. Un peso negativo en el activo libre de riesgo significa tomar prestado; con $x_1 = -1$ se pide el 100 % de la riqueza y, como $x_1 + x_2 = 1$, $x_2 = 2$. Una cartera de préstamo exige $x_1 > 0$. Origen: Banco de preguntas, tema 5.

1. Indique la afirmación correcta, siendo $x_1$ la proporción en el activo libre de riesgo y $x_2$ la proporción en el activo con riesgo:

    - ( ) a) Si $x_1 < 0$ y $x_2 > 1$, nos encontramos ante una cartera de préstamo.
    - ( ) b) Si $x_1 < 0$ y $x_2 < 1$, nos encontramos ante una cartera con endeudamiento.
    - ( ) c) Si $x_1 > 0$ y $x_2 > 0$, nos encontramos ante una cartera con endeudamiento.
    - (x) d) Si $x_1 = 0$ y $x_2 = 1$, todo el presupuesto estará invertido en el activo con riesgo.

    > Correcta: d. Con $x_1 + x_2 = 1$: $x_1 < 0$ y $x_2 > 1$ es endeudamiento (falla a); $x_1 < 0$ con $x_2 < 1$ es imposible (falla b); $x_1, x_2 > 0$ es préstamo (falla c). Origen: Banco de preguntas, tema 5.

1. Determine la afirmación correcta:

    - ( ) a) Una cartera mixta de préstamo en la que el inversor coloca el 50 % de su presupuesto inicial en el activo libre de riesgo y el 50 % restante en la cartera de mercado tiene el mismo riesgo que la cartera de mercado.
    - ( ) b) Una cartera mixta de préstamo en la que el inversor coloca el 50 % de su presupuesto inicial en el activo libre de riesgo y el 50 % restante en la cartera de mercado tiene el mismo riesgo que el activo libre de riesgo.
    - ( ) c) Una cartera mixta de endeudamiento en la que el inversor pide prestada la misma cantidad de dinero que tenía inicialmente para invertirla en la cartera de mercado tiene el mismo riesgo que la cartera de mercado.
    - (x) d) Ninguna es correcta.

    > Correcta: d. En la CML $\sigma(R_P) = x_2 \sigma(R_M)$ y $\beta_P = x_2$. Con $x_2 = 0{,}5$ el riesgo es la mitad del de mercado (fallan a y b); con $x_2 = 2$ es el doble (falla c). Origen: Banco de preguntas, tema 5.

1. Si tenemos una cartera mixta e incrementamos el peso de los títulos arriesgados dentro de dicha cartera, indique cuál de las siguientes afirmaciones es verdadera:

    - ( ) a) Bajará la rentabilidad esperada de la cartera.
    - ( ) b) Aumentará el riesgo de la cartera.
    - ( ) c) Aumentará la rentabilidad esperada de la cartera.
    - (x) d) Las respuestas b) y c) son correctas.

    > Correcta: d. Sobre la CML, $E(R_P) = r_f + x_2[E(R_M) - r_f]$ y $\sigma(R_P) = x_2 \sigma(R_M)$; con prima de mercado positiva, al subir $x_2$ crecen a la vez la rentabilidad esperada y el riesgo. Origen: Banco de preguntas, tema 5.

1. Indique la afirmación falsa:

    - ( ) a) La línea del mercado de capitales (CML) representa la relación entre rentabilidad y riesgo de una cartera mixta eficiente.
    - ( ) b) La rentabilidad esperada del capital propio aumenta como consecuencia de un mayor endeudamiento cuando la estructura económica de la empresa no se altera, siempre que la rentabilidad de los activos sea superior a la rentabilidad esperada de la deuda.
    - (x) c) La rentabilidad esperada de los activos nunca coincide con la rentabilidad esperada del capital propio, pues se trata de conceptos completamente distintos.
    - ( ) d) La línea del mercado de títulos (SML) muestra la combinación rentabilidad esperada-riesgo de mercado que deberían tener los títulos si el mercado estuviera en equilibrio.

    > Correcta: c. Como $r_E = r_A + (D/E)(r_A - r_D)$, en una empresa sin deuda ($D = 0$) se cumple $r_E = r_A$, así que sí pueden coincidir. La b) es la misma expresión con $r_A > r_D$, y la a) y la d) describen correctamente la CML y la SML. Origen: Banco de preguntas, tema 5.

1. ¿Qué representa la beta en la teoría de carteras?

    - ( ) a) El riesgo total de un activo.
    - (x) b) El riesgo sistemático de un activo en relación con el mercado.
    - ( ) c) El riesgo diversificable de un activo.
    - ( ) d) El rendimiento esperado de un activo.

    > Correcta: b. $\beta_i = \operatorname{Cov}(R_i, R_M)/\sigma^2(R_M)$ mide la sensibilidad del título a los movimientos del mercado, es decir, su riesgo sistemático; no recoge el riesgo único. Origen: Banco Wuolah, tema 5.

1. ¿Qué indica un coeficiente beta mayor que 1?

    - ( ) a) Que el activo es menos volátil que el mercado.
    - ( ) b) Que el activo tiene el mismo nivel de riesgo que el mercado.
    - (x) c) Que el activo es más volátil que el mercado.
    - ( ) d) Que el activo no tiene riesgo sistemático.

    > Correcta: c. Con $\beta > 1$ el título amplifica los movimientos del mercado: ante una variación del mercado, su rentabilidad varía en más de una vez esa variación, de modo que su riesgo sistemático supera al de $M$ ($\beta_M = 1$). Origen: Banco Wuolah, tema 5.

1. ¿Qué indica una beta igual a 0?

    - ( ) a) Que el activo tiene el mismo riesgo que el mercado.
    - (x) b) Que el activo no tiene riesgo sistemático.
    - ( ) c) Que el activo genera un rendimiento superior al mercado.
    - ( ) d) Que el activo es menos volátil que el mercado.

    > Correcta: b. Con $\beta = 0$ la rentabilidad no covaría con la del mercado, así que no tiene riesgo sistemático y, según el CAPM, su rentabilidad de equilibrio es $r_f$. Puede tener riesgo único, que no se remunera. Origen: Banco Wuolah, tema 5.

1. ¿Qué es la prima de mercado en el modelo CAPM?

    - ( ) a) La rentabilidad de un activo sin riesgo.
    - (x) b) La diferencia entre la rentabilidad del mercado y la tasa libre de riesgo.
    - ( ) c) La rentabilidad de un activo menos volátil que el mercado.
    - ( ) d) La tasa de descuento aplicada a los proyectos de inversión.

    > Correcta: b. La prima por riesgo del mercado es $\text{PRM} = E(R_M) - r_f$, la compensación adicional que exigen los inversores por soportar el riesgo de la cartera de mercado. Origen: Banco Wuolah, tema 5.

1. Según el CAPM, ¿qué determina la rentabilidad esperada de un activo?

    - ( ) a) La rentabilidad libre de riesgo y el riesgo diversificable.
    - (x) b) La prima de mercado y la beta del activo.
    - ( ) c) La variabilidad de los flujos de caja del activo.
    - ( ) d) El rendimiento contable histórico del activo.

    > Correcta: b. Según la SML, $r_i = r_f + \beta_i [E(R_M) - r_f]$: además de $r_f$, lo que distingue la rentabilidad de cada activo es su beta multiplicada por la prima de mercado. El riesgo diversificable no se remunera (falla a). Origen: Banco Wuolah, tema 5.

1. ¿Qué tipo de riesgo NO afecta a la rentabilidad esperada según el CAPM?

    - ( ) a) Riesgo sistemático.
    - ( ) b) Riesgo de mercado.
    - (x) c) Riesgo diversificable.
    - ( ) d) Riesgo de tipo de interés.

    > Correcta: c. El inversor puede eliminar el riesgo único diversificando sin coste, por lo que el mercado no lo remunera; solo se paga prima por el riesgo sistemático, medido por la beta. Origen: Banco Wuolah, tema 5.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) El modelo CAPM establece la combinación lineal entre rentabilidad esperada y riesgo de mercado que deberían tener los títulos cuando sus precios de mercado están sobrevalorados.
    - ( ) b) El modelo CAPM establece la combinación lineal entre rentabilidad esperada y riesgo de mercado que deberían tener los títulos cuando sus precios de mercado no están en equilibrio.
    - (x) c) El modelo CAPM establece la combinación lineal entre rentabilidad esperada y riesgo de mercado que deberían tener los títulos cuando sus precios de mercado no están sobrevalorados ni infravalorados.
    - ( ) d) El modelo CAPM establece la combinación lineal entre rentabilidad esperada y riesgo total de las carteras eficientes mixtas.

    > Correcta: c. La SML recoge la relación de equilibrio, es decir, cuando los títulos están correctamente valorados. La d) describe la CML, que relaciona rentabilidad con riesgo total ($\sigma$) solo para carteras eficientes. Origen: Banco de preguntas, tema 5.

1. El modelo de equilibrio de activos financieros hace referencia a:

    - (x) a) Un mercado competitivo en el que no existe exceso de oferta ni de demanda de títulos.
    - ( ) b) Un mercado competitivo en el que los títulos sobrevalorados ofrecen más rentabilidad que los títulos infravalorados.
    - ( ) c) Que, si se gestiona una cartera con endeudamiento, la rentabilidad esperada de la misma es igual a la rentabilidad de la cartera de mercado.
    - ( ) d) Las respuestas b) y c) son correctas.

    > Correcta: a. En equilibrio la oferta y la demanda de cada título se igualan y todos se sitúan sobre la SML. Los sobrevalorados rinden menos de lo exigido (falla b) y una cartera con endeudamiento ($x_2 > 1$) rinde más que $M$ (falla c). Origen: Banco de preguntas, tema 5.

1. Indique cuál de las siguientes afirmaciones respecto a la línea del mercado de títulos (SML) es correcta:

    - ( ) a) Todos los títulos situados en la línea son eficientes.
    - ( ) b) Los títulos con mayor volatilidad son los más remunerados.
    - (x) c) Los títulos con un mayor riesgo sistemático son los más remunerados.
    - ( ) d) No es posible encontrar títulos con betas negativas.

    > Correcta: c. La SML, $r_i = r_f + \beta_i [E(R_M) - r_f]$, remunera solo la beta. Sobre ella están todos los títulos en equilibrio, eficientes o no (solo las carteras de la CML son eficientes), la volatilidad total no se remunera y una beta negativa es posible. Origen: Banco de preguntas, tema 5.

1. Indique la respuesta correcta:

    - (x) a) Si la beta de un título es 3 y la rentabilidad libre de riesgo es cero, su rentabilidad esperada será 3 veces la rentabilidad esperada del mercado.
    - ( ) b) Si la beta de un título es 3, su rentabilidad esperada será 3 veces la rentabilidad esperada del mercado.
    - ( ) c) Si la beta de un título es 3 y se espera un incremento de la rentabilidad del mercado, la rentabilidad esperada del título experimentará una disminución de tres veces el cambio en la rentabilidad del mercado.
    - ( ) d) Las respuestas b) y c) son correctas.

    > Correcta: a. Con $r_f = 0$, $r_i = 0 + 3[E(R_M) - 0] = 3E(R_M)$. Si $r_f > 0$, $r_i = r_f + 3[E(R_M) - r_f] \neq 3E(R_M)$ (falla b), y con beta positiva el título se mueve en el mismo sentido que el mercado (falla c). Origen: Banco de preguntas, tema 5.

1. Un activo financiero con una beta esperada de 0,5 ofrece una rentabilidad que se sitúa en la línea del mercado de títulos (SML). Indique la afirmación correcta:

    - ( ) a) La rentabilidad esperada de este activo financiero será equivalente a la de una cartera mixta con endeudamiento a la tasa libre de riesgo del 50 % del presupuesto y una inversión del 150 % en la cartera de mercado.
    - (x) b) La prima por riesgo esperada de este activo financiero será la mitad de la prima por riesgo esperada del mercado.
    - ( ) c) La rentabilidad esperada de este activo financiero será la mitad de la rentabilidad esperada del mercado.
    - ( ) d) Ninguna es correcta.

    > Correcta: b. $r_i - r_f = 0{,}5[E(R_M) - r_f]$: la prima es la mitad de la de mercado. La rentabilidad total no es la mitad porque incluye $r_f$ (falla c), y la cartera de a) tiene $\beta = 1{,}5$; la equivalente sería la de préstamo con $x_1 = x_2 = 0{,}5$. Origen: Banco de preguntas, tema 5.

1. Indique cuál de las siguientes afirmaciones es falsa:

    - ( ) a) La diferencia entre la rentabilidad del mercado y el tipo de interés del activo libre de riesgo se conoce como prima por riesgo del mercado.
    - ( ) b) Las carteras de acciones ordinarias que ofrecen la rentabilidad esperada más alta para una desviación típica dada se conocen como conjunto de carteras eficientes.
    - ( ) c) La prima por riesgo esperada de una inversión con beta de 0,5 es la mitad de la prima por riesgo esperada del mercado.
    - (x) d) La rentabilidad exigida a un determinado proyecto de inversión con una beta identificada es independiente de la prima por riesgo del mercado.

    > Correcta: d. Por el CAPM, $r = r_f + \beta[E(R_M) - r_f]$ depende directamente de la prima de mercado. Las otras tres son definiciones correctas (PRM, frontera eficiente y prima proporcional a la beta). Origen: Banco de preguntas, tema 5.

1. De acuerdo con el modelo de equilibrio de activos financieros (CAPM), si en el mercado una acción ofrece una rentabilidad que está por encima de la SML, esta acción se encuentra:

    - (x) a) Infravalorada.
    - ( ) b) Sobrevalorada.
    - ( ) c) Libre de riesgo.
    - ( ) d) Fuera de la cartera de mercado.

    > Correcta: a. Por encima de la SML ofrece más rentabilidad de la que exige su beta; su precio actual es bajo (infravalorada) y la compra hará subir el precio hasta volver a la SML. Origen: Banco de preguntas, tema 5.

1. Las acciones de la empresa A tienen una beta de 0,7 y ofrecen en el mercado una rentabilidad del 9,90 %. Las acciones de la empresa B tienen una beta de 1,5 y ofrecen una rentabilidad del 15,50 %. Si la tasa libre de riesgo es del 5 % y la prima de riesgo de mercado es del 7 %, indique la respuesta correcta:

    - (x) a) Las acciones de A y B están correctamente valoradas en el mercado.
    - ( ) b) Las acciones de A se encuentran infravaloradas en el mercado, mientras que las de B están sobrevaloradas. Para que ambas estuvieran correctamente valoradas, la tasa libre de riesgo debería ser del 2,875 %.
    - ( ) c) Las acciones de A se encuentran sobrevaloradas en el mercado, mientras que las de B están infravaloradas. Para que ambas estuvieran correctamente valoradas, la prima de riesgo de mercado debería ser del 8,75 %.
    - ( ) d) Ninguna es correcta.

    > Correcta: a. Por la SML: $r_A = 5\% + 0{,}7(7\%) = 9{,}90\%$ y $r_B = 5\% + 1{,}5(7\%) = 15{,}50\%$, que coinciden con lo que ofrecen; ambas están sobre la SML. Origen: Banco de preguntas, tema 5.

1. La rentabilidad del activo libre de riesgo es del 1,5 % y la rentabilidad esperada del mercado del 10 %. La beta del título A, que se encuentra en equilibrio, es un 20 % superior a la beta del mercado. La rentabilidad esperada del título A es:

    - ( ) a) 3,2 %
    - ( ) b) 10,2 %
    - ( ) c) 12 %
    - (x) d) 11,7 %

    > Correcta: d. $\beta_A = 1{,}2 \cdot \beta_M = 1{,}2$ y $r_A = 1{,}5\% + 1{,}2(10\% - 1{,}5\%) = 1{,}5\% + 10{,}2\% = 11{,}7\%$. Origen: Banco de preguntas, tema 5.

1. De acuerdo con el modelo CAPM, si la rentabilidad libre de riesgo es del 2 %, la beta de los capitales propios es de 1,5 y la prima por riesgo del mercado se estima en un 5 %, la rentabilidad exigida a los capitales propios es:

    - ( ) a) 6,5 %
    - (x) b) 9,5 %
    - ( ) c) 7 %
    - ( ) d) Ninguna es correcta.

    > Correcta: b. $r_E = r_f + \beta_E \cdot \text{PRM} = 2\% + 1{,}5(5\%) = 2\% + 7{,}5\% = 9{,}5\%$. Origen: Banco de preguntas, tema 5.

1. Un inversor adquiere una acción cuya desviación típica es del 20,50 % y cuya covarianza con el mercado es de 0,05. La rentabilidad esperada del activo sin riesgo es del 3,5 %, la rentabilidad esperada del mercado del 12 % y su desviación típica del 20,20 %. ¿Cuál sería la rentabilidad esperada de la acción?

    - ( ) a) 5,60 %
    - ( ) b) 37,84 %
    - (x) c) 13,92 %
    - ( ) d) 10,42 %

    > Correcta: c. $\beta = 0{,}05/0{,}202^2 = 0{,}05/0{,}040804 = 1{,}2254$ y $r = 3{,}5\% + 1{,}2254(12\% - 3{,}5\%) = 3{,}5\% + 10{,}42\% = 13{,}92\%$. La d) recoge solo la prima del título, sin sumar $r_f$. Origen: Banco de preguntas, tema 5.

1. Un inversor ha configurado una cartera formada por 10.000 € en Letras del Tesoro, 20.000 € en el índice de mercado y 15.000 € en obligaciones empresariales con una beta de 0,2. Con la información disponible, la beta aproximada de esta cartera es:

    - ( ) a) 0,445
    - ( ) b) 0
    - (x) c) 0,511
    - ( ) d) 0,067

    > Correcta: c. Sobre un total de 45.000 €, $\beta_P = (10/45)(0) + (20/45)(1) + (15/45)(0{,}2) = 0 + 0{,}4444 + 0{,}0667 = 0{,}511$. Origen: Banco de preguntas, tema 5.

1. Las acciones de la empresa X tienen una rentabilidad esperada del 20 %, una desviación típica del 40 % y un coeficiente de correlación con la cartera de mercado de 0,3. Las acciones de la empresa Y tienen una rentabilidad esperada del 9 %, una desviación típica del 16,58 % y una correlación con la cartera de mercado de 0,6. La desviación típica de la cartera de mercado es del 20 %. Un inversor con una cartera bien diversificada desea añadir una de estas dos acciones. Si es adverso al riesgo y se cumplen los supuestos del CAPM, indique cuál elegiría y por qué:

    - ( ) a) Preferiría las acciones de la empresa Y porque tienen una desviación típica más baja.
    - ( ) b) Preferiría las acciones de la empresa X porque tienen un coeficiente de correlación con la cartera de mercado más bajo.
    - ( ) c) Preferiría las acciones de la empresa X porque tienen una beta de 0,6, que es más baja que la beta de las acciones Y.
    - (x) d) Ninguna de las otras respuestas es correcta.

    > Correcta: d. $\beta_X = \rho_{XM}\sigma_X/\sigma_M = 0{,}3(40)/20 = 0{,}60$ y $\beta_Y = 0{,}6(16{,}58)/20 = 0{,}497$, así que la beta de X no es menor que la de Y (falla c). En una cartera diversificada lo relevante es la beta, no la desviación típica (falla a) ni la correlación aislada (falla b). Origen: Banco de preguntas, tema 5.

1. Determine cuál de las siguientes afirmaciones es verdadera:

    - (x) a) El coste de oportunidad del capital es la rentabilidad anual mínima exigida a las nuevas inversiones de la empresa.
    - ( ) b) El coste de oportunidad del capital será el mismo para todas las inversiones que realice la empresa en el futuro.
    - ( ) c) El coste de oportunidad del capital es la rentabilidad requerida a los títulos emitidos por una empresa.
    - ( ) d) Ninguna es correcta.

    > Correcta: a. Es la rentabilidad que se deja de obtener en inversiones de riesgo equivalente en el mercado y, por tanto, la mínima que debe ofrecer un proyecto. Depende del riesgo de cada proyecto (falla b), y la rentabilidad exigida a los títulos de la empresa solo sirve para proyectos de riesgo medio (falla c). Origen: Banco de preguntas, tema 5.

1. ¿Qué representa la beta de un activo?

    - ( ) a) El rendimiento esperado del activo.
    - (x) b) El riesgo sistemático del activo en relación con el mercado.
    - ( ) c) La volatilidad total del activo.
    - ( ) d) El flujo de caja descontado del activo.

    > Correcta: b. $\beta_i = \sigma_{iM}/\sigma_M^2$ mide la sensibilidad de la rentabilidad del activo a los movimientos del mercado, es decir, su riesgo sistemático (no diversificable). La volatilidad total es $\sigma_i$, que incluye además el riesgo específico. Origen: Banco Wuolah, Tema 6.

1. ¿Qué implica una beta mayor que 1 en un proyecto?

    - ( ) a) El proyecto es menos arriesgado que el mercado.
    - ( ) b) El proyecto tiene el mismo nivel de riesgo que el mercado.
    - (x) c) El proyecto es más arriesgado que el mercado.
    - ( ) d) El proyecto no está correlacionado con el mercado.

    > Correcta: c. Con $\beta > 1$ el proyecto amplifica los movimientos del mercado ($\beta_M = 1$), soporta más riesgo sistemático y, por la SML, exige una rentabilidad $r_f + \beta(r_M - r_f)$ superior a la del mercado. Una correlación nula daría $\beta = 0$. Origen: Banco Wuolah, Tema 6.

1. Si llamamos $x_1$ a la proporción del presupuesto invertida en el activo libre de riesgo y $x_2$ a la proporción destinada a activos con riesgo, determine cuál de las siguientes afirmaciones es correcta:

    - (x) a) Si $0 < x_1 < 1$ y $0 < x_2 < 1$, nos encontramos ante una cartera mixta de inversión en Letras del Tesoro y cartera de acciones.
    - ( ) b) Si $x_1 > 1$ y $0 < x_2 < 1$, nos encontramos ante una cartera mixta con préstamo.
    - ( ) c) Si $x_1 < 0$ y $0 < x_2 < 1$, nos encontramos ante una cartera mixta con endeudamiento.
    - ( ) d) Si $x_1 = 1$ y $x_2 = 0$, todo el presupuesto estará invertido en el activo con riesgo.

    > Correcta: a. Como $x_1 + x_2 = 1$, las combinaciones de b) y c) son imposibles: $x_1 > 1$ obliga a $x_2 < 0$ y $x_1 < 0$ obliga a $x_2 > 1$. En d) todo el presupuesto está en el activo sin riesgo, no en el arriesgado. Origen: Examen Extraordinario 2020.

1. Cuando un inversor invierte en una cartera $P$ con endeudamiento, compuesta por una cartera de títulos con riesgo $S$ y el activo libre de riesgo, podemos afirmar que:

    - ( ) a) Su rentabilidad y su riesgo son iguales a la rentabilidad y el riesgo de la cartera $S$.
    - (x) b) La cantidad invertida en la cartera de títulos con riesgo $S$ es mayor que el presupuesto del que inicialmente disponía el inversor.
    - ( ) c) Su rentabilidad es superior y su riesgo es inferior a la rentabilidad y el riesgo de la cartera $S$, respectivamente.
    - ( ) d) Su rentabilidad y su riesgo son inferiores a la rentabilidad y el riesgo de la cartera $S$.

    > Correcta: b. Endeudarse al tipo sin riesgo supone $x_1 < 0$ y $x_2 > 1$: se invierte en $S$ más que la riqueza inicial. Por ello $E(R_P) > E(R_S)$ y $\sigma_P = x_2\,\sigma_S > \sigma_S$, lo que descarta a), c) y d). Origen: Examen Ordinario 2023.

1. Señale en cuál de los siguientes casos la desviación típica de la rentabilidad de una cartera es exactamente igual a la media aritmética de las desviaciones típicas de las rentabilidades de los títulos que la componen:

    - (x) a) Inversión del 50 % en acciones de Repsol y del 50 % en acciones de Cepsa, estando perfecta y positivamente correlacionadas las rentabilidades de dichos títulos.
    - ( ) b) Inversión del 50 % en acciones de Repsol y del 50 % en acciones de Cepsa, con un coeficiente de correlación de 0,5 entre ambas acciones.
    - ( ) c) Inversión del 50 % en acciones de Repsol y del 50 % en acciones de Cepsa, estando perfecta y negativamente correlacionadas las rentabilidades de dichos títulos.
    - ( ) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: a. Solo con $\rho = +1$ la desviación típica es lineal en los pesos: $\sigma_P = 0{,}5\,\sigma_1 + 0{,}5\,\sigma_2$. Con $\rho = 0{,}5$ queda por debajo de esa media y con $\rho = -1$ vale $|0{,}5\,\sigma_1 - 0{,}5\,\sigma_2|$. Origen: Examen 2025.

1. Indique cuál de las siguientes afirmaciones es falsa:

    - ( ) a) El riesgo de una cartera de activos financieros depende del riesgo de cada activo de la cartera.
    - ( ) b) El riesgo de una cartera de activos financieros depende de la proporción invertida en cada activo.
    - ( ) c) El riesgo de una cartera de activos financieros depende de la correlación entre las rentabilidades de los activos de la cartera.
    - (x) d) El riesgo de una cartera de activos financieros depende de las rentabilidades de los activos de la cartera.

    > Correcta: d. La varianza de la cartera, $\sigma_P^2 = \sum_i x_i^2 \sigma_i^2 + \sum_{i \neq j} x_i x_j \rho_{ij} \sigma_i \sigma_j$, depende de los riesgos individuales, de los pesos y de las correlaciones, pero no del nivel de las rentabilidades esperadas. Origen: Examen Extraordinario 2023.

1. Sean dos títulos, T1 y T2, cuya covarianza es igual a 1.500. Se sabe además que la varianza de T1 es igual a 2.500 y la de T2 es igual a 1.200. Con la información disponible, indique cuál de las siguientes opciones respecto al coeficiente de correlación es correcta:

    - (x) a) Su valor es igual al 86,60 %.
    - ( ) b) Su valor es igual al 0,05 %.
    - ( ) c) La relación entre ambos títulos es perfecta y positiva.
    - ( ) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: a. $\rho_{12} = \dfrac{\operatorname{Cov}(R_1, R_2)}{\sigma_1 \sigma_2} = \dfrac{1.500}{\sqrt{2.500}\cdot\sqrt{1.200}} = \dfrac{1.500}{50 \cdot 34{,}641} = 0{,}8660 = 86{,}60\%$, positiva pero no perfecta. Origen: Examen Extraordinario 2023.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) El riesgo está relacionado esencialmente con la posibilidad de pérdida de rentabilidad en una inversión.
    - ( ) b) El riesgo de una cartera bien diversificada depende básicamente del riesgo único de los títulos incluidos en la cartera.
    - ( ) c) Podemos reducir el riesgo de una cartera bien diversificada introduciendo títulos positivamente correlacionados con los títulos de la cartera.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d. El riesgo se mide por la variabilidad de la rentabilidad en torno a su media (en ambos sentidos), no solo por la posibilidad de pérdida. En una cartera bien diversificada el riesgo único ya se ha eliminado y solo queda el sistemático, que no se reduce añadiendo títulos correlacionados positivamente con ella. Origen: Examen Extraordinario 2025.

1. Una cartera óptima es aquella que:

    - ( ) a) Para un determinado nivel de riesgo, no es posible encontrar otra con mayor rentabilidad.
    - ( ) b) Para un determinado nivel de rentabilidad, no es posible encontrar otra con menor riesgo.
    - ( ) c) Combina correctamente instrumentos de renta fija y renta variable.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d. a) y b) definen una cartera eficiente (un punto de la frontera eficiente). La cartera óptima es la que elige cada inversor sobre esa frontera según su aversión al riesgo, en la tangencia con sus curvas de indiferencia. Origen: Examen 2025.

1. El Sr. X invierte 20.000 € en Letras del Tesoro y 10.000 € en el índice de mercado. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) La beta de esta cartera es igual a 1, dado que las Letras del Tesoro tienen un riesgo que se considera nulo.
    - ( ) b) La beta de esta cartera es, aproximadamente, igual a 0,667.
    - ( ) c) La beta de esta cartera es igual a 0, dado que hay un porcentaje de inversión en Letras del Tesoro.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d. Con $\beta_{\text{LT}} = 0$ y $\beta_M = 1$, $\beta_P = \frac{20.000}{30.000}\cdot 0 + \frac{10.000}{30.000}\cdot 1 = 1/3 \approx 0{,}333$. El 0,667 de la b) es el peso de las Letras, no la beta. Origen: Examen 2025.

1. Indique cuál de las siguientes expresiones determina la rentabilidad que se le podría exigir al título X, que se encuentra en equilibrio:

    - ( ) a) $R_X = R_f + \dfrac{\operatorname{Cov}(R_X, R_M)}{\operatorname{Var}(R_f)}\,(R_M - R_f)$
    - ( ) b) $R_X = R_f + \beta_X\,(R_f - R_M)$
    - (x) c) $R_X = R_f + \dfrac{\operatorname{Cov}(R_X, R_M)}{\operatorname{Var}(R_M)}\,(R_M - R_f)$
    - ( ) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: c. Es la SML del CAPM, $R_X = R_f + \beta_X (R_M - R_f)$, con $\beta_X = \operatorname{Cov}(R_X, R_M)/\sigma^2(R_M)$. La a) divide por la varianza del activo sin riesgo (que es nula) y la b) invierte el signo de la prima de mercado. Origen: Examen Extraordinario 2020.

<!-- Ampliación · Tema 6 · Presupuesto de capital y riesgo -->

1. Una empresa va a realizar un nuevo proyecto. El coste de capital de la empresa será una buena tasa de descuento para el proyecto si:

    - ( ) a) El nuevo proyecto tiene un riesgo menor que el de los activos actuales de la empresa.
    - (x) b) El nuevo proyecto tiene un riesgo similar al de los activos actuales de la empresa.
    - ( ) c) El nuevo proyecto tiene un riesgo superior al de los activos actuales de la empresa.
    - ( ) d) En todos los casos enunciados.

    > Correcta: b. El coste de capital de la empresa ($r_A$) es la rentabilidad exigida a sus activos actuales, de modo que solo es la tasa adecuada para proyectos con su mismo riesgo económico (misma beta). Un proyecto con más riesgo quedaría sobrevalorado y uno con menos, infravalorado. Origen: Banco de preguntas, tema 6.

1. Si la estructura de capital no se altera, podemos afirmar que:

    - ( ) a) La rentabilidad exigida a la deuda se incrementará, ya que aumenta el riesgo que soportan los acreedores.
    - ( ) b) La rentabilidad exigida por los accionistas se incrementará, ya que aumenta el riesgo que soportan los accionistas.
    - ( ) c) La rentabilidad del activo se incrementará, ya que aumenta el riesgo que soportan tanto los accionistas como los acreedores.
    - (x) d) Ninguna de las anteriores es correcta.

    > Correcta: d. Si no cambia la proporción $D/E$ (ni los activos), no varía el riesgo financiero que soportan accionistas y acreedores, luego $r_D$, $r_E$ y $r_A = r_D\frac{D}{V} + r_E\frac{E}{V}$ permanecen constantes. Origen: Banco de preguntas, tema 6.

1. Indique cuál de las siguientes afirmaciones es correcta si se produce un incremento del coeficiente de endeudamiento, manteniéndose inalterado el activo:

    - ( ) a) La rentabilidad esperada de la deuda disminuiría (aunque para niveles moderados de endeudamiento podría considerarse que se mantiene constante), ya que disminuiría el riesgo asociado a la deuda.
    - ( ) b) La rentabilidad esperada del capital propio disminuiría, ya que disminuiría el riesgo asociado a los fondos propios.
    - ( ) c) La rentabilidad esperada de los activos aumentaría, ya que aumentaría el riesgo asociado a los mismos.
    - (x) d) Las restantes opciones de respuesta son falsas.

    > Correcta: d. Con los activos inalterados, $\beta_A$ y $r_A$ no cambian (falla c). Más deuda aumenta el riesgo de los acreedores, de modo que $r_D$ se mantiene o sube, nunca baja (falla a), y $r_E = r_A + \frac{D}{E}(r_A - r_D)$ aumenta (falla b). Origen: Banco de preguntas, tema 6.

1. Si la estructura económica de la empresa no se altera, podemos afirmar que:

    - ( ) a) La rentabilidad exigida al capital propio aumenta como consecuencia de un descenso del apalancamiento financiero.
    - ( ) b) La rentabilidad del activo aumenta como consecuencia de un descenso del apalancamiento financiero.
    - ( ) c) La rentabilidad del activo disminuye como consecuencia de un descenso del apalancamiento financiero.
    - (x) d) La rentabilidad del activo puede coincidir con la rentabilidad exigida al capital propio.

    > Correcta: d. Con los activos dados, $r_A$ no depende de la financiación (fallan b y c) y $r_E = r_A + \frac{D}{E}(r_A - r_D)$ baja al reducir la deuda (falla a). Si la empresa no tiene deuda ($D = 0$), $r_E = r_A$. Origen: Banco de preguntas, tema 6.

1. ¿Cómo se calcula la beta de una empresa apalancada?

    - ( ) a) Multiplicando la beta de los activos por el ratio deuda/capital propio.
    - (x) b) Ajustando la beta de los activos para considerar el apalancamiento financiero.
    - ( ) c) Dividiendo los beneficios contables entre el apalancamiento operativo.
    - ( ) d) Sumando la beta del mercado y el riesgo específico de la empresa.

    > Correcta: b. Se reapalanca la beta de los activos según la estructura de capital: $\beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D)$, que con $\beta_D = 0$ queda $\beta_E = \beta_A(1 + D/E)$. La a) olvida sumar la propia $\beta_A$. Origen: Banco Wuolah, Tema 6.

1. ¿Qué tasas de descuento se aplican cuando no se puede calcular directamente la beta del proyecto?

    - ( ) a) Tasas fijas basadas en el rendimiento contable.
    - (x) b) Tasas de proyectos o empresas comparables de riesgo similar.
    - ( ) c) Tasas de descuento nominales.
    - ( ) d) Únicamente la tasa libre de riesgo.

    > Correcta: b. Se estima el coste de capital a partir de comparables puros (empresas o sectores con el mismo riesgo económico), desapalancando su beta y reapalancándola a nuestra estructura. Los riesgos específicos no se añaden a la tasa, sino que se recogen en los flujos esperados. Origen: Banco Wuolah, Tema 6.

1. ¿Qué son los flujos equivalentes ciertos?

    - (x) a) Flujos ajustados por riesgo que se tratan como si fueran seguros.
    - ( ) b) Flujos de caja no descontados.
    - ( ) c) Flujos ajustados únicamente por inflación.
    - ( ) d) Los flujos de caja esperados del proyecto descontados al tipo libre de riesgo.

    > Correcta: a. El equivalente cierto $EC_t = \alpha_t\, E(C_t)$, con $\alpha_t = \left[\frac{1+r_f}{1+r}\right]^t$, es el flujo seguro que el inversor valora igual que el flujo arriesgado; por eso se descuenta a $r_f$. Origen: Banco Wuolah, Tema 6.

1. ¿Qué sucede si se usa una tasa de descuento incorrecta en la valoración de un proyecto?

    - (x) a) El VAN puede sobreestimarse o infraestimarse.
    - ( ) b) Los flujos de caja del proyecto cambian.
    - ( ) c) La inversión inicial aumenta automáticamente.
    - ( ) d) El proyecto se vuelve más viable.

    > Correcta: a. Si la tasa no refleja el riesgo sistemático del proyecto, el VA de sus flujos queda inflado (tasa demasiado baja) o reducido (tasa demasiado alta), lo que puede llevar a aceptar proyectos malos o rechazar proyectos buenos. Origen: Banco Wuolah, Tema 6.

1. ¿Qué ocurre si una empresa usa una tasa de descuento más alta de lo debido?

    - ( ) a) Los proyectos serán más fácilmente aceptados.
    - (x) b) El VAN de los proyectos será menor que el real.
    - ( ) c) La rentabilidad de los proyectos aumenta.
    - ( ) d) El coste de capital se reduce.

    > Correcta: b. Una tasa mayor reduce el valor actual de los flujos futuros y, por tanto, infravalora el VAN, con riesgo de rechazar proyectos con $VAN > 0$. Origen: Banco Wuolah, Tema 6.

1. Una empresa pretende abordar un nuevo proyecto de inversión cuyo riesgo es muy diferente del de los activos existentes en la empresa, siendo muy inferior al que soportan los proyectos actuales. Indique cuál de las siguientes afirmaciones es falsa:

    - ( ) a) La empresa deberá ajustar las previsiones de flujos de caja para ponderar los posibles resultados favorables o desfavorables que se puedan presentar.
    - ( ) b) La empresa deberá ajustar la tasa de descuento si el nuevo proyecto tiene un riesgo de mercado diferente al riesgo de mercado medio de la empresa.
    - (x) c) La empresa deberá ajustar la tasa de descuento si el nuevo proyecto tiene un riesgo propio diferente al riesgo medio de la empresa.
    - ( ) d) La empresa deberá evaluar cómo afectan al proyecto nuevo los principales riesgos de la economía en su conjunto para analizar su riesgo de mercado.

    > Correcta: c. Según el CAPM, la tasa de descuento solo depende del riesgo sistemático ($\beta$); el riesgo propio es diversificable y se recoge corrigiendo los flujos esperados en el numerador (lo que dice la a), no inflando la tasa. Banco de preguntas, tema 8, pregunta 505.

1. Si el coste de oportunidad del capital ($r_A$) permanece constante cuando la empresa emite sucesivamente deuda, y la rentabilidad esperada del capital propio ($r_E$) cambia, entonces:

    - (x) a) Esto se debe a que $r_A$ refleja únicamente el riesgo económico de los proyectos, y a que una proporción cada vez menor de acciones debe absorber el riesgo financiero generado por el aumento de la deuda.
    - ( ) b) Esto se debe a que las empresas financiadas exclusivamente con fondos propios absorben el mayor grado posible de riesgo económico del proyecto que refleja $r_A$.
    - ( ) c) Esto se debe a que una mayor deuda siempre influye en la política de inversión de la empresa, alterando $r_A$ y la rentabilidad esperada del accionista.
    - ( ) d) Esto se debe a que $r_A$ es superior a la rentabilidad esperada de la deuda y a que una mayor proporción de acciones debe absorber un mayor riesgo económico generado por el aumento de la deuda.

    > Correcta: a. Por MM-II, $r_E = r_A + \frac{D}{E}(r_A - r_D)$: $r_A$ depende solo de los activos reales (riesgo económico), y al crecer $D/E$ el riesgo financiero recae sobre una proporción menor de capital propio, por lo que $r_E$ sube. La d) confunde riesgo económico con riesgo financiero y la c) contradice la separación entre inversión y financiación. Banco de preguntas, tema 8, pregunta 147.

1. Indique cuál de las siguientes afirmaciones es falsa:

    - ( ) a) La línea del mercado de títulos (SML) muestra la combinación rentabilidad esperada-riesgo de mercado que deberían tener los títulos si el mercado estuviera en equilibrio.
    - ( ) b) La línea del mercado de capitales (CML) representa la relación entre rentabilidad y riesgo de una cartera mixta eficiente.
    - (x) c) La rentabilidad esperada de los activos nunca coincide con la rentabilidad esperada del capital propio, pues se trata de conceptos completamente distintos.
    - ( ) d) La rentabilidad esperada del capital propio aumenta como consecuencia de un mayor endeudamiento en el caso en que la estructura económica de la empresa no se altere, asumiendo que la rentabilidad del activo es superior a la rentabilidad esperada de la deuda.

    > Correcta: c. Si la empresa no tiene deuda ($D = 0$), $r_A = r_D\frac{D}{V} + r_E\frac{E}{V} = r_E$, así que sí pueden coincidir. La d) es MM-II con $r_A > r_D$, y a) y b) describen correctamente la SML y la CML. Banco de preguntas, tema 8, pregunta 513.

1. Una empresa, cuyo coste de oportunidad del capital es $r = 10\%$, se plantea realizar un nuevo proyecto de inversión que ofrece una rentabilidad del 8 % y tiene una beta de 0,5. Si los supuestos del CAPM son correctos, la tasa libre de riesgo es del 5 % y la prima por riesgo del mercado es del 5 %, indique la decisión que debería tomar la empresa:

    - (x) a) Debería aceptar el nuevo proyecto de inversión porque su rentabilidad esperada es mayor que la rentabilidad exigida para ese nivel de riesgo.
    - ( ) b) Debería rechazar el nuevo proyecto de inversión porque su rentabilidad esperada es inferior al coste de oportunidad del capital de la empresa.
    - ( ) c) Debería rechazar el proyecto porque no ofrece una compensación adecuada a su nivel de riesgo.
    - ( ) d) Ninguna es correcta.

    > Correcta: a. La tasa de descuento depende del riesgo del proyecto, no del de la empresa: $r_{\text{proy}} = 5\% + 0{,}5 \cdot 5\% = 7{,}5\% < 8\%$. El 10 % de la empresa no sirve porque el proyecto tiene una beta distinta. Origen: Examen Extraordinario 2020.

1. Si una empresa presenta riesgo económico y financiero, indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) $\beta_A > \beta_E$.
    - ( ) b) $\beta_A = \beta_E$.
    - ( ) c) $r_A < CMPC$ (después de impuestos).
    - (x) d) Ninguna de las respuestas es correcta.

    > Correcta: d. Con deuda, $\beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D) > \beta_A$, lo que descarta a) y b). Además, por el ahorro fiscal de los intereses, $CMPC^{\ast} = r_D(1 - t_c)\frac{D}{V} + r_E\frac{E}{V} < r_A$, de modo que c) también es falsa. Origen: Examen Extraordinario 2024.

<!-- Ampliación · Tema 7 · Política de endeudamiento: MM, posición tradicional, impuestos e insolvencia -->

1. ¿Qué relación existe entre el apalancamiento financiero y el riesgo?

    - ( ) a) Aumentar la deuda reduce el riesgo financiero.
    - (x) b) Aumentar la deuda incrementa el riesgo financiero que soportan los accionistas.
    - ( ) c) El apalancamiento financiero no afecta al riesgo.
    - ( ) d) El apalancamiento siempre disminuye el coste del capital propio.

    > Correcta: b. Con el mismo riesgo económico, más deuda concentra ese riesgo en menos capital propio: $\beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D)$ y $r_E$ suben (Proposición II de MM). Origen: Banco Wuolah, Tema 6.

1. ¿Qué relación tiene la estructura de capital con el coste de capital de una empresa?

    - ( ) a) El apalancamiento siempre disminuye el coste de capital.
    - (x) b) Aumentar la deuda puede reducir el coste medio ponderado hasta cierto punto.
    - ( ) c) El coste de capital permanece constante independientemente de la estructura de capital.
    - ( ) d) Incrementar la deuda siempre aumenta el coste medio ponderado.

    > Correcta: b. Con impuestos, el ahorro fiscal de los intereses reduce el $CMPC^{\ast}$ al endeudarse, pero a partir de cierto nivel los costes de insolvencia financiera lo compensan (teoría del equilibrio o *trade-off*, y también la posición tradicional). La c) solo vale en MM sin impuestos, que no es la situación general. Origen: Banco Wuolah, Tema 6.

1. La Proposición I de Modigliani y Miller establece que:

    - ( ) a) El valor de mercado de la deuda subordinada de la empresa es independiente de su estructura de capital.
    - ( ) b) El valor de mercado de las acciones preferentes de una empresa es independiente de su estructura de capital.
    - (x) c) El valor de mercado de cualquier empresa es independiente de su estructura de capital.
    - ( ) d) Las afirmaciones anteriores son correctas.

    > Correcta: c. MM-I afirma que el valor total de la empresa no depende de cómo se financia: $V_L = V_U = E(\text{BAIT})/r_A$. No dice nada sobre el valor de un título concreto (deuda subordinada, preferentes), que sí cambia al variar la estructura. Bloque 7, pregunta 120.

1. Indique cuál de las siguientes afirmaciones es falsa:

    - (x) a) La Proposición II de MM supone que el apalancamiento financiero no influye en el riesgo de las acciones.
    - ( ) b) La Proposición II de MM supone que $r_E$ crece de forma constante con el incremento del endeudamiento mientras $r_D$ no cambia.
    - ( ) c) Según la Proposición I de MM, la creación de valor de la empresa depende exclusivamente del valor actual de los flujos de caja de los proyectos.
    - ( ) d) La Proposición I de MM permite que las decisiones de inversión y financiación puedan ser analizadas por el inversor de forma independiente.

    > Correcta: a. MM-II dice justo lo contrario: el endeudamiento eleva el riesgo de las acciones ($\beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D)$) y por eso $r_E = r_A + \frac{D}{E}(r_A - r_D)$ crece linealmente con $D/E$ mientras $r_D$ se mantiene estable. Bloque 7, pregunta 122.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) La Proposición I de MM afirma que la financiación mediante deuda en lugar de recursos propios influye en el coste de oportunidad del capital de la empresa.
    - ( ) b) La Proposición I de MM postula que, en una economía competitiva libre de impuestos, la proporción de deuda y capital afecta al valor global de ambos títulos de la empresa.
    - ( ) c) La Proposición II de MM reconoce que el endeudamiento aumenta la rentabilidad esperada y el riesgo de una inversión en acciones siempre que la rentabilidad del activo sea inferior a la rentabilidad de la deuda.
    - (x) d) Ninguna es correcta.

    > Correcta: d. Según MM-I, ni $r_A$ ni el valor global $D + E$ dependen de la estructura (a y b falsas). En MM-II, $r_E$ crece con $D/E$ cuando $r_A > r_D$, no cuando es inferior (si $r_A < r_D$, $r_E$ decrece), así que c también es falsa. Bloque 7, pregunta 128.

1. Teniendo en cuenta la Proposición I de Modigliani y Miller, indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) El acceso al préstamo de las empresas siempre será mejor que el de los individuos.
    - ( ) b) El valor de la empresa podría ser superior a la suma del valor actual de todos sus proyectos.
    - (x) c) El valor de la empresa depende exclusivamente de su capacidad de generar flujos de caja operativos.
    - ( ) d) El valor de la empresa depende de la combinación óptima de fuentes de financiación.

    > Correcta: c. MM-I supone que particulares y empresas se endeudan en las mismas condiciones (de ahí el apalancamiento casero) y que se cumple la ley de conservación del valor: la empresa vale lo que valen sus activos reales, es decir, sus flujos operativos descontados a $r_A$, sin importar cómo se financian. Bloque 15, pregunta 426 (igual que bloque 7, pregunta 129).

1. Considerando el contexto de Modigliani y Miller, indique cuál de las siguientes afirmaciones es correcta cuando se asume endeudamiento en las empresas y una economía sin impuestos:

    - (x) a) Ninguna de las otras afirmaciones es correcta.
    - ( ) b) La rentabilidad requerida a los fondos propios es igual al $CMPC$.
    - ( ) c) La tasa de descuento adecuada para descontar los flujos de caja libres es igual a la rentabilidad requerida a los fondos propios.
    - ( ) d) La rentabilidad requerida a los fondos propios es igual al coste de oportunidad del capital.

    > Correcta: a. Sin impuestos, $CMPC = r_A = \frac{D}{V}r_D + \frac{E}{V}r_E$, y con deuda $r_E = r_A + \frac{D}{E}(r_A - r_D) > r_A$ (si $r_A > r_D$). Los flujos de caja libres se descuentan a $r_A$, no a $r_E$, y $r_E$ solo coincide con $r_A$ si la empresa no tiene deuda. Bloque 7, pregunta 498 (igual que bloque 15, preguntas 416 y 499).

1. La rentabilidad esperada de los activos de una empresa es del 6 %, su ratio de endeudamiento es del 25 % y la rentabilidad de la deuda es del 6 %. En mercados perfectos sin impuestos, determine la afirmación correcta:

    - ( ) a) Si la ratio de endeudamiento bajara, la rentabilidad esperada del capital propio bajaría proporcionalmente.
    - ( ) b) Si la ratio de endeudamiento subiera, la rentabilidad esperada del capital propio bajaría proporcionalmente.
    - ( ) c) Si la ratio de endeudamiento bajara, la rentabilidad esperada del capital propio subiría proporcionalmente.
    - (x) d) Todas son falsas.

    > Correcta: d. Con $r_A = r_D = 6\%$, MM-II da $r_E = 6\% + \frac{D}{E}(6\% - 6\%) = 6\%$ para cualquier nivel de deuda: la pendiente es nula y $r_E$ no se mueve ni al subir ni al bajar el endeudamiento. Bloque 15, pregunta 417.

1. ¿Qué ocurre con el coste del capital propio al aumentar el apalancamiento financiero según Modigliani y Miller (sin impuestos)?

    - ( ) a) Disminuye.
    - (x) b) Aumenta de manera constante.
    - ( ) c) Permanece constante.
    - ( ) d) Aumenta hasta cierto nivel y luego disminuye.

    > Correcta: b. Por MM-II, $r_E = r_A + \frac{D}{E}(r_A - r_D)$ crece linealmente con $D/E$ (con $r_A > r_D$ y $r_D$ estable) para compensar el mayor riesgo financiero del accionista; el $CMPC = r_A$ es el que permanece constante. Bloque 15, pregunta 307.

1. Según los tradicionalistas, existe una estructura financiera óptima de la empresa porque:

    - ( ) a) No se cumple la Proposición II, aunque sí la Proposición I de Modigliani y Miller.
    - ( ) b) Se cumplen las Proposiciones I y II de Modigliani y Miller.
    - (x) c) No se cumple la Proposición I.
    - ( ) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: c. Para la Posición Tradicional el coste medio del capital $r_A$ dibuja una U con el endeudamiento, de modo que el valor de la empresa sí depende de su estructura financiera, lo que niega MM-I. Si MM-I se cumpliera, $V$ sería constante y no habría óptimo. Bloque 7, pregunta 121 (igual que la 494).

1. ¿Qué factor introduce la posición tradicional respecto al endeudamiento?

    - ( ) a) El apalancamiento no genera riesgos.
    - (x) b) Existe un nivel óptimo de deuda que maximiza el valor de la empresa.
    - ( ) c) Aumentar la deuda siempre incrementa el valor de la empresa.
    - ( ) d) La deuda es más costosa que el capital propio.

    > Correcta: b. Incluso sin impuestos, la Posición Tradicional sostiene que con deuda moderada $r_E$ sube más despacio que en MM-II y la deuda (más barata) reduce $r_A$; pasado un umbral, $r_D$ y $r_E$ se disparan. El mínimo de $r_A$ coincide con el máximo de $V$. Bloque 15, pregunta 288.

1. De acuerdo con los principios de la Posición Tradicional, determine cuál es correcta:

    - ( ) a) No existe una estructura financiera óptima.
    - (x) b) La estructura financiera óptima es la que minimiza el coste de capital.
    - ( ) c) El coste del endeudamiento es siempre decreciente.
    - ( ) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: b. El coste de capital de la empresa es el coste medio $r_A$ (el $CMPC$), que para los tradicionalistas tiene forma de U; la estructura óptima está en su mínimo, donde el valor de la empresa es máximo. El coste de la deuda $r_D$ es constante hasta cierto nivel y después crece, nunca decreciente. Bloque 15, pregunta 428.

1. Según Modigliani y Miller con impuestos, ¿por qué se utiliza deuda en la estructura de capital?

    - ( ) a) Para reducir los costes de agencia.
    - (x) b) Por los ahorros fiscales derivados de los intereses.
    - ( ) c) Para evitar el efecto de dilución de las acciones.
    - ( ) d) Para reducir los dividendos.

    > Correcta: b. Los intereses son deducibles en el Impuesto sobre Sociedades y generan un ahorro anual $t_c \cdot r_D \cdot D$, de modo que $V_L = V_U + VA(\text{AF})$ ($= V_U + t_c D$ con deuda fija perpetua). Bloque 15, pregunta 310.

1. ¿Qué ocurre con el riesgo financiero del accionista al aumentar el apalancamiento?

    - ( ) a) Disminuye.
    - (x) b) Aumenta, entre otras cosas por el mayor riesgo de insolvencia.
    - ( ) c) Permanece constante.
    - ( ) d) Se reduce si el mercado es eficiente.

    > Correcta: b. La deuda amplifica las oscilaciones del BPA y de la ROE ante un mismo BAIT ($\beta_E$ sube con $D/E$) y, a niveles altos, eleva la probabilidad de no poder atender los pagos. El riesgo económico ($\beta_A$) no cambia. Bloque 15, pregunta 289.

1. ¿Qué efecto tiene el aumento del apalancamiento financiero sobre el riesgo de la deuda?

    - (x) a) Incrementa el riesgo percibido por los acreedores.
    - ( ) b) Reduce el riesgo percibido por los acreedores.
    - ( ) c) Lo mantiene constante.
    - ( ) d) Lo elimina por completo.

    > Correcta: a. Con niveles altos de deuda los obligacionistas empiezan a soportar riesgo de impago: $\beta_D$ y $r_D$ suben, y por eso la pendiente de $r_E$ en MM-II se modera. Bloque 15, pregunta 309.

1. ¿Qué relación determina la estructura óptima de capital según la teoría del *Trade-Off*?

    - ( ) a) Entre el coste de capital y el beneficio fiscal de la deuda.
    - (x) b) Entre el beneficio fiscal de la deuda y los costes de insolvencia.
    - ( ) c) Entre los dividendos y los beneficios netos.
    - ( ) d) Entre el apalancamiento operativo y el financiero.

    > Correcta: b. La teoría del equilibrio parte de $V_L = V_U + VA(\text{AF}) - VA(\text{costes de insolvencia})$: la deuda aporta ahorros fiscales, pero eleva los costes esperados de insolvencia (directos, indirectos y de agencia), y el óptimo está donde ambos efectos se compensan en el margen. Bloque 15, pregunta 304 (similar a la 291).

1. ¿Qué ocurre con el $CMPC$ en el nivel óptimo de endeudamiento?

    - ( ) a) Aumenta rápidamente.
    - (x) b) Se minimiza.
    - ( ) c) Permanece constante.
    - ( ) d) Se vuelve irrelevante.

    > Correcta: b. Maximizar el valor de la empresa equivale a minimizar el coste medio ponderado del capital con el que se descuentan sus flujos; en el óptimo del *Trade-Off* (o de la Posición Tradicional) el $CMPC$ alcanza su mínimo. Bloque 15, pregunta 313.

1. Indique la afirmación falsa respecto a la estructura financiera:

    - ( ) a) Aumentar el apalancamiento incrementa el riesgo de quiebra.
    - ( ) b) Las empresas con alta volatilidad tienden a tener menor apalancamiento.
    - (x) c) Las empresas tecnológicas suelen utilizar más deuda que las industriales.
    - ( ) d) El coste de capital propio aumenta con el apalancamiento.

    > Correcta: c. Según el *Trade-Off*, las empresas con activos tangibles y beneficios estables se endeudan más, y las intensivas en I+D o intangibles (tecnológicas, farmacéuticas), con flujos volátiles y altos costes de insolvencia, se endeudan menos. Bloque 15, pregunta 314.

1. Indique cuál de las siguientes afirmaciones es correcta sobre el coste medio ponderado del capital ($CMPC$):

    - ( ) a) Depende únicamente de la rentabilidad esperada por los accionistas.
    - (x) b) Es la combinación ponderada del coste de la deuda y del coste del capital propio.
    - ( ) c) Depende solo del nivel de endeudamiento de la empresa.
    - ( ) d) Depende de las preferencias de los accionistas mayoritarios.

    > Correcta: b. $CMPC^{\ast} = \frac{D}{V}r_D(1 - t_c) + \frac{E}{V}r_E$: pondera el coste de cada fuente por su peso a valor de mercado. El endeudamiento solo fija los pesos, no basta por sí solo. Bloque 15, pregunta 311.

1. Determine cuál de las siguientes actuaciones no contribuiría a crear valor para los accionistas de una empresa muy endeudada y próxima a la insolvencia:

    - ( ) a) El reparto de un dividendo líquido.
    - (x) b) La liquidación de todos los activos para invertir en Letras del Tesoro.
    - ( ) c) La renovación de la deuda con un mayor plazo de vencimiento.
    - ( ) d) Ninguna de las medidas propuestas interesa al accionista.

    > Correcta: b. Las acciones se comportan como una *call* $E = \max(V - D, 0)$: el dividendo extrae valor a costa de la garantía de los acreedores (a) y alargar el vencimiento da más tiempo a que $V$ supere a $D$ (c). Pasar todo a activos sin riesgo elimina la volatilidad, de modo que el valor queda casi entero para los obligacionistas. Bloque 15, pregunta 411 (similar a la 308).

1. Según las teorías de Modigliani y Miller, en mercados competitivos perfectos, un director financiero llevará a cabo un proyecto de inversión siempre que:

    - ( ) a) El valor actual de los ahorros fiscales supere el valor actual de los costes de insolvencia.
    - ( ) b) El valor actual de los ahorros fiscales compense exactamente el valor actual de los costes de insolvencia.
    - ( ) c) El coste medio ponderado de capital después de impuestos sea inferior a la rentabilidad de los activos.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d. En los mercados perfectos de MM no hay impuestos ni costes de insolvencia, así que a, b y c (que se apoyan en ahorros fiscales, costes de insolvencia o un $CMPC$ después de impuestos) no tienen sentido. La financiación es irrelevante y basta con que el proyecto tenga $VAN > 0$ descontado a su $r_A$. Bloque 7, pregunta 493 (igual que la 131).

1. Una empresa sin deuda presenta un coste de capital del 10,7 %. Está valorando introducir deuda en su estructura de capital, de manera que la ratio de endeudamiento ($D/E$) se situará en 0,6. La tasa libre de riesgo es del 3 %, la prima de riesgo del mercado es del 7 % y la beta de los activos asciende a 1,1. Si la beta de la deuda puede considerarse nula, ¿cuál de las siguientes afirmaciones es correcta?

    - (x) a) La rentabilidad exigida a los fondos propios aumentará por el incremento del riesgo financiero, pero la rentabilidad de los activos permanecerá inalterada.
    - ( ) b) El coste de los fondos propios disminuirá, ya que la empresa sustituye fondos propios por deuda más barata.
    - ( ) c) La rentabilidad de los activos aumentará debido al mayor riesgo financiero asociado al apalancamiento.
    - ( ) d) El coste del capital propio permanecerá constante, ya que depende únicamente del riesgo económico del proyecto y no de su financiación.

    > Correcta: a. $r_A = 3\% + 1{,}1 \cdot 7\% = 10{,}7\%$ no cambia porque los activos son los mismos. Con $\beta_D = 0$, $\beta_E = 1{,}1(1 + 0{,}6) = 1{,}76$ y $r_E = 3\% + 1{,}76 \cdot 7\% = 15{,}32\% > 10{,}7\%$ (MM-II). Origen: Parciales.

1. Bajo la premisa de mercados perfectos y eficientes como los definidos por Modigliani y Miller, indique cuál de estas afirmaciones es correcta:

    - ( ) a) En su Proposición II afirman que el coste de los recursos propios se incrementa con el endeudamiento y que dicho aumento es proporcional al ratio deuda-valor de la empresa.
    - ( ) b) En su Proposición II asumen que el aumento del endeudamiento no afecta al tipo de interés de la deuda de la empresa.
    - ( ) c) El endeudamiento no aumenta el riesgo financiero y reduce el coste de los recursos propios si no existe riesgo de insolvencia.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d. MM-II establece $r_E = r_A + \frac{D}{E}(r_A - r_D)$, proporcional a $D/E$ y no a $D/V$. No exige que $r_D$ sea constante: con deuda elevada $r_D$ sube y la pendiente de $r_E$ se modera, manteniendo $r_A$ constante. El endeudamiento sí aumenta el riesgo financiero y $r_E$. Origen: Examen Ordinario 2023.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) Siempre que se incrementa el valor de la empresa, el importe de dicho incremento también se produce en el valor de las acciones.
    - ( ) b) En un contexto de Modigliani y Miller (MM), si en una empresa la rentabilidad de los activos supera el coste de la deuda, una emisión de nueva deuda cuya finalidad sea la amortización de capital social tendrá como efecto el incremento del valor de mercado de las acciones.
    - ( ) c) La Proposición II de MM supone que el interés de la deuda nunca se verá afectado por un incremento del nivel de endeudamiento.
    - (x) d) Ninguna es correcta.

    > Correcta: d. a) es falsa porque parte del aumento de valor puede ir a los acreedores. b) es falsa porque en MM sin impuestos el valor de la empresa no cambia al sustituir acciones por deuda: el mayor $r_E$ compensa exactamente el mayor riesgo financiero y el precio de la acción no varía. c) es falsa porque MM-II admite que $r_D$ suba con deuda elevada. Origen: Examen Extraordinario 2020.

1. De acuerdo con los principios e hipótesis de la Posición Tradicional, indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) No existe una estructura de capital óptima.
    - ( ) b) La estructura de capital óptima es la que minimiza el coste de los fondos propios.
    - ( ) c) El coste del endeudamiento es creciente a medida que aumenta el nivel de endeudamiento.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d. En la Posición Tradicional sí hay estructura óptima: la que minimiza $r_A$ (curva en U), no $r_E$. Además $r_D$ permanece estable para niveles moderados de deuda y solo crece a partir de cierto umbral, por lo que no es creciente en todo el recorrido. Origen: Examen Extraordinario 2023.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) Los acreedores de la empresa no se ven afectados por los posibles costes de insolvencia, ya que siempre cobrarán su deuda antes que los accionistas.
    - ( ) b) Los costes de insolvencia financiera solo aparecen cuando la empresa supera el 98 % de endeudamiento.
    - ( ) c) Cuando aparecen los costes de insolvencia financiera, no existen los ahorros fiscales por los intereses de la deuda.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d. Los costes de insolvencia reducen el valor de la empresa que respalda la deuda y los acreedores los anticipan exigiendo más $r_D$; aparecen de forma creciente mucho antes de niveles extremos de deuda; y coexisten con los ahorros fiscales, que es justo el equilibrio que describe la teoría del *trade-off*. Origen: Examen Extraordinario 2025.

<!-- Ampliación · Tema 8 · CMPC*, tres pasos y VAA -->

1. ¿Qué representa el $CMPC$ (coste medio ponderado del capital)?

    - ( ) a) La tasa de descuento aplicable a todos los proyectos de inversión de la empresa.
    - (x) b) El coste medio de todas las fuentes de financiación, ponderadas por su proporción en el valor de la empresa.
    - ( ) c) El coste total de la deuda de la empresa.
    - ( ) d) El rendimiento histórico del mercado.

    > Correcta: b. $CMPC^{\ast} = r_D(1 - t_c)\frac{D}{V} + r_E\frac{E}{V}$, con pesos a valores de mercado. La a) es falsa porque solo sirve para proyectos con el mismo riesgo económico y la misma proporción $D/V$ que la empresa. Origen: Banco Wuolah, Tema 6.

1. El coste de capital de la empresa como tasa de descuento de un nuevo proyecto de inversión:

    - ( ) a) Es correcto siempre y cuando el proyecto tenga el mismo riesgo propio y específico que el negocio actual de la empresa.
    - ( ) b) Es correcto siempre y cuando el proyecto tenga distinto riesgo propio y específico que el negocio actual de la empresa.
    - (x) c) Es correcto siempre y cuando el proyecto tenga el mismo riesgo económico y financiero que el negocio actual de la empresa.
    - ( ) d) Es correcto siempre y cuando el proyecto tenga distinto riesgo económico y financiero que el negocio actual de la empresa.

    > Correcta: c. Descontar al $CMPC^{\ast}$ de la empresa solo es válido si el proyecto tiene el mismo riesgo económico que los activos actuales y la misma proporción $D/V$, constante durante su vida. El riesgo propio o específico es diversificable y no entra en la tasa de descuento, lo que descarta a) y b). Banco de preguntas, tema 8, pregunta 133.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) Cuando usted aplica la «regla de los tres pasos» y desapalanca el CMPC después de impuestos, obtiene una tasa que refleja riesgo económico y financiero, según la Proposición II de MM.
    - ( ) b) Cuando se reequilibra la deuda, asumimos que el ahorro fiscal es un activo menos arriesgado que $V$ (valor de los activos de la empresa).
    - (x) c) Cuando se reequilibra la deuda, asumimos que el ahorro fiscal es un activo tan arriesgado como $V$ (valor de los activos de la empresa).
    - ( ) d) Ninguna es correcta.

    > Correcta: c. Con deuda reequilibrada la cuantía de deuda, y con ella el ahorro fiscal, varía con el valor de los activos, así que tiene su mismo riesgo y se descuenta a $r_A$. La a) es falsa: al desapalancar se obtiene $r_A = r_D\frac{D}{V} + r_E\frac{E}{V}$, que refleja solo riesgo económico. Banco de preguntas, tema 8, preguntas 135 y 509.

1. Indique la respuesta correcta:

    - (x) a) La diferencia «coste de oportunidad del capital» menos «CMPC después de impuestos» refleja solo el efecto derivado del ahorro fiscal por el interés pagado por la deuda.
    - ( ) b) Cuando la tasa impositiva es mayor que cero, el coste de oportunidad del capital es siempre inferior al CMPC después de impuestos.
    - ( ) c) Para calcular el valor actual de los ahorros fiscales, $VA(AF)$, si la deuda de la empresa es fija, el ahorro fiscal se descuenta al coste de oportunidad del capital.
    - ( ) d) Ninguna es correcta.

    > Correcta: a. Como $r_A = r_D\frac{D}{V} + r_E\frac{E}{V}$ y $CMPC^{\ast} = r_D(1 - t_c)\frac{D}{V} + r_E\frac{E}{V}$, la diferencia es $r_A - CMPC^{\ast} = t_c\, r_D \frac{D}{V}$, que es exactamente el ahorro fiscal de los intereses. La b) invierte la desigualdad ($r_A > CMPC^{\ast}$) y la c) es falsa porque con deuda fija se descuenta a $r_D$. Banco de preguntas, tema 8, pregunta 138.

1. La aplicación de la fórmula del CMPC después de impuestos asume que:

    - ( ) a) La empresa considera su deuda como fija.
    - (x) b) La financiación del proyecto crea valor solo a través del ahorro fiscal derivado de que los intereses de la deuda son deducibles en el Impuesto sobre Sociedades.
    - ( ) c) Todos los efectos derivados de la financiación están incluidos en la misma.
    - ( ) d) El VAN siempre coincide con el VAA asumiendo la deuda como fija.

    > Correcta: b. El único efecto financiero que recoge el $CMPC^{\ast}$ es el factor $(1 - t_c)$ sobre $r_D$; comisiones, subvenciones o costes de emisión exigen el $VAA$. Además supone deuda reequilibrada ($D/V$ constante), no fija, por lo que coincide con el $VAA$ de deuda reequilibrada y no con el de deuda fija. Banco de preguntas, tema 8, preguntas 141 y 512.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) La utilización de la fórmula del valor actual ajustado ($VAA$), asumiendo deuda fija y sin otros efectos financieros, supone implícitamente las mismas hipótesis que la fórmula del CMPC después de impuestos.
    - ( ) b) Cuando usted aplica la «regla de los tres pasos» y desapalanca el CMPC después de impuestos, obtiene una tasa que refleja el riesgo económico y financiero según la Proposición II de MM.
    - ( ) c) La utilización de la fórmula del CMPC después de impuestos supone que la empresa reequilibra su deuda cada periodo manteniendo constante el valor del proyecto ($V$).
    - (x) d) La utilización de la fórmula del valor actual ajustado ($VAA$), asumiendo deuda reequilibrada y sin otros efectos financieros, supone implícitamente las mismas hipótesis que la fórmula del CMPC después de impuestos.

    > Correcta: d. Ambos métodos suponen $D/V$ constante y el ahorro fiscal como único efecto financiero, por lo que el VAN al $CMPC^{\ast}$ coincide con el $VAA$ de deuda reequilibrada (problema 58). La c) es la trampa: lo que se mantiene constante es el ratio $D/V$, no el valor $V$. La b) es falsa porque al desapalancar se obtiene $r_A$, que solo refleja riesgo económico. Banco de preguntas, tema 8, preguntas 134 y 146.

1. Indique cuál de las siguientes afirmaciones es falsa:

    - ( ) a) El CMPC debe utilizarse cuando nos encontramos ante proyectos que tengan el mismo riesgo económico y el mismo riesgo financiero que la empresa.
    - ( ) b) Al actualizar los flujos de caja de un proyecto utilizando como tasa de actualización el CMPC, se asume que la deuda es reequilibrada.
    - (x) c) La fórmula del CMPC no sirve cuando la empresa se financia con acciones preferentes.
    - ( ) d) El método del VAA es especialmente útil cuando la deuda se devuelve de acuerdo con un plan fijo.

    > Correcta: c. Las acciones preferentes se incorporan con su peso a valor de mercado: $CMPC^{\ast} = r_D(1 - t_c)\frac{D}{V} + r_P\frac{P}{V} + r_E\frac{E}{V}$, sin aplicar $(1 - t_c)$ a $r_P$ porque sus dividendos no son deducibles. Las demás afirmaciones son ciertas. Banco de preguntas, tema 8, pregunta 500.

1. En el cálculo del CMPC después de impuestos:

    - ( ) a) Solo se deben considerar las fuentes financieras a largo plazo.
    - (x) b) Se deben considerar las fuentes de financiación a largo plazo y, en algunos casos, la deuda a corto plazo.
    - ( ) c) Se deben considerar las fuentes de financiación a largo plazo y la financiación con proveedores.
    - ( ) d) Todas las respuestas son incorrectas.

    > Correcta: b. La deuda financiera a corto plazo se excluye si es temporal o estacional, pero se incluye si es permanente o se renueva de forma continua. Los proveedores no son una fuente con coste explícito: se restan del activo circulante dentro del fondo de maniobra. Banco de preguntas, tema 8, pregunta 501.

1. La sociedad Michigan S.A. estudia un proyecto con un coste inicial de 475.000 €, ingresos por ventas de 500.000 € anuales a perpetuidad, costes operativos del 72 % de los ingresos y tasa impositiva del 34 %. Además, $r_D = 10\%$, $r_E = 24{,}39996\%$, coeficiente de endeudamiento ($D/V$) del 26,1976 % y coeficiente de capital ($E/V$) del 73,8024 %. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) El VAA (deuda reequilibrada) es, aproximadamente, de −7.315 €.
    - ( ) b) El VAA (deuda reequilibrada) es, aproximadamente, de +6.839 €.
    - ( ) c) El VAA (deuda reequilibrada) es, aproximadamente, de +7.315 €.
    - (x) d) El VAA (deuda reequilibrada) es, aproximadamente, de −6.839 €.

    > Correcta: d. El flujo después de impuestos es $500.000(1 - 0{,}72)(1 - 0{,}34) = 92.400$ €. $CMPC^{\ast} = 0{,}261976\cdot 10\%\cdot 0{,}66 + 0{,}738024\cdot 24{,}39996\% = 1{,}729\% + 18{,}008\% = 19{,}737\%$, y el VAN al $CMPC^{\ast}$, que coincide con el $VAA$ de deuda reequilibrada, es $92.400/0{,}19737 - 475.000 = -6.839$ €. Comprobación: caso base a $r_A = 20{,}628\%$, $-27.055$ €, más $VA(AF) = 0{,}34\cdot 0{,}10\cdot 0{,}261976\cdot 468.161/0{,}20628 = 20.216$ €. Banco de preguntas, tema 8, pregunta 508.

1. En un escenario sin imperfecciones en el mercado, como el planteado inicialmente por Modigliani y Miller:

    - (x) a) El VAA coincide siempre con el VAN caso base.
    - ( ) b) El VAA siempre es inferior al VAN, ya que $r_A > CMPC$ (después de impuestos).
    - ( ) c) La incorporación de acciones preferentes en la estructura financiera incrementará el coste de oportunidad del capital ($r_A$) del proyecto.
    - ( ) d) La deuda debe reequilibrarse siempre, y de esta forma los ahorros fiscales reflejarán el mismo riesgo que los flujos de caja del proyecto.

    > Correcta: a. Sin impuestos ni otras imperfecciones la financiación no crea ni destruye valor (MM-I), así que $VA(\text{efectos de la financiación}) = 0$ y $VAA = VAN_{\text{caso base}}$. La estructura financiera tampoco altera $r_A$, que solo depende del riesgo económico. Banco de preguntas, tema 8, pregunta 132.

1. La aplicación de la fórmula del método del VAA asume que:

    - ( ) a) Solo los efectos derivados del pago de intereses y comisiones son los que deben estar incluidos en la misma.
    - ( ) b) La deuda del proyecto permanece siempre fija durante su vida económica.
    - ( ) c) La financiación del proyecto crea valor solo a través de $(1 - t)$.
    - (x) d) Ninguna es correcta.

    > Correcta: d. El $VAA = VAN_{\text{caso base}} + VA(\text{efectos de la financiación})$ suma todos los efectos financieros (ahorro fiscal, comisiones, costes de emisión, subvenciones), no solo intereses y comisiones, y admite tanto deuda fija como reequilibrada. Crear valor solo a través de $(1 - t)$ es la hipótesis del $CMPC^{\ast}$. Banco de preguntas, tema 8, preguntas 137 y 139.

1. La aplicación de la fórmula del método del VAA asume que:

    - ( ) a) La empresa considera su deuda como fija.
    - ( ) b) La tasa de descuento aplicada en el VAN caso base recoge el riesgo económico y financiero.
    - (x) c) Todos los efectos derivados de la financiación son considerados en su cálculo.
    - ( ) d) Ninguna es correcta.

    > Correcta: c. El $VAA$ incorpora de forma explícita cada efecto de la financiación sobre el caso base. La b) es falsa porque el caso base se descuenta a $r_A$, que solo recoge riesgo económico, y la a) porque el método sirve también con deuda reequilibrada. Banco de preguntas, tema 8, pregunta 142.

1. Indique cuál de las siguientes afirmaciones sobre el método del Valor Actual Ajustado es falsa:

    - ( ) a) El VAN caso base supone que la empresa se financia solo con fondos propios.
    - (x) b) No considera todos los efectos derivados de la financiación.
    - ( ) c) Considera el efecto más importante de la financiación: la deducción impositiva de los intereses de la deuda emitida para financiar el proyecto.
    - ( ) d) Ofrece una visión explícita de los factores que añaden o restan valor.

    > Correcta: b. El $VAA$ está pensado precisamente para sumar todos los efectos de la financiación (ahorro fiscal, costes de emisión, subvenciones) al VAN del caso base, financiado solo con fondos propios y descontado a $r_A$. Banco de preguntas, tema 8, pregunta 140.

1. Indique cuál de las siguientes afirmaciones respecto al método del Valor Actual Ajustado es correcta:

    - (x) a) La tasa de descuento apropiada para calcular el valor actual de los ahorros fiscales cuando se toma la hipótesis de deuda reequilibrada es el coste de oportunidad del capital.
    - ( ) b) La tasa de descuento apropiada para calcular el valor actual de los ahorros fiscales cuando se toma la hipótesis de deuda reequilibrada es el coste de la deuda que financia el proyecto.
    - ( ) c) La tasa de descuento apropiada para calcular el valor actual de los ahorros fiscales cuando se toma la hipótesis de deuda reequilibrada es el coste del capital propio que financia el proyecto.
    - ( ) d) Ninguna es correcta.

    > Correcta: a. Con deuda reequilibrada la deuda se ajusta al valor del proyecto, así que el ahorro fiscal tiene el riesgo de los activos y se descuenta a $r_A$. El coste de la deuda $r_D$ es la tasa adecuada con deuda fija. Banco de preguntas, tema 8, pregunta 143.

1. Los flujos de caja antes de impuestos de un proyecto son de 300 € anuales durante 3 años y la inversión inicial es de 200 €. Los intereses anuales equivalen al 10 % de cada flujo de caja. Con $r_A = 20\%$ y $t_c = 30\%$, calcule el VAA del proyecto:

    - ( ) a) 248,56 €
    - ( ) b) 0 €
    - (x) c) Ninguna es correcta.
    - ( ) d) 450,75 €

    > Correcta: c. El flujo después de impuestos es $300(1 - 0{,}3) = 210$ € y el factor de renta es $1/1{,}2 + 1/1{,}2^2 + 1/1{,}2^3 = 2{,}1065$, así que $VAN_{\text{caso base}} = -200 + 210\cdot 2{,}1065 = 242{,}36$ €. El ahorro fiscal anual es $0{,}3\cdot 30 = 9$ € y, como los intereses varían con los flujos (deuda reequilibrada), se descuenta a $r_A$: $9\cdot 2{,}1065 = 18{,}96$ €, luego $VAA = 261{,}32$ €. Con cualquier tasa razonable el $VA(AF)$ está entre 0 y 27 €, así que el $VAA$ nunca puede ser 248,56 € (exigiría un $VA(AF)$ de 6,2 €). Banco Bloque 15 (Wuolah T8), pregunta 449.

1. Indique cuál de las siguientes afirmaciones sobre el cálculo del coste medio ponderado del capital después de impuestos ($CMPC^{\ast}$) es falsa:

    - (x) a) Se deben considerar las fuentes de financiación a largo plazo solamente cuando se trate de una fuente financiera sin coste explícito.
    - ( ) b) Debe incluirse en todo caso la deuda financiera a corto plazo, siempre que se renueve anualmente.
    - ( ) c) Nunca debe tomarse en consideración la financiación con proveedores.
    - ( ) d) Para reflejar los efectos derivados de la financiación, el coste de la deuda debe ir corregido por los impuestos.

    > Correcta: a. El $CMPC^{\ast}$ pondera las fuentes permanentes con coste explícito (deuda, preferentes, capital propio). La deuda a corto plazo renovada de forma continua se incluye, los proveedores se restan en el fondo de maniobra y no entran, y la deuda se toma a $r_D(1 - t_c)$. Origen: Parciales.

1. Si aplicando el método de la tasa ajustada ($CMPC^{\ast}$) obtenemos un $VAN$ positivo:

    - ( ) a) El proyecto ayuda a reducir el riesgo sistemático global de la empresa.
    - ( ) b) La valoración del proyecto asume que el valor actual de los ahorros fiscales supera el valor actual de los costes de insolvencia.
    - ( ) c) El proyecto podría financiarse con una unidad adicional de deuda antes de que la empresa alcance su estructura financiera óptima.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d. Un $VAN > 0$ al $CMPC^{\ast}$ indica que el proyecto crea valor con su riesgo económico y la proporción $D/V$ supuesta. El $CMPC^{\ast}$ solo recoge el ahorro fiscal de los intereses (no los costes de insolvencia) y no dice nada sobre el riesgo de la empresa ni sobre su endeudamiento óptimo. Origen: Parciales.

1. Suponga que un determinado proyecto de inversión, con riesgo económico similar al de la empresa, se financia con una estructura de capital que difiere sustancialmente de la que tienen los proyectos de la empresa:

    - ( ) a) El $CMPC^{\ast}$ del proyecto debe ajustarse mediante los siguientes tres pasos y en este orden: 1) calcular el coste de la deuda y de los fondos propios para el nuevo endeudamiento; 2) calcular el coste de oportunidad del capital; 3) recalcular el $CMPC^{\ast}$.
    - ( ) b) El $CMPC^{\ast}$ del proyecto debe ajustarse mediante los siguientes tres pasos y en este orden: 1) calcular la tasa libre de riesgo; 2) calcular el coste de oportunidad del capital; 3) recalcular el $CMPC^{\ast}$.
    - ( ) c) El $CMPC^{\ast}$ del proyecto debe ajustarse mediante los siguientes tres pasos y en este orden: 1) calcular las betas de la deuda y de los fondos propios; 2) calcular la beta del coste de oportunidad del capital; 3) recalcular el $CMPC^{\ast}$.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d. El orden correcto es: 1) desapalancar para obtener $r_A = r_D\frac{D}{V} + r_E\frac{E}{V}$; 2) reapalancar con el nuevo ratio, $r'_E = r_A + \frac{D'}{E'}(r_A - r_D)$; 3) recalcular el $CMPC^{\ast}$ con los nuevos pesos. La a) invierte los pasos 1 y 2, y la c) omite el reapalancamiento. Origen: Examen 2025; también en Examen Extraordinario 2023.

1. Respecto al uso del coste de capital después de impuestos de la empresa como tasa de descuento para los flujos de caja de un proyecto de inversión de la empresa, puede afirmarse que:

    - ( ) a) Es correcto cuando el proyecto presenta un riesgo sistemático superior al del negocio actual de la empresa.
    - ( ) b) Es válido cuando el proyecto tiene un riesgo financiero inferior al del negocio actual de la empresa.
    - (x) c) Es independiente del nivel de riesgo propio (específico o diversificable) del proyecto de inversión.
    - ( ) d) Ninguna de las respuestas es correcta.

    > Correcta: c. El $CMPC^{\ast}$ de la empresa solo vale para proyectos con su mismo riesgo económico (sistemático) y su mismo riesgo financiero ($D/V$), lo que descarta a) y b). El riesgo propio o específico es diversificable y no se remunera en la tasa de descuento, así que no influye en esa decisión. Origen: Examen Extraordinario 2025.

1. Un proyecto se financiará bajo la hipótesis de deuda fija durante toda su vida. La empresa duda sobre qué tasa debe utilizar para descontar los ahorros fiscales derivados de los intereses. Si el coste de la deuda es del 6 % y el coste de oportunidad del capital asciende al 11 %, ¿cuál es la afirmación correcta?

    - (x) a) Los ahorros fiscales deberán descontarse al coste de la deuda, porque en estas circunstancias tienen un riesgo similar al de la deuda.
    - ( ) b) Los ahorros fiscales deberán descontarse al coste de oportunidad del capital, dado que su riesgo es proporcional al de los activos del proyecto.
    - ( ) c) Los ahorros fiscales deberán descontarse a la tasa del coste medio ponderado del capital antes de impuestos.
    - ( ) d) Los ahorros fiscales deberán descontarse a una tasa intermedia entre el coste de oportunidad del capital y el coste de la deuda, proporcional al apalancamiento.

    > Correcta: a. Con deuda fija los intereses están predeterminados, de modo que el ahorro fiscal $t_c\, r_D\, D$ es tan seguro como la deuda y se descuenta a $r_D = 6\%$ (en deuda perpetua, $VA(AF) = t_c D$). Descontar a $r_A = 11\%$ corresponde a la deuda reequilibrada. Origen: Parciales.

1. En la valoración de proyectos mediante el Valor Actual Ajustado ($VAA$), ¿qué diferencia clave existe entre las hipótesis de «deuda fija» y «deuda reequilibrada»?

    - ( ) a) La proporción inicial de deuda frente a capital propio utilizada para financiar el proyecto y su impacto en el flujo de caja operativo.
    - (x) b) La tasa de descuento aplicada al cálculo del valor actual de los ahorros fiscales, que con deuda fija es el coste de la deuda, por su menor variabilidad, y con deuda reequilibrada es el coste de oportunidad del capital, porque la deuda varía con el valor del proyecto y los ahorros fiscales asumen su riesgo económico.
    - ( ) c) La rentabilidad esperada del capital propio, que permanece constante con deuda fija pero varía en función del nivel de endeudamiento con deuda reequilibrada.
    - ( ) d) El impacto en los flujos de caja operativos, donde la hipótesis de deuda reequilibrada considera un mayor grado de incertidumbre debido a las posibles fluctuaciones en el valor del proyecto.

    > Correcta: b. Los flujos operativos y el caso base son los mismos en ambas hipótesis; cambia la tasa a la que se actualizan los ahorros fiscales: $r_D$ con deuda fija y $r_A$ con deuda reequilibrada ($D/V$ constante), lo que da un $VA(AF)$ menor en el segundo caso. Origen: Examen 2025.
