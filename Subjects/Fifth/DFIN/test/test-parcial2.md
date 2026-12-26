# Dirección Financiera · Parcial 2 (Temas 5 a 8) · Test

* **Autor:** Ismael Sallami Moreno
* **Descripción:** Banco de 164 preguntas tipo test para el Parcial 2 de Dirección Financiera (UGR). Las 55 primeras son el test base, extraído de exámenes reales (2020-2026), la relación oficial de problemas 25-26 y bancos del bloque 2, deduplicado y verificado numéricamente. Las 109 siguientes son la ampliación, procedente del dossier de los temas 5-8, de bancos de preguntas y de exámenes de 2020 a 2025; cada respuesta se ha resuelto de nuevo y se ha corregido cuando la clave de origen era errónea. Cubre los temas 5 a 8 hasta el problema 58 de la relación (sin opciones ni problemas largos del Tema 8).
* **Titulación:** Doble Grado en Ingeniería Informática y ADE (UGR) · Dirección Financiera · Prof. Salvador Rayo Cantón

---

<!-- Tema 5 · Riesgo, Markowitz, CML y CAPM/SML -->

1. Un inversor posee el 50 % de su presupuesto en obligaciones de empresa (rentabilidad esperada del 8 %, desviación típica del 6 %) y el 50 % restante en una cartera de acciones (rentabilidad del 12 %, desviación típica del 10 %), con correlación de 0,2 entre ambas. Se plantea cambiar a una cartera formada por acciones como las anteriores y Letras del Tesoro (rentabilidad del 5 %), manteniendo el mismo riesgo total. Operando en tanto por uno, indique la respuesta correcta:

    - (x) a) Al inversor no le interesa alterar la estrategia porque, para el mismo nivel de riesgo, obtendría una rentabilidad aproximada del 9,4 %, inferior a la actual.
    - ( ) b) Al inversor no le interesa alterar la estrategia porque, para el mismo nivel de riesgo, obtendría una rentabilidad aproximada del 8,5 %, inferior a la actual.
    - ( ) c) No es posible formar una cartera de acciones y Letras del Tesoro sin alterar el riesgo asumido por el inversor.
    - ( ) d) Las respuestas a), b) y c) son incorrectas.

    > Correcta: a.<br>**Datos:** obligaciones $E=8\%$, $\sigma=6\%$; acciones $E=12\%$, $\sigma=10\%$; $\rho=0{,}2$; pesos 50 %/50 %; Letras $r_f=5\%$, $\sigma=0$.<br>**Piden:** si conviene pasar a acciones + Letras con el mismo riesgo.<br>**Fórmula:** $E_P=x_1E_1+x_2E_2$; $\sigma_P^2=x_1^2\sigma_1^2+x_2^2\sigma_2^2+2x_1x_2\rho\sigma_1\sigma_2$; con Letras, $\sigma_P=x_{\text{acc}}\sigma_{\text{acc}}$.<br>**Cálculo:** actual: $E=0{,}5(8\%)+0{,}5(12\%)=10\%$ y $\sigma=\sqrt{9+25+6}=\sqrt{40}=6{,}3246\%$. Nueva: $x_{\text{acc}}=6{,}3246/10=0{,}6325$, $x_{\text{LT}}=0{,}3675$; $E=0{,}3675(5\%)+0{,}6325(12\%)=9{,}43\%<10\%$.<br>**Por qué no las otras:** b) 8,5 % no sale del cálculo; c) sí se puede igualar el riesgo, basta poner el 63,25 % en acciones; d) a) es cierta.<br>**Idea:** con Letras el riesgo es proporcional a lo invertido en acciones; la diversificación con $\rho=0{,}2$ da más rentabilidad por el mismo riesgo.<br>**Origen:** Relación oficial, problema 26.

1. Un inversor busca formar una cartera con el título A ($E = 5{,}75\%$, $\sigma = 6\%$) y el título B ($E = 7\%$, $\sigma = 8\%$), cuya correlación es $\rho_{AB} = 0{,}4$. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) Si pretende minimizar el riesgo de su cartera, deberá invertir un 27,27 % en A y un 72,72 % en B.
    - ( ) b) Si pretende minimizar el riesgo de su cartera, deberá invertir el 100 % en A porque es el título con menor riesgo individual.
    - (x) c) Si pretende minimizar el riesgo de su cartera, deberá invertir un 72,72 % en A y un 27,27 % en B.
    - ( ) d) Las respuestas a), b) y c) son falsas.

    > Correcta: c.<br>**Datos:** A con $E=5{,}75\%$, $\sigma=6\%$; B con $E=7\%$, $\sigma=8\%$; $\rho_{AB}=0{,}4$.<br>**Piden:** pesos de la cartera de mínimo riesgo.<br>**Fórmula:** $\operatorname{Cov}=\rho\sigma_A\sigma_B$; $x_A=\dfrac{\sigma_B^2-\operatorname{Cov}}{\sigma_A^2+\sigma_B^2-2\operatorname{Cov}}$.<br>**Cálculo:** $\operatorname{Cov}=0{,}4\cdot6\cdot8=19{,}2$. $x_A=(64-19{,}2)/(36+64-38{,}4)=44{,}8/61{,}6=72{,}73\%$ y $x_B=27{,}27\%$, con $\sigma_{\min}=5{,}61\%$.<br>**Por qué no las otras:** a) invierte los pesos; b) el 100 % en A da $\sigma=6\%$, más que 5,61 %; d) c) es cierta.<br>**Idea:** con $\rho<1$ mezclar reduce el riesgo por debajo del título menos arriesgado; el mayor peso va al de menor $\sigma$.<br>**Origen:** Relación oficial, problema 27.

1. Todas las acciones de una cartera tienen una desviación típica de 0,5 y una correlación entre cada par de 0,3. Si la cartera invierte la misma cuantía en 100 acciones, la desviación típica aproximada de su rentabilidad es:

    - ( ) a) 0,50
    - ( ) b) 0,250
    - (x) c) 0,277
    - ( ) d) Las respuestas a), b) y c) son falsas.

    > Correcta: c.<br>**Datos:** $N=100$ acciones con igual peso, $\sigma=0{,}5$ cada una, $\rho=0{,}3$ entre cada par.<br>**Piden:** la $\sigma$ de la cartera.<br>**Fórmula:** $\sigma_P^2=\dfrac{VM}{N}+CM\left(1-\dfrac1N\right)$, con $VM=\sigma^2$ y $CM=\rho\sigma^2$.<br>**Cálculo:** $VM=0{,}25$, $CM=0{,}3\cdot0{,}25=0{,}075$. $\sigma_P^2=0{,}0025+0{,}075\cdot0{,}99=0{,}07675$; $\sigma_P=\sqrt{0{,}07675}=0{,}2770$.<br>**Por qué no las otras:** a) 0,50 es la $\sigma$ de cada acción, sin diversificar; b) 0,250 es la varianza individual, no una desviación típica; d) c) es cierta.<br>**Idea:** al subir $N$ la varianza tiende a la covarianza media, no a cero.<br>**Origen:** Relación oficial, problema 28.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - (x) a) La desviación típica de una cartera totalmente diversificada formada por acciones con desviación típica individual de 0,2 y correlación entre cada par de 0,3 sería del 10,95 %.
    - ( ) b) Los accionistas de una empresa valoran positivamente que esta diversifique sus inversiones reales, porque ello reduce el riesgo de sus títulos.
    - ( ) c) Para conseguir una cartera bien diversificada es condición necesaria incorporar acciones con correlación perfecta negativa entre sí.
    - ( ) d) Ninguna de las anteriores es correcta.

    > Correcta: a.<br>**Concepto:** en una cartera totalmente diversificada ($N\to\infty$) la varianza se reduce a la covarianza media: $\sigma_P^2=CM=\rho\sigma^2$.<br>**Por qué a:** $CM=0{,}3\cdot0{,}2^2=0{,}012$ y $\sigma_P=\sqrt{0{,}012}=0{,}1095=10{,}95\%$.<br>**Por qué no las otras:** b) el accionista diversifica por sí mismo en el mercado, más barato que la empresa comprando negocios, así que no valora esa diversificación; c) basta una correlación menor que 1 (por ejemplo 0,3); d) a) es cierta.<br>**Idea:** el riesgo que queda tras diversificar es $\sqrt{CM}$, el sistemático.<br>**Origen:** Banco Bloque 2 / T5-T6, pregunta 11.

1. Considere una cartera de $N$ acciones en la que invertimos la misma cuantía en cada una. La varianza de esta cartera contendrá:

    - ( ) a) $1/N^2$ términos de varianza.
    - ( ) b) $N$ términos de varianza y $N$ términos de covarianza.
    - ( ) c) $N^2 - N$ términos de covarianza distintos.
    - (x) d) Ninguna es correcta.

    > Correcta: d.<br>**Concepto:** la varianza de una cartera de $N$ títulos es la suma de una matriz $N\times N$: $N$ términos de varianza en la diagonal y $N^2-N$ de covarianza fuera de ella, de los que solo $N(N-1)/2$ son distintos por simetría.<br>**Por qué d:** ninguna de las tres describe bien la matriz.<br>**Por qué no las otras:** a) hay $N$ términos de varianza, cada uno ponderado por $1/N^2$; b) hay $N^2-N$ términos de covarianza, no $N$; c) $N^2-N$ es el total de términos de covarianza, pero los distintos son $N(N-1)/2$.<br>**Idea:** fijarse en la palabra «distintos»: $\operatorname{Cov}(R_i,R_j)=\operatorname{Cov}(R_j,R_i)$.<br>**Origen:** Banco Bloque 2, pregunta 2.

1. El coeficiente de correlación entre dos títulos mide:

    - ( ) a) El nivel de riesgo único presente en las desviaciones típicas de un par de acciones.
    - ( ) b) El porcentaje de riesgo sistemático que se elimina al combinar dos carteras.
    - (x) c) El grado y sentido en que las rentabilidades de dos acciones se mueven conjuntamente.
    - ( ) d) La tasa de rentabilidad individual ajustada al mercado.

    > Correcta: c.<br>**Concepto:** $\rho_{ij}=\dfrac{\operatorname{Cov}(R_i,R_j)}{\sigma_i\sigma_j}\in[-1,1]$ es la covarianza estandarizada.<br>**Por qué c:** su signo da el sentido del movimiento conjunto y su valor absoluto, la intensidad.<br>**Por qué no las otras:** a) no mide riesgo único; b) el riesgo sistemático no se elimina al combinar; d) no es una rentabilidad.<br>**Idea:** cuanto menor es $\rho$, más reduce el riesgo la diversificación.<br>**Origen:** Banco Bloque 2, pregunta 4.

1. De acuerdo con la teoría de carteras, ¿qué tipo de riesgo se puede eliminar mediante la diversificación de una cartera?

    - ( ) a) La varianza total de la rentabilidad del mercado.
    - ( ) b) El riesgo de inflación general.
    - (x) c) El riesgo específico o único.
    - ( ) d) El riesgo sistemático o de mercado.

    > Correcta: c.<br>**Concepto:** $\sigma_P^2=VM/N+CM(1-1/N)$; al aumentar $N$ el término $VM/N$ (riesgo propio de cada empresa) tiende a cero y queda $CM$ (riesgo de mercado).<br>**Por qué c:** el riesgo específico o único es el que se compensa entre títulos.<br>**Por qué no las otras:** a) la varianza del mercado es justo el riesgo que no se diversifica; b) la inflación afecta a todas las empresas, es riesgo sistemático; d) el sistemático no desaparece con la diversificación.<br>**Idea:** diversificar elimina el riesgo único, nunca el de mercado.<br>**Origen:** Examen Ordinario 2025-26, pregunta 8.

1. Cuando se considera la posibilidad de añadir un título a una cartera bien diversificada, el inversor se interesa:

    - ( ) a) En aquellas proporciones del riesgo del título que se pueden diversificar.
    - (x) b) En aquellas proporciones del riesgo del título que no se pueden diversificar.
    - ( ) c) En la totalidad del riesgo del título.
    - ( ) d) En la calificación crediticia de la empresa emisora.

    > Correcta: b.<br>**Concepto:** en una cartera bien diversificada el riesgo único ya está eliminado; lo que aporta un título nuevo depende de su riesgo sistemático ($\beta_i$ o $\operatorname{Cov}(R_i,R_M)$).<br>**Por qué b:** la parte no diversificable es la única que cambia el riesgo de la cartera.<br>**Por qué no las otras:** a) la parte diversificable desaparece al añadirlo; c) el riesgo total incluye el único, que no cuenta; d) la calificación crediticia no es la medida de riesgo de la teoría de carteras.<br>**Idea:** el mercado solo remunera y solo importa el riesgo sistemático.<br>**Origen:** Relación oficial, problema 30.

1. La contribución de un título al riesgo de una cartera bien diversificada:

    - (x) a) Es directamente proporcional a la covarianza del rendimiento del título con el rendimiento del mercado.
    - ( ) b) Es directamente proporcional a la varianza del rendimiento del título.
    - ( ) c) Es directamente proporcional a la varianza del rendimiento del mercado.
    - ( ) d) Ninguna de las respuestas anteriores es cierta.

    > Correcta: a.<br>**Concepto:** la contribución del título $i$ al riesgo de la cartera de mercado es $x_i\beta_i=x_i\dfrac{\operatorname{Cov}(R_i,R_M)}{\sigma_M^2}$.<br>**Por qué a:** es proporcional a la covarianza del título con el mercado.<br>**Por qué no las otras:** b) la varianza del título incluye el riesgo único, que se diversifica; c) $\sigma_M^2$ es común a todos los títulos y aparece dividiendo; d) a) es cierta.<br>**Idea:** riesgo que aporta un título = su covarianza con el mercado, o sea, su beta.<br>**Origen:** Relación oficial, problema 37.

1. Considere una cartera $P$ compuesta por 1.000 acciones de A (precio 20 €, rentabilidad esperada 10 %), 2.000 acciones de B (precio 10 €, rentabilidad esperada 2 %) y 1.500 acciones de C (precio 40 €, rentabilidad esperada 18 %). ¿Cuál es la rentabilidad esperada de la cartera $P$?

    - (x) a) 13,20 %
    - ( ) b) 8,80 %
    - ( ) c) 10,00 %
    - ( ) d) Ninguna es correcta.

    > Correcta: a.<br>**Datos:** A: 1.000 acciones a 20 €, $E=10\%$; B: 2.000 a 10 €, $E=2\%$; C: 1.500 a 40 €, $E=18\%$.<br>**Piden:** $E(R_P)$.<br>**Fórmula:** $E(R_P)=\sum x_iE(R_i)$, con $x_i$ = valor invertido en $i$ / valor total.<br>**Cálculo:** valores: 20.000 + 20.000 + 60.000 = 100.000 €; $x_A=0{,}20$, $x_B=0{,}20$, $x_C=0{,}60$. $E(R_P)=2\%+0{,}4\%+10{,}8\%=13{,}20\%$.<br>**Por qué no las otras:** b) 8,80 % no sale de ponderar por valor (ponderando por número de acciones saldría 9,11 %); c) 10 % es la media simple, sin ponderar; d) a) es cierta.<br>**Idea:** se pondera por euros invertidos, no por número de acciones.<br>**Origen:** Examen Julio 2020, pregunta 4.

1. Un inversor decide combinar el activo libre de riesgo ($r_f = 7\%$) con la cartera con riesgo $B$ ($E(R_B) = 18\%$, $\sigma(R_B) = 25\%$). Si desea obtener una rentabilidad esperada del 13,6 % con una desviación típica del 15 %, la cartera deberá formarse:

    - ( ) a) Invirtiendo un 60 % en el activo libre de riesgo y un 40 % en la cartera $B$.
    - (x) b) Invirtiendo un 40 % en el activo libre de riesgo y un 60 % en la cartera $B$.
    - ( ) c) Invirtiendo todo el presupuesto en la cartera $B$ para no diluir la rentabilidad.
    - ( ) d) Ninguna de las respuestas es correcta.

    > Correcta: b.<br>**Datos:** $r_f=7\%$; cartera $B$ con $E=18\%$, $\sigma=25\%$; objetivo $E=13{,}6\%$, $\sigma=15\%$.<br>**Piden:** los pesos en $r_f$ ($x_1$) y en $B$ ($x_2$).<br>**Fórmula:** $\sigma_P=x_2\sigma_B$ y $E_P=x_1r_f+x_2E_B$, con $x_1+x_2=1$.<br>**Cálculo:** $x_2=15/25=0{,}60$ y $x_1=0{,}40$. Comprobación: $0{,}40(7\%)+0{,}60(18\%)=2{,}8\%+10{,}8\%=13{,}6\%$.<br>**Por qué no las otras:** a) invierte los pesos: daría $\sigma=10\%$ y $E=11{,}4\%$; c) todo en $B$ da $E=18\%$ y $\sigma=25\%$; d) b) es cierta.<br>**Idea:** con el activo sin riesgo, la $\sigma$ de la cartera es solo la parte invertida en la cartera con riesgo.<br>**Origen:** Banco T5-T6, pregunta 4.

1. Ante buenas perspectivas bursátiles, un inversor se endeuda a la tasa libre de riesgo por un importe igual al 150 % de su presupuesto inicial para invertirlo todo en una cartera de renta variable. La composición de esta cartera mixta es:

    - ( ) a) $x_1 = 1{,}5$ y $x_2 = -2{,}5$
    - (x) b) $x_1 = -1{,}5$ y $x_2 = 2{,}5$
    - ( ) c) $x_1 = 2{,}5$ y $x_2 = -1{,}5$
    - ( ) d) $x_1 = 0$ y $x_2 = 2{,}5$

    > Correcta: b.<br>**Datos:** se pide prestado a $r_f$ el 150 % del presupuesto y se invierte todo en renta variable.<br>**Piden:** $x_1$ (activo sin riesgo) y $x_2$ (renta variable).<br>**Fórmula:** $x_1+x_2=1$; pedir prestado es un peso negativo en $r_f$.<br>**Cálculo:** $x_1=-1{,}5$; $x_2=1+1{,}5=2{,}5$.<br>**Por qué no las otras:** a) los signos están al revés (sería prestar y vender en corto); c) intercambia los valores; d) no suma 1.<br>**Idea:** endeudarse ⇒ $x_1<0$ y $x_2>1$.<br>**Origen:** Banco T5-T6, pregunta 5.

1. Un inversor tiene un presupuesto total de 4.000 €, que repartirá entre Letras del Tesoro y la cartera de mercado. Indique cuál de las siguientes afirmaciones sobre la beta de la cartera resultante es correcta:

    - ( ) a) Si invierte 1.000 € en Letras del Tesoro y 3.000 € en la cartera de mercado, la beta de su cartera será de 1/3.
    - ( ) b) Si invierte los 4.000 € en Letras del Tesoro, la beta de su cartera será de 1.
    - (x) c) Si invierte 2.000 € en Letras del Tesoro y 2.000 € en la cartera de mercado, la beta de su cartera será de 1/2.
    - ( ) d) Todas las respuestas anteriores son incorrectas.

    > Correcta: c.<br>**Datos:** presupuesto 4.000 € entre Letras ($\beta=0$) y mercado ($\beta=1$).<br>**Piden:** qué beta de cartera es correcta.<br>**Fórmula:** $\beta_P=x_{LT}\cdot0+x_M\cdot1=x_M$.<br>**Cálculo:** c) $x_M=2.000/4.000=1/2$, luego $\beta_P=1/2$.<br>**Por qué no las otras:** a) $x_M=3.000/4.000$ da $\beta_P=3/4$, no 1/3; b) todo en Letras da $\beta_P=0$; d) c) es cierta.<br>**Idea:** la beta de la cartera es la media ponderada de betas; aquí coincide con el peso en el mercado.<br>**Origen:** Banco Bloque 2, pregunta 11 / T6 resuelto, pregunta 4.

1. Determine cuál de las siguientes afirmaciones sobre el equilibrio de carteras y el CAPM es correcta:

    - ( ) a) Si un inversor con tolerancia al riesgo pide prestado para invertir en renta variable, asume solo el riesgo de la cartera de mercado.
    - (x) b) En un mercado donde todos los inversores tienen la misma información, la cartera con riesgo más diversificada que toman como referencia para diseñar su estrategia es la cartera de mercado.
    - ( ) c) Si un inversor con aversión al riesgo reparte su presupuesto entre la cartera de mercado y Letras del Tesoro, asume solo el riesgo de la cartera de mercado.
    - ( ) d) La sensibilidad de una cartera ante variaciones del mercado se aproxima por la varianza de su rentabilidad.

    > Correcta: b.<br>**Concepto:** teorema de separación de Tobin: con expectativas homogéneas todos eligen la misma cartera con riesgo tangente a la CML, que es la cartera de mercado $M$; cada uno solo decide cuánto pone en $r_f$.<br>**Por qué b:** la cartera de referencia común es $M$.<br>**Por qué no las otras:** a) si pide prestado, $x_2>1$ y su riesgo es $x_2\sigma_M>\sigma_M$; c) si presta, $x_2<1$ y su riesgo es menor que $\sigma_M$; d) la sensibilidad al mercado es la beta, no la varianza.<br>**Idea:** misma cartera con riesgo para todos; el riesgo asumido depende de la proporción $x_2$.<br>**Origen:** Relación oficial, problema 36.

1. Indique cuál de las siguientes afirmaciones es incorrecta respecto a la frontera eficiente de Markowitz:

    - (x) a) La frontera eficiente de Markowitz está constituida por las carteras que resultan óptimas simultáneamente para cualquier inversor que se considere.
    - ( ) b) Una cartera es eficiente si ofrece la máxima rentabilidad esperada para un nivel de riesgo dado y el mínimo riesgo para una rentabilidad esperada dada.
    - ( ) c) No existe una única cartera sobre la frontera eficiente de solo acciones que sea óptima para todos los inversores sin introducir un activo libre de riesgo.
    - ( ) d) Para elegir la cartera óptima sobre la frontera eficiente hay que tener en cuenta la actitud de cada inversor ante el riesgo.

    > Correcta: a.<br>**Concepto:** la frontera eficiente reúne las carteras con máxima rentabilidad para cada riesgo y mínimo riesgo para cada rentabilidad; cada inversor elige en ella según su aversión al riesgo (curvas de indiferencia).<br>**Por qué a (es la incorrecta):** no hay carteras óptimas a la vez para cualquier inversor; cada uno tiene su punto.<br>**Por qué no las otras:** b) es la definición de cartera eficiente; c) sin activo libre de riesgo no hay una cartera única para todos; d) la elección depende de la actitud ante el riesgo. Las tres son ciertas.<br>**Idea:** frontera eficiente = conjunto de candidatas; la óptima es personal.<br>**Origen:** Banco T5-T6, pregunta 12.

1. Las acciones de la empresa X cotizan hoy a 10 € y tienen una covarianza con el mercado de 0,034; las de Y cotizan a 5 € y tienen una covarianza con el mercado de 0,015. La desviación típica de la cartera de mercado es del 21 %. Si un inversor posee 5.000 acciones de X y 5.000 acciones de Y, ¿cuál es la beta de su cartera?

    - ( ) a) 0,151
    - (x) b) 0,627
    - ( ) c) 0,718
    - ( ) d) Ninguna es correcta.

    > Correcta: b.<br>**Datos:** X: precio 10 €, $\operatorname{Cov}=0{,}034$; Y: precio 5 €, $\operatorname{Cov}=0{,}015$; $\sigma_M=21\%$; 5.000 acciones de cada una.<br>**Piden:** $\beta_P$.<br>**Fórmula:** $\beta_i=\operatorname{Cov}(R_i,R_M)/\sigma_M^2$; $\beta_P=\sum x_i\beta_i$ con pesos por valor.<br>**Cálculo:** valores 50.000 € y 25.000 €, luego $x_X=2/3$, $x_Y=1/3$. $\sigma_M^2=0{,}0441$; $\beta_X=0{,}7710$, $\beta_Y=0{,}3401$. $\beta_P=(2/3)(0{,}7710)+(1/3)(0{,}3401)=0{,}6274$.<br>**Por qué no las otras:** a) y c) no salen de ponderar por valor y dividir por $\sigma_M^2$ (por ejemplo, dividir por $\sigma_M$ en vez de $\sigma_M^2$ da 0,132 y pesos iguales dan 0,556); d) b) es cierta.<br>**Idea:** pesos por euros, no por número de acciones, y beta con la varianza del mercado.<br>**Origen:** Banco Bloque 2, pregunta 21.

1. Sea un mercado en el que la línea de equilibrio viene dada por $r_i = 4\% + \beta_i \cdot 12\%$. Si un título con $\beta = 0{,}6$ ofrece una rentabilidad esperada del 12,5 %, ¿qué recomendaría?

    - ( ) a) Está infravalorado; por tanto, no aconsejaría comprar.
    - (x) b) Está infravalorado; por tanto, aconsejaría comprar.
    - ( ) c) Está sobrevalorado; por tanto, aconsejaría comprar.
    - ( ) d) Está sobrevalorado; por tanto, no aconsejaría comprar.

    > Correcta: b.<br>**Datos:** SML $r_i=4\%+12\%\beta_i$; título con $\beta=0{,}6$ y $E=12{,}5\%$.<br>**Piden:** si está bien valorado y qué hacer.<br>**Fórmula:** rentabilidad exigida $r=r_f+\beta\cdot PRM$; si la esperada supera la exigida, está por encima de la SML.<br>**Cálculo:** $r=4\%+0{,}6(12\%)=11{,}2\%$. Ofrece $12{,}5\%>11{,}2\%$.<br>**Por qué no las otras:** a) si está infravalorado lo lógico es comprar; c) y d) no está sobrevalorado.<br>**Idea:** encima de la SML = precio bajo = comprar; debajo = precio alto = vender.<br>**Origen:** Examen Ordinario 2023-24, pregunta 5.

1. Si un título tiene una combinación de rendimiento esperado y beta que se sitúa por debajo de la Línea del Mercado de Títulos (SML), significa que:

    - ( ) a) El título no pertenece a la cartera de mercado.
    - ( ) b) Su precio de mercado es demasiado bajo.
    - (x) c) Su precio de mercado es demasiado alto.
    - ( ) d) Su precio de mercado no es relevante.

    > Correcta: c.<br>**Concepto:** la SML da la rentabilidad que el CAPM exige a cada beta. Un título por debajo ofrece menos de lo que exige su riesgo.<br>**Por qué c:** para ofrecer poca rentabilidad su precio actual tiene que ser alto: está sobrevalorado y conviene vender.<br>**Por qué no las otras:** a) puede pertenecer a la cartera de mercado; b) precio bajo correspondería a estar por encima de la SML; d) el precio es justo lo que explica la posición.<br>**Idea:** debajo de la SML = sobrevalorado.<br>**Origen:** Relación oficial, problema 38.

1. La acción A tiene una beta de 0,5 y una rentabilidad esperada del 7 %, y la acción B tiene una beta de 1,5 y una rentabilidad esperada del 15 %. Suponiendo que ambas están en equilibrio, la rentabilidad esperada del mercado y la prima por riesgo del mercado son, respectivamente:

    - ( ) a) 10,0 % y 5,0 %
    - ( ) b) 10,0 % y 4,0 %
    - (x) c) 11,0 % y 8,0 %
    - ( ) d) 11,0 % y 3,5 %

    > Correcta: c.<br>**Datos:** A con $\beta=0{,}5$ y $E=7\%$; B con $\beta=1{,}5$ y $E=15\%$; ambas en equilibrio.<br>**Piden:** $E(R_M)$ y la prima de mercado (PRM).<br>**Fórmula:** SML $E_i=r_f+\beta_i\cdot PRM$ para las dos y se restan.<br>**Cálculo:** $PRM=(15\%-7\%)/(1{,}5-0{,}5)=8\%$; $r_f=7\%-0{,}5(8\%)=3\%$; $E(R_M)=3\%+8\%=11\%$.<br>**Por qué no las otras:** a), b) y d) dan una pendiente o un $r_f$ que no cumplen a la vez las dos ecuaciones (con 10 % y 5 %, A exigiría 7,5 %).<br>**Idea:** dos títulos en equilibrio bastan para sacar la SML entera.<br>**Origen:** Relación oficial, problema 40.

1. De acuerdo con el modelo CAPM, indique cuál de las siguientes afirmaciones es correcta:

    - (x) a) La prima por riesgo esperada para una inversión con beta de 0,5 es la mitad de la prima por riesgo esperada del mercado.
    - ( ) b) La rentabilidad esperada para una inversión con beta 2 es el doble de la prima por riesgo esperada del mercado.
    - ( ) c) La rentabilidad del mercado es la mitad de la rentabilidad esperada de una inversión con beta 0,5.
    - ( ) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: a.<br>**Concepto:** prima de riesgo de un título $r_i-r_f=\beta_i[E(R_M)-r_f]$, proporcional a $\beta_i$; la rentabilidad total es $r_f$ más esa prima.<br>**Por qué a:** con $\beta=0{,}5$ la prima es la mitad de la del mercado.<br>**Por qué no las otras:** b) con $\beta=2$ la rentabilidad es $r_f+2\,PRM$, no $2\,PRM$; c) $E(R_M)=r_f+PRM$, que no es la mitad de $r_f+0{,}5\,PRM$; d) a) es cierta.<br>**Idea:** proporcional a beta es la prima, no la rentabilidad total.<br>**Origen:** Examen Enero 2022, pregunta 1.

1. Considere dos carteras: A con $\beta_A = 2{,}5$ y B con $\beta_B = -2{,}5$. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) Ante una variación en la rentabilidad del mercado, A experimentaría variaciones de mayor orden que B.
    - ( ) b) Ante una variación en la rentabilidad del mercado, B experimentaría variaciones de mayor orden que A.
    - (x) c) Ante una variación en la rentabilidad del mercado, A y B experimentarían variaciones de idéntico orden.
    - ( ) d) Ante una variación en la rentabilidad del mercado, ninguna experimentaría variación.

    > Correcta: c.<br>**Concepto:** la beta mide la sensibilidad al mercado: el signo da el sentido y $|\beta|$ la amplitud.<br>**Por qué c:** $|2{,}5|=|-2{,}5|$: ambas varían 2,5 veces lo que varía el mercado, en sentidos opuestos.<br>**Por qué no las otras:** a) y b) la amplitud es la misma; d) solo una beta nula no varía.<br>**Idea:** beta negativa no es menos riesgo de amplitud, es movimiento contrario.<br>**Origen:** Relación oficial, problema 39.

1. Indique cuál de las siguientes afirmaciones es incorrecta respecto al CAPM y sus alternativas:

    - ( ) a) La evidencia empírica muestra que la SML real es más plana de lo que predice el CAPM teórico y existen anomalías de tamaño y valor (Fama y French).
    - ( ) b) En la Teoría de Valoración por Arbitraje (APT) de Ross, la rentabilidad depende de varios factores macroeconómicos comunes y no exige identificar la cartera de mercado.
    - (x) c) El CAPM implica que si existiera una inversión con beta negativa, su rentabilidad esperada de equilibrio sería mayor que la tasa libre de riesgo.
    - ( ) d) El CAPM de consumo (Breeden) mide el riesgo por la sensibilidad de la rentabilidad ante cambios en el consumo agregado.

    > Correcta: c.<br>**Concepto:** SML $r_i=r_f+\beta_i[E(R_M)-r_f]$; con prima de mercado positiva, una beta negativa da $r_i<r_f$.<br>**Por qué c (es la incorrecta):** un título con $\beta<0$ actúa como seguro ante caídas del mercado, así que se conforma con menos que $r_f$, no con más.<br>**Por qué no las otras:** a) es la evidencia empírica (SML más plana, anomalías de tamaño y valor); b) describe bien la APT de Ross; d) describe bien el CAPM de consumo. Las tres son ciertas.<br>**Idea:** beta negativa ⇒ rentabilidad exigida menor que $r_f$.<br>**Origen:** Banco Bloque 2, pregunta 8.

1. Suponga que el tipo de interés sin riesgo es del 7 % y la rentabilidad esperada del mercado es del 15 %. Según el CAPM: 1.º) ¿cuál es la prima por riesgo del mercado?; 2.º) ¿qué rentabilidad se exige a una inversión con beta 1,25?; 3.º) si el mercado espera que una empresa ofrezca un 11 %, ¿cuál es su beta?; 4.º) si una inversión tiene beta 1,5 y rentabilidad esperada del 20 %, ¿su VAN es positivo o negativo?

    - ( ) a) 9 % / 15 % / 1,0 / VAN > 0
    - ( ) b) 8 % / 14 % / 0,7 / VAN < 0
    - ( ) c) 7 % / 15 % / 1,3 / VAN < 0
    - (x) d) 8 % / 17 % / 0,5 / VAN > 0

    > Correcta: d.<br>**Datos:** $r_f=7\%$, $E(R_M)=15\%$.<br>**Piden:** PRM; $r$ con $\beta=1{,}25$; $\beta$ si $r=11\%$; signo del VAN con $\beta=1{,}5$ y $E=20\%$.<br>**Fórmula:** $PRM=E(R_M)-r_f$; $r=r_f+\beta\cdot PRM$; $\beta=(r-r_f)/PRM$; VAN > 0 si la rentabilidad esperada supera la exigida.<br>**Cálculo:** $PRM=8\%$; $r=7\%+1{,}25(8\%)=17\%$; $\beta=(11-7)/8=0{,}5$; exigida $7\%+1{,}5(8\%)=19\%<20\%$, luego VAN > 0.<br>**Por qué no las otras:** a) la PRM no es 9 %; b) 14 % y 0,7 están mal y el VAN es positivo; c) la PRM no es 7 %.<br>**Idea:** rentabilidad esperada por encima de la SML ⇒ VAN positivo.<br>**Origen:** Relación oficial, problema 41.

<!-- Tema 6 · Presupuesto de capital con riesgo, betas y equivalentes ciertos -->

1. Una empresa presenta $r_D = 12\%$, $\beta_E = 1{,}5$, $r_f = 10\%$, $E(R_M) = 18\%$ y ratio $D/V = 0{,}5$. Indique cuáles son la rentabilidad exigida a las acciones ($r_E$), la beta de la deuda ($\beta_D$), el coste económico ($r_A$) y la beta de los activos ($\beta_A$):

    - ( ) a) $r_E = 22\%$, $\beta_D = 0{,}5$, $r_A = 17\%$, $\beta_A = 1{,}00$
    - (x) b) $r_E = 22\%$, $\beta_D = 0{,}25$, $r_A = 17\%$, $\beta_A = 0{,}875$
    - ( ) c) $r_E = 25\%$, $\beta_D = 0{,}25$, $r_A = 18{,}5\%$, $\beta_A = 0{,}875$
    - ( ) d) Ninguna de las anteriores es correcta.

    > Correcta: b.<br>**Datos:** $r_D=12\%$, $\beta_E=1{,}5$, $r_f=10\%$, $E(R_M)=18\%$ (PRM 8 %), $D/V=E/V=0{,}5$.<br>**Piden:** $r_E$, $\beta_D$, $r_A$ y $\beta_A$.<br>**Fórmula:** CAPM $r=r_f+\beta\cdot PRM$; empresa como cartera: $r_A=\frac DVr_D+\frac EVr_E$ y $\beta_A=\frac DV\beta_D+\frac EV\beta_E$.<br>**Cálculo:** $r_E=10\%+1{,}5(8\%)=22\%$; $12\%=10\%+8\%\beta_D\Rightarrow\beta_D=0{,}25$; $r_A=0{,}5(12\%)+0{,}5(22\%)=17\%$; $\beta_A=0{,}5(0{,}25)+0{,}5(1{,}5)=0{,}875$.<br>**Por qué no las otras:** a) $\beta_D=0{,}5$ daría $r_D=14\%$ y $\beta_A=1$ no cuadra; c) $r_E=25\%$ exigiría $\beta_E=1{,}875$; d) b) es cierta.<br>**Idea:** la beta y el coste de los activos son la media ponderada de deuda y acciones.<br>**Origen:** Relación oficial, problema 42.

1. La empresa Z presenta a valores de mercado un activo total de 300 (deuda $D = 150$, capital propio $E = 150$), con $\beta_D = 0{,}3$, $r_M = 16\%$, $r_f = 4\%$ y $r_A = 22\%$. Si decide sustituir 15 u.m. de fondos propios por deuda (de modo que $D' = 165$ y $E' = 135$) y $\beta_D$ pasa a ser 0,4, señale la respuesta correcta:

    - ( ) a) $r_A$ cae al 16,87 % y $r_D$ sube al 8,80 %.
    - ( ) b) $r_D$ pasa a ser del 7,60 % y $r_E$ sube al 38,13 %.
    - (x) c) $r_A$ sigue siendo el 22 %, $r_D$ sube al 8,80 % y $r_E$ sube al 38,13 %.
    - ( ) d) Ninguna de las anteriores es correcta.

    > Correcta: c.<br>**Datos:** $V=300$ ($D=150$, $E=150$); $r_A=22\%$, $r_f=4\%$, $r_M=16\%$ (PRM 12 %); tras el cambio $D'=165$, $E'=135$ y $\beta'_D=0{,}4$.<br>**Piden:** nuevos $r_A$, $r_D$ y $r_E$.<br>**Fórmula:** $r_A$ no cambia (mismos activos); $r_D=r_f+\beta_D\cdot PRM$; $r_E=r_A+\frac DE(r_A-r_D)$.<br>**Cálculo:** $r'_D=4\%+0{,}4(12\%)=8{,}80\%$; $r'_E=22\%+(165/135)(22\%-8{,}80\%)=22\%+16{,}13\%=38{,}13\%$.<br>**Por qué no las otras:** a) $r_A$ no cae, sigue en 22 %; b) 7,60 % es el $r_D$ antiguo ($\beta_D=0{,}3$), y con él $r_E$ sería 39,6 %; d) c) es cierta.<br>**Idea:** cambiar la financiación mueve $r_D$ y $r_E$, nunca $r_A$.<br>**Origen:** Relación oficial, problema 44.

1. Cuando una empresa modifica su estructura de capital incrementando la proporción de deuda sobre capital propio, permaneciendo constantes sus activos reales, podemos afirmar que:

    - ( ) a) La beta del activo ($\beta_A$) deberá incrementarse.
    - ( ) b) El coste de capital de la empresa ($r_A$) debe incrementarse porque aumenta la prima por riesgo del mercado.
    - ( ) c) El riesgo de mercado del capital propio y de la deuda no se verá afectado por esta medida.
    - (x) d) Ninguna de las anteriores es correcta.

    > Correcta: d.<br>**Concepto:** $\beta_A$ y $r_A$ dependen solo de los activos reales. Al subir $D/E$ con los mismos activos, $\beta_A$ y $r_A$ no cambian, y crece el riesgo del accionista: $\beta_E=\beta_A+\frac DE(\beta_A-\beta_D)$.<br>**Por qué d:** las tres afirmaciones son falsas.<br>**Por qué no las otras:** a) $\beta_A$ no cambia; b) $r_A$ no cambia y la prima de mercado no depende de la empresa; c) $\beta_E$ sube y, con mucha deuda, también $\beta_D$.<br>**Idea:** la deuda reparte el riesgo del negocio de otra forma, no lo cambia.<br>**Origen:** Relación oficial, problema 45.

1. Una empresa del sector de alimentación evalúa desarrollar un nuevo producto que tiene una beta superior a la beta media de los activos de la empresa. Si descuenta los flujos de caja esperados de ese proyecto al coste de capital medio de la empresa ($CMPC$), estará:

    - (x) a) Sobrevalorando el proyecto.
    - ( ) b) Infravalorando el proyecto.
    - ( ) c) Valorándolo correctamente porque el $CMPC$ sirve para cualquier producto de la empresa.
    - ( ) d) Usando una tasa independiente del riesgo sistemático.

    > Correcta: a.<br>**Concepto:** cada proyecto se descuenta a la tasa de su propio riesgo sistemático, $r=r_f+\beta_{\text{proy}}\cdot PRM$; el CMPC solo vale para proyectos con el riesgo medio de la empresa.<br>**Por qué a:** $\beta_{\text{proy}}>\beta_{\text{empresa}}$ ⇒ la tasa correcta es mayor que el CMPC; descontar al CMPC infla el VA y sobrevalora el proyecto.<br>**Por qué no las otras:** b) infravaloraría si su beta fuera menor que la media; c) el CMPC no sirve para proyectos de riesgo distinto; d) el CMPC sí refleja riesgo sistemático, el de la empresa media, no el del proyecto.<br>**Idea:** tasa demasiado baja ⇒ se aceptan proyectos arriesgados que no deberían.<br>**Origen:** Banco Bloque 2, pregunta 6.

1. Las acciones de Martian S.A. tienen una beta de 1,5 y una rentabilidad esperada de equilibrio del 15 %. La empresa estudia un proyecto cuya beta es de 2. Si la tasa libre de riesgo es del 6 %, debería aceptar el proyecto siempre que ofrezca una rentabilidad esperada superior al:

    - ( ) a) 20 %
    - ( ) b) 15 %
    - (x) c) 18 %
    - ( ) d) 12 %

    > Correcta: c.<br>**Datos:** acción con $\beta=1{,}5$ y $E=15\%$ en equilibrio; $r_f=6\%$; proyecto con $\beta=2$.<br>**Piden:** rentabilidad mínima exigida al proyecto.<br>**Fórmula:** CAPM $r=r_f+\beta\cdot PRM$.<br>**Cálculo:** $15\%=6\%+1{,}5\,PRM\Rightarrow PRM=6\%$. Proyecto: $6\%+2(6\%)=18\%$.<br>**Por qué no las otras:** a) 20 % no sale de la SML; b) 15 % es lo exigido a la acción ($\beta=1{,}5$), no al proyecto; d) 12 % es solo la prima $2\cdot6\%$, sin sumar $r_f$.<br>**Idea:** primero se saca la PRM con el título en equilibrio y luego se aplica la beta del proyecto.<br>**Origen:** Examen Julio 2020, pregunta 6.

1. Una empresa va a realizar un nuevo proyecto. El coste del capital propio de la empresa ($r_E$) será una buena tasa de descuento para valorar el proyecto si:

    - ( ) a) El nuevo proyecto y la empresa se financian exclusivamente con fondos propios, con independencia del riesgo del proyecto.
    - ( ) b) El nuevo proyecto tiene un riesgo menor que el de los activos actuales de la empresa.
    - ( ) c) El nuevo proyecto tiene un riesgo similar al de los activos actuales, cualquiera que sea la deuda de la empresa.
    - (x) d) El nuevo proyecto tiene el mismo riesgo económico que los activos actuales y la empresa se financia al 100 % con fondos propios.

    > Correcta: d.<br>**Concepto:** el coste de capital del proyecto es $r_A$ para su riesgo económico. Con deuda, $r_E=r_A+\frac DE(r_A-r_D)>r_A$; solo sin deuda $r_E=r_A$.<br>**Por qué d:** hacen falta dos condiciones: mismo riesgo económico que los activos actuales y financiación 100 % propia.<br>**Por qué no las otras:** a) falta que el riesgo del proyecto sea el mismo; b) con menos riesgo, $r_E$ sobrestima la tasa; c) con deuda, $r_E$ incluye el riesgo financiero y es mayor que $r_A$.<br>**Idea:** $r_E$ sirve de tasa solo si $D=0$ y el riesgo del proyecto es el de la empresa.<br>**Origen:** Adaptada de Banco Bloque 2, preguntas 34 y 38.

1. En empresas que presentan un apalancamiento operativo mayor (mayor proporción de costes fijos sobre el valor de los activos):

    - ( ) a) La beta de sus costes fijos es mayor que la beta de los ingresos, reduciendo $\beta_A$.
    - (x) b) Como los costes fijos son ciertos respecto al volumen de actividad ($\beta_{\text{CF}} = 0$), amplifican la sensibilidad del beneficio operativo y elevan $\beta_{\text{activos}}$.
    - ( ) c) La beta de los activos coincide siempre con la beta de los ingresos.
    - ( ) d) El apalancamiento operativo solo afecta al coste de la deuda, nunca a $\beta_A$.

    > Correcta: b.<br>**Concepto:** con costes fijos ciertos ($\beta_{CF}=0$), $\beta_{\text{activos}}=\beta_{\text{ingresos}}\left(1+\dfrac{VA(CF)}{VA(\text{activos})}\right)$.<br>**Por qué b:** más costes fijos amplifican la variación del beneficio operativo y suben $\beta_{\text{activos}}$.<br>**Por qué no las otras:** a) la beta de los costes fijos es 0, no mayor que la de los ingresos, y $\beta_A$ sube; c) solo coinciden si no hay costes fijos; d) el apalancamiento operativo afecta precisamente a $\beta_A$.<br>**Idea:** apalancamiento operativo alto ⇒ beta de los activos alta.<br>**Origen:** Relación oficial y Tema 6, diapositiva 23.

1. Una empresa farmacéutica con una cartera de proyectos bien diversificada evalúa un nuevo fármaco cuyo riesgo económico de mercado es igual al normal de la empresa, pero existe un 5 % de probabilidad de que las autoridades sanitarias no lo autoricen. La forma correcta de valorar el proyecto es:

    - ( ) a) Sumar una prima por riesgo específico a la tasa de descuento del negocio y mantener los flujos de éxito.
    - ( ) b) Descontar al tipo libre de riesgo porque el riesgo regulatorio es diversificable.
    - (x) c) Descontar a la tasa correspondiente al riesgo sistemático del negocio y corregir los flujos esperados en el numerador incorporando la probabilidad de fracaso.
    - ( ) d) Aumentar el tipo impositivo efectivo en los flujos operativos.

    > Correcta: c.<br>**Concepto:** la tasa de descuento solo remunera riesgo sistemático; los riesgos específicos (como una no autorización) se recogen en los flujos esperados del numerador.<br>**Por qué c:** se descuenta a la tasa del negocio y se calculan flujos esperados con la probabilidad de fracaso (95 % éxito, 5 % fracaso).<br>**Por qué no las otras:** a) añadir una prima por riesgo específico a la tasa es el error típico (penaliza de más y de forma arbitraria); b) el proyecto sigue teniendo el riesgo sistemático del negocio, no se descuenta a $r_f$; d) el tipo impositivo no tiene que ver con el riesgo.<br>**Idea:** riesgo diversificable ⇒ ajustar flujos, no tasa.<br>**Origen:** Banco Bloque 2, pregunta 36 / Caso farmacéutica Tema 6.

1. DUUSA S.A. estudia lanzar un software con una prueba piloto inicial de 2 años que cuesta 500.000 € hoy y no genera ingresos. Hay un 60 % de probabilidad de demanda satisfactoria; en ese caso, en $t = 2$ invertirá 5.000.000 € para obtener 700.000 €/año a perpetuidad (en caso contrario se retira). La fase piloto exige un 40 % de rentabilidad y la fase comercial un 12 %. ¿Cuál es el VAN del proyecto hoy?

    - ( ) a) -101.403,06 €
    - ( ) b) -1.839.285,71 €
    - ( ) c) -1.494.997,96 €
    - (x) d) -244.897,96 €

    > Correcta: d.<br>**Datos:** piloto: −500.000 € hoy, 2 años al 40 %; éxito 60 %: en $t=2$ invierte 5.000.000 € y cobra 700.000 €/año a perpetuidad al 12 %; fracaso: abandona (VAN 0).<br>**Piden:** VAN hoy.<br>**Fórmula:** hacia atrás: $VAN_2=-I_2+C/r$; $VAN_0=-I_0+\dfrac{p\cdot VAN_2}{(1+r_{\text{piloto}})^2}$.<br>**Cálculo:** $VAN_2=-5.000.000+700.000/0{,}12=833.333{,}33$ €. $VAN_0=-500.000+0{,}60\cdot833.333{,}33/1{,}40^2=-500.000+255.102{,}04=-244.897{,}96$ €.<br>**Por qué no las otras:** a) −101.403,06 € sale de traer el valor de $t=2$ al 12 % en vez de al 40 %; b) y c) no cuadran con el planteamiento por fases ni con la probabilidad de éxito.<br>**Idea:** cada fase se descuenta a la tasa de su riesgo; el piloto, muy arriesgado, al 40 %.<br>**Origen:** Banco Bloque 2, pregunta 40.

1. Un proyecto genera flujos esperados de 150 € en el año 1 y 225 € en el año 2. La tasa libre de riesgo es del 5 %, la beta del proyecto es 2 y la rentabilidad esperada del mercado es del 15 %. Indique cuál de las siguientes afirmaciones es incorrecta:

    - (x) a) El equivalente cierto del flujo del año 1 es de 178,57 €.
    - ( ) b) El coste de capital del proyecto es del 25 %.
    - ( ) c) El equivalente cierto del flujo del año 2 es de 158,76 €.
    - ( ) d) El coeficiente equivalente cierto $\alpha_1$ del año 1 es del 84 %.

    > Correcta: a.<br>**Datos:** $C_1=150$ €, $C_2=225$ €; $r_f=5\%$, $\beta=2$, $E(R_M)=15\%$.<br>**Piden:** la afirmación incorrecta.<br>**Fórmula:** $r=r_f+\beta\cdot PRM$; $EC_t=C_t\left(\dfrac{1+r_f}{1+r}\right)^t$; $\alpha_t=\left(\dfrac{1+r_f}{1+r}\right)^t$.<br>**Cálculo:** $r=5\%+2(10\%)=25\%$; $\alpha_1=1{,}05/1{,}25=0{,}84$; $EC_1=150\cdot0{,}84=126{,}00$ €; $EC_2=225\cdot0{,}84^2=158{,}76$ €.<br>**Por qué no las otras:** b) 25 % es correcto; c) 158,76 € es correcto; d) $\alpha_1=84\%$ es correcto. La a) es falsa: 178,57 € sale de invertir el cociente ($150\cdot1{,}25/1{,}05$).<br>**Idea:** el equivalente cierto siempre es menor que el flujo arriesgado ($\alpha<1$).<br>**Origen:** Relación oficial, problema 46.

1. Los equivalentes ciertos de un proyecto son 102 € en el año 1 y 95 € en el año 2. Con $r_f = 2\%$, $\text{PRM} = 5\%$ y $\beta = 0{,}9$, indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) El coeficiente equivalente cierto del año 2 es $\alpha_2 = 0{,}917$.
    - ( ) b) Los flujos esperados arriesgados son 106,50 € en el año 1 y 103,57 € en el año 2.
    - ( ) c) El valor actual del proyecto es de 191,31 €.
    - (x) d) Todas las afirmaciones anteriores son correctas.

    > Correcta: d.<br>**Datos:** equivalentes ciertos $EC_1 = 102$ € y $EC_2 = 95$ €; $r_f = 2\%$, $\text{PRM} = 5\%$, $\beta = 0{,}9$.<br>**Piden:** comprobar $\alpha_2$, los flujos arriesgados $C_1$ y $C_2$ y el valor actual.<br>**Fórmula:** $r = r_f + \beta\,\text{PRM}$; $\alpha_t = \left(\frac{1+r_f}{1+r}\right)^t$; $C_t = EC_t/\alpha_t$; $VA = \sum EC_t/(1+r_f)^t$.<br>**Cálculo:** $r = 2\% + 0{,}9 \cdot 5\% = 6{,}5\%$. $\alpha_1 = 1{,}02/1{,}065 = 0{,}9577$ y $\alpha_2 = 0{,}9577^2 = 0{,}9173$ (a cierta). $C_1 = 102/0{,}9577 = 106{,}50$ € y $C_2 = 95/0{,}9173 = 103{,}57$ € (b cierta). $VA = 102/1{,}02 + 95/1{,}02^2 = 100 + 91{,}31 = 191{,}31$ € (c cierta).<br>**Por qué no las otras:** a), b) y c) son ciertas por separado, así que la respuesta completa es la d).<br>**Idea:** los equivalentes ciertos se descuentan a $r_f$, nunca a $r$; los flujos arriesgados son siempre mayores que sus equivalentes ciertos.<br>**Origen:** Banco Bloque 2, pregunta 41.

1. Si el riesgo de mercado de un proyecto de inversión es el mismo a lo largo de todo su horizonte temporal ($\beta$ constante), podemos afirmar que:

    - ( ) a) La tasa de actualización ajustada al riesgo es la misma para todos los flujos y sus equivalentes ciertos crecen a una tasa constante.
    - ( ) b) La tasa de actualización ajustada al riesgo es la misma para todos los flujos, siendo constantes sus equivalentes ciertos.
    - (x) c) La tasa de actualización ajustada al riesgo es la misma para todos los flujos y los coeficientes equivalentes ciertos decrecen a una tasa constante por periodo.
    - ( ) d) La tasa de actualización ajustada al riesgo es creciente en el tiempo porque los flujos lejanos soportan mayor incertidumbre.

    > Correcta: c.<br>**Concepto:** si $\beta$ es constante, la tasa ajustada al riesgo $r = r_f + \beta\,\text{PRM}$ es la misma cada año, y el coeficiente equivalente cierto es $\alpha_t = \left(\frac{1+r_f}{1+r}\right)^t$.<br>**Por qué c:** como $\frac{1+r_f}{1+r} < 1$ es fijo, $\alpha_t$ se multiplica cada periodo por ese mismo factor: decrece a tasa constante, porque el riesgo se acumula de forma regular.<br>**Por qué no las otras:** a) no son los equivalentes ciertos los que crecen a tasa constante, sino los coeficientes los que decrecen; b) los coeficientes no son constantes, bajan con $t$; d) con $\beta$ constante la tasa no cambia, el mayor riesgo de los flujos lejanos ya lo recoge el exponente $t$.<br>**Idea:** tasa única implica riesgo acumulado creciente, no tasa creciente.<br>**Origen:** Relación oficial, problema 43 / Banco Bloque 2, pregunta 37.

1. Indique cuál de las siguientes afirmaciones sobre la evaluación de un proyecto con riesgo distinto al de la empresa es correcta:

    - ( ) a) Si no hay empresas comparables cotizadas, basta con usar el $CMPC$ histórico de la empresa.
    - ( ) b) Si el proyecto cambia tanto el riesgo económico como el financiero frente a la empresa actual, es válido aplicar el $CMPC$ medio sectorial directamente sin ajustar el endeudamiento.
    - (x) c) Cuando el riesgo económico y financiero del proyecto difiere del de la empresa, hay que estimar el coste de oportunidad de activos de riesgo equivalente en el mercado de capitales y ajustar al endeudamiento objetivo.
    - ( ) d) Siempre se debe descontar al tipo de interés del préstamo que financia el proyecto.

    > Correcta: c.<br>**Concepto:** si el proyecto tiene distinto riesgo económico y financiero que la empresa, su tasa debe ser el coste de oportunidad de activos de riesgo equivalente en el mercado (comparables puros), ajustado después al endeudamiento objetivo del proyecto.<br>**Por qué c:** es justo ese procedimiento: buscar el $r_A$ en el mercado de capitales y reapalancarlo con la deuda prevista.<br>**Por qué no las otras:** a) el $CMPC$ histórico refleja el riesgo de la empresa actual, no el del proyecto; b) una media sectorial lleva el endeudamiento del sector y hay que desapalancarla y reapalancarla; d) el tipo del préstamo es $r_D$ y no recoge el riesgo económico del proyecto.<br>**Idea:** la tasa depende del riesgo del proyecto, no de quien lo financia ni de la historia de la empresa.<br>**Origen:** Relación oficial, problema 56.

<!-- Tema 7 · Política de endeudamiento y Modigliani-Miller -->

1. Indique cuál de las siguientes afirmaciones sobre las Proposiciones de Modigliani y Miller (1958, sin impuestos) es correcta:

    - (x) a) La Proposición I afirma que el apalancamiento financiero no altera la riqueza del accionista, pero la Proposición II indica que la rentabilidad esperada del capital propio ($r_E$) crece con el ratio $D/E$ debido al mayor riesgo financiero que soportan los accionistas.
    - ( ) b) La Proposición I afirma que el apalancamiento financiero aumenta el valor de mercado de la empresa porque la deuda es más barata que las acciones.
    - ( ) c) La Proposición II afirma que $r_E$ crece con el ratio $D/V$ mientras $r_D$ sea distinto de cero.
    - ( ) d) La Proposición I exige que las empresas puedan endeudarse a un tipo menor que los particulares.

    > Correcta: a.<br>**Concepto:** en mercados perfectos sin impuestos, MM-I dice $V_L = V_U$ y MM-II dice $r_E = r_A + \frac{D}{E}(r_A - r_D)$.<br>**Por qué a:** la deuda no cambia el valor ni la riqueza del accionista (MM-I), pero sí el riesgo financiero que soporta, por lo que $r_E$ sube con $D/E$ (MM-II).<br>**Por qué no las otras:** b) MM-I dice lo contrario: la deuda barata se compensa con un $r_E$ más alto y el valor no cambia; c) el ratio de MM-II es $D/E$, no $D/V$; d) MM supone que los particulares se endeudan en las mismas condiciones que las empresas (apalancamiento casero), no a un tipo menor.<br>**Idea:** MM-I habla del valor; MM-II, de la rentabilidad exigida a las acciones, con $D/E$.<br>**Origen:** Relación oficial, problema 49 y Examen Ordinario 2023-24, pregunta 3.

1. Bajo las hipótesis de Modigliani y Miller sin impuestos, si $r_A = 8\%$ y $r_D = 9\%$, ¿qué ocurre con la rentabilidad exigida al capital propio ($r_E$) al aumentar el ratio deuda/fondos propios ($D/E$)?

    - ( ) a) Aumenta linealmente porque la deuda siempre eleva $r_E$.
    - (x) b) Decrece, porque el diferencial $(r_A - r_D)$ en la Proposición II es negativo.
    - ( ) c) Permanece constante e igual al 8 %.
    - ( ) d) Se hace igual al 9 % independientemente del nivel de deuda.

    > Correcta: b.<br>**Datos:** $r_A = 8\%$ y $r_D = 9\%$.<br>**Piden:** cómo varía $r_E$ al aumentar $D/E$.<br>**Fórmula:** MM-II, $r_E = r_A + \frac{D}{E}(r_A - r_D)$.<br>**Cálculo:** la pendiente es $r_A - r_D = 8\% - 9\% = -1\%$, negativa; cada aumento de $D/E$ reduce $r_E$ para que $r_A$ siga en el 8 %.<br>**Por qué no las otras:** a) la deuda solo eleva $r_E$ si $r_A > r_D$, que aquí no ocurre; c) $r_E$ solo vale el 8 % si $D/E = 0$; d) no hay ninguna razón para que $r_E$ se fije en el 9 %.<br>**Idea:** el signo del efecto lo da $(r_A - r_D)$; caso raro, pero la fórmula se aplica igual.<br>**Origen:** Relación oficial, problema 50.

1. En mercados perfectos sin impuestos, las empresas A ($D/V = 10\%$) y B ($D/V = 30\%$) son idénticas en todo salvo en su estructura de capital. Un inversor compra el 40 % de las acciones de B. ¿Qué estrategia alternativa en A le proporciona exactamente los mismos flujos de caja?

    - ( ) a) Invertir el 40 % en acciones de A y prestar el 4 % de $V$ a la tasa libre de riesgo.
    - (x) b) Invertir el 40 % en acciones de A y endeudarse personalmente por un 8 % de $V$ a la tasa libre de riesgo.
    - ( ) c) Invertir el 40 % en acciones de A y endeudarse por un 4 % de $V$ a la tasa libre de riesgo.
    - ( ) d) Invertir el 40 % en acciones de A y prestar el 8 % de $V$ a la tasa libre de riesgo.

    > Correcta: b.<br>**Datos:** A con $D/V = 10\%$ y B con $D/V = 30\%$, mismo $V$ y mismo $\text{BAIT}$; el inversor compra el 40 % de las acciones de B.<br>**Piden:** la estrategia en A que da los mismos flujos.<br>**Fórmula:** apalancamiento casero: comprar el mismo porcentaje de acciones de A y endeudarse personalmente por ese porcentaje de la diferencia de deuda, $0{,}40(D_B - D_A)$.<br>**Cálculo:** en B tiene $0{,}40 \cdot 0{,}70V = 0{,}28V$ con deuda implícita $0{,}40 \cdot 0{,}30V = 0{,}12V$. En A compra $0{,}40 \cdot 0{,}90V = 0{,}36V$ con deuda implícita $0{,}04V$. Le faltan $0{,}12V - 0{,}04V = 0{,}08V$ de deuda, que pide prestados: desembolso neto $0{,}36V - 0{,}08V = 0{,}28V$ y flujo $0{,}40\,\text{BAIT} - r_D \cdot 0{,}12V$, igual que en B.<br>**Por qué no las otras:** a) y d) prestar va en sentido contrario, reduce el apalancamiento; c) el 4 % es la deuda que ya lleva A, no la que falta.<br>**Idea:** para copiar una empresa más endeudada, el inversor se endeuda él mismo por la diferencia.<br>**Origen:** Banco Bloque 2, pregunta 48.

1. Indique cuál de las siguientes afirmaciones respecto a la Proposición I de Modigliani y Miller (sin impuestos) es falsa:

    - ( ) a) La financiación mediante deuda en lugar de capital propio no influye sobre el valor de mercado total de la empresa.
    - ( ) b) La estructura financiera no altera el coste de oportunidad del capital ($r_A$) de los activos de la empresa.
    - (x) c) La elección entre deuda a corto plazo y deuda a largo plazo influye sobre el valor de la empresa.
    - ( ) d) La decisión de inversión puede separarse de la decisión de financiación.

    > Correcta: c.<br>**Concepto:** MM-I (sin impuestos): el valor depende solo de los activos, $V_L = V_U$; ninguna decisión de financiación crea ni destruye valor.<br>**Por qué c:** es la falsa; el plazo de la deuda (corto o largo) es una decisión de financiación más y tampoco influye en el valor.<br>**Por qué no las otras:** a) es la propia MM-I; b) $r_A$ depende del riesgo de los activos, no de cómo se financian; d) si la financiación no altera el valor, se puede decidir la inversión por separado.<br>**Idea:** en MM sin impuestos no importa ni cuánta deuda ni de qué tipo; ojo, piden la falsa.<br>**Origen:** Banco Bloque 2, pregunta 47.

1. Según los defensores de la Posición Tradicional sobre la estructura de capital, indique la respuesta correcta:

    - (x) a) $r_E$ crece primero más despacio que lo predicho por MM-II (porque con deuda moderada los accionistas apenas perciben el riesgo financiero) y después más rápido; $r_D$ permanece estable hasta cierto umbral y luego sube.
    - ( ) b) $r_E$ crece desde el principio a mayor ritmo que en MM-II y $r_D$ decrece de forma continua.
    - ( ) c) No existe estructura financiera óptima porque el coste medio del capital $r_A$ es plano en forma de recta horizontal.
    - ( ) d) La estructura óptima se alcanza en el punto donde se maximiza el coste de capital $r_A$.

    > Correcta: a.<br>**Concepto:** la Posición Tradicional sostiene que con deuda moderada $r_E$ sube más despacio que en MM-II y $r_D$ apenas cambia; con mucha deuda ambos se disparan. Así $r_A$ tiene forma de U y hay una estructura óptima.<br>**Por qué a:** describe esos dos tramos: $r_E$ primero lento y luego rápido, $r_D$ estable hasta un umbral y luego al alza.<br>**Por qué no las otras:** b) $r_E$ no sube más rápido al principio y $r_D$ no baja; c) $r_A$ plano es la tesis de MM, no la tradicional; d) el óptimo está donde $r_A$ es mínimo (y $V$ máximo), no máximo.<br>**Idea:** tradicional = $r_A$ en U con mínimo; MM = $r_A$ plano.<br>**Origen:** Relación oficial, problema 51 / Examen Enero 2022, pregunta 3.

1. De acuerdo con la Posición Tradicional, señale cuál de las siguientes afirmaciones es correcta:

    - ( ) a) La estructura financiera óptima se alcanza cuando se maximiza el coste de capital $r_A$.
    - ( ) b) Para cualquier nivel de endeudamiento, aumentar la deuda reduce siempre el valor de la empresa.
    - (x) c) Una disminución del endeudamiento reduce el valor de mercado de la empresa cuando el nivel de endeudamiento previo es bajo (por debajo del óptimo).
    - ( ) d) Ninguna de las anteriores es correcta.

    > Correcta: c.<br>**Concepto:** en la Posición Tradicional $r_A$ forma una U; a la izquierda del mínimo, más deuda baja $r_A$ y sube $V$.<br>**Por qué c:** si el endeudamiento está por debajo del óptimo, quitar deuda mueve la empresa hacia la izquierda, sube $r_A$ y baja su valor de mercado.<br>**Por qué no las otras:** a) el óptimo es el mínimo de $r_A$, no el máximo; b) aumentar deuda solo reduce el valor a la derecha del óptimo, no para cualquier nivel; d) como c es correcta, d no puede serlo.<br>**Idea:** el efecto de la deuda depende de a qué lado del óptimo esté la empresa.<br>**Origen:** Examen Ordinario 2024-25, pregunta 4.

1. En una economía con Impuesto sobre Sociedades (MM 1963), indique cuál de las siguientes afirmaciones es correcta respecto a los ahorros fiscales de la deuda:

    - (x) a) El valor actual de los ahorros fiscales es un activo con valor para la empresa, y en el caso de deuda fija perpetua asciende a $t_c \cdot D$.
    - ( ) b) El valor actual de los ahorros fiscales es un pasivo exigible frente a Hacienda.
    - ( ) c) El valor actual de los ahorros fiscales perpetuos equivale simplemente a $t_c \cdot r_D$.
    - ( ) d) La inclusión del Impuesto sobre Sociedades hace que $V_L = V_U$ siga siendo válida.

    > Correcta: a.<br>**Concepto:** con Impuesto sobre Sociedades los intereses son deducibles y generan un ahorro anual $t_c r_D D$. Con deuda fija perpetua se descuenta a $r_D$: $VA(\text{AF}) = t_c r_D D / r_D = t_c D$, y $V_L = V_U + t_c D$.<br>**Por qué a:** el ahorro fiscal es un activo que se suma al valor de la empresa y en deuda perpetua vale $t_c D$.<br>**Por qué no las otras:** b) no es una deuda con Hacienda, es un menor pago de impuestos; c) $t_c r_D$ es un tanto por uno, ni siquiera es el ahorro anual (falta multiplicar por $D$); d) con impuestos ya no se cumple $V_L = V_U$.<br>**Idea:** ahorro anual $t_c r_D D$; valor del ahorro perpetuo $t_c D$.<br>**Origen:** Banco Bloque 2, pregunta 53.

1. Según la Teoría del Equilibrio (*Trade-Off*), el nivel de endeudamiento óptimo de una empresa se alcanza cuando:

    - ( ) a) El valor actual acumulado de los ahorros fiscales supera al valor actual de los costes de insolvencia.
    - ( ) b) El valor actual de los ahorros fiscales es menor que el de los costes de insolvencia.
    - (x) c) El ahorro fiscal marginal de un euro adicional de deuda iguala exactamente al incremento del valor actual de los costes esperados de insolvencia provocado por ese endeudamiento adicional.
    - ( ) d) La deuda representa el 100 % del pasivo de la empresa.

    > Correcta: c.<br>**Concepto:** Teoría del Equilibrio: $V_L = V_U + VA(\text{AF}) - VA(\text{Costes de insolvencia})$. Más deuda aporta ahorro fiscal pero también más costes esperados de insolvencia.<br>**Por qué c:** el valor es máximo cuando el ahorro fiscal del último euro de deuda iguala el aumento de los costes de insolvencia que provoca (igualdad marginal).<br>**Por qué no las otras:** a) y b) comparan cuantías totales acumuladas, no marginales; d) el 100 % de deuda sería el resultado de MM con impuestos sin costes de insolvencia, justo lo que esta teoría corrige.<br>**Idea:** el óptimo se busca en el margen: beneficio marginal = coste marginal.<br>**Origen:** Relación oficial, problema 53.

1. Una empresa presenta un valor de mercado de sus activos de 75 € (circulante 50 €, fijo 25 €), deuda de mercado 50 € (nominal al vencimiento en un año de 100 €) y capital propio de 25 €. El directivo decide emprender un proyecto muy arriesgado que consume la tesorería y ofrece 20 € (5 %) o 10 € (95 %) dentro de un año, con $VAN = -12$ €. Esta decisión ilustra:

    - ( ) a) El problema de subinversión que beneficia a los obligacionistas.
    - ( ) b) Una decisión que aumenta la riqueza total de la empresa gracias al escudo fiscal.
    - (x) c) El juego de traslación de riesgos en insolvencia técnica, que enfrenta a accionistas y obligacionistas perjudicando la garantía de estos últimos.
    - ( ) d) El teorema de separación de Fisher.

    > Correcta: c.<br>**Concepto:** cuando la empresa está en insolvencia técnica, los accionistas tienen poco que perder y les conviene apostar: si sale bien ganan ellos, si sale mal pierden los acreedores (traslación de riesgos).<br>**Por qué c:** los activos valen 75 € frente a 100 € de nominal de la deuda; el directivo acepta un proyecto muy arriesgado con $VAN = -12$ € que gasta la tesorería, es decir, la garantía de los obligacionistas.<br>**Por qué no las otras:** a) la subinversión es rechazar proyectos con $VAN > 0$, y aquí se invierte en uno con $VAN < 0$, lo que perjudica a los obligacionistas; b) un $VAN$ negativo reduce el valor total y no hay escudo fiscal en juego; d) el teorema de Fisher trata la separación entre consumo e inversión, no conflictos de agencia.<br>**Idea:** «cara gano yo, cruz pierdes tú»: se acepta un $VAN < 0$ porque el riesgo lo pagan otros.<br>**Origen:** Relación oficial, problema 55.

1. Cuando una empresa se encuentra en situación próxima a la insolvencia financiera, podemos afirmar que:

    - ( ) a) A los obligacionistas les interesan proyectos con elevado riesgo económico.
    - ( ) b) A los accionistas les interesan proyectos seguros con bajo riesgo económico aunque exijan aportar nuevo capital.
    - ( ) c) Accionistas y obligacionistas tienen exactamente los mismos intereses gracias a MM-I.
    - (x) d) A los accionistas les interesan proyectos de inversión con elevado riesgo económico, mientras que los obligacionistas prefieren proyectos conservadores.

    > Correcta: d.<br>**Concepto:** en una empresa endeudada, las acciones se comportan como una opción de compra sobre los activos: más volatilidad sube su valor y baja el de la deuda.<br>**Por qué d:** cerca de la quiebra los accionistas prefieren proyectos arriesgados y los obligacionistas, conservadores; es un conflicto de agencia.<br>**Por qué no las otras:** a) a los obligacionistas el riesgo solo les perjudica, porque su cobro máximo está limitado; b) los accionistas no quieren aportar capital nuevo para proyectos seguros que benefician sobre todo a los acreedores; c) MM-I supone mercados perfectos y aquí hay costes de insolvencia y conflictos.<br>**Idea:** cerca de la quiebra, accionistas = riesgo; obligacionistas = prudencia.<br>**Origen:** Relación oficial, problema 54 y Examen Ordinario 2024-25, pregunta 5.

1. En una empresa en insolvencia financiera, si existe tesorería disponible, ¿qué postura mantienen los accionistas respecto a repartir un dividendo extraordinario en efectivo?

    - ( ) a) No les interesa repartirlo porque descapitalizaría la empresa y perjudicaría por igual a accionistas y obligacionistas.
    - (x) b) Les interesa repartirlo (juego de "ordeñar la propiedad" o "toma el dinero y corre"), ya que cobran efectivo hoy mientras la pérdida de garantía recae principalmente sobre los obligacionistas.
    - ( ) c) Prefieren destinarla íntegramente a proyectos seguros de $VAN$ reducido que aseguren el cobro de la deuda.
    - ( ) d) Es indiferente porque la política de dividendos siempre es irrelevante incluso en quiebra.

    > Correcta: b.<br>**Concepto:** en insolvencia los accionistas pueden sacar valor de la empresa antes de que llegue a los acreedores («ordeñar la propiedad» o «toma el dinero y corre»).<br>**Por qué b:** un dividendo extraordinario les da efectivo hoy y reduce los activos que garantizan la deuda; la pérdida recae sobre los obligacionistas.<br>**Por qué no las otras:** a) el perjuicio no es igual para ambos: el accionista cobra y el obligacionista pierde garantía; c) invertir en proyectos seguros beneficia sobre todo a los acreedores; d) la irrelevancia de los dividendos exige mercados perfectos, no se cumple en insolvencia.<br>**Idea:** en insolvencia el accionista prefiere el dinero en mano antes que dejarlo como garantía.<br>**Origen:** Banco Bloque 2, pregunta 46.

<!-- Tema 8 · Coste medio ponderado del capital después de impuestos (CMPC*) y VAA corto -->

1. La empresa Lauson S.A. se financia hoy al 100 % con fondos propios, exigiendo los accionistas un 14 %. El director financiero plantea cambiar la estructura a un 45 % de deuda con coste del 9,5 % y un 55 % de fondos propios, con tipo impositivo del 25 %. Tras la alteración de la estructura de capital, indique la afirmación correcta:

    - ( ) a) La rentabilidad exigida por el accionista ascenderá al 14 %.
    - ( ) b) El coste de oportunidad del capital ($r_A$) será del 12,93 %.
    - ( ) c) El coste medio ponderado del capital después de impuestos ($CMPC^{\ast}$) será del 17,68 %.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d.<br>**Datos:** sin deuda $r_E = r_A = 14\%$; nueva estructura $D/V = 45\%$, $E/V = 55\%$; $r_D = 9{,}5\%$; $t_c = 25\%$.<br>**Piden:** $r_E$, $r_A$ y $CMPC^{\ast}$ tras el cambio.<br>**Fórmula:** método de los tres pasos: 1) $r_A$ no cambia; 2) $r'_E = r_A + \frac{D}{E}(r_A - r_D)$; 3) $CMPC^{\ast} = \frac{D}{V} r_D (1 - t_c) + \frac{E}{V} r'_E$.<br>**Cálculo:** $r_A = 14\%$. $r'_E = 14\% + \frac{0{,}45}{0{,}55}(14\% - 9{,}5\%) = 14\% + 3{,}68\% = 17{,}68\%$. $CMPC^{\ast} = 0{,}45 \cdot 9{,}5\% \cdot 0{,}75 + 0{,}55 \cdot 17{,}68\% = 3{,}21\% + 9{,}72\% = 12{,}93\%$.<br>**Por qué no las otras:** a) $r_E$ sube al 17,68 %, el 14 % era sin deuda; b) el 12,93 % es el $CMPC^{\ast}$, no $r_A$ (que sigue en el 14 %); c) el 17,68 % es $r_E$, no el $CMPC^{\ast}$.<br>**Idea:** los números aparecen pero con las etiquetas cruzadas; comprobar siempre a qué magnitud corresponde cada cifra.<br>**Origen:** Examen Ordinario 2023-24, pregunta 1.

1. Blue Corp, que cotiza en mercados secundarios, presenta la siguiente estructura de capital deducida de su balance **a valores contables**: deuda $D = 4.095.000$ €, acciones preferentes $P = 2.002.000$ € y acciones ordinarias $E = 3.003.000$ €, con costes respectivos $r_D = 3\%$, $r_P = 8\%$ y $r_E = 12\%$. Si el tipo del Impuesto sobre Sociedades es del 35 %, el $CMPC^{\ast}$ de Blue Corp es aproximadamente:

    - ( ) a) 6,60 %
    - ( ) b) 7,07 %
    - ( ) c) 6,45 %
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d.<br>**Datos:** $D = 4.095.000$ €, $P = 2.002.000$ €, $E = 3.003.000$ € a valores contables; $r_D = 3\%$, $r_P = 8\%$, $r_E = 12\%$; $t_c = 35\%$; la empresa cotiza.<br>**Piden:** el $CMPC^{\ast}$.<br>**Fórmula:** $CMPC^{\ast} = \frac{D}{V} r_D (1 - t_c) + \frac{P}{V} r_P + \frac{E}{V} r_E$, con pesos a valores de mercado.<br>**Cálculo:** con los pesos contables ($V = 9.100.000$ €) saldría $0{,}45 \cdot 3\% \cdot 0{,}65 + 0{,}22 \cdot 8\% + 0{,}33 \cdot 12\% = 0{,}88\% + 1{,}76\% + 3{,}96\% = 6{,}60\%$, pero esos pesos no sirven: faltan la capitalización bursátil y el valor de mercado de deuda y preferentes.<br>**Por qué no las otras:** a) 6,60 % es el cálculo con pesos contables; b) 7,07 % sale además de olvidar el efecto fiscal de la deuda ($0{,}45 \cdot 3\% + 1{,}76\% + 3{,}96\%$); c) 6,45 % no corresponde a ningún cálculo válido.<br>**Idea:** el $CMPC^{\ast}$ se pondera siempre a valores de mercado; si la empresa cotiza y solo dan valores contables, no se puede calcular.<br>**Origen:** Examen Enero 2022, pregunta 5 (la hoja de soluciones del examen marca la d).

1. A una empresa financiada al 50 % con deuda y fondos propios se le plantea un proyecto de idéntico riesgo económico, pero financiado en un 60 % con deuda. Indique la afirmación correcta para evaluar el proyecto incluyendo efectos financieros:

    - ( ) a) Basta con usar el $CMPC^{\ast}$ actual porque el riesgo económico es el mismo.
    - ( ) b) Debe descontarse únicamente al coste de oportunidad del capital $r_A$.
    - (x) c) No se puede aplicar directamente el $CMPC^{\ast}$ actual de la empresa porque el proyecto presenta distinto riesgo financiero (ratio $D/V$ distinto); hay que recalcularlo con los tres pasos o usar el $VAA$.
    - ( ) d) Basta con cambiar las ponderaciones $D/V$ y $E/V$ en el $CMPC^{\ast}$ dejando fijos $r_D$ y $r_E$.

    > Correcta: c.<br>**Concepto:** el $CMPC^{\ast}$ actual de la empresa solo sirve para un proyecto con el mismo riesgo económico y la misma proporción $D/V$.<br>**Por qué c:** el riesgo económico coincide, pero $D/V$ pasa del 50 % al 60 %; cambia el riesgo financiero y con él $r_E$, así que hay que recalcular con los tres pasos o valorar por $VAA$.<br>**Por qué no las otras:** a) ignora que cambia el riesgo financiero; b) descontar a $r_A$ da el $VAN$ del caso base, sin efectos financieros, y el enunciado los pide; d) al cambiar $D/V$ cambia $r_E$ por MM-II, no basta con tocar las ponderaciones.<br>**Idea:** mismo riesgo económico no basta; también tiene que coincidir el endeudamiento.<br>**Origen:** Banco Bloque 2, pregunta 33.

1. Indique cuál de las siguientes afirmaciones sobre el $CMPC$ después de impuestos ($CMPC^{\ast}$) es correcta:

    - (x) a) Su utilización supone que la empresa reequilibra la cuantía de deuda en cada periodo, de forma que el ratio deuda sobre valor del proyecto ($D/V$) permanezca constante durante toda su vida económica.
    - ( ) b) Su utilización supone que el proyecto soporta una cuantía absoluta de deuda constante en euros durante toda su vida económica.
    - ( ) c) Incluye automáticamente costes de emisión de acciones, subvenciones y costes de insolvencia sin ajustes adicionales.
    - ( ) d) Coincide siempre con el $VAA$ calculado bajo la hipótesis de deuda fija.

    > Correcta: a.<br>**Concepto:** el $CMPC^{\ast}$ supone que la deuda se reequilibra en cada periodo para mantener $D/V$ constante y que el único efecto financiero es el ahorro fiscal de los intereses.<br>**Por qué a:** es exactamente esa hipótesis de reequilibrio.<br>**Por qué no las otras:** b) una deuda constante en euros es la hipótesis de deuda fija, propia del $VAA$ a $r_D$; c) costes de emisión, subvenciones o costes de insolvencia hay que añadirlos aparte, por ejemplo con el $VAA$; d) el $CMPC^{\ast}$ coincide con el $VAA$ bajo deuda reequilibrada, no bajo deuda fija.<br>**Idea:** $CMPC^{\ast}$ = $D/V$ constante = deuda reequilibrada.<br>**Origen:** Examen Ordinario 2024-25, pregunta 8.

1. En relación con el método del Valor Actual Ajustado ($VAA$) y el $CMPC^{\ast}$, señale la afirmación correcta:

    - ( ) a) El $VA$ de los ahorros fiscales bajo deuda fija es menor que bajo deuda reequilibrada.
    - ( ) b) El $VAN$ descontado al $CMPC^{\ast}$ coincide con el $VAA$ calculado bajo deuda fija.
    - (x) c) El $VAA$ calculado bajo deuda reequilibrada es menor que el $VAA$ calculado bajo deuda fija (para igual deuda inicial) y coincide con el $VAN$ obtenido al descontar al $CMPC^{\ast}$.
    - ( ) d) En el $VAA$, el $VAN_{\text{caso base}}$ se descuenta al tipo libre de riesgo $r_f$.

    > Correcta: c.<br>**Concepto:** $VAA = VAN_{\text{caso base}} + VA(\text{efectos financieros})$. Con deuda fija el ahorro fiscal tiene el riesgo de la deuda y se descuenta a $r_D$; con deuda reequilibrada tiene el riesgo de los activos y se descuenta a $r_A$.<br>**Por qué c:** como $r_A > r_D$, el $VA(\text{AF})$ reequilibrado es menor, así que su $VAA$ también lo es; y es el que coincide con descontar al $CMPC^{\ast}$.<br>**Por qué no las otras:** a) es al revés: el $VA$ del ahorro fiscal bajo deuda fija es mayor; b) el $CMPC^{\ast}$ coincide con el $VAA$ reequilibrado, no con el de deuda fija; d) el caso base se descuenta a $r_A$, no a $r_f$.<br>**Idea:** fija → $r_D$ → más valor; reequilibrada → $r_A$ → menos valor = $CMPC^{\ast}$.<br>**Origen:** Relación oficial, problemas 57 y 58 / Examen Ordinario 2024-25, pregunta 7.

1. Un proyecto de inversión con un coste de oportunidad del capital $r_A = 25\%$ se financia con un préstamo americano de 1.000.000 € a 2 años. Si el valor actual de los ahorros fiscales ($VAAF$) es de 12.960 € bajo la hipótesis de deuda reequilibrada y el tipo impositivo es del 30 %, ¿cuál es el coste de la deuda $r_D$?

    - ( ) a) 10 %
    - ( ) b) 5 %
    - (x) c) 3 %
    - ( ) d) Ninguna de las anteriores es correcta.

    > Correcta: c.<br>**Datos:** préstamo americano de 1.000.000 € a 2 años; $r_A = 25\%$; $VAAF = 12.960$ € con deuda reequilibrada; $t_c = 30\%$.<br>**Piden:** el coste de la deuda $r_D$.<br>**Fórmula:** ahorro fiscal anual $AF = t_c\, r_D\, D$; con deuda reequilibrada se descuenta a $r_A$: $VAAF = AF\left(\frac{1}{1{,}25} + \frac{1}{1{,}25^2}\right)$.<br>**Cálculo:** $AF = 0{,}30 \cdot r_D \cdot 1.000.000 = 300.000\, r_D$. $12.960 = 300.000\, r_D (0{,}80 + 0{,}64) = 432.000\, r_D$, luego $r_D = 12.960/432.000 = 0{,}03 = 3\%$.<br>**Por qué no las otras:** a) con el 10 % saldría $VAAF = 43.200$ €; b) con el 5 %, $21.600$ €; d) el 3 % encaja exactamente.<br>**Idea:** en préstamo americano el principal no se amortiza, el ahorro fiscal es igual cada año; con reequilibrio se descuenta a $r_A$.<br>**Origen:** Banco Bloque 2, pregunta 67.

1. Si una empresa asume un endeudamiento permanente de 10.000 € al 7 % de interés y la tasa impositiva es del 25 %, el valor actual de los ahorros fiscales por intereses será:

    - ( ) a) 175 €
    - (x) b) 2.500 €
    - ( ) c) 700 €
    - ( ) d) La información suministrada es insuficiente para calcularlo.

    > Correcta: b.<br>**Datos:** deuda permanente $D = 10.000$ €; $r_D = 7\%$; $t_c = 25\%$.<br>**Piden:** el valor actual de los ahorros fiscales.<br>**Fórmula:** deuda fija perpetua: $VA(\text{AF}) = \frac{t_c r_D D}{r_D} = t_c D$.<br>**Cálculo:** ahorro anual $10.000 \cdot 0{,}07 \cdot 0{,}25 = 175$ €; $VA(\text{AF}) = 175/0{,}07 = 0{,}25 \cdot 10.000 = 2.500$ €.<br>**Por qué no las otras:** a) 175 € es el ahorro de un solo año; c) 700 € son los intereses anuales; d) faltaría información solo si la deuda fuese reequilibrada (habría que conocer $r_A$), pero «permanente» indica deuda fija.<br>**Idea:** deuda permanente → se descuenta a $r_D$ → $VA = t_c D$ (como en $V_L = V_U + t_c D$).<br>**Origen:** Banco Bloque 2, pregunta 68 (el banco no trae clave oficial).

1. En un contexto de empresas con impuestos, un incremento en el coeficiente de endeudamiento manteniendo el mismo riesgo económico y la hipótesis de $D/V$ constante provoca:

    - (x) a) Una disminución del $CMPC^{\ast}$ debido al mayor ahorro fiscal por intereses (en ausencia de costes de insolvencia).
    - ( ) b) Un aumento del $CMPC^{\ast}$ porque la deuda aumenta el riesgo financiero.
    - ( ) c) Ninguna variación en el $CMPC^{\ast}$ porque en Modigliani-Miller el coste de capital es siempre invariante.
    - ( ) d) Una reducción del coste de los recursos propios $r_E$.

    > Correcta: a.<br>**Concepto:** con impuestos y $D/V$ constante, el método de los tres pasos da $CMPC^{\ast} = r_A - t_c\, r_D \frac{D}{V}$: a más deuda, menor $CMPC^{\ast}$ por el ahorro fiscal.<br>**Por qué a:** si el riesgo económico ($r_A$) no cambia, al subir $D/V$ crece el término que se resta, y sin costes de insolvencia nada lo compensa.<br>**Por qué no las otras:** b) la subida de $r_E$ por el riesgo financiero ya está recogida y no anula el ahorro fiscal; c) la invariancia del coste de capital es de MM sin impuestos; d) más deuda eleva $r_E$ (MM-II), no lo reduce.<br>**Idea:** con impuestos la deuda abarata el $CMPC^{\ast}$; sin impuestos el coste de capital no cambia.<br>**Origen:** Test 2.º parcial DF-II, pregunta 5.

<!-- Ampliación · Tema 5 · Riesgo, diversificación, Markowitz, CML y CAPM/SML -->

1. ¿Qué mide el riesgo en un proyecto de inversión?

    - (x) a) La variabilidad de los flujos de caja esperados.
    - ( ) b) Los beneficios contables de la empresa.
    - ( ) c) La relación entre ingresos y costes operativos.
    - ( ) d) El crecimiento esperado de la inversión.

    > Correcta: a.<br>**Concepto:** el riesgo es la incertidumbre sobre los resultados futuros y se mide por la dispersión (varianza o desviación típica) de los flujos o rentabilidades respecto a su valor esperado.<br>**Por qué a:** la variabilidad de los flujos de caja esperados es justo esa dispersión.<br>**Por qué no las otras:** b) los beneficios contables no miden incertidumbre; c) la relación ingresos-costes es un dato de rentabilidad operativa; d) el crecimiento esperado es una media, no una dispersión.<br>**Idea:** riesgo = variabilidad, no nivel.<br>**Origen:** Banco de preguntas, tema 5.

1. A medida que aumentamos el número de títulos incluidos en una cartera:

    - ( ) a) El riesgo total se aproxima a cero.
    - ( ) b) El riesgo de mercado disminuye.
    - (x) c) El riesgo único disminuye y se aproxima a cero.
    - ( ) d) El riesgo único disminuye y se hace igual al riesgo de mercado.

    > Correcta: c.<br>**Concepto:** con pesos $x_i = 1/N$, $\sigma^2(R_P) = \frac{VM}{N} + CM\left(1 - \frac{1}{N}\right)$. El primer término es el riesgo único y el segundo, el riesgo de mercado.<br>**Por qué c:** al crecer $N$, $VM/N$ tiende a cero: el riesgo único desaparece.<br>**Por qué no las otras:** a) el riesgo total tiende a $CM$, no a cero; b) el riesgo de mercado no disminuye, se acerca a $CM$; d) el riesgo único tiende a cero, no al riesgo de mercado (es el total el que se acerca a este).<br>**Idea:** la diversificación elimina el riesgo único, nunca el de mercado.<br>**Origen:** Banco de preguntas, tema 5.

1. Indique cuál de las siguientes afirmaciones sobre la diversificación es falsa:

    - (x) a) Se entiende por diversificación la combinación de títulos con iguales niveles de riesgo, con la finalidad de que los riesgos de unos títulos sean compensados con los de otros, de manera que se obtenga una rentabilidad relativamente estable en comparación con las rentabilidades individuales de cada título.
    - ( ) b) La información sobre los límites de la diversificación se encuentra en las covarianzas de la matriz de varianzas-covarianzas.
    - ( ) c) La diversificación de una cartera solamente puede reducir el riesgo único, con independencia del número de títulos que conforme dicha cartera.
    - ( ) d) El riesgo de mercado explica la mayoría del riesgo de una cartera bien diversificada.

    > Correcta: a.<br>**Concepto:** diversificar es combinar títulos con distinto riesgo y correlación menor que 1 para que sus variaciones se compensen; el límite lo marca la covarianza media $CM$.<br>**Por qué a:** es la falsa, porque habla de combinar títulos con «iguales niveles de riesgo», y eso no es lo que define la diversificación.<br>**Por qué no las otras:** b) cierta: las covarianzas marcan el límite; c) cierta: solo se elimina el riesgo único, sea cual sea $N$; d) cierta: en una cartera bien diversificada casi todo el riesgo es de mercado.<br>**Idea:** ojo, piden la falsa; la clave es la correlación, no que los riesgos sean iguales.<br>**Origen:** Banco de preguntas, tema 5.

1. Si consideramos una cartera formada por 40 acciones individuales seleccionadas al azar, indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) La variabilidad de la cartera refleja la variabilidad media de las acciones que la componen.
    - ( ) b) El riesgo único o propio de esta cartera representa la fracción más importante de su riesgo total.
    - (x) c) La variabilidad de la cartera es menor que la media ponderada de las variabilidades de sus componentes.
    - ( ) d) Ninguna es correcta.

    > Correcta: c.<br>**Concepto:** si las correlaciones son menores que 1, $\sigma(R_P) < \sum x_i\, \sigma(R_i)$; es el efecto diversificación.<br>**Por qué c:** con 40 títulos al azar la desviación de la cartera queda por debajo de la media ponderada de las desviaciones individuales.<br>**Por qué no las otras:** a) solo coincidiría con la media si todas las correlaciones fueran 1; b) con 40 títulos el riesgo único está casi eliminado, lo que domina es el riesgo de mercado; d) c es correcta.<br>**Idea:** el riesgo de una cartera es menor que la media de los riesgos, no igual.<br>**Origen:** Banco de preguntas, tema 5.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) Según la ley de la covarianza media, cuando una cartera tiene un número de títulos que tiende a infinito y las covarianzas entre pares de títulos son coincidentes, el riesgo de dicha cartera puede aproximarse por la varianza media.
    - (x) b) Según la ley de la covarianza media, cuando una cartera tiene un número de títulos que tiende a infinito y las covarianzas entre pares de títulos son coincidentes, el riesgo de dicha cartera puede aproximarse por la covarianza media.
    - ( ) c) Ninguna es correcta.
    - ( ) d) Ambas son correctas.

    > Correcta: b.<br>**Concepto:** ley de la covarianza media: $\sigma^2(R_P) = \frac{VM}{N} + CM\left(1 - \frac{1}{N}\right)$, luego $\lim_{N \to \infty} \sigma^2(R_P) = CM$.<br>**Por qué b:** al tender $N$ a infinito desaparece el término de la varianza media y queda la covarianza media.<br>**Por qué no las otras:** a) la varianza media es la que se anula; c) b es correcta; d) a es falsa, así que no pueden serlo ambas.<br>**Idea:** con muchos títulos, el riesgo es la covarianza media, no la varianza media.<br>**Origen:** Banco de preguntas, tema 5.

1. Indique la respuesta correcta:

    - ( ) a) El Modelo de Equilibrio de Activos Financieros (CAPM) predice que un título con beta igual a cero ofrecerá una rentabilidad esperada nula.
    - (x) b) La información sobre los límites de la diversificación se encuentra en las covarianzas de la matriz de varianzas-covarianzas.
    - ( ) c) Para un inversor con perfil conservador, la cartera de mercado siempre tendrá mejor combinación rentabilidad-riesgo que una cartera de préstamo, ya que la primera siempre es la más diversificada.
    - ( ) d) Las respuestas a), b) y c) son falsas.

    > Correcta: b.<br>**Concepto:** la varianza de una cartera muy diversificada converge a la covarianza media; por eso el límite de la diversificación está en las covarianzas. El CAPM da $E(r) = r_f + \beta\,\text{PRM}$.<br>**Por qué b:** es la ley de la covarianza media.<br>**Por qué no las otras:** a) con $\beta = 0$ el CAPM da $E(r) = r_f$, no cero; c) un inversor conservador puede preferir una cartera de préstamo (parte en $r_f$, parte en $M$) sobre la CML, con menos riesgo que $M$; d) b es cierta.<br>**Idea:** beta cero significa rentabilidad libre de riesgo, no rentabilidad nula.<br>**Origen:** Banco de preguntas, tema 5.

1. Si el coeficiente de correlación entre las acciones de Santander y BBVA es 0,93, podemos afirmar que:

    - ( ) a) Estas acciones están incorreladas.
    - ( ) b) Estas acciones están positiva y casi perfectamente correlacionadas, de modo que al aumentar la rentabilidad de una disminuiría la de la otra en la misma proporción.
    - ( ) c) Esta correlación no nos aporta información, porque las dos acciones pertenecen al mismo sector.
    - (x) d) Ninguna es correcta.

    > Correcta: d.<br>**Concepto:** el coeficiente de correlación va de $-1$ a $1$; cerca de $1$ indica que las rentabilidades se mueven en el mismo sentido.<br>**Por qué d:** ninguna de las otras describe bien $\rho = 0{,}93$.<br>**Por qué no las otras:** a) incorrelación sería $\rho = 0$; b) dice bien que la correlación es positiva y casi perfecta, pero luego describe un movimiento opuesto, que corresponde a una correlación negativa; c) la correlación sí informa, pertenezcan o no al mismo sector.<br>**Idea:** correlación positiva = se mueven juntas; la b se contradice a sí misma.<br>**Origen:** Banco de preguntas, tema 5.

1. La desviación típica de las acciones A y B es del 20 % y del 12 %, respectivamente, y la covarianza entre ambas es de 0,0096. Con la información disponible, el coeficiente de correlación entre las acciones A y B es:

    - ( ) a) 0,21
    - ( ) b) 0,24
    - ( ) c) 0,32
    - (x) d) 0,40

    > Correcta: d.<br>**Datos:** $\sigma_A = 20\%$, $\sigma_B = 12\%$, $\operatorname{Cov}(R_A, R_B) = 0{,}0096$.<br>**Piden:** el coeficiente de correlación.<br>**Fórmula:** $\rho_{AB} = \frac{\operatorname{Cov}(R_A, R_B)}{\sigma_A \sigma_B}$.<br>**Cálculo:** $\rho_{AB} = \frac{0{,}0096}{0{,}20 \cdot 0{,}12} = \frac{0{,}0096}{0{,}024} = 0{,}40$.<br>**Por qué no las otras:** a), b) y c) no salen de la fórmula; por ejemplo, 0,24 es el producto $\sigma_A \sigma_B$ multiplicado por 10.<br>**Idea:** con desviaciones en tanto por uno, la covarianza también va en tanto por uno.<br>**Origen:** Banco de preguntas, tema 5.

1. Dos acciones A y B presentan una desviación típica anual de su rentabilidad del 10 % y del 20 %, respectivamente, y un coeficiente de correlación entre rentabilidades igual a $-1$. ¿Cuál será la desviación típica de una cartera que contenga ambos títulos equiponderados?

    - ( ) a) 15 %
    - (x) b) 5 %
    - ( ) c) 2,5 %
    - ( ) d) Ninguna de las otras respuestas es correcta.

    > Correcta: b.<br>**Datos:** $\sigma_A = 10\%$, $\sigma_B = 20\%$, $\rho = -1$, $x_A = x_B = 0{,}5$.<br>**Piden:** la desviación típica de la cartera.<br>**Fórmula:** con $\rho = -1$, $\sigma(R_P) = |x_A \sigma_A - x_B \sigma_B|$.<br>**Cálculo:** $\sigma(R_P) = |0{,}5 \cdot 10\% - 0{,}5 \cdot 20\%| = |5\% - 10\%| = 5\%$.<br>**Por qué no las otras:** a) 15 % es la media ponderada, que solo vale si $\rho = 1$; c) 2,5 % no sale de la fórmula; d) b es correcta.<br>**Idea:** con $\rho = -1$ los riesgos se restan; con $\rho = 1$ se suman.<br>**Origen:** Banco de preguntas, tema 5.

1. Las acciones de la empresa X tienen una rentabilidad esperada del 14 % y una desviación típica del 34 %. Se espera que las acciones de la empresa Y tengan una desviación típica del 14,6 % y una rentabilidad del 29 % si la economía está en expansión, del 16 % si la situación es normal y del $-15$ % si entra en recesión, con probabilidades del 20 %, 60 % y 20 %, respectivamente. El coeficiente de correlación entre X e Y es de 0,36. Calcule la rentabilidad esperada y la desviación típica de una cartera compuesta por un 40 % de acciones de X y un 60 % de acciones de Y.

    - ( ) a) Rentabilidad esperada de la cartera = 11,73 %; desviación típica de la cartera = 18,73 %
    - ( ) b) Rentabilidad esperada de la cartera = 16,67 %; desviación típica de la cartera = 18,91 %
    - ( ) c) Ninguna de las otras respuestas propuestas es correcta.
    - (x) d) Rentabilidad esperada de la cartera = 13,04 %; desviación típica de la cartera = 18,64 %

    > Correcta: d.<br>**Datos:** X con $E = 14\%$, $\sigma = 34\%$; Y con $\sigma = 14{,}6\%$ y rentabilidades 29 %, 16 % y $-15$ % con probabilidades 0,2, 0,6 y 0,2; $\rho = 0{,}36$; pesos 40 % en X y 60 % en Y.<br>**Piden:** $E(R_P)$ y $\sigma(R_P)$.<br>**Fórmula:** $E(R_Y) = \sum p_s R_s$; $E(R_P) = x_X E_X + x_Y E_Y$; $\sigma^2(R_P) = x_X^2 \sigma_X^2 + x_Y^2 \sigma_Y^2 + 2 x_X x_Y \rho\, \sigma_X \sigma_Y$.<br>**Cálculo:** $E(R_Y) = 0{,}2 \cdot 29 + 0{,}6 \cdot 16 + 0{,}2 \cdot (-15) = 12{,}4\%$. $E(R_P) = 0{,}4 \cdot 14 + 0{,}6 \cdot 12{,}4 = 13{,}04\%$. $\sigma^2(R_P) = 0{,}16 \cdot 34^2 + 0{,}36 \cdot 14{,}6^2 + 2 \cdot 0{,}4 \cdot 0{,}6 \cdot 0{,}36 \cdot 34 \cdot 14{,}6 = 184{,}96 + 76{,}74 + 85{,}78 = 347{,}48$, luego $\sigma(R_P) = 18{,}64\%$.<br>**Por qué no las otras:** a) y b) no coinciden con el cálculo; c) d es correcta.<br>**Idea:** primero la rentabilidad esperada de Y con las probabilidades; la covarianza es $\rho\, \sigma_X \sigma_Y$.<br>**Origen:** Banco de preguntas, tema 5.

1. Sean dos títulos X e Y. El primero presenta una rentabilidad esperada del 12 % y el segundo del 9 %. La desviación típica de la rentabilidad de X es del 20 % y la de Y del 10 %. Indique cuál de los dos títulos tiene una combinación rentabilidad-riesgo más eficiente.

    - ( ) a) La acción Y, puesto que presenta un menor riesgo.
    - (x) b) Ninguna de las otras respuestas es correcta.
    - ( ) c) La acción X, puesto que el cociente rentabilidad-riesgo es menor.
    - ( ) d) La acción X, puesto que presenta una mayor rentabilidad esperada.

    > Correcta: b.<br>**Datos:** X con $E = 12\%$, $\sigma = 20\%$; Y con $E = 9\%$, $\sigma = 10\%$.<br>**Piden:** qué título tiene mejor combinación rentabilidad-riesgo.<br>**Fórmula:** rentabilidad por unidad de riesgo, $E/\sigma$.<br>**Cálculo:** X: $12/20 = 0{,}6$; Y: $9/10 = 0{,}9$. Y es más eficiente.<br>**Por qué no las otras:** a) acierta con Y, pero el motivo es su mayor cociente, no tener menos riesgo (también rinde menos); c) el cociente de X es menor, y eso la hace menos eficiente; d) más rentabilidad no basta si el riesgo crece más.<br>**Idea:** se compara rentabilidad por unidad de riesgo, no una sola de las dos magnitudes.<br>**Origen:** Banco de preguntas, tema 5.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) La frontera eficiente de Markowitz está constituida por todas las carteras que resultan óptimas para un determinado inversor.
    - (x) b) A lo largo de la frontera eficiente no existe una cartera que pueda ser considerada óptima por cualquier inversor.
    - ( ) c) Para determinar las carteras eficientes habrá que tener en cuenta, ineludiblemente, las preferencias de cada inversor.
    - ( ) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: b.<br>**Concepto:** una cartera es eficiente si ninguna otra da más rentabilidad con el mismo riesgo o menos riesgo con la misma rentabilidad (criterio media-varianza). La cartera óptima es la eficiente que elige cada inversor según su aversión al riesgo.<br>**Por qué b:** sin activo libre de riesgo, cada inversor escoge un punto distinto de la frontera; no hay una cartera que sea la mejor para todos.<br>**Por qué no las otras:** a) para un inversor concreto solo hay una cartera óptima, no toda la frontera; c) la eficiencia no depende de las preferencias, solo la optimalidad; d) la b) es correcta.<br>**Idea:** eficiente (para todos igual) no es lo mismo que óptima (depende de cada inversor).<br>**Origen:** Banco de preguntas, tema 5.

1. En una cartera formada por Letras del Tesoro (título 1) y una cartera de renta variable (título 2), la proporción del presupuesto que se destina a Letras del Tesoro es $x_1 = -1$. Indique cuál de las siguientes afirmaciones es correcta:

    - (x) a) Se trata de una cartera con endeudamiento: el inversor se endeuda en una cantidad igual a su riqueza inicial y la proporción destinada a la cartera de renta variable es $x_2 = 2$.
    - ( ) b) Se trata de una cartera con endeudamiento: el inversor se endeuda en la mitad de su riqueza inicial y la proporción destinada a la cartera de renta variable es $x_2 = 1$.
    - ( ) c) Se trata de una cartera de préstamo: el inversor pide prestada una cantidad igual a su riqueza inicial y la proporción destinada a la cartera de renta variable es $x_2 = 2$.
    - ( ) d) Todas son incorrectas.

    > Correcta: a.<br>**Concepto:** en una cartera mixta $x_1 + x_2 = 1$. Un peso negativo en el activo libre de riesgo ($x_1 < 0$) significa pedir prestado (endeudamiento); un peso positivo ($x_1 > 0$) significa prestar.<br>**Por qué a:** $x_1 = -1$ es pedir prestado el 100 % de la riqueza inicial, y $x_2 = 1 - (-1) = 2$.<br>**Por qué no las otras:** b) endeudarse en la mitad sería $x_1 = -0{,}5$ y, además, $x_2 = 1$ no cuadra con $x_1 + x_2 = 1$; c) una cartera de préstamo exige $x_1 > 0$; d) la a) es correcta.<br>**Idea:** signo de $x_1$ negativo = endeudamiento; $x_2 = 1 - x_1$.<br>**Origen:** Banco de preguntas, tema 5.

1. Indique la afirmación correcta, siendo $x_1$ la proporción en el activo libre de riesgo y $x_2$ la proporción en el activo con riesgo:

    - ( ) a) Si $x_1 < 0$ y $x_2 > 1$, nos encontramos ante una cartera de préstamo.
    - ( ) b) Si $x_1 < 0$ y $x_2 < 1$, nos encontramos ante una cartera con endeudamiento.
    - ( ) c) Si $x_1 > 0$ y $x_2 > 0$, nos encontramos ante una cartera con endeudamiento.
    - (x) d) Si $x_1 = 0$ y $x_2 = 1$, todo el presupuesto estará invertido en el activo con riesgo.

    > Correcta: d.<br>**Concepto:** con $x_1 + x_2 = 1$: préstamo si $0 < x_1 < 1$ (y $0 < x_2 < 1$); endeudamiento si $x_1 < 0$ (y entonces $x_2 > 1$).<br>**Por qué d:** $x_1 = 0$ y $x_2 = 1$ significa que todo el presupuesto está en el activo con riesgo.<br>**Por qué no las otras:** a) $x_1 < 0$ y $x_2 > 1$ es endeudamiento, no préstamo; b) $x_1 < 0$ con $x_2 < 1$ es imposible porque los pesos no sumarían 1; c) $x_1, x_2 > 0$ es préstamo, no endeudamiento.<br>**Idea:** comprueba siempre que los pesos sumen 1 antes de clasificar la cartera.<br>**Origen:** Banco de preguntas, tema 5.

1. Determine la afirmación correcta:

    - ( ) a) Una cartera mixta de préstamo en la que el inversor coloca el 50 % de su presupuesto inicial en el activo libre de riesgo y el 50 % restante en la cartera de mercado tiene el mismo riesgo que la cartera de mercado.
    - ( ) b) Una cartera mixta de préstamo en la que el inversor coloca el 50 % de su presupuesto inicial en el activo libre de riesgo y el 50 % restante en la cartera de mercado tiene el mismo riesgo que el activo libre de riesgo.
    - ( ) c) Una cartera mixta de endeudamiento en la que el inversor pide prestada la misma cantidad de dinero que tenía inicialmente para invertirla en la cartera de mercado tiene el mismo riesgo que la cartera de mercado.
    - (x) d) Ninguna es correcta.

    > Correcta: d.<br>**Concepto:** en la CML el riesgo de la cartera mixta es $\sigma(R_P) = x_2\,\sigma(R_M)$ y su beta es $\beta_P = x_2$, porque el activo libre de riesgo no aporta riesgo.<br>**Por qué d:** las tres afirmaciones dan un riesgo equivocado.<br>**Por qué no las otras:** a) con $x_2 = 0{,}5$ el riesgo es la mitad del de mercado, no igual; b) tampoco es nulo como el del activo libre de riesgo, es $0{,}5\,\sigma_M$; c) pedir prestada la riqueza inicial da $x_2 = 2$, luego el riesgo es el doble del de mercado.<br>**Idea:** el riesgo de la cartera mixta es proporcional a $x_2$.<br>**Origen:** Banco de preguntas, tema 5.

1. Si tenemos una cartera mixta e incrementamos el peso de los títulos arriesgados dentro de dicha cartera, indique cuál de las siguientes afirmaciones es verdadera:

    - ( ) a) Bajará la rentabilidad esperada de la cartera.
    - ( ) b) Aumentará el riesgo de la cartera.
    - ( ) c) Aumentará la rentabilidad esperada de la cartera.
    - (x) d) Las respuestas b) y c) son correctas.

    > Correcta: d.<br>**Concepto:** sobre la CML, $E(R_P) = r_f + x_2[E(R_M) - r_f]$ y $\sigma(R_P) = x_2\,\sigma(R_M)$.<br>**Por qué d:** con prima de mercado positiva, al subir $x_2$ aumentan a la vez la rentabilidad esperada (c) y el riesgo (b).<br>**Por qué no las otras:** a) la rentabilidad sube, no baja; b) y c) por separado son ciertas, pero la respuesta completa es la d).<br>**Idea:** en la CML más peso en riesgo = más rentabilidad y más riesgo, en la misma proporción.<br>**Origen:** Banco de preguntas, tema 5.

1. Indique la afirmación falsa:

    - ( ) a) La línea del mercado de capitales (CML) representa la relación entre rentabilidad y riesgo de una cartera mixta eficiente.
    - ( ) b) La rentabilidad esperada del capital propio aumenta como consecuencia de un mayor endeudamiento cuando la estructura económica de la empresa no se altera, siempre que la rentabilidad de los activos sea superior a la rentabilidad esperada de la deuda.
    - (x) c) La rentabilidad esperada de los activos nunca coincide con la rentabilidad esperada del capital propio, pues se trata de conceptos completamente distintos.
    - ( ) d) La línea del mercado de títulos (SML) muestra la combinación rentabilidad esperada-riesgo de mercado que deberían tener los títulos si el mercado estuviera en equilibrio.

    > Correcta: c.<br>**Concepto:** la rentabilidad del capital propio es $r_E = r_A + \dfrac{D}{E}(r_A - r_D)$.<br>**Por qué c (es la falsa):** en una empresa sin deuda ($D = 0$) se cumple $r_E = r_A$, así que sí pueden coincidir.<br>**Por qué no las otras:** a) la CML relaciona rentabilidad y riesgo total de las carteras mixtas eficientes, es cierta; b) es la misma fórmula: si $r_A > r_D$, más $D/E$ sube $r_E$, es cierta; d) la SML da la rentabilidad que debería tener cada título según su beta si el mercado está en equilibrio, es cierta.<br>**Idea:** «nunca» es la trampa: sin deuda, $r_E = r_A$.<br>**Origen:** Banco de preguntas, tema 5.

1. ¿Qué representa la beta en la teoría de carteras?

    - ( ) a) El riesgo total de un activo.
    - (x) b) El riesgo sistemático de un activo en relación con el mercado.
    - ( ) c) El riesgo diversificable de un activo.
    - ( ) d) El rendimiento esperado de un activo.

    > Correcta: b.<br>**Concepto:** $\beta_i = \dfrac{\operatorname{Cov}(R_i, R_M)}{\sigma^2(R_M)}$ mide la sensibilidad del título a los movimientos del mercado.<br>**Por qué b:** esa sensibilidad es el riesgo sistemático o de mercado.<br>**Por qué no las otras:** a) el riesgo total es $\sigma_i$, que suma sistemático y único; c) el riesgo diversificable es el único, que la beta no recoge; d) el rendimiento esperado lo da la SML a partir de la beta, no es la beta.<br>**Idea:** beta = riesgo sistemático; $\sigma$ = riesgo total.<br>**Origen:** Banco de preguntas, tema 5.

1. ¿Qué indica un coeficiente beta mayor que 1?

    - ( ) a) Que el activo es menos volátil que el mercado.
    - ( ) b) Que el activo tiene el mismo nivel de riesgo que el mercado.
    - (x) c) Que el activo es más volátil que el mercado.
    - ( ) d) Que el activo no tiene riesgo sistemático.

    > Correcta: c.<br>**Concepto:** la cartera de mercado tiene $\beta_M = 1$. Un título con beta $\beta$ varía, en promedio, $\beta$ veces lo que varía el mercado.<br>**Por qué c:** con $\beta > 1$ el título amplifica los movimientos del mercado, así que su riesgo sistemático es mayor que el de $M$.<br>**Por qué no las otras:** a) eso corresponde a $\beta < 1$; b) eso corresponde a $\beta = 1$; d) eso corresponde a $\beta = 0$.<br>**Idea:** compara siempre con $\beta_M = 1$.<br>**Origen:** Banco de preguntas, tema 5.

1. ¿Qué indica una beta igual a 0?

    - ( ) a) Que el activo tiene el mismo riesgo que el mercado.
    - (x) b) Que el activo no tiene riesgo sistemático.
    - ( ) c) Que el activo genera un rendimiento superior al mercado.
    - ( ) d) Que el activo es menos volátil que el mercado.

    > Correcta: b.<br>**Concepto:** $\beta = 0$ significa que la rentabilidad no covaría con la del mercado. Por el CAPM, su rentabilidad de equilibrio es $r_i = r_f + 0 \cdot \text{PRM} = r_f$.<br>**Por qué b:** sin covarianza con el mercado no hay riesgo sistemático. Puede tener riesgo único, pero no se remunera.<br>**Por qué no las otras:** a) mismo riesgo que el mercado sería $\beta = 1$; c) con $\beta = 0$ rinde $r_f$, menos que el mercado; d) «menos volátil» es ambiguo: describe $\beta < 1$ en general, pero lo que define a $\beta = 0$ es la ausencia de riesgo sistemático.<br>**Idea:** $\beta = 0$ no implica $\sigma = 0$; solo que no tiene riesgo de mercado.<br>**Origen:** Banco de preguntas, tema 5.

1. ¿Qué es la prima de mercado en el modelo CAPM?

    - ( ) a) La rentabilidad de un activo sin riesgo.
    - (x) b) La diferencia entre la rentabilidad del mercado y la tasa libre de riesgo.
    - ( ) c) La rentabilidad de un activo menos volátil que el mercado.
    - ( ) d) La tasa de descuento aplicada a los proyectos de inversión.

    > Correcta: b.<br>**Concepto:** la prima por riesgo del mercado es $\text{PRM} = E(R_M) - r_f$, la compensación extra que se exige por soportar el riesgo de la cartera de mercado.<br>**Por qué b:** es exactamente esa diferencia.<br>**Por qué no las otras:** a) eso es $r_f$; c) un activo menos volátil que el mercado tiene $\beta < 1$, no es la prima; d) la tasa de descuento de un proyecto es su coste de oportunidad, $r_f + \beta \cdot \text{PRM}$.<br>**Idea:** PRM = mercado menos libre de riesgo, no la rentabilidad del mercado entera.<br>**Origen:** Banco de preguntas, tema 5.

1. Según el CAPM, ¿qué determina la rentabilidad esperada de un activo?

    - ( ) a) La rentabilidad libre de riesgo y el riesgo diversificable.
    - (x) b) La prima de mercado y la beta del activo.
    - ( ) c) La variabilidad de los flujos de caja del activo.
    - ( ) d) El rendimiento contable histórico del activo.

    > Correcta: b.<br>**Concepto:** según la SML, $r_i = r_f + \beta_i[E(R_M) - r_f]$.<br>**Por qué b:** además de $r_f$, común a todos, lo que distingue la rentabilidad de cada activo es su beta multiplicada por la prima de mercado.<br>**Por qué no las otras:** a) el riesgo diversificable no se remunera; c) la variabilidad total de los flujos no es la medida relevante, lo es la beta; d) el CAPM es un modelo de expectativas de mercado, no de rendimientos contables históricos.<br>**Idea:** solo se paga por el riesgo sistemático (beta).<br>**Origen:** Banco de preguntas, tema 5.

1. ¿Qué tipo de riesgo NO afecta a la rentabilidad esperada según el CAPM?

    - ( ) a) Riesgo sistemático.
    - ( ) b) Riesgo de mercado.
    - (x) c) Riesgo diversificable.
    - ( ) d) Riesgo de tipo de interés.

    > Correcta: c.<br>**Concepto:** el riesgo total se divide en sistemático (de mercado) y único (diversificable). El único se elimina diversificando sin coste.<br>**Por qué c:** como se puede eliminar gratis, el mercado no paga prima por el riesgo diversificable.<br>**Por qué no las otras:** a) y b) son el mismo riesgo, el sistemático, que sí se remunera según la beta; d) el riesgo de tipo de interés es un factor macroeconómico que afecta a todo el mercado, luego forma parte del riesgo sistemático.<br>**Idea:** diversificable = no remunerado.<br>**Origen:** Banco de preguntas, tema 5.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) El modelo CAPM establece la combinación lineal entre rentabilidad esperada y riesgo de mercado que deberían tener los títulos cuando sus precios de mercado están sobrevalorados.
    - ( ) b) El modelo CAPM establece la combinación lineal entre rentabilidad esperada y riesgo de mercado que deberían tener los títulos cuando sus precios de mercado no están en equilibrio.
    - (x) c) El modelo CAPM establece la combinación lineal entre rentabilidad esperada y riesgo de mercado que deberían tener los títulos cuando sus precios de mercado no están sobrevalorados ni infravalorados.
    - ( ) d) El modelo CAPM establece la combinación lineal entre rentabilidad esperada y riesgo total de las carteras eficientes mixtas.

    > Correcta: c.<br>**Concepto:** el CAPM (la SML) da la relación lineal entre rentabilidad esperada y beta que cumplen los títulos en equilibrio.<br>**Por qué c:** en equilibrio los títulos están correctamente valorados, ni sobrevalorados ni infravalorados, y se sitúan sobre la SML.<br>**Por qué no las otras:** a) un título sobrevalorado queda por debajo de la SML; b) fuera del equilibrio los títulos no están sobre la recta; d) eso describe la CML, que relaciona rentabilidad y riesgo total ($\sigma$) solo de carteras mixtas eficientes.<br>**Idea:** SML = beta y todos los títulos en equilibrio; CML = $\sigma$ y solo carteras eficientes.<br>**Origen:** Banco de preguntas, tema 5.

1. El modelo de equilibrio de activos financieros hace referencia a:

    - (x) a) Un mercado competitivo en el que no existe exceso de oferta ni de demanda de títulos.
    - ( ) b) Un mercado competitivo en el que los títulos sobrevalorados ofrecen más rentabilidad que los títulos infravalorados.
    - ( ) c) Que, si se gestiona una cartera con endeudamiento, la rentabilidad esperada de la misma es igual a la rentabilidad de la cartera de mercado.
    - ( ) d) Las respuestas b) y c) son correctas.

    > Correcta: a.<br>**Concepto:** el CAPM es un modelo de equilibrio: la oferta y la demanda de cada título se igualan y todos se sitúan sobre la SML.<br>**Por qué a:** equilibrio significa que no hay exceso de oferta ni de demanda.<br>**Por qué no las otras:** b) los sobrevalorados (precio alto) rinden menos de lo exigido, no más; c) una cartera con endeudamiento tiene $x_2 > 1$ y rinde más que $M$; d) b) y c) son falsas.<br>**Idea:** sobrevalorado = precio alto = rentabilidad baja.<br>**Origen:** Banco de preguntas, tema 5.

1. Indique cuál de las siguientes afirmaciones respecto a la línea del mercado de títulos (SML) es correcta:

    - ( ) a) Todos los títulos situados en la línea son eficientes.
    - ( ) b) Los títulos con mayor volatilidad son los más remunerados.
    - (x) c) Los títulos con un mayor riesgo sistemático son los más remunerados.
    - ( ) d) No es posible encontrar títulos con betas negativas.

    > Correcta: c.<br>**Concepto:** la SML, $r_i = r_f + \beta_i[E(R_M) - r_f]$, remunera solo el riesgo sistemático medido por la beta.<br>**Por qué c:** a más beta, más rentabilidad exigida.<br>**Por qué no las otras:** a) sobre la SML están todos los títulos en equilibrio, eficientes o no; solo las carteras de la CML son eficientes; b) la volatilidad total incluye el riesgo único, que no se remunera; d) una beta negativa es posible (el título se mueve al revés que el mercado) y su rentabilidad sería menor que $r_f$.<br>**Idea:** se remunera la beta, no la $\sigma$.<br>**Origen:** Banco de preguntas, tema 5.

1. Indique la respuesta correcta:

    - (x) a) Si la beta de un título es 3 y la rentabilidad libre de riesgo es cero, su rentabilidad esperada será 3 veces la rentabilidad esperada del mercado.
    - ( ) b) Si la beta de un título es 3, su rentabilidad esperada será 3 veces la rentabilidad esperada del mercado.
    - ( ) c) Si la beta de un título es 3 y se espera un incremento de la rentabilidad del mercado, la rentabilidad esperada del título experimentará una disminución de tres veces el cambio en la rentabilidad del mercado.
    - ( ) d) Las respuestas b) y c) son correctas.

    > Correcta: a.<br>**Datos:** $\beta = 3$.<br>**Piden:** qué relación hay entre la rentabilidad del título y la del mercado.<br>**Fórmula:** SML, $r_i = r_f + \beta[E(R_M) - r_f]$.<br>**Cálculo:** con $r_f = 0$: $r_i = 0 + 3[E(R_M) - 0] = 3E(R_M)$.<br>**Por qué no las otras:** b) si $r_f > 0$, $r_i = r_f + 3[E(R_M) - r_f] = 3E(R_M) - 2r_f \neq 3E(R_M)$; c) con beta positiva el título se mueve en el mismo sentido que el mercado, sube tres veces, no baja; d) b) y c) son falsas.<br>**Idea:** la beta multiplica la prima, no la rentabilidad entera; solo coinciden si $r_f = 0$.<br>**Origen:** Banco de preguntas, tema 5.

1. Un activo financiero con una beta esperada de 0,5 ofrece una rentabilidad que se sitúa en la línea del mercado de títulos (SML). Indique la afirmación correcta:

    - ( ) a) La rentabilidad esperada de este activo financiero será equivalente a la de una cartera mixta con endeudamiento a la tasa libre de riesgo del 50 % del presupuesto y una inversión del 150 % en la cartera de mercado.
    - (x) b) La prima por riesgo esperada de este activo financiero será la mitad de la prima por riesgo esperada del mercado.
    - ( ) c) La rentabilidad esperada de este activo financiero será la mitad de la rentabilidad esperada del mercado.
    - ( ) d) Ninguna es correcta.

    > Correcta: b.<br>**Datos:** $\beta_i = 0{,}5$, el activo está sobre la SML.<br>**Piden:** qué relación tiene con el mercado.<br>**Fórmula:** prima del activo, $r_i - r_f = \beta_i[E(R_M) - r_f]$; en una cartera mixta, $\beta_P = x_2$.<br>**Cálculo:** $r_i - r_f = 0{,}5[E(R_M) - r_f]$: su prima es la mitad de la de mercado.<br>**Por qué no las otras:** a) endeudarse un 50 % e invertir un 150 % en $M$ da $\beta = x_2 = 1{,}5$; la cartera equivalente sería la de préstamo con $x_1 = x_2 = 0{,}5$; c) la rentabilidad total no es la mitad porque incluye $r_f$: $r_i = 0{,}5\,r_f + 0{,}5\,E(R_M)$; d) la b) es correcta.<br>**Idea:** la beta reparte la prima, no la rentabilidad total.<br>**Origen:** Banco de preguntas, tema 5.

1. Indique cuál de las siguientes afirmaciones es falsa:

    - ( ) a) La diferencia entre la rentabilidad del mercado y el tipo de interés del activo libre de riesgo se conoce como prima por riesgo del mercado.
    - ( ) b) Las carteras de acciones ordinarias que ofrecen la rentabilidad esperada más alta para una desviación típica dada se conocen como conjunto de carteras eficientes.
    - ( ) c) La prima por riesgo esperada de una inversión con beta de 0,5 es la mitad de la prima por riesgo esperada del mercado.
    - (x) d) La rentabilidad exigida a un determinado proyecto de inversión con una beta identificada es independiente de la prima por riesgo del mercado.

    > Correcta: d.<br>**Concepto:** por el CAPM, la rentabilidad exigida a un proyecto es $r = r_f + \beta[E(R_M) - r_f]$.<br>**Por qué d (es la falsa):** esa rentabilidad depende directamente de la prima de mercado; no es independiente de ella.<br>**Por qué no las otras:** a) es la definición de la PRM, cierta; b) es la definición del conjunto de carteras eficientes (frontera eficiente), cierta; c) con $\beta = 0{,}5$ la prima es $0{,}5 \cdot \text{PRM}$, cierta.<br>**Idea:** rentabilidad exigida = $r_f$ + beta por PRM; si cambia la PRM, cambia.<br>**Origen:** Banco de preguntas, tema 5.

1. De acuerdo con el modelo de equilibrio de activos financieros (CAPM), si en el mercado una acción ofrece una rentabilidad que está por encima de la SML, esta acción se encuentra:

    - (x) a) Infravalorada.
    - ( ) b) Sobrevalorada.
    - ( ) c) Libre de riesgo.
    - ( ) d) Fuera de la cartera de mercado.

    > Correcta: a.<br>**Concepto:** la SML marca la rentabilidad que exige cada título por su beta. Precio y rentabilidad van al revés.<br>**Por qué a:** por encima de la SML ofrece más rentabilidad de la que exige su beta; eso pasa porque su precio actual es bajo (infravalorada). Los inversores la comprarán, el precio subirá y volverá a la SML.<br>**Por qué no las otras:** b) sobrevalorada estaría por debajo de la SML; c) un título libre de riesgo tiene $\beta = 0$ y rinde $r_f$, no tiene que ver con estar por encima; d) en equilibrio todos los títulos forman parte de la cartera de mercado.<br>**Idea:** por encima = infravalorada = comprar; por debajo = sobrevalorada = vender.<br>**Origen:** Banco de preguntas, tema 5.

1. Las acciones de la empresa A tienen una beta de 0,7 y ofrecen en el mercado una rentabilidad del 9,90 %. Las acciones de la empresa B tienen una beta de 1,5 y ofrecen una rentabilidad del 15,50 %. Si la tasa libre de riesgo es del 5 % y la prima de riesgo de mercado es del 7 %, indique la respuesta correcta:

    - (x) a) Las acciones de A y B están correctamente valoradas en el mercado.
    - ( ) b) Las acciones de A se encuentran infravaloradas en el mercado, mientras que las de B están sobrevaloradas. Para que ambas estuvieran correctamente valoradas, la tasa libre de riesgo debería ser del 2,875 %.
    - ( ) c) Las acciones de A se encuentran sobrevaloradas en el mercado, mientras que las de B están infravaloradas. Para que ambas estuvieran correctamente valoradas, la prima de riesgo de mercado debería ser del 8,75 %.
    - ( ) d) Ninguna es correcta.

    > Correcta: a.<br>**Datos:** $\beta_A = 0{,}7$ y ofrece 9,90 %; $\beta_B = 1{,}5$ y ofrece 15,50 %; $r_f = 5\%$; $\text{PRM} = 7\%$.<br>**Piden:** si cada acción está bien valorada.<br>**Fórmula:** SML, $r_i = r_f + \beta_i \cdot \text{PRM}$; se compara con lo que ofrece.<br>**Cálculo:** $r_A = 5\% + 0{,}7 \cdot 7\% = 9{,}90\%$; $r_B = 5\% + 1{,}5 \cdot 7\% = 15{,}50\%$. Coinciden con lo que ofrecen, así que ambas están sobre la SML.<br>**Por qué no las otras:** b) y c) suponen que alguna está fuera de la SML, y no es así; d) la a) es correcta.<br>**Idea:** exigida (SML) igual a ofrecida = bien valorada; mayor = sobrevalorada; menor = infravalorada.<br>**Origen:** Banco de preguntas, tema 5.

1. La rentabilidad del activo libre de riesgo es del 1,5 % y la rentabilidad esperada del mercado del 10 %. La beta del título A, que se encuentra en equilibrio, es un 20 % superior a la beta del mercado. La rentabilidad esperada del título A es:

    - ( ) a) 3,2 %
    - ( ) b) 10,2 %
    - ( ) c) 12 %
    - (x) d) 11,7 %

    > Correcta: d.<br>**Datos:** $r_f = 1{,}5\%$; $E(R_M) = 10\%$; $\beta_A$ un 20 % mayor que $\beta_M$.<br>**Piden:** la rentabilidad esperada de A.<br>**Fórmula:** SML, $r_A = r_f + \beta_A[E(R_M) - r_f]$, con $\beta_M = 1$.<br>**Cálculo:** $\beta_A = 1{,}2 \cdot 1 = 1{,}2$. $r_A = 1{,}5\% + 1{,}2(10\% - 1{,}5\%) = 1{,}5\% + 10{,}2\% = 11{,}7\%$.<br>**Por qué no las otras:** a) 3,2 % sale de usar $\beta = 0{,}2$ ($1{,}5 + 0{,}2 \cdot 8{,}5$); b) 10,2 % es solo la prima del título, sin sumar $r_f$; c) 12 % es $1{,}2 \cdot 10\%$, que olvida restar y sumar $r_f$.<br>**Idea:** «20 % superior» significa $\beta = 1{,}2$, no $0{,}2$.<br>**Origen:** Banco de preguntas, tema 5.

1. De acuerdo con el modelo CAPM, si la rentabilidad libre de riesgo es del 2 %, la beta de los capitales propios es de 1,5 y la prima por riesgo del mercado se estima en un 5 %, la rentabilidad exigida a los capitales propios es:

    - ( ) a) 6,5 %
    - (x) b) 9,5 %
    - ( ) c) 7 %
    - ( ) d) Ninguna es correcta.

    > Correcta: b.<br>**Datos:** $r_f = 2\%$; $\beta_E = 1{,}5$; $\text{PRM} = 5\%$.<br>**Piden:** la rentabilidad exigida a los capitales propios, $r_E$.<br>**Fórmula:** CAPM, $r_E = r_f + \beta_E \cdot \text{PRM}$.<br>**Cálculo:** $r_E = 2\% + 1{,}5 \cdot 5\% = 2\% + 7{,}5\% = 9{,}5\%$.<br>**Por qué no las otras:** a) 6,5 % sale de tomar el 5 % como $E(R_M)$ y restarle $r_f$: $2 + 1{,}5(5 - 2)$; c) 7 % es $2 + 5$, como si $\beta = 1$; d) la b) es correcta.<br>**Idea:** si dan la prima, se multiplica directamente por la beta; no se vuelve a restar $r_f$.<br>**Origen:** Banco de preguntas, tema 5.

1. Un inversor adquiere una acción cuya desviación típica es del 20,50 % y cuya covarianza con el mercado es de 0,05. La rentabilidad esperada del activo sin riesgo es del 3,5 %, la rentabilidad esperada del mercado del 12 % y su desviación típica del 20,20 %. ¿Cuál sería la rentabilidad esperada de la acción?

    - ( ) a) 5,60 %
    - ( ) b) 37,84 %
    - (x) c) 13,92 %
    - ( ) d) 10,42 %

    > Correcta: c.<br>**Datos:** $\sigma_i = 20{,}50\%$; $\operatorname{Cov}(R_i, R_M) = 0{,}05$; $r_f = 3{,}5\%$; $E(R_M) = 12\%$; $\sigma_M = 20{,}20\%$.<br>**Piden:** la rentabilidad esperada de la acción.<br>**Fórmula:** $\beta_i = \operatorname{Cov}(R_i, R_M)/\sigma_M^2$ y SML, $r_i = r_f + \beta_i[E(R_M) - r_f]$.<br>**Cálculo:** $\beta = 0{,}05/0{,}202^2 = 0{,}05/0{,}040804 = 1{,}2254$. $r = 3{,}5\% + 1{,}2254(12\% - 3{,}5\%) = 3{,}5\% + 10{,}42\% = 13{,}92\%$.<br>**Por qué no las otras:** a) 5,60 % sale de dividir la covarianza entre $\sigma_M$ y no entre $\sigma_M^2$ ($\beta = 0{,}2475$); b) 37,84 % no corresponde a una aplicación correcta de la SML; d) 10,42 % es solo la prima del título, sin sumar $r_f$.<br>**Idea:** la $\sigma_i$ del título es un dato trampa; la beta solo necesita la covarianza y la varianza del mercado.<br>**Origen:** Banco de preguntas, tema 5.

1. Un inversor ha configurado una cartera formada por 10.000 € en Letras del Tesoro, 20.000 € en el índice de mercado y 15.000 € en obligaciones empresariales con una beta de 0,2. Con la información disponible, la beta aproximada de esta cartera es:

    - ( ) a) 0,445
    - ( ) b) 0
    - (x) c) 0,511
    - ( ) d) 0,067

    > Correcta: c.<br>**Datos:** 10.000 € en Letras ($\beta = 0$), 20.000 € en el índice de mercado ($\beta = 1$), 15.000 € en obligaciones ($\beta = 0{,}2$). Total 45.000 €.<br>**Piden:** la beta de la cartera.<br>**Fórmula:** $\beta_P = \sum_i x_i \beta_i$, con $x_i$ = peso de cada título.<br>**Cálculo:** $\beta_P = \frac{10}{45} \cdot 0 + \frac{20}{45} \cdot 1 + \frac{15}{45} \cdot 0{,}2 = 0 + 0{,}4444 + 0{,}0667 = 0{,}511$.<br>**Por qué no las otras:** a) 0,445 es solo el índice, olvidando las obligaciones; b) 0 trataría toda la cartera como libre de riesgo; d) 0,067 es solo la aportación de las obligaciones.<br>**Idea:** la beta de una cartera es la media ponderada de las betas; las Letras tienen $\beta = 0$ y el índice $\beta = 1$.<br>**Origen:** Banco de preguntas, tema 5.

1. Las acciones de la empresa X tienen una rentabilidad esperada del 20 %, una desviación típica del 40 % y un coeficiente de correlación con la cartera de mercado de 0,3. Las acciones de la empresa Y tienen una rentabilidad esperada del 9 %, una desviación típica del 16,58 % y una correlación con la cartera de mercado de 0,6. La desviación típica de la cartera de mercado es del 20 %. Un inversor con una cartera bien diversificada desea añadir una de estas dos acciones. Si es adverso al riesgo y se cumplen los supuestos del CAPM, indique cuál elegiría y por qué:

    - ( ) a) Preferiría las acciones de la empresa Y porque tienen una desviación típica más baja.
    - ( ) b) Preferiría las acciones de la empresa X porque tienen un coeficiente de correlación con la cartera de mercado más bajo.
    - ( ) c) Preferiría las acciones de la empresa X porque tienen una beta de 0,6, que es más baja que la beta de las acciones Y.
    - (x) d) Ninguna de las otras respuestas es correcta.

    > Correcta: d.<br>**Datos:** X: $\sigma_X = 40\%$, $\rho_{XM} = 0{,}3$. Y: $\sigma_Y = 16{,}58\%$, $\rho_{YM} = 0{,}6$. $\sigma_M = 20\%$.<br>**Piden:** qué acción añadiría un inversor diversificado y por qué.<br>**Fórmula:** $\beta_i = \rho_{iM}\,\sigma_i/\sigma_M$.<br>**Cálculo:** $\beta_X = 0{,}3 \cdot 40/20 = 0{,}60$; $\beta_Y = 0{,}6 \cdot 16{,}58/20 = 0{,}497$.<br>**Por qué no las otras:** a) en una cartera diversificada lo relevante es la beta, no la desviación típica; b) la correlación aislada no mide el riesgo que aporta el título, hay que combinarla con $\sigma_i$ en la beta; c) la beta de X (0,60) es mayor que la de Y (0,497), no menor.<br>**Idea:** para un inversor diversificado el riesgo relevante es la beta, que combina correlación y desviación típica.<br>**Origen:** Banco de preguntas, tema 5.

1. Determine cuál de las siguientes afirmaciones es verdadera:

    - (x) a) El coste de oportunidad del capital es la rentabilidad anual mínima exigida a las nuevas inversiones de la empresa.
    - ( ) b) El coste de oportunidad del capital será el mismo para todas las inversiones que realice la empresa en el futuro.
    - ( ) c) El coste de oportunidad del capital es la rentabilidad requerida a los títulos emitidos por una empresa.
    - ( ) d) Ninguna es correcta.

    > Correcta: a.<br>**Concepto:** el coste de oportunidad del capital es la rentabilidad que se deja de ganar al no invertir en el mercado en activos de riesgo equivalente.<br>**Por qué a:** por eso es la rentabilidad mínima que debe ofrecer un nuevo proyecto para que convenga hacerlo.<br>**Por qué no las otras:** b) depende del riesgo de cada proyecto, así que no es el mismo para todos; c) la rentabilidad exigida a los títulos de la empresa solo vale para proyectos de riesgo igual al de la empresa (riesgo medio); d) la a) es correcta.<br>**Idea:** cada proyecto se descuenta con el coste de capital de su propio riesgo, no con el de la empresa.<br>**Origen:** Banco de preguntas, tema 5.

1. ¿Qué representa la beta de un activo?

    - ( ) a) El rendimiento esperado del activo.
    - (x) b) El riesgo sistemático del activo en relación con el mercado.
    - ( ) c) La volatilidad total del activo.
    - ( ) d) El flujo de caja descontado del activo.

    > Correcta: b.<br>**Concepto:** $\beta_i = \sigma_{iM}/\sigma_M^2$ mide la sensibilidad de la rentabilidad del activo a los movimientos del mercado.<br>**Por qué b:** esa sensibilidad es el riesgo sistemático (no diversificable).<br>**Por qué no las otras:** a) el rendimiento esperado se obtiene con la SML a partir de la beta, no es la beta; c) la volatilidad total es $\sigma_i$, que incluye además el riesgo específico; d) el flujo de caja descontado es una valoración, no una medida de riesgo.<br>**Idea:** beta = riesgo sistemático; $\sigma$ = riesgo total.<br>**Origen:** Banco de preguntas, tema 6.

1. ¿Qué implica una beta mayor que 1 en un proyecto?

    - ( ) a) El proyecto es menos arriesgado que el mercado.
    - ( ) b) El proyecto tiene el mismo nivel de riesgo que el mercado.
    - (x) c) El proyecto es más arriesgado que el mercado.
    - ( ) d) El proyecto no está correlacionado con el mercado.

    > Correcta: c.<br>**Concepto:** el mercado tiene $\beta_M = 1$. Por la SML, la rentabilidad exigida es $r_f + \beta(r_M - r_f)$.<br>**Por qué c:** con $\beta > 1$ el proyecto amplifica los movimientos del mercado, soporta más riesgo sistemático y exige más rentabilidad que el mercado.<br>**Por qué no las otras:** a) eso es $\beta < 1$; b) eso es $\beta = 1$; d) una correlación nula daría $\beta = 0$.<br>**Idea:** beta mayor que 1 = más riesgo de mercado = mayor tasa de descuento.<br>**Origen:** Banco de preguntas, tema 6.

1. Si llamamos $x_1$ a la proporción del presupuesto invertida en el activo libre de riesgo y $x_2$ a la proporción destinada a activos con riesgo, determine cuál de las siguientes afirmaciones es correcta:

    - (x) a) Si $0 < x_1 < 1$ y $0 < x_2 < 1$, nos encontramos ante una cartera mixta de inversión en Letras del Tesoro y cartera de acciones.
    - ( ) b) Si $x_1 > 1$ y $0 < x_2 < 1$, nos encontramos ante una cartera mixta con préstamo.
    - ( ) c) Si $x_1 < 0$ y $0 < x_2 < 1$, nos encontramos ante una cartera mixta con endeudamiento.
    - ( ) d) Si $x_1 = 1$ y $x_2 = 0$, todo el presupuesto estará invertido en el activo con riesgo.

    > Correcta: a.<br>**Concepto:** en la cartera mixta $x_1 + x_2 = 1$. Préstamo (invertir en Letras y acciones) si $0 < x_1 < 1$; endeudamiento si $x_1 < 0$ y $x_2 > 1$.<br>**Por qué a:** con ambos pesos entre 0 y 1 se reparte el presupuesto entre Letras del Tesoro y la cartera de acciones.<br>**Por qué no las otras:** b) $x_1 > 1$ obliga a $x_2 < 0$, así que la combinación es imposible; c) $x_1 < 0$ obliga a $x_2 > 1$, también imposible; d) con $x_1 = 1$ todo está en el activo sin riesgo, no en el arriesgado.<br>**Idea:** con $x_1 + x_2 = 1$, si uno se sale de $[0, 1]$ el otro también.<br>**Origen:** Examen Extraordinario 2020.

1. Cuando un inversor invierte en una cartera $P$ con endeudamiento, compuesta por una cartera de títulos con riesgo $S$ y el activo libre de riesgo, podemos afirmar que:

    - ( ) a) Su rentabilidad y su riesgo son iguales a la rentabilidad y el riesgo de la cartera $S$.
    - (x) b) La cantidad invertida en la cartera de títulos con riesgo $S$ es mayor que el presupuesto del que inicialmente disponía el inversor.
    - ( ) c) Su rentabilidad es superior y su riesgo es inferior a la rentabilidad y el riesgo de la cartera $S$, respectivamente.
    - ( ) d) Su rentabilidad y su riesgo son inferiores a la rentabilidad y el riesgo de la cartera $S$.

    > Correcta: b.<br>**Concepto:** endeudarse al tipo sin riesgo supone $x_1 < 0$ y $x_2 > 1$. Entonces $E(R_P) = r_f + x_2[E(R_S) - r_f]$ y $\sigma_P = x_2\,\sigma_S$.<br>**Por qué b:** con $x_2 > 1$ se invierte en $S$ más que la riqueza inicial, usando lo que se pide prestado.<br>**Por qué no las otras:** a) solo serían iguales con $x_2 = 1$, sin deuda; c) la rentabilidad es mayor, pero el riesgo también ($\sigma_P > \sigma_S$); d) ambas son superiores, no inferiores.<br>**Idea:** apalancarse sube a la vez rentabilidad y riesgo.<br>**Origen:** Examen Ordinario 2023.

1. Señale en cuál de los siguientes casos la desviación típica de la rentabilidad de una cartera es exactamente igual a la media aritmética de las desviaciones típicas de las rentabilidades de los títulos que la componen:

    - (x) a) Inversión del 50 % en acciones de Repsol y del 50 % en acciones de Cepsa, estando perfecta y positivamente correlacionadas las rentabilidades de dichos títulos.
    - ( ) b) Inversión del 50 % en acciones de Repsol y del 50 % en acciones de Cepsa, con un coeficiente de correlación de 0,5 entre ambas acciones.
    - ( ) c) Inversión del 50 % en acciones de Repsol y del 50 % en acciones de Cepsa, estando perfecta y negativamente correlacionadas las rentabilidades de dichos títulos.
    - ( ) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: a.<br>**Concepto:** $\sigma_P^2 = x_1^2\sigma_1^2 + x_2^2\sigma_2^2 + 2x_1x_2\rho\,\sigma_1\sigma_2$. Solo con $\rho = +1$ queda un cuadrado perfecto y $\sigma_P = x_1\sigma_1 + x_2\sigma_2$.<br>**Por qué a:** con $\rho = +1$ y pesos del 50 %, $\sigma_P = 0{,}5\,\sigma_1 + 0{,}5\,\sigma_2$, la media aritmética.<br>**Por qué no las otras:** b) con $\rho = 0{,}5$ la diversificación deja $\sigma_P$ por debajo de esa media; c) con $\rho = -1$, $\sigma_P = |0{,}5\,\sigma_1 - 0{,}5\,\sigma_2|$; d) la a) es correcta.<br>**Idea:** solo con correlación perfecta positiva no hay efecto diversificación.<br>**Origen:** Examen 2025.

1. Indique cuál de las siguientes afirmaciones es falsa:

    - ( ) a) El riesgo de una cartera de activos financieros depende del riesgo de cada activo de la cartera.
    - ( ) b) El riesgo de una cartera de activos financieros depende de la proporción invertida en cada activo.
    - ( ) c) El riesgo de una cartera de activos financieros depende de la correlación entre las rentabilidades de los activos de la cartera.
    - (x) d) El riesgo de una cartera de activos financieros depende de las rentabilidades de los activos de la cartera.

    > Correcta: d.<br>**Concepto:** $\sigma_P^2 = \sum_i x_i^2\sigma_i^2 + \sum_{i \neq j} x_i x_j \rho_{ij}\sigma_i\sigma_j$.<br>**Por qué d (es la falsa):** en la fórmula no aparecen las rentabilidades esperadas; el riesgo no depende de su nivel.<br>**Por qué no las otras:** a) los riesgos individuales $\sigma_i$ sí aparecen; b) los pesos $x_i$ sí aparecen; c) las correlaciones $\rho_{ij}$ sí aparecen. Las tres son ciertas.<br>**Idea:** el riesgo de la cartera depende de riesgos, pesos y correlaciones; la rentabilidad esperada, de rentabilidades y pesos.<br>**Origen:** Examen Extraordinario 2023.

1. Sean dos títulos, T1 y T2, cuya covarianza es igual a 1.500. Se sabe además que la varianza de T1 es igual a 2.500 y la de T2 es igual a 1.200. Con la información disponible, indique cuál de las siguientes opciones respecto al coeficiente de correlación es correcta:

    - (x) a) Su valor es igual al 86,60 %.
    - ( ) b) Su valor es igual al 0,05 %.
    - ( ) c) La relación entre ambos títulos es perfecta y positiva.
    - ( ) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: a.<br>**Datos:** $\operatorname{Cov}(R_1, R_2) = 1.500$; $\sigma_1^2 = 2.500$; $\sigma_2^2 = 1.200$.<br>**Piden:** el coeficiente de correlación.<br>**Fórmula:** $\rho_{12} = \dfrac{\operatorname{Cov}(R_1, R_2)}{\sigma_1 \sigma_2}$.<br>**Cálculo:** $\sigma_1 = \sqrt{2.500} = 50$; $\sigma_2 = \sqrt{1.200} = 34{,}641$. $\rho_{12} = \dfrac{1.500}{50 \cdot 34{,}641} = 0{,}8660 = 86{,}60\%$.<br>**Por qué no las otras:** b) 0,05 % sale de dividir entre las varianzas, $1.500/(2.500 \cdot 1.200)$; c) perfecta positiva sería $\rho = 1$, y vale 0,866; d) la a) es correcta.<br>**Idea:** se divide entre las desviaciones típicas (raíces de las varianzas), no entre las varianzas.<br>**Origen:** Examen Extraordinario 2023.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) El riesgo está relacionado esencialmente con la posibilidad de pérdida de rentabilidad en una inversión.
    - ( ) b) El riesgo de una cartera bien diversificada depende básicamente del riesgo único de los títulos incluidos en la cartera.
    - ( ) c) Podemos reducir el riesgo de una cartera bien diversificada introduciendo títulos positivamente correlacionados con los títulos de la cartera.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d.<br>**Concepto:** el riesgo es la variabilidad de la rentabilidad en torno a su media, $\sigma$, en ambos sentidos. Al diversificar desaparece el riesgo único y solo queda el sistemático (de mercado).<br>**Por qué d:** las tres afirmaciones son falsas.<br>**Por qué no las otras:** a) el riesgo no es solo la posibilidad de perder; también cuenta que la rentabilidad salga por encima de lo esperado; b) en una cartera bien diversificada el riesgo único ya se ha eliminado, así que su riesgo depende del riesgo de mercado (las betas), no del riesgo único; c) los títulos con correlación positiva con la cartera no reducen su riesgo; lo que reduce el riesgo es una correlación baja o negativa.<br>**Idea:** cartera bien diversificada = solo riesgo sistemático, que no se elimina añadiendo títulos.<br>**Origen:** Examen Extraordinario 2025.

1. Una cartera óptima es aquella que:

    - ( ) a) Para un determinado nivel de riesgo, no es posible encontrar otra con mayor rentabilidad.
    - ( ) b) Para un determinado nivel de rentabilidad, no es posible encontrar otra con menor riesgo.
    - ( ) c) Combina correctamente instrumentos de renta fija y renta variable.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d.<br>**Concepto:** una cartera eficiente es la que da la máxima rentabilidad para su riesgo o el mínimo riesgo para su rentabilidad (está en la frontera eficiente). La cartera óptima es la que elige cada inversor dentro de esa frontera, en la tangencia con sus curvas de indiferencia, según su aversión al riesgo.<br>**Por qué d:** ninguna opción define la cartera óptima.<br>**Por qué no las otras:** a) y b) son las dos formas de definir una cartera eficiente, no la óptima; c) combinar renta fija y variable no garantiza nada: la óptima depende de las preferencias del inversor.<br>**Idea:** eficiente (frontera, igual para todos) no es lo mismo que óptima (la que elige cada inversor).<br>**Origen:** Examen 2025.

1. El Sr. X invierte 20.000 € en Letras del Tesoro y 10.000 € en el índice de mercado. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) La beta de esta cartera es igual a 1, dado que las Letras del Tesoro tienen un riesgo que se considera nulo.
    - ( ) b) La beta de esta cartera es, aproximadamente, igual a 0,667.
    - ( ) c) La beta de esta cartera es igual a 0, dado que hay un porcentaje de inversión en Letras del Tesoro.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d.<br>**Datos:** 20.000 € en Letras del Tesoro ($\beta_{\text{LT}} = 0$) y 10.000 € en el índice de mercado ($\beta_M = 1$). Total invertido: 30.000 €.<br>**Piden:** la beta de la cartera.<br>**Fórmula:** la beta de una cartera es la media ponderada de las betas, $\beta_P = \sum x_i \beta_i$.<br>**Cálculo:** pesos $x_{\text{LT}} = 20.000/30.000 = 2/3$ y $x_M = 10.000/30.000 = 1/3$. $\beta_P = \frac{2}{3}\cdot 0 + \frac{1}{3}\cdot 1 = 1/3 \approx 0{,}333$.<br>**Por qué no las otras:** a) la beta de las Letras es 0, no hace que la cartera tenga beta 1; b) 0,667 es el peso de las Letras, no la beta; c) la beta solo sería 0 si todo estuviera en Letras.<br>**Idea:** la beta de la cartera es la parte invertida en el mercado multiplicada por 1; el activo sin riesgo aporta beta 0.<br>**Origen:** Examen 2025.

1. Indique cuál de las siguientes expresiones determina la rentabilidad que se le podría exigir al título X, que se encuentra en equilibrio:

    - ( ) a) $R_X = R_f + \dfrac{\operatorname{Cov}(R_X, R_M)}{\operatorname{Var}(R_f)}\,(R_M - R_f)$
    - ( ) b) $R_X = R_f + \beta_X\,(R_f - R_M)$
    - (x) c) $R_X = R_f + \dfrac{\operatorname{Cov}(R_X, R_M)}{\operatorname{Var}(R_M)}\,(R_M - R_f)$
    - ( ) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: c.<br>**Concepto:** en equilibrio todo título está sobre la SML del CAPM: $R_X = R_f + \beta_X (R_M - R_f)$, con $\beta_X = \operatorname{Cov}(R_X, R_M)/\operatorname{Var}(R_M)$.<br>**Por qué c:** es la SML escribiendo la beta como covarianza con el mercado entre varianza del mercado.<br>**Por qué no las otras:** a) divide por la varianza del activo sin riesgo, que es nula, así que la expresión no tiene sentido; b) invierte la prima de mercado, $(R_f - R_M)$ en lugar de $(R_M - R_f)$; d) la c) es correcta.<br>**Idea:** en la beta se divide siempre por la varianza del mercado, y la prima es $R_M - R_f$.<br>**Origen:** Examen Extraordinario 2020.

<!-- Ampliación · Tema 6 · Presupuesto de capital y riesgo -->

1. Una empresa va a realizar un nuevo proyecto. El coste de capital de la empresa será una buena tasa de descuento para el proyecto si:

    - ( ) a) El nuevo proyecto tiene un riesgo menor que el de los activos actuales de la empresa.
    - (x) b) El nuevo proyecto tiene un riesgo similar al de los activos actuales de la empresa.
    - ( ) c) El nuevo proyecto tiene un riesgo superior al de los activos actuales de la empresa.
    - ( ) d) En todos los casos enunciados.

    > Correcta: b.<br>**Concepto:** el coste de capital de la empresa ($r_A$) es la rentabilidad exigida a sus activos actuales, es decir, la que corresponde a su riesgo económico medio (su $\beta_A$).<br>**Por qué b:** solo sirve para descontar proyectos con el mismo riesgo que los activos actuales (misma beta).<br>**Por qué no las otras:** a) si el proyecto tiene menos riesgo, $r_A$ es demasiado alta y se infravalora; c) si tiene más riesgo, $r_A$ es demasiado baja y se sobrevalora; d) por tanto no vale en todos los casos.<br>**Idea:** la tasa de descuento la marca el riesgo del proyecto, no el de la empresa.<br>**Origen:** Banco de preguntas, tema 6.

1. Si la estructura de capital no se altera, podemos afirmar que:

    - ( ) a) La rentabilidad exigida a la deuda se incrementará, ya que aumenta el riesgo que soportan los acreedores.
    - ( ) b) La rentabilidad exigida por los accionistas se incrementará, ya que aumenta el riesgo que soportan los accionistas.
    - ( ) c) La rentabilidad del activo se incrementará, ya que aumenta el riesgo que soportan tanto los accionistas como los acreedores.
    - (x) d) Ninguna de las anteriores es correcta.

    > Correcta: d.<br>**Concepto:** $r_A = r_D\frac{D}{V} + r_E\frac{E}{V}$ depende de los activos; $r_D$ y $r_E$ dependen además del riesgo financiero, que lo marca la proporción $D/E$.<br>**Por qué d:** si la estructura de capital no cambia (ni los activos), el riesgo de accionistas y acreedores es el mismo y $r_D$, $r_E$ y $r_A$ se mantienen.<br>**Por qué no las otras:** a), b) y c) suponen que aumenta el riesgo, pero sin cambio en $D/E$ no hay motivo para que aumente.<br>**Idea:** sin cambios en activos ni en $D/E$, ninguna rentabilidad exigida se mueve.<br>**Origen:** Banco de preguntas, tema 6.

1. Indique cuál de las siguientes afirmaciones es correcta si se produce un incremento del coeficiente de endeudamiento, manteniéndose inalterado el activo:

    - ( ) a) La rentabilidad esperada de la deuda disminuiría (aunque para niveles moderados de endeudamiento podría considerarse que se mantiene constante), ya que disminuiría el riesgo asociado a la deuda.
    - ( ) b) La rentabilidad esperada del capital propio disminuiría, ya que disminuiría el riesgo asociado a los fondos propios.
    - ( ) c) La rentabilidad esperada de los activos aumentaría, ya que aumentaría el riesgo asociado a los mismos.
    - (x) d) Las restantes opciones de respuesta son falsas.

    > Correcta: d.<br>**Concepto:** con los activos dados, $\beta_A$ y $r_A$ son fijos. Por MM-II, $r_E = r_A + \frac{D}{E}(r_A - r_D)$ sube al subir $D/E$.<br>**Por qué d:** las tres afirmaciones son falsas.<br>**Por qué no las otras:** a) más deuda aumenta el riesgo de los acreedores, así que $r_D$ se mantiene (deuda moderada) o sube, nunca baja; b) el riesgo de los fondos propios aumenta, luego $r_E$ sube, no baja; c) $r_A$ no cambia porque los activos no cambian.<br>**Idea:** al endeudarse suben (o se mantienen) $r_D$ y $r_E$; $r_A$ queda igual.<br>**Origen:** Banco de preguntas, tema 6.

1. Si la estructura económica de la empresa no se altera, podemos afirmar que:

    - ( ) a) La rentabilidad exigida al capital propio aumenta como consecuencia de un descenso del apalancamiento financiero.
    - ( ) b) La rentabilidad del activo aumenta como consecuencia de un descenso del apalancamiento financiero.
    - ( ) c) La rentabilidad del activo disminuye como consecuencia de un descenso del apalancamiento financiero.
    - (x) d) La rentabilidad del activo puede coincidir con la rentabilidad exigida al capital propio.

    > Correcta: d.<br>**Concepto:** con la estructura económica (los activos) dada, $r_A$ no depende de la financiación. MM-II: $r_E = r_A + \frac{D}{E}(r_A - r_D)$.<br>**Por qué d:** si la empresa no tiene deuda ($D = 0$), $r_E = r_A$, así que pueden coincidir.<br>**Por qué no las otras:** a) al bajar el apalancamiento $r_E$ baja, no sube; b) y c) $r_A$ no cambia con el apalancamiento, ni sube ni baja.<br>**Idea:** $r_A$ es fija con los activos; $r_E$ se acerca a $r_A$ al reducir deuda y la iguala sin deuda.<br>**Origen:** Banco de preguntas, tema 6.

1. ¿Cómo se calcula la beta de una empresa apalancada?

    - ( ) a) Multiplicando la beta de los activos por el ratio deuda/capital propio.
    - (x) b) Ajustando la beta de los activos para considerar el apalancamiento financiero.
    - ( ) c) Dividiendo los beneficios contables entre el apalancamiento operativo.
    - ( ) d) Sumando la beta del mercado y el riesgo específico de la empresa.

    > Correcta: b.<br>**Concepto:** la beta de las acciones se obtiene reapalancando la beta de los activos: $\beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D)$; con $\beta_D = 0$, $\beta_E = \beta_A(1 + D/E)$.<br>**Por qué b:** es justo ajustar $\beta_A$ por el apalancamiento financiero.<br>**Por qué no las otras:** a) multiplicar $\beta_A \cdot D/E$ olvida sumar la propia $\beta_A$; c) los beneficios contables y el apalancamiento operativo no dan la beta; d) la beta no se obtiene sumando la del mercado y el riesgo específico (este no afecta a la beta).<br>**Idea:** $\beta_E = \beta_A(1 + D/E)$ si la deuda no tiene riesgo.<br>**Origen:** Banco de preguntas, tema 6.

1. ¿Qué tasas de descuento se aplican cuando no se puede calcular directamente la beta del proyecto?

    - ( ) a) Tasas fijas basadas en el rendimiento contable.
    - (x) b) Tasas de proyectos o empresas comparables de riesgo similar.
    - ( ) c) Tasas de descuento nominales.
    - ( ) d) Únicamente la tasa libre de riesgo.

    > Correcta: b.<br>**Concepto:** si no se puede estimar la beta del proyecto, se toma la de comparables puros (empresas o sectores con el mismo riesgo económico): se desapalanca su beta y se reapalanca a nuestra estructura.<br>**Por qué b:** usa tasas de proyectos o empresas de riesgo similar.<br>**Por qué no las otras:** a) el rendimiento contable no mide el riesgo de mercado; c) que la tasa sea nominal no dice nada del riesgo; d) la tasa libre de riesgo solo vale para flujos sin riesgo o equivalentes ciertos.<br>**Idea:** sin beta propia, beta de comparables; los riesgos específicos van a los flujos, no a la tasa.<br>**Origen:** Banco de preguntas, tema 6.

1. ¿Qué son los flujos equivalentes ciertos?

    - (x) a) Flujos ajustados por riesgo que se tratan como si fueran seguros.
    - ( ) b) Flujos de caja no descontados.
    - ( ) c) Flujos ajustados únicamente por inflación.
    - ( ) d) Los flujos de caja esperados del proyecto descontados al tipo libre de riesgo.

    > Correcta: a.<br>**Concepto:** el equivalente cierto es el flujo seguro que el inversor valora igual que el flujo arriesgado: $EC_t = \alpha_t\, E(C_t)$, con $\alpha_t = \left[\frac{1+r_f}{1+r}\right]^t$. Como ya no tiene riesgo, se descuenta a $r_f$.<br>**Por qué a:** son flujos ajustados por riesgo tratados como seguros.<br>**Por qué no las otras:** b) no son flujos sin descontar, sino flujos corregidos por riesgo; c) el ajuste es por riesgo, no por inflación; d) descontar los flujos esperados a $r_f$ sin corregirlos sobrevalora el proyecto; primero hay que pasarlos a equivalentes ciertos.<br>**Idea:** o se ajusta la tasa ($r$) o se ajustan los flujos (equivalente cierto a $r_f$), nunca las dos cosas.<br>**Origen:** Banco de preguntas, tema 6.

1. ¿Qué sucede si se usa una tasa de descuento incorrecta en la valoración de un proyecto?

    - (x) a) El VAN puede sobreestimarse o infraestimarse.
    - ( ) b) Los flujos de caja del proyecto cambian.
    - ( ) c) La inversión inicial aumenta automáticamente.
    - ( ) d) El proyecto se vuelve más viable.

    > Correcta: a.<br>**Concepto:** la tasa de descuento debe reflejar el riesgo sistemático del proyecto.<br>**Por qué a:** con una tasa demasiado baja el VAN sale inflado y con una demasiado alta sale reducido; se pueden aceptar proyectos malos o rechazar proyectos buenos.<br>**Por qué no las otras:** b) los flujos de caja no dependen de la tasa; c) la inversión inicial tampoco; d) el proyecto no se vuelve más viable, solo se valora mal.<br>**Idea:** la tasa solo cambia la valoración (el VAN), no el proyecto.<br>**Origen:** Banco de preguntas, tema 6.

1. ¿Qué ocurre si una empresa usa una tasa de descuento más alta de lo debido?

    - ( ) a) Los proyectos serán más fácilmente aceptados.
    - (x) b) El VAN de los proyectos será menor que el real.
    - ( ) c) La rentabilidad de los proyectos aumenta.
    - ( ) d) El coste de capital se reduce.

    > Correcta: b.<br>**Concepto:** el valor actual de un flujo es $C_t/(1+r)^t$; si $r$ sube, el valor actual baja.<br>**Por qué b:** una tasa más alta de lo debido infravalora el VAN, y se pueden rechazar proyectos con $VAN > 0$.<br>**Por qué no las otras:** a) al bajar el VAN se aceptan menos proyectos, no más; c) la rentabilidad del proyecto no cambia por la tasa que use la empresa; d) el coste de capital no se reduce por usar una tasa mayor.<br>**Idea:** tasa alta, VAN bajo; tasa baja, VAN alto.<br>**Origen:** Banco de preguntas, tema 6.

1. Una empresa pretende abordar un nuevo proyecto de inversión cuyo riesgo es muy diferente del de los activos existentes en la empresa, siendo muy inferior al que soportan los proyectos actuales. Indique cuál de las siguientes afirmaciones es falsa:

    - ( ) a) La empresa deberá ajustar las previsiones de flujos de caja para ponderar los posibles resultados favorables o desfavorables que se puedan presentar.
    - ( ) b) La empresa deberá ajustar la tasa de descuento si el nuevo proyecto tiene un riesgo de mercado diferente al riesgo de mercado medio de la empresa.
    - (x) c) La empresa deberá ajustar la tasa de descuento si el nuevo proyecto tiene un riesgo propio diferente al riesgo medio de la empresa.
    - ( ) d) La empresa deberá evaluar cómo afectan al proyecto nuevo los principales riesgos de la economía en su conjunto para analizar su riesgo de mercado.

    > Correcta: c.<br>**Concepto:** según el CAPM, la tasa de descuento solo depende del riesgo sistemático ($\beta$). El riesgo propio es diversificable y se trata corrigiendo los flujos esperados, no la tasa.<br>**Por qué c:** es la falsa, porque pide ajustar la tasa por el riesgo propio.<br>**Por qué no las otras:** a) es cierta: los posibles resultados favorables o desfavorables se recogen en los flujos esperados; b) es cierta: si cambia el riesgo de mercado (beta), cambia la tasa; d) es cierta: el riesgo de mercado se analiza viendo cómo afecta al proyecto la economía en su conjunto.<br>**Idea:** riesgo de mercado, a la tasa; riesgo propio, a los flujos.<br>**Origen:** Banco de preguntas, tema 8.

1. Si el coste de oportunidad del capital ($r_A$) permanece constante cuando la empresa emite sucesivamente deuda, y la rentabilidad esperada del capital propio ($r_E$) cambia, entonces:

    - (x) a) Esto se debe a que $r_A$ refleja únicamente el riesgo económico de los proyectos, y a que una proporción cada vez menor de acciones debe absorber el riesgo financiero generado por el aumento de la deuda.
    - ( ) b) Esto se debe a que las empresas financiadas exclusivamente con fondos propios absorben el mayor grado posible de riesgo económico del proyecto que refleja $r_A$.
    - ( ) c) Esto se debe a que una mayor deuda siempre influye en la política de inversión de la empresa, alterando $r_A$ y la rentabilidad esperada del accionista.
    - ( ) d) Esto se debe a que $r_A$ es superior a la rentabilidad esperada de la deuda y a que una mayor proporción de acciones debe absorber un mayor riesgo económico generado por el aumento de la deuda.

    > Correcta: a.<br>**Concepto:** MM-II: $r_E = r_A + \frac{D}{E}(r_A - r_D)$. $r_A$ depende solo de los activos (riesgo económico) y $r_E$ añade el riesgo financiero.<br>**Por qué a:** $r_A$ es constante porque solo refleja el riesgo económico, y $r_E$ sube porque el riesgo financiero recae sobre una proporción cada vez menor de acciones.<br>**Por qué no las otras:** b) una empresa sin deuda no tiene riesgo financiero y su $r_E = r_A$, lo que no explica el cambio de $r_E$; c) la deuda no altera la política de inversión ni $r_A$ (separación inversión-financiación); d) la deuda genera riesgo financiero, no económico, y lo soporta una proporción menor de acciones, no mayor.<br>**Idea:** la deuda no cambia el riesgo económico, solo lo reparte de forma que las acciones cargan con más riesgo.<br>**Origen:** Banco de preguntas, tema 8.

1. Indique cuál de las siguientes afirmaciones es falsa:

    - ( ) a) La línea del mercado de títulos (SML) muestra la combinación rentabilidad esperada-riesgo de mercado que deberían tener los títulos si el mercado estuviera en equilibrio.
    - ( ) b) La línea del mercado de capitales (CML) representa la relación entre rentabilidad y riesgo de una cartera mixta eficiente.
    - (x) c) La rentabilidad esperada de los activos nunca coincide con la rentabilidad esperada del capital propio, pues se trata de conceptos completamente distintos.
    - ( ) d) La rentabilidad esperada del capital propio aumenta como consecuencia de un mayor endeudamiento en el caso en que la estructura económica de la empresa no se altere, asumiendo que la rentabilidad del activo es superior a la rentabilidad esperada de la deuda.

    > Correcta: c.<br>**Concepto:** $r_A = r_D\frac{D}{V} + r_E\frac{E}{V}$. Si $D = 0$, $E = V$ y $r_A = r_E$.<br>**Por qué c:** es la falsa, porque en una empresa sin deuda las dos rentabilidades coinciden.<br>**Por qué no las otras:** a) es cierta: la SML da la rentabilidad que debe tener cada título según su beta en equilibrio; b) es cierta: la CML relaciona rentabilidad y riesgo ($\sigma$) de las carteras eficientes que mezclan $r_f$ y la cartera de mercado; d) es cierta: es MM-II con $r_A > r_D$.<br>**Idea:** cuidado con «nunca»: sin deuda, $r_A = r_E$.<br>**Origen:** Banco de preguntas, tema 8.

1. Una empresa, cuyo coste de oportunidad del capital es $r = 10\%$, se plantea realizar un nuevo proyecto de inversión que ofrece una rentabilidad del 8 % y tiene una beta de 0,5. Si los supuestos del CAPM son correctos, la tasa libre de riesgo es del 5 % y la prima por riesgo del mercado es del 5 %, indique la decisión que debería tomar la empresa:

    - (x) a) Debería aceptar el nuevo proyecto de inversión porque su rentabilidad esperada es mayor que la rentabilidad exigida para ese nivel de riesgo.
    - ( ) b) Debería rechazar el nuevo proyecto de inversión porque su rentabilidad esperada es inferior al coste de oportunidad del capital de la empresa.
    - ( ) c) Debería rechazar el proyecto porque no ofrece una compensación adecuada a su nivel de riesgo.
    - ( ) d) Ninguna es correcta.

    > Correcta: a.<br>**Datos:** coste de capital de la empresa $r = 10\%$; proyecto con rentabilidad esperada 8 % y $\beta = 0{,}5$; $r_f = 5\%$; prima de mercado $r_M - r_f = 5\%$.<br>**Piden:** si se acepta el proyecto.<br>**Fórmula:** tasa exigida al proyecto por CAPM, $r_{\text{proy}} = r_f + \beta (r_M - r_f)$. Se acepta si su rentabilidad esperada supera la exigida.<br>**Cálculo:** $r_{\text{proy}} = 5\% + 0{,}5 \cdot 5\% = 7{,}5\%$. Como $8\% > 7{,}5\%$, se acepta.<br>**Por qué no las otras:** b) compara con el 10 % de la empresa, que no sirve porque el proyecto tiene otra beta; c) el proyecto sí compensa su riesgo (8 % frente a 7,5 % exigido); d) la a) es correcta.<br>**Idea:** cada proyecto se descuenta con la tasa de su propio riesgo, no con la de la empresa.<br>**Origen:** Examen Extraordinario 2020.

1. Si una empresa presenta riesgo económico y financiero, indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) $\beta_A > \beta_E$.
    - ( ) b) $\beta_A = \beta_E$.
    - ( ) c) $r_A < CMPC$ (después de impuestos).
    - (x) d) Ninguna de las respuestas es correcta.

    > Correcta: d.<br>**Concepto:** con deuda, $\beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D) > \beta_A$. Con impuestos, $CMPC^{\ast} = r_D(1 - t_c)\frac{D}{V} + r_E\frac{E}{V} < r_A$ por el ahorro fiscal de los intereses.<br>**Por qué d:** las tres afirmaciones son falsas.<br>**Por qué no las otras:** a) es al revés, $\beta_E > \beta_A$; b) solo serían iguales sin deuda, y aquí hay riesgo financiero; c) es al revés, $CMPC^{\ast} < r_A$, no $r_A < CMPC^{\ast}$.<br>**Idea:** la deuda sube la beta de las acciones y, con impuestos, baja el $CMPC$ por debajo de $r_A$.<br>**Origen:** Examen Extraordinario 2024.

<!-- Ampliación · Tema 7 · Política de endeudamiento: MM, posición tradicional, impuestos e insolvencia -->

1. ¿Qué relación existe entre el apalancamiento financiero y el riesgo?

    - ( ) a) Aumentar la deuda reduce el riesgo financiero.
    - (x) b) Aumentar la deuda incrementa el riesgo financiero que soportan los accionistas.
    - ( ) c) El apalancamiento financiero no afecta al riesgo.
    - ( ) d) El apalancamiento siempre disminuye el coste del capital propio.

    > Correcta: b.<br>**Concepto:** con el mismo riesgo económico, más deuda concentra ese riesgo en menos capital propio: $\beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D)$ y $r_E$ suben (MM-II).<br>**Por qué b:** más deuda, más riesgo financiero para el accionista.<br>**Por qué no las otras:** a) la deuda aumenta el riesgo financiero, no lo reduce; c) el apalancamiento sí afecta al riesgo de las acciones; d) el coste del capital propio sube con la deuda, no baja.<br>**Idea:** apalancamiento financiero = riesgo financiero para el accionista.<br>**Origen:** Banco de preguntas, tema 6.

1. ¿Qué relación tiene la estructura de capital con el coste de capital de una empresa?

    - ( ) a) El apalancamiento siempre disminuye el coste de capital.
    - (x) b) Aumentar la deuda puede reducir el coste medio ponderado hasta cierto punto.
    - ( ) c) El coste de capital permanece constante independientemente de la estructura de capital.
    - ( ) d) Incrementar la deuda siempre aumenta el coste medio ponderado.

    > Correcta: b.<br>**Concepto:** con impuestos, el ahorro fiscal de los intereses reduce el $CMPC^{\ast}$ al endeudarse, pero a partir de cierto nivel los costes de insolvencia financiera lo compensan (teoría del equilibrio o *trade-off*; también la posición tradicional defiende un óptimo).<br>**Por qué b:** la deuda reduce el coste medio solo hasta cierto punto.<br>**Por qué no las otras:** a) «siempre» es falso: con mucha deuda los costes de insolvencia lo hacen subir; c) solo vale en MM sin impuestos, que no es el caso general; d) a niveles moderados la deuda lo reduce, no lo aumenta.<br>**Idea:** el $CMPC$ tiene forma de U: baja con deuda moderada y sube con deuda excesiva.<br>**Origen:** Banco de preguntas, tema 6.

1. La Proposición I de Modigliani y Miller establece que:

    - ( ) a) El valor de mercado de la deuda subordinada de la empresa es independiente de su estructura de capital.
    - ( ) b) El valor de mercado de las acciones preferentes de una empresa es independiente de su estructura de capital.
    - (x) c) El valor de mercado de cualquier empresa es independiente de su estructura de capital.
    - ( ) d) Las afirmaciones anteriores son correctas.

    > Correcta: c.<br>**Concepto:** MM-I: el valor total de la empresa no depende de cómo se financia, $V_L = V_U = E(\text{BAIT})/r_A$.<br>**Por qué c:** habla del valor de la empresa en su conjunto.<br>**Por qué no las otras:** a) y b) hablan del valor de un título concreto (deuda subordinada, preferentes), que sí cambia al variar la estructura; d) por tanto no son todas correctas.<br>**Idea:** MM-I trata el valor total ($D + E$), no el de cada título por separado.<br>**Origen:** Banco de preguntas, tema 7.

1. Indique cuál de las siguientes afirmaciones es falsa:

    - (x) a) La Proposición II de MM supone que el apalancamiento financiero no influye en el riesgo de las acciones.
    - ( ) b) La Proposición II de MM supone que $r_E$ crece de forma constante con el incremento del endeudamiento mientras $r_D$ no cambia.
    - ( ) c) Según la Proposición I de MM, la creación de valor de la empresa depende exclusivamente del valor actual de los flujos de caja de los proyectos.
    - ( ) d) La Proposición I de MM permite que las decisiones de inversión y financiación puedan ser analizadas por el inversor de forma independiente.

    > Correcta: a.<br>**Concepto:** MM-II: el endeudamiento aumenta el riesgo de las acciones, $\beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D)$, y por eso $r_E = r_A + \frac{D}{E}(r_A - r_D)$ crece con $D/E$.<br>**Por qué a:** es la falsa, porque dice que el apalancamiento no influye en el riesgo de las acciones, justo lo contrario de MM-II.<br>**Por qué no las otras:** b) es cierta: $r_E$ crece linealmente con $D/E$ mientras $r_D$ se mantiene; c) es cierta: por MM-I el valor depende solo del valor actual de los flujos de los proyectos; d) es cierta: MM-I separa las decisiones de inversión y de financiación.<br>**Idea:** MM-II existe precisamente porque la deuda sube el riesgo y la rentabilidad exigida de las acciones.<br>**Origen:** Banco de preguntas, tema 7.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) La Proposición I de MM afirma que la financiación mediante deuda en lugar de recursos propios influye en el coste de oportunidad del capital de la empresa.
    - ( ) b) La Proposición I de MM postula que, en una economía competitiva libre de impuestos, la proporción de deuda y capital afecta al valor global de ambos títulos de la empresa.
    - ( ) c) La Proposición II de MM reconoce que el endeudamiento aumenta la rentabilidad esperada y el riesgo de una inversión en acciones siempre que la rentabilidad del activo sea inferior a la rentabilidad de la deuda.
    - (x) d) Ninguna es correcta.

    > Correcta: d.<br>**Concepto:** MM-I: sin impuestos, ni $r_A$ ni el valor total $D + E$ dependen de la estructura. MM-II: $r_E = r_A + \frac{D}{E}(r_A - r_D)$ crece con $D/E$ si $r_A > r_D$.<br>**Por qué d:** las tres afirmaciones son falsas.<br>**Por qué no las otras:** a) MM-I dice que la deuda no influye en el coste de oportunidad del capital ($r_A$); b) MM-I dice que la proporción de deuda y capital no afecta al valor global; c) $r_E$ crece con la deuda cuando $r_A > r_D$, no cuando $r_A < r_D$ (en ese caso decrecería).<br>**Idea:** fíjate en la condición: la pendiente de MM-II es $(r_A - r_D)$ y debe ser positiva.<br>**Origen:** Banco de preguntas, tema 7.

1. Teniendo en cuenta la Proposición I de Modigliani y Miller, indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) El acceso al préstamo de las empresas siempre será mejor que el de los individuos.
    - ( ) b) El valor de la empresa podría ser superior a la suma del valor actual de todos sus proyectos.
    - (x) c) El valor de la empresa depende exclusivamente de su capacidad de generar flujos de caja operativos.
    - ( ) d) El valor de la empresa depende de la combinación óptima de fuentes de financiación.

    > Correcta: c.<br>**Concepto:** MM-I supone que particulares y empresas se endeudan en las mismas condiciones (apalancamiento casero) y aplica la ley de conservación del valor: la empresa vale lo que valen sus activos reales, sus flujos operativos descontados a $r_A$.<br>**Por qué c:** el valor depende solo de su capacidad de generar flujos de caja operativos.<br>**Por qué no las otras:** a) MM supone el mismo acceso al préstamo para empresas e individuos; b) el valor es igual a la suma de los valores actuales de sus proyectos, no superior; d) no hay combinación óptima de financiación, porque la estructura no afecta al valor.<br>**Idea:** en MM-I la financiación no crea valor; solo los activos.<br>**Origen:** Banco de preguntas (igual que bloque 7).

1. Considerando el contexto de Modigliani y Miller, indique cuál de las siguientes afirmaciones es correcta cuando se asume endeudamiento en las empresas y una economía sin impuestos:

    - (x) a) Ninguna de las otras afirmaciones es correcta.
    - ( ) b) La rentabilidad requerida a los fondos propios es igual al $CMPC$.
    - ( ) c) La tasa de descuento adecuada para descontar los flujos de caja libres es igual a la rentabilidad requerida a los fondos propios.
    - ( ) d) La rentabilidad requerida a los fondos propios es igual al coste de oportunidad del capital.

    > Correcta: a.<br>**Concepto:** sin impuestos, $CMPC = r_A = \frac{D}{V}r_D + \frac{E}{V}r_E$, y con deuda $r_E = r_A + \frac{D}{E}(r_A - r_D) > r_A$ (si $r_A > r_D$).<br>**Por qué a:** las otras tres son falsas.<br>**Por qué no las otras:** b) con deuda $r_E$ es mayor que el $CMPC$; c) los flujos de caja libres se descuentan a $r_A$ (el $CMPC$), no a $r_E$; d) $r_E$ solo coincide con el coste de oportunidad del capital ($r_A$) si la empresa no tiene deuda.<br>**Idea:** con deuda, $r_E > r_A = CMPC$; los flujos libres van a $r_A$.<br>**Origen:** Banco de preguntas, tema 7 (igual que bloque 15, preguntas 416 y 499).

1. La rentabilidad esperada de los activos de una empresa es del 6 %, su ratio de endeudamiento es del 25 % y la rentabilidad de la deuda es del 6 %. En mercados perfectos sin impuestos, determine la afirmación correcta:

    - ( ) a) Si la ratio de endeudamiento bajara, la rentabilidad esperada del capital propio bajaría proporcionalmente.
    - ( ) b) Si la ratio de endeudamiento subiera, la rentabilidad esperada del capital propio bajaría proporcionalmente.
    - ( ) c) Si la ratio de endeudamiento bajara, la rentabilidad esperada del capital propio subiría proporcionalmente.
    - (x) d) Todas son falsas.

    > Correcta: d.<br>**Datos:** $r_A = 6\%$, $r_D = 6\%$, ratio de endeudamiento 25 %; mercados perfectos sin impuestos.<br>**Piden:** cómo cambia $r_E$ si sube o baja el endeudamiento.<br>**Fórmula:** MM-II, $r_E = r_A + \frac{D}{E}(r_A - r_D)$.<br>**Cálculo:** $r_A - r_D = 6\% - 6\% = 0$, luego $r_E = 6\% + \frac{D}{E}\cdot 0 = 6\%$ para cualquier nivel de deuda.<br>**Por qué no las otras:** a), b) y c) dicen que $r_E$ cambia (sube o baja) con el endeudamiento, pero la pendiente es nula y $r_E$ se queda en el 6 %.<br>**Idea:** si $r_A = r_D$, la deuda no mueve $r_E$; el dato del 25 % es una distracción.<br>**Origen:** Banco de preguntas.

1. ¿Qué ocurre con el coste del capital propio al aumentar el apalancamiento financiero según Modigliani y Miller (sin impuestos)?

    - ( ) a) Disminuye.
    - (x) b) Aumenta de manera constante.
    - ( ) c) Permanece constante.
    - ( ) d) Aumenta hasta cierto nivel y luego disminuye.

    > Correcta: b.<br>**Concepto:** MM-II: $r_E = r_A + \frac{D}{E}(r_A - r_D)$ crece linealmente con $D/E$ (con $r_A > r_D$ y $r_D$ estable) para compensar el mayor riesgo financiero del accionista.<br>**Por qué b:** $r_E$ aumenta de forma constante (línea recta) con el apalancamiento.<br>**Por qué no las otras:** a) no disminuye; c) lo que permanece constante es el $CMPC = r_A$, no $r_E$; d) subir y luego bajar no es lo que dice MM.<br>**Idea:** en MM sin impuestos, $r_E$ sube en línea recta y $r_A$ es plana.<br>**Origen:** Banco de preguntas.

1. Según los tradicionalistas, existe una estructura financiera óptima de la empresa porque:

    - ( ) a) No se cumple la Proposición II, aunque sí la Proposición I de Modigliani y Miller.
    - ( ) b) Se cumplen las Proposiciones I y II de Modigliani y Miller.
    - (x) c) No se cumple la Proposición I.
    - ( ) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: c.<br>**Concepto:** para la Posición Tradicional, el coste medio del capital $r_A$ dibuja una U con el endeudamiento, así que el valor de la empresa sí depende de su estructura financiera.<br>**Por qué c:** que exista un óptimo implica que el valor cambia con la deuda, y eso niega MM-I.<br>**Por qué no las otras:** a) la clave del óptimo es que falla MM-I; b) si se cumpliera MM-I, $V$ sería constante y no habría óptimo; d) la c) es correcta.<br>**Idea:** estructura óptima = el valor depende de la deuda = no se cumple MM-I.<br>**Origen:** Banco de preguntas, tema 7.

1. ¿Qué factor introduce la posición tradicional respecto al endeudamiento?

    - ( ) a) El apalancamiento no genera riesgos.
    - (x) b) Existe un nivel óptimo de deuda que maximiza el valor de la empresa.
    - ( ) c) Aumentar la deuda siempre incrementa el valor de la empresa.
    - ( ) d) La deuda es más costosa que el capital propio.

    > Correcta: b.<br>**Concepto:** según la Posición Tradicional, incluso sin impuestos, con deuda moderada $r_E$ sube más despacio que en MM-II y la deuda, más barata, reduce $r_A$. Pasado un umbral, $r_D$ y $r_E$ se disparan. El mínimo de $r_A$ coincide con el máximo de $V$.<br>**Por qué b:** existe un nivel óptimo de deuda que maximiza el valor.<br>**Por qué no las otras:** a) la deuda sí genera riesgo, y a partir de cierto nivel lo penaliza; c) más deuda no siempre aumenta el valor: pasado el óptimo, lo reduce; d) la deuda es más barata que el capital propio, no más cara.<br>**Idea:** tradicionalistas = $r_A$ en forma de U y deuda óptima.<br>**Origen:** Banco de preguntas.

1. De acuerdo con los principios de la Posición Tradicional, determine cuál es correcta:

    - ( ) a) No existe una estructura financiera óptima.
    - (x) b) La estructura financiera óptima es la que minimiza el coste de capital.
    - ( ) c) El coste del endeudamiento es siempre decreciente.
    - ( ) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: b.<br>**Concepto:** el coste de capital de la empresa es el coste medio $r_A$ (el $CMPC$). Para los tradicionalistas tiene forma de U y la estructura óptima está en su mínimo, donde el valor es máximo.<br>**Por qué b:** la estructura óptima es la que minimiza el coste de capital.<br>**Por qué no las otras:** a) la Posición Tradicional sí defiende un óptimo; c) el coste de la deuda $r_D$ es constante hasta cierto nivel y después crece, nunca decrece; d) la b) es correcta.<br>**Idea:** mínimo $CMPC$ = máximo valor de la empresa.<br>**Origen:** Banco de preguntas.

1. Según Modigliani y Miller con impuestos, ¿por qué se utiliza deuda en la estructura de capital?

    - ( ) a) Para reducir los costes de agencia.
    - (x) b) Por los ahorros fiscales derivados de los intereses.
    - ( ) c) Para evitar el efecto de dilución de las acciones.
    - ( ) d) Para reducir los dividendos.

    > Correcta: b.<br>**Concepto:** los intereses son deducibles en el Impuesto sobre Sociedades y generan un ahorro fiscal anual $t_c \cdot r_D \cdot D$. Por eso $V_L = V_U + VA(\text{AF})$, que con deuda fija perpetua es $V_U + t_c D$.<br>**Por qué b:** en MM con impuestos la deuda crea valor por el ahorro fiscal de los intereses.<br>**Por qué no las otras:** a) los costes de agencia no forman parte del modelo de MM con impuestos; c) la dilución de acciones no es el motivo; d) reducir dividendos tampoco.<br>**Idea:** MM con impuestos: la deuda vale por el escudo fiscal, $t_c D$.<br>**Origen:** Banco de preguntas.

1. ¿Qué ocurre con el riesgo financiero del accionista al aumentar el apalancamiento?

    - ( ) a) Disminuye.
    - (x) b) Aumenta, entre otras cosas por el mayor riesgo de insolvencia.
    - ( ) c) Permanece constante.
    - ( ) d) Se reduce si el mercado es eficiente.

    > Correcta: b.<br>**Concepto:** la deuda amplifica las oscilaciones del BPA y de la ROE ante un mismo BAIT ($\beta_E$ sube con $D/E$) y, a niveles altos, eleva la probabilidad de no poder atender los pagos. El riesgo económico ($\beta_A$) no cambia.<br>**Por qué b:** el riesgo financiero del accionista aumenta, también por el mayor riesgo de insolvencia.<br>**Por qué no las otras:** a) no disminuye; c) no permanece constante; d) la eficiencia del mercado no reduce el riesgo que crea la deuda.<br>**Idea:** más deuda, más variabilidad del beneficio por acción y más riesgo de insolvencia.<br>**Origen:** Banco de preguntas.

1. ¿Qué efecto tiene el aumento del apalancamiento financiero sobre el riesgo de la deuda?

    - (x) a) Incrementa el riesgo percibido por los acreedores.
    - ( ) b) Reduce el riesgo percibido por los acreedores.
    - ( ) c) Lo mantiene constante.
    - ( ) d) Lo elimina por completo.

    > Correcta: a.<br>**Concepto:** con niveles altos de deuda los obligacionistas empiezan a soportar riesgo de impago: $\beta_D$ y $r_D$ suben. Por eso la pendiente de $r_E$ en MM-II se modera.<br>**Por qué a:** más apalancamiento, más riesgo para los acreedores.<br>**Por qué no las otras:** b) el riesgo de los acreedores no baja al haber más deuda; c) no se mantiene constante a niveles altos de deuda; d) la deuda nunca elimina su propio riesgo.<br>**Idea:** con mucha deuda también sube $r_D$, no solo $r_E$.<br>**Origen:** Banco de preguntas.

1. ¿Qué relación determina la estructura óptima de capital según la teoría del *Trade-Off*?

    - ( ) a) Entre el coste de capital y el beneficio fiscal de la deuda.
    - (x) b) Entre el beneficio fiscal de la deuda y los costes de insolvencia.
    - ( ) c) Entre los dividendos y los beneficios netos.
    - ( ) d) Entre el apalancamiento operativo y el financiero.

    > Correcta: b.<br>**Concepto:** la teoría del *Trade-Off* (o del equilibrio) parte de $V_L = V_U + VA(\text{AF}) - VA(\text{costes de insolvencia})$. La deuda aporta ahorros fiscales, pero eleva los costes esperados de insolvencia (directos, indirectos y de agencia).<br>**Por qué b:** el óptimo está donde el ahorro fiscal de una unidad más de deuda iguala el aumento de los costes de insolvencia que provoca.<br>**Por qué no las otras:** a) el coste de capital no es uno de los dos efectos que se comparan, sino su consecuencia (en el óptimo el $CMPC$ es mínimo); c) dividendos frente a beneficios es política de dividendos; d) el apalancamiento operativo y el financiero miden riesgo, no definen el óptimo del *Trade-Off*.<br>**Idea:** *Trade-Off* = ahorro fiscal frente a costes de insolvencia.<br>**Origen:** Banco de preguntas.

1. ¿Qué ocurre con el $CMPC$ en el nivel óptimo de endeudamiento?

    - ( ) a) Aumenta rápidamente.
    - (x) b) Se minimiza.
    - ( ) c) Permanece constante.
    - ( ) d) Se vuelve irrelevante.

    > Correcta: b.<br>**Concepto:** el valor de la empresa es el valor actual de sus flujos descontados al $CMPC$. Con los mismos flujos, maximizar el valor equivale a minimizar el $CMPC$.<br>**Por qué b:** en el óptimo del *Trade-Off* (o de la Posición Tradicional) el $CMPC$ alcanza su mínimo.<br>**Por qué no las otras:** a) el $CMPC$ sube con rapidez solo después del óptimo, cuando dominan los costes de insolvencia; c) un $CMPC$ constante es el caso de MM sin impuestos, en el que no hay óptimo; d) la estructura de capital sí importa en estas teorías.<br>**Idea:** valor máximo y $CMPC$ mínimo son la misma condición.<br>**Origen:** Banco de preguntas.

1. Indique la afirmación falsa respecto a la estructura financiera:

    - ( ) a) Aumentar el apalancamiento incrementa el riesgo de quiebra.
    - ( ) b) Las empresas con alta volatilidad tienden a tener menor apalancamiento.
    - (x) c) Las empresas tecnológicas suelen utilizar más deuda que las industriales.
    - ( ) d) El coste de capital propio aumenta con el apalancamiento.

    > Correcta: c.<br>**Concepto:** según el *Trade-Off*, se endeudan más las empresas con activos tangibles y beneficios estables, y menos las que tienen activos intangibles y flujos volátiles, porque sus costes de insolvencia son mayores.<br>**Por qué c:** las tecnológicas (intensivas en I+D e intangibles) usan menos deuda que las industriales, así que la afirmación es falsa.<br>**Por qué no las otras:** son ciertas. a) más deuda supone más probabilidad de no poder pagarla; b) la volatilidad eleva el riesgo de insolvencia y lleva a endeudarse menos; d) por MM-II, $r_E$ crece con $D/E$.<br>**Idea:** se pide la falsa; activos intangibles y volátiles, poca deuda.<br>**Origen:** Banco de preguntas.

1. Indique cuál de las siguientes afirmaciones es correcta sobre el coste medio ponderado del capital ($CMPC$):

    - ( ) a) Depende únicamente de la rentabilidad esperada por los accionistas.
    - (x) b) Es la combinación ponderada del coste de la deuda y del coste del capital propio.
    - ( ) c) Depende solo del nivel de endeudamiento de la empresa.
    - ( ) d) Depende de las preferencias de los accionistas mayoritarios.

    > Correcta: b.<br>**Concepto:** $CMPC^{\ast} = \frac{D}{V}r_D(1 - t_c) + \frac{E}{V}r_E$: pondera el coste de cada fuente por su peso a valor de mercado.<br>**Por qué b:** es exactamente esa media ponderada del coste de la deuda y del capital propio.<br>**Por qué no las otras:** a) ignora la deuda; c) el endeudamiento solo fija los pesos, también cuentan $r_D$, $r_E$ y $t_c$; d) los costes los fija el mercado según el riesgo, no las preferencias de los mayoritarios.<br>**Idea:** pesos a valor de mercado y deuda corregida por impuestos.<br>**Origen:** Banco de preguntas.

1. Determine cuál de las siguientes actuaciones no contribuiría a crear valor para los accionistas de una empresa muy endeudada y próxima a la insolvencia:

    - ( ) a) El reparto de un dividendo líquido.
    - (x) b) La liquidación de todos los activos para invertir en Letras del Tesoro.
    - ( ) c) La renovación de la deuda con un mayor plazo de vencimiento.
    - ( ) d) Ninguna de las medidas propuestas interesa al accionista.

    > Correcta: b.<br>**Concepto:** las acciones se comportan como una *call* sobre los activos con precio de ejercicio igual a la deuda, $E = \max(V - D, 0)$. Su valor crece con la volatilidad y con el plazo. Cerca de la insolvencia, los accionistas ganan con jugadas que trasladan valor desde los acreedores.<br>**Por qué b:** liquidar los activos y comprar Letras del Tesoro elimina la volatilidad. La *call* pierde su valor temporal y, si $V < D$, el valor queda casi entero para los obligacionistas.<br>**Por qué no las otras:** a) el dividendo saca dinero de la empresa antes de que cobren los acreedores y reduce su garantía, así que favorece al accionista; c) alargar el vencimiento da más tiempo a que $V$ supere a $D$ y aumenta el valor de la *call*; d) es falsa porque a y c sí interesan al accionista.<br>**Idea:** para el accionista de una empresa al borde de la quiebra, menos riesgo y menos plazo restan valor.<br>**Origen:** Banco de preguntas.

1. Según las teorías de Modigliani y Miller, en mercados competitivos perfectos, un director financiero llevará a cabo un proyecto de inversión siempre que:

    - ( ) a) El valor actual de los ahorros fiscales supere el valor actual de los costes de insolvencia.
    - ( ) b) El valor actual de los ahorros fiscales compense exactamente el valor actual de los costes de insolvencia.
    - ( ) c) El coste medio ponderado de capital después de impuestos sea inferior a la rentabilidad de los activos.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d.<br>**Concepto:** en los mercados perfectos de MM no hay impuestos ni costes de insolvencia, y la financiación es irrelevante (MM-I). Un proyecto se acepta si tiene $VAN > 0$ descontado a su $r_A$.<br>**Por qué d:** ninguna opción recoge ese criterio.<br>**Por qué no las otras:** a) y b) comparan ahorros fiscales con costes de insolvencia, que en MM perfecto no existen (eso es el *Trade-Off*); c) habla de un $CMPC$ después de impuestos, que no tiene sentido sin impuestos.<br>**Idea:** si el enunciado dice «mercados perfectos», cualquier opción con impuestos o insolvencia queda fuera.<br>**Origen:** Banco de preguntas, tema 7.

1. Una empresa sin deuda presenta un coste de capital del 10,7 %. Está valorando introducir deuda en su estructura de capital, de manera que la ratio de endeudamiento ($D/E$) se situará en 0,6. La tasa libre de riesgo es del 3 %, la prima de riesgo del mercado es del 7 % y la beta de los activos asciende a 1,1. Si la beta de la deuda puede considerarse nula, ¿cuál de las siguientes afirmaciones es correcta?

    - (x) a) La rentabilidad exigida a los fondos propios aumentará por el incremento del riesgo financiero, pero la rentabilidad de los activos permanecerá inalterada.
    - ( ) b) El coste de los fondos propios disminuirá, ya que la empresa sustituye fondos propios por deuda más barata.
    - ( ) c) La rentabilidad de los activos aumentará debido al mayor riesgo financiero asociado al apalancamiento.
    - ( ) d) El coste del capital propio permanecerá constante, ya que depende únicamente del riesgo económico del proyecto y no de su financiación.

    > Correcta: a.<br>**Datos:** $r_A$ sin deuda 10,7 %; $D/E = 0{,}6$; $r_f = 3\%$; prima de mercado 7 %; $\beta_A = 1{,}1$; $\beta_D = 0$.<br>**Piden:** cómo cambian $r_E$ y $r_A$ al endeudarse.<br>**Fórmula:** CAPM, $r = r_f + \beta\cdot PRM$. Con $\beta_D = 0$, $\beta_E = \beta_A(1 + D/E)$. MM-II: $r_E = r_A + \frac{D}{E}(r_A - r_D)$.<br>**Cálculo:** $r_A = 3\% + 1{,}1 \cdot 7\% = 10{,}7\%$ (no cambia). $\beta_E = 1{,}1\cdot 1{,}6 = 1{,}76$, luego $r_E = 3\% + 1{,}76 \cdot 7\% = 15{,}32\%$. Comprobación con MM-II ($r_D = r_f = 3\%$): $10{,}7\% + 0{,}6(10{,}7\% - 3\%) = 15{,}32\%$.<br>**Por qué no las otras:** b) $r_E$ sube, no baja: la deuda más barata se compensa con un $r_E$ mayor; c) $r_A$ solo depende del riesgo económico y no cambia con la financiación; d) $r_E$ sí depende de la financiación porque incorpora el riesgo financiero.<br>**Idea:** al endeudarse, $r_A$ queda fijo y $r_E$ sube.<br>**Origen:** Parciales.

1. Bajo la premisa de mercados perfectos y eficientes como los definidos por Modigliani y Miller, indique cuál de estas afirmaciones es correcta:

    - ( ) a) En su Proposición II afirman que el coste de los recursos propios se incrementa con el endeudamiento y que dicho aumento es proporcional al ratio deuda-valor de la empresa.
    - ( ) b) En su Proposición II asumen que el aumento del endeudamiento no afecta al tipo de interés de la deuda de la empresa.
    - ( ) c) El endeudamiento no aumenta el riesgo financiero y reduce el coste de los recursos propios si no existe riesgo de insolvencia.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d.<br>**Concepto:** MM-II establece $r_E = r_A + \frac{D}{E}(r_A - r_D)$, con $r_A$ constante.<br>**Por qué d:** las tres afirmaciones contienen un error.<br>**Por qué no las otras:** a) el aumento de $r_E$ es proporcional a $D/E$ (deuda/capital propio), no a $D/V$ (deuda/valor); b) MM-II no exige que $r_D$ sea constante: con deuda elevada $r_D$ sube y la pendiente de $r_E$ se modera, manteniendo $r_A$ constante; c) el endeudamiento sí aumenta el riesgo financiero y, con él, $r_E$.<br>**Idea:** la trampa está en $D/V$ frente a $D/E$.<br>**Origen:** Examen Ordinario 2023.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) Siempre que se incrementa el valor de la empresa, el importe de dicho incremento también se produce en el valor de las acciones.
    - ( ) b) En un contexto de Modigliani y Miller (MM), si en una empresa la rentabilidad de los activos supera el coste de la deuda, una emisión de nueva deuda cuya finalidad sea la amortización de capital social tendrá como efecto el incremento del valor de mercado de las acciones.
    - ( ) c) La Proposición II de MM supone que el interés de la deuda nunca se verá afectado por un incremento del nivel de endeudamiento.
    - (x) d) Ninguna es correcta.

    > Correcta: d.<br>**Concepto:** $V = D + E$. En MM sin impuestos, el valor de la empresa no depende de cómo se financie (MM-I).<br>**Por qué d:** las tres afirmaciones son falsas.<br>**Por qué no las otras:** a) parte del aumento de valor puede ir a los acreedores, por ejemplo si su deuda pasa a ser más segura; b) sustituir acciones por deuda no cambia $V$: el mayor $r_E$ compensa exactamente el mayor riesgo financiero y el precio de la acción no varía, aunque $r_A > r_D$; c) MM-II admite que $r_D$ suba con deuda elevada.<br>**Idea:** en MM, endeudarse sube la rentabilidad esperada de la acción, pero no su precio.<br>**Origen:** Examen Extraordinario 2020.

1. De acuerdo con los principios e hipótesis de la Posición Tradicional, indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) No existe una estructura de capital óptima.
    - ( ) b) La estructura de capital óptima es la que minimiza el coste de los fondos propios.
    - ( ) c) El coste del endeudamiento es creciente a medida que aumenta el nivel de endeudamiento.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d.<br>**Concepto:** en la Posición Tradicional, con deuda moderada $r_D$ se mantiene estable y $r_E$ sube poco, así que el coste de capital global baja; a partir de cierto nivel ambos suben. El coste global dibuja una U y su mínimo es la estructura óptima.<br>**Por qué d:** ninguna opción describe esto.<br>**Por qué no las otras:** a) sí existe estructura óptima; b) el óptimo minimiza el coste de capital global ($r_A$), no $r_E$, que es mínimo sin deuda; c) $r_D$ es estable para niveles moderados de deuda y solo crece a partir de un umbral, no en todo el recorrido.<br>**Idea:** tradicional = curva en U con óptimo; MM sin impuestos = recta sin óptimo.<br>**Origen:** Examen Extraordinario 2023.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) Los acreedores de la empresa no se ven afectados por los posibles costes de insolvencia, ya que siempre cobrarán su deuda antes que los accionistas.
    - ( ) b) Los costes de insolvencia financiera solo aparecen cuando la empresa supera el 98 % de endeudamiento.
    - ( ) c) Cuando aparecen los costes de insolvencia financiera, no existen los ahorros fiscales por los intereses de la deuda.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d.<br>**Concepto:** los costes de insolvencia (directos, indirectos y de agencia) reducen el valor de la empresa y crecen con el endeudamiento. El *Trade-Off* los equilibra con los ahorros fiscales.<br>**Por qué d:** las tres afirmaciones son falsas.<br>**Por qué no las otras:** a) los acreedores sí se ven afectados: los costes reducen el valor que respalda su deuda y por eso exigen un $r_D$ mayor; b) aparecen de forma progresiva, mucho antes de niveles extremos como el 98 %; c) coexisten con los ahorros fiscales, y ese equilibrio es justo el *Trade-Off*.<br>**Idea:** ahorro fiscal y costes de insolvencia conviven; el óptimo los compensa.<br>**Origen:** Examen Extraordinario 2025.

<!-- Ampliación · Tema 8 · CMPC*, tres pasos y VAA -->

1. ¿Qué representa el $CMPC$ (coste medio ponderado del capital)?

    - ( ) a) La tasa de descuento aplicable a todos los proyectos de inversión de la empresa.
    - (x) b) El coste medio de todas las fuentes de financiación, ponderadas por su proporción en el valor de la empresa.
    - ( ) c) El coste total de la deuda de la empresa.
    - ( ) d) El rendimiento histórico del mercado.

    > Correcta: b.<br>**Concepto:** $CMPC^{\ast} = r_D(1 - t_c)\frac{D}{V} + r_E\frac{E}{V}$, con pesos a valores de mercado.<br>**Por qué b:** es la definición: coste medio de las fuentes ponderado por su peso en el valor de la empresa.<br>**Por qué no las otras:** a) no sirve para todos los proyectos, solo para los que tienen el mismo riesgo económico y la misma proporción $D/V$ que la empresa; c) el coste de la deuda es solo una parte; d) es un coste esperado a valores de mercado, no un rendimiento histórico.<br>**Idea:** el $CMPC$ no es una tasa universal para cualquier proyecto.<br>**Origen:** Banco de preguntas, tema 6.

1. El coste de capital de la empresa como tasa de descuento de un nuevo proyecto de inversión:

    - ( ) a) Es correcto siempre y cuando el proyecto tenga el mismo riesgo propio y específico que el negocio actual de la empresa.
    - ( ) b) Es correcto siempre y cuando el proyecto tenga distinto riesgo propio y específico que el negocio actual de la empresa.
    - (x) c) Es correcto siempre y cuando el proyecto tenga el mismo riesgo económico y financiero que el negocio actual de la empresa.
    - ( ) d) Es correcto siempre y cuando el proyecto tenga distinto riesgo económico y financiero que el negocio actual de la empresa.

    > Correcta: c.<br>**Concepto:** descontar al $CMPC^{\ast}$ de la empresa solo es válido si el proyecto tiene el mismo riesgo económico que los activos actuales y la misma proporción $D/V$, constante durante su vida.<br>**Por qué c:** «mismo riesgo económico y financiero» resume esas dos condiciones.<br>**Por qué no las otras:** a) y b) el riesgo propio o específico es diversificable y no entra en la tasa de descuento, sea igual o distinto; d) con distinto riesgo económico o financiero hay que ajustar la tasa.<br>**Idea:** cuentan el riesgo sistemático y el financiero, nunca el específico.<br>**Origen:** Banco de preguntas, tema 8.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) Cuando usted aplica la «regla de los tres pasos» y desapalanca el CMPC después de impuestos, obtiene una tasa que refleja riesgo económico y financiero, según la Proposición II de MM.
    - ( ) b) Cuando se reequilibra la deuda, asumimos que el ahorro fiscal es un activo menos arriesgado que $V$ (valor de los activos de la empresa).
    - (x) c) Cuando se reequilibra la deuda, asumimos que el ahorro fiscal es un activo tan arriesgado como $V$ (valor de los activos de la empresa).
    - ( ) d) Ninguna es correcta.

    > Correcta: c.<br>**Concepto:** con deuda reequilibrada la empresa mantiene $D/V$ constante, así que la deuda, y con ella el ahorro fiscal $t_c\, r_D\, D$, sube y baja con el valor de los activos.<br>**Por qué c:** al moverse con $V$, el ahorro fiscal tiene su mismo riesgo y se descuenta a $r_A$.<br>**Por qué no las otras:** a) al desapalancar se obtiene $r_A = r_D\frac{D}{V} + r_E\frac{E}{V}$, que refleja solo riesgo económico; b) suponer el ahorro fiscal menos arriesgado que $V$ corresponde a la deuda fija (se descuenta a $r_D$); d) c es correcta.<br>**Idea:** deuda reequilibrada, ahorro fiscal a $r_A$; deuda fija, a $r_D$.<br>**Origen:** Banco de preguntas, tema 8.

1. Indique la respuesta correcta:

    - (x) a) La diferencia «coste de oportunidad del capital» menos «CMPC después de impuestos» refleja solo el efecto derivado del ahorro fiscal por el interés pagado por la deuda.
    - ( ) b) Cuando la tasa impositiva es mayor que cero, el coste de oportunidad del capital es siempre inferior al CMPC después de impuestos.
    - ( ) c) Para calcular el valor actual de los ahorros fiscales, $VA(AF)$, si la deuda de la empresa es fija, el ahorro fiscal se descuenta al coste de oportunidad del capital.
    - ( ) d) Ninguna es correcta.

    > Correcta: a.<br>**Concepto:** $r_A = r_D\frac{D}{V} + r_E\frac{E}{V}$ y $CMPC^{\ast} = r_D(1 - t_c)\frac{D}{V} + r_E\frac{E}{V}$. Restando: $r_A - CMPC^{\ast} = t_c\, r_D \frac{D}{V}$.<br>**Por qué a:** esa diferencia es exactamente el ahorro fiscal de los intereses.<br>**Por qué no las otras:** b) invierte la desigualdad: con $t_c > 0$, $r_A > CMPC^{\ast}$; c) con deuda fija el ahorro fiscal se descuenta a $r_D$, no a $r_A$; d) a es correcta.<br>**Idea:** el $CMPC^{\ast}$ mete el ahorro fiscal en la tasa, por eso queda por debajo de $r_A$.<br>**Origen:** Banco de preguntas, tema 8.

1. La aplicación de la fórmula del CMPC después de impuestos asume que:

    - ( ) a) La empresa considera su deuda como fija.
    - (x) b) La financiación del proyecto crea valor solo a través del ahorro fiscal derivado de que los intereses de la deuda son deducibles en el Impuesto sobre Sociedades.
    - ( ) c) Todos los efectos derivados de la financiación están incluidos en la misma.
    - ( ) d) El VAN siempre coincide con el VAA asumiendo la deuda como fija.

    > Correcta: b.<br>**Concepto:** el único efecto financiero que recoge el $CMPC^{\ast}$ es el factor $(1 - t_c)$ sobre $r_D$, y supone deuda reequilibrada ($D/V$ constante).<br>**Por qué b:** la fórmula solo refleja el ahorro fiscal por la deducibilidad de los intereses.<br>**Por qué no las otras:** a) supone deuda reequilibrada, no fija; c) no incluye comisiones, subvenciones ni costes de emisión, que exigen el $VAA$; d) coincide con el $VAA$ de deuda reequilibrada, no con el de deuda fija.<br>**Idea:** $CMPC^{\ast}$ = solo ahorro fiscal y $D/V$ constante.<br>**Origen:** Banco de preguntas, tema 8.

1. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) La utilización de la fórmula del valor actual ajustado ($VAA$), asumiendo deuda fija y sin otros efectos financieros, supone implícitamente las mismas hipótesis que la fórmula del CMPC después de impuestos.
    - ( ) b) Cuando usted aplica la «regla de los tres pasos» y desapalanca el CMPC después de impuestos, obtiene una tasa que refleja el riesgo económico y financiero según la Proposición II de MM.
    - ( ) c) La utilización de la fórmula del CMPC después de impuestos supone que la empresa reequilibra su deuda cada periodo manteniendo constante el valor del proyecto ($V$).
    - (x) d) La utilización de la fórmula del valor actual ajustado ($VAA$), asumiendo deuda reequilibrada y sin otros efectos financieros, supone implícitamente las mismas hipótesis que la fórmula del CMPC después de impuestos.

    > Correcta: d.<br>**Concepto:** el VAN al $CMPC^{\ast}$ y el $VAA$ de deuda reequilibrada coinciden cuando el ahorro fiscal es el único efecto financiero, porque ambos suponen $D/V$ constante (problema 58).<br>**Por qué d:** recoge esas mismas hipótesis.<br>**Por qué no las otras:** a) con deuda fija el ahorro fiscal se descuenta a $r_D$ y la hipótesis es distinta; b) al desapalancar se obtiene $r_A$, que solo refleja riesgo económico; c) es la trampa: lo que se mantiene constante es el ratio $D/V$, no el valor $V$.<br>**Idea:** $CMPC^{\ast}$ equivale a $VAA$ con deuda reequilibrada.<br>**Origen:** Banco de preguntas, tema 8.

1. Indique cuál de las siguientes afirmaciones es falsa:

    - ( ) a) El CMPC debe utilizarse cuando nos encontramos ante proyectos que tengan el mismo riesgo económico y el mismo riesgo financiero que la empresa.
    - ( ) b) Al actualizar los flujos de caja de un proyecto utilizando como tasa de actualización el CMPC, se asume que la deuda es reequilibrada.
    - (x) c) La fórmula del CMPC no sirve cuando la empresa se financia con acciones preferentes.
    - ( ) d) El método del VAA es especialmente útil cuando la deuda se devuelve de acuerdo con un plan fijo.

    > Correcta: c.<br>**Concepto:** las acciones preferentes entran en el $CMPC^{\ast}$ con su peso a valor de mercado: $CMPC^{\ast} = r_D(1 - t_c)\frac{D}{V} + r_P\frac{P}{V} + r_E\frac{E}{V}$, sin $(1 - t_c)$ en $r_P$ porque sus dividendos no son deducibles.<br>**Por qué c:** la fórmula sí sirve con preferentes, así que la afirmación es falsa.<br>**Por qué no las otras:** son ciertas. a) es la condición de uso del $CMPC$; b) el $CMPC$ supone $D/V$ constante, es decir, deuda reequilibrada; d) con un plan fijo de devolución los ahorros fiscales de cada año se conocen y el $VAA$ los incorpora con facilidad.<br>**Idea:** se pide la falsa; las preferentes se añaden como un término más.<br>**Origen:** Banco de preguntas, tema 8.

1. En el cálculo del CMPC después de impuestos:

    - ( ) a) Solo se deben considerar las fuentes financieras a largo plazo.
    - (x) b) Se deben considerar las fuentes de financiación a largo plazo y, en algunos casos, la deuda a corto plazo.
    - ( ) c) Se deben considerar las fuentes de financiación a largo plazo y la financiación con proveedores.
    - ( ) d) Todas las respuestas son incorrectas.

    > Correcta: b.<br>**Concepto:** el $CMPC^{\ast}$ incluye las fuentes permanentes con coste explícito. La deuda financiera a corto plazo se excluye si es temporal o estacional, pero se incluye si es permanente o se renueva de forma continua.<br>**Por qué b:** largo plazo siempre y corto plazo solo en esos casos.<br>**Por qué no las otras:** a) olvida la deuda a corto plazo permanente; c) los proveedores no son una fuente con coste explícito: se restan del activo circulante dentro del fondo de maniobra; d) b es correcta.<br>**Idea:** cuenta la deuda que actúa como permanente, no su plazo formal.<br>**Origen:** Banco de preguntas, tema 8.

1. La sociedad Michigan S.A. estudia un proyecto con un coste inicial de 475.000 €, ingresos por ventas de 500.000 € anuales a perpetuidad, costes operativos del 72 % de los ingresos y tasa impositiva del 34 %. Además, $r_D = 10\%$, $r_E = 24{,}39996\%$, coeficiente de endeudamiento ($D/V$) del 26,1976 % y coeficiente de capital ($E/V$) del 73,8024 %. Indique cuál de las siguientes afirmaciones es correcta:

    - ( ) a) El VAA (deuda reequilibrada) es, aproximadamente, de −7.315 €.
    - ( ) b) El VAA (deuda reequilibrada) es, aproximadamente, de +6.839 €.
    - ( ) c) El VAA (deuda reequilibrada) es, aproximadamente, de +7.315 €.
    - (x) d) El VAA (deuda reequilibrada) es, aproximadamente, de −6.839 €.

    > Correcta: d.<br>**Datos:** inversión 475.000 €; ventas 500.000 € anuales a perpetuidad; costes operativos 72 % de las ventas; $t_c = 34\%$; $r_D = 10\%$; $r_E = 24{,}39996\%$; $D/V = 26{,}1976\%$; $E/V = 73{,}8024\%$.<br>**Piden:** el $VAA$ con deuda reequilibrada.<br>**Fórmula:** si el ahorro fiscal es el único efecto financiero y la deuda es reequilibrada, $VAA = VAN$ al $CMPC^{\ast}$. Perpetuidad: $VAN = -I + C/CMPC^{\ast}$, con $CMPC^{\ast} = r_D(1 - t_c)\frac{D}{V} + r_E\frac{E}{V}$.<br>**Cálculo:** $C = 500.000(1 - 0{,}72)(1 - 0{,}34) = 92.400$ €. $CMPC^{\ast} = 0{,}261976\cdot 10\%\cdot 0{,}66 + 0{,}738024\cdot 24{,}39996\% = 1{,}729\% + 18{,}008\% = 19{,}737\%$. $VAN = 92.400/0{,}19737 - 475.000 = 468.161 - 475.000 = -6.839$ €. Comprobación por partes: $r_A = 20{,}628\%$, caso base $92.400/0{,}20628 - 475.000 = -27.055$ €; $D = 0{,}261976\cdot 468.161 = 122.647$ €; $VA(AF) = 0{,}34\cdot 0{,}10\cdot 122.647/0{,}20628 = 20.216$ €; $VAA = -27.055 + 20.216 = -6.839$ €.<br>**Por qué no las otras:** b) tiene el signo cambiado: el flujo capitalizado (468.161 €) no cubre la inversión; a) y c) el importe de 7.315 € no sale del cálculo.<br>**Idea:** con deuda reequilibrada basta descontar al $CMPC^{\ast}$; el desglose del $VAA$ da lo mismo.<br>**Origen:** Banco de preguntas, tema 8.

1. En un escenario sin imperfecciones en el mercado, como el planteado inicialmente por Modigliani y Miller:

    - (x) a) El VAA coincide siempre con el VAN caso base.
    - ( ) b) El VAA siempre es inferior al VAN, ya que $r_A > CMPC$ (después de impuestos).
    - ( ) c) La incorporación de acciones preferentes en la estructura financiera incrementará el coste de oportunidad del capital ($r_A$) del proyecto.
    - ( ) d) La deuda debe reequilibrarse siempre, y de esta forma los ahorros fiscales reflejarán el mismo riesgo que los flujos de caja del proyecto.

    > Correcta: a.<br>**Concepto:** $VAA = VAN_{\text{caso base}} + VA(\text{efectos de la financiación})$. Sin impuestos ni otras imperfecciones, la financiación no crea ni destruye valor (MM-I), así que $VA(\text{efectos de la financiación}) = 0$.<br>**Por qué a:** por tanto $VAA = VAN_{\text{caso base}}$.<br>**Por qué no las otras:** b) sin impuestos $CMPC = r_A$ y el $VAA$ no es inferior; c) $r_A$ solo depende del riesgo económico de los activos, no de usar acciones preferentes; d) sin impuestos no hay ahorros fiscales, y la deuda puede ser fija o reequilibrada.<br>**Idea:** en MM perfecto, $VAA$ y caso base coinciden.<br>**Origen:** Banco de preguntas, tema 8.

1. La aplicación de la fórmula del método del VAA asume que:

    - ( ) a) Solo los efectos derivados del pago de intereses y comisiones son los que deben estar incluidos en la misma.
    - ( ) b) La deuda del proyecto permanece siempre fija durante su vida económica.
    - ( ) c) La financiación del proyecto crea valor solo a través de $(1 - t)$.
    - (x) d) Ninguna es correcta.

    > Correcta: d.<br>**Concepto:** $VAA = VAN_{\text{caso base}} + VA(\text{efectos de la financiación})$ suma todos los efectos financieros (ahorro fiscal, comisiones, costes de emisión, subvenciones) y admite deuda fija o reequilibrada.<br>**Por qué d:** las tres afirmaciones restringen el método sin motivo.<br>**Por qué no las otras:** a) no se limita a intereses y comisiones; b) también sirve con deuda reequilibrada; c) crear valor solo a través de $(1 - t)$ es la hipótesis del $CMPC^{\ast}$.<br>**Idea:** el $VAA$ es el método flexible; el $CMPC^{\ast}$ es el restrictivo.<br>**Origen:** Banco de preguntas, tema 8.

1. La aplicación de la fórmula del método del VAA asume que:

    - ( ) a) La empresa considera su deuda como fija.
    - ( ) b) La tasa de descuento aplicada en el VAN caso base recoge el riesgo económico y financiero.
    - (x) c) Todos los efectos derivados de la financiación son considerados en su cálculo.
    - ( ) d) Ninguna es correcta.

    > Correcta: c.<br>**Concepto:** el $VAA$ parte del caso base (solo fondos propios, descontado a $r_A$) y le suma de forma explícita cada efecto de la financiación.<br>**Por qué c:** todos los efectos financieros se incluyen en el cálculo.<br>**Por qué no las otras:** a) el método sirve también con deuda reequilibrada; b) el caso base se descuenta a $r_A$, que solo recoge riesgo económico; d) c es correcta.<br>**Idea:** caso base a $r_A$ y efectos financieros aparte.<br>**Origen:** Banco de preguntas, tema 8.

1. Indique cuál de las siguientes afirmaciones sobre el método del Valor Actual Ajustado es falsa:

    - ( ) a) El VAN caso base supone que la empresa se financia solo con fondos propios.
    - (x) b) No considera todos los efectos derivados de la financiación.
    - ( ) c) Considera el efecto más importante de la financiación: la deducción impositiva de los intereses de la deuda emitida para financiar el proyecto.
    - ( ) d) Ofrece una visión explícita de los factores que añaden o restan valor.

    > Correcta: b.<br>**Concepto:** el $VAA$ suma al VAN del caso base (financiado solo con fondos propios y descontado a $r_A$) todos los efectos de la financiación: ahorro fiscal, costes de emisión, subvenciones.<br>**Por qué b:** decir que no los considera todos es falso; está pensado precisamente para eso.<br>**Por qué no las otras:** son ciertas. a) es la definición del caso base; c) el ahorro fiscal es el efecto principal y el $VAA$ lo incluye; d) al desglosar cada efecto, muestra qué añade y qué resta valor.<br>**Idea:** se pide la falsa.<br>**Origen:** Banco de preguntas, tema 8.

1. Indique cuál de las siguientes afirmaciones respecto al método del Valor Actual Ajustado es correcta:

    - (x) a) La tasa de descuento apropiada para calcular el valor actual de los ahorros fiscales cuando se toma la hipótesis de deuda reequilibrada es el coste de oportunidad del capital.
    - ( ) b) La tasa de descuento apropiada para calcular el valor actual de los ahorros fiscales cuando se toma la hipótesis de deuda reequilibrada es el coste de la deuda que financia el proyecto.
    - ( ) c) La tasa de descuento apropiada para calcular el valor actual de los ahorros fiscales cuando se toma la hipótesis de deuda reequilibrada es el coste del capital propio que financia el proyecto.
    - ( ) d) Ninguna es correcta.

    > Correcta: a.<br>**Concepto:** con deuda reequilibrada la deuda se ajusta al valor del proyecto, así que el ahorro fiscal tiene el riesgo de los activos.<br>**Por qué a:** se descuenta al coste de oportunidad del capital, $r_A$.<br>**Por qué no las otras:** b) $r_D$ es la tasa adecuada con deuda fija; c) $r_E$ incluye riesgo financiero y no refleja el riesgo del ahorro fiscal; d) a es correcta.<br>**Idea:** fija, $r_D$; reequilibrada, $r_A$.<br>**Origen:** Banco de preguntas, tema 8.

1. Los flujos de caja antes de impuestos de un proyecto son de 300 € anuales durante 3 años y la inversión inicial es de 200 €. Los intereses anuales equivalen al 10 % de cada flujo de caja. Con $r_A = 20\%$ y $t_c = 30\%$, calcule el VAA del proyecto:

    - ( ) a) 248,56 €
    - ( ) b) 0 €
    - (x) c) Ninguna es correcta.
    - ( ) d) 450,75 €

    > Correcta: c.<br>**Datos:** flujos antes de impuestos de 300 € anuales durante 3 años; inversión 200 €; intereses del 10 % de cada flujo (30 €); $r_A = 20\%$; $t_c = 30\%$.<br>**Piden:** el $VAA$.<br>**Fórmula:** $VAA = VAN_{\text{caso base}} + VA(AF)$, con $AF = t_c\cdot\text{intereses}$. Como los intereses varían con los flujos (deuda reequilibrada), el ahorro fiscal se descuenta a $r_A$.<br>**Cálculo:** flujo después de impuestos $300(1 - 0{,}3) = 210$ €. Factor de renta $1/1{,}2 + 1/1{,}2^2 + 1/1{,}2^3 = 2{,}1065$. $VAN_{\text{caso base}} = -200 + 210\cdot 2{,}1065 = 242{,}36$ €. $AF = 0{,}3\cdot 30 = 9$ € al año; $VA(AF) = 9\cdot 2{,}1065 = 18{,}96$ €. $VAA = 242{,}36 + 18{,}96 = 261{,}32$ €.<br>**Por qué no las otras:** a) 248,56 € exigiría un $VA(AF)$ de 6,2 €, es decir, descontar el ahorro fiscal a una tasa absurda, cercana al 135 %; b) 0 € es imposible porque el caso base ya vale 242,36 €; d) 450,75 € se parece a usar los flujos antes de impuestos ($-200 + 300\cdot 2{,}1065 + 18{,}96 \approx 450{,}9$ €), lo que es un error.<br>**Idea:** intereses proporcionales al flujo equivalen a deuda reequilibrada, y el ahorro fiscal va a $r_A$.<br>**Origen:** Banco de preguntas, tema 8.

1. Indique cuál de las siguientes afirmaciones sobre el cálculo del coste medio ponderado del capital después de impuestos ($CMPC^{\ast}$) es falsa:

    - (x) a) Se deben considerar las fuentes de financiación a largo plazo solamente cuando se trate de una fuente financiera sin coste explícito.
    - ( ) b) Debe incluirse en todo caso la deuda financiera a corto plazo, siempre que se renueve anualmente.
    - ( ) c) Nunca debe tomarse en consideración la financiación con proveedores.
    - ( ) d) Para reflejar los efectos derivados de la financiación, el coste de la deuda debe ir corregido por los impuestos.

    > Correcta: a.<br>**Concepto:** el $CMPC^{\ast}$ pondera las fuentes permanentes con coste explícito (deuda, preferentes y capital propio), con la deuda a $r_D(1 - t_c)$.<br>**Por qué a:** lo dice al revés: las fuentes sin coste explícito, como los proveedores, son las que no entran.<br>**Por qué no las otras:** son ciertas. b) la deuda a corto plazo renovada cada año actúa como permanente y se incluye; c) los proveedores se restan en el fondo de maniobra y no entran; d) el coste de la deuda se corrige por impuestos.<br>**Idea:** se pide la falsa; solo fuentes con coste explícito.<br>**Origen:** Parciales.

1. Si aplicando el método de la tasa ajustada ($CMPC^{\ast}$) obtenemos un $VAN$ positivo:

    - ( ) a) El proyecto ayuda a reducir el riesgo sistemático global de la empresa.
    - ( ) b) La valoración del proyecto asume que el valor actual de los ahorros fiscales supera el valor actual de los costes de insolvencia.
    - ( ) c) El proyecto podría financiarse con una unidad adicional de deuda antes de que la empresa alcance su estructura financiera óptima.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d.<br>**Concepto:** un $VAN > 0$ al $CMPC^{\ast}$ indica que el proyecto crea valor con su riesgo económico y la proporción $D/V$ supuesta. El $CMPC^{\ast}$ solo recoge el ahorro fiscal de los intereses.<br>**Por qué d:** ninguna opción se deduce de un $VAN$ positivo.<br>**Por qué no las otras:** a) el $VAN$ no informa sobre el riesgo sistemático de la empresa; b) el $CMPC^{\ast}$ no incluye costes de insolvencia; c) no dice nada sobre el endeudamiento óptimo.<br>**Idea:** el $VAN$ solo dice si el proyecto crea valor.<br>**Origen:** Parciales.

1. Suponga que un determinado proyecto de inversión, con riesgo económico similar al de la empresa, se financia con una estructura de capital que difiere sustancialmente de la que tienen los proyectos de la empresa:

    - ( ) a) El $CMPC^{\ast}$ del proyecto debe ajustarse mediante los siguientes tres pasos y en este orden: 1) calcular el coste de la deuda y de los fondos propios para el nuevo endeudamiento; 2) calcular el coste de oportunidad del capital; 3) recalcular el $CMPC^{\ast}$.
    - ( ) b) El $CMPC^{\ast}$ del proyecto debe ajustarse mediante los siguientes tres pasos y en este orden: 1) calcular la tasa libre de riesgo; 2) calcular el coste de oportunidad del capital; 3) recalcular el $CMPC^{\ast}$.
    - ( ) c) El $CMPC^{\ast}$ del proyecto debe ajustarse mediante los siguientes tres pasos y en este orden: 1) calcular las betas de la deuda y de los fondos propios; 2) calcular la beta del coste de oportunidad del capital; 3) recalcular el $CMPC^{\ast}$.
    - (x) d) Ninguna de las respuestas anteriores es correcta.

    > Correcta: d.<br>**Concepto:** regla de los tres pasos: 1) desapalancar para obtener $r_A = r_D\frac{D}{V} + r_E\frac{E}{V}$; 2) reapalancar con el nuevo ratio, $r'_E = r_A + \frac{D'}{E'}(r_A - r'_D)$; 3) recalcular el $CMPC^{\ast}$ con los nuevos pesos.<br>**Por qué d:** ninguna opción sigue ese orden.<br>**Por qué no las otras:** a) invierte los pasos 1 y 2: primero va $r_A$ y después los costes del nuevo endeudamiento; b) la tasa libre de riesgo no es ningún paso; c) omite el reapalancamiento, es decir, el nuevo $r_E$ para la nueva estructura.<br>**Idea:** desapalancar, reapalancar y recalcular, en ese orden.<br>**Origen:** Examen 2025; también en Examen Extraordinario 2023.

1. Respecto al uso del coste de capital después de impuestos de la empresa como tasa de descuento para los flujos de caja de un proyecto de inversión de la empresa, puede afirmarse que:

    - ( ) a) Es correcto cuando el proyecto presenta un riesgo sistemático superior al del negocio actual de la empresa.
    - ( ) b) Es válido cuando el proyecto tiene un riesgo financiero inferior al del negocio actual de la empresa.
    - (x) c) Es independiente del nivel de riesgo propio (específico o diversificable) del proyecto de inversión.
    - ( ) d) Ninguna de las respuestas es correcta.

    > Correcta: c.<br>**Concepto:** el $CMPC^{\ast}$ de la empresa solo vale para proyectos con su mismo riesgo económico (sistemático) y su mismo riesgo financiero ($D/V$). El riesgo propio o específico es diversificable y no se remunera.<br>**Por qué c:** el riesgo específico no influye en la validez de la tasa.<br>**Por qué no las otras:** a) con más riesgo sistemático hace falta una tasa mayor; b) con distinto riesgo financiero hay que reajustar el $CMPC^{\ast}$ (tres pasos); d) c es correcta.<br>**Idea:** el riesgo diversificable nunca cambia la tasa de descuento.<br>**Origen:** Examen Extraordinario 2025.

1. Un proyecto se financiará bajo la hipótesis de deuda fija durante toda su vida. La empresa duda sobre qué tasa debe utilizar para descontar los ahorros fiscales derivados de los intereses. Si el coste de la deuda es del 6 % y el coste de oportunidad del capital asciende al 11 %, ¿cuál es la afirmación correcta?

    - (x) a) Los ahorros fiscales deberán descontarse al coste de la deuda, porque en estas circunstancias tienen un riesgo similar al de la deuda.
    - ( ) b) Los ahorros fiscales deberán descontarse al coste de oportunidad del capital, dado que su riesgo es proporcional al de los activos del proyecto.
    - ( ) c) Los ahorros fiscales deberán descontarse a la tasa del coste medio ponderado del capital antes de impuestos.
    - ( ) d) Los ahorros fiscales deberán descontarse a una tasa intermedia entre el coste de oportunidad del capital y el coste de la deuda, proporcional al apalancamiento.

    > Correcta: a.<br>**Concepto:** con deuda fija los intereses están predeterminados, así que el ahorro fiscal $t_c\, r_D\, D$ es tan seguro como la deuda y se descuenta a $r_D$. En deuda perpetua, $VA(AF) = t_c D$.<br>**Por qué a:** se usa $r_D = 6\%$.<br>**Por qué no las otras:** b) descontar a $r_A = 11\%$ corresponde a la deuda reequilibrada; c) el coste medio antes de impuestos es $r_D\frac{D}{V} + r_E\frac{E}{V} = r_A$, así que comete el mismo error que b; d) no existe esa tasa intermedia en el método.<br>**Idea:** fija, $r_D$; reequilibrada, $r_A$.<br>**Origen:** Parciales.

1. En la valoración de proyectos mediante el Valor Actual Ajustado ($VAA$), ¿qué diferencia clave existe entre las hipótesis de «deuda fija» y «deuda reequilibrada»?

    - ( ) a) La proporción inicial de deuda frente a capital propio utilizada para financiar el proyecto y su impacto en el flujo de caja operativo.
    - (x) b) La tasa de descuento aplicada al cálculo del valor actual de los ahorros fiscales, que con deuda fija es el coste de la deuda, por su menor variabilidad, y con deuda reequilibrada es el coste de oportunidad del capital, porque la deuda varía con el valor del proyecto y los ahorros fiscales asumen su riesgo económico.
    - ( ) c) La rentabilidad esperada del capital propio, que permanece constante con deuda fija pero varía en función del nivel de endeudamiento con deuda reequilibrada.
    - ( ) d) El impacto en los flujos de caja operativos, donde la hipótesis de deuda reequilibrada considera un mayor grado de incertidumbre debido a las posibles fluctuaciones en el valor del proyecto.

    > Correcta: b.<br>**Concepto:** en el $VAA$, los flujos operativos y el caso base son los mismos con ambas hipótesis. Solo cambia la tasa a la que se actualizan los ahorros fiscales.<br>**Por qué b:** $r_D$ con deuda fija y $r_A$ con deuda reequilibrada ($D/V$ constante), lo que da un $VA(AF)$ menor en el segundo caso porque $r_A > r_D$.<br>**Por qué no las otras:** a) la proporción inicial puede ser la misma; la diferencia está en cómo evoluciona la deuda; c) la clave no es $r_E$, sino la tasa del ahorro fiscal; d) los flujos operativos no cambian con la hipótesis de deuda.<br>**Idea:** la hipótesis de deuda solo cambia la tasa del ahorro fiscal.<br>**Origen:** Examen 2025.
