\part{Temas 5 y 6: riesgo y presupuesto de capital}

\input{src/tex/estilo_ejes.tex}

# Tema 5. Riesgo, rentabilidad y coste de oportunidad del capital

En los cuatro primeros temas descontamos los flujos de caja usando una tasa $r$ que venía dada en el enunciado. Ahora toca responder de dónde sale esa tasa cuando hay incertidumbre. La idea central de las finanzas corporativas es sencilla de enunciar: cuanto mayor es el riesgo de una inversión, mayor es la rentabilidad que exigen los inversores. Lo difícil, y lo que resuelve este tema, es qué parte del riesgo importa de verdad cuando el inversor puede diversificar.

## 5.1. Rentabilidad histórica, medida del riesgo y diversificación

### Lecciones de 75 años de mercado de capitales

Las diapositivas del tema parten de la serie histórica de Brealey, Myers y Allen sobre activos estadounidenses (con una inflación media anual del 3,10 % en el periodo analizado). El orden de rentabilidad media anual coincide sin excepciones con el orden de volatilidad:

| Cartera de activos | Rentabilidad nominal | Rentabilidad real | Prima de riesgo sobre letras |
| :--- | :---: | :---: | :---: |
| Letras del Tesoro | 3,90 % | 0,80 % | 0,00 % |
| Obligaciones del Estado | 5,70 % | 2,60 % | 1,80 % |
| Obligaciones de Empresas | 6,00 % | 2,90 % | 2,10 % |
| Acciones Ordinarias (S\&P 500) | 13,00 % | 9,90 % | 9,10 % |
| Acciones Ordinarias Pymes | 17,30 % | 14,20 % | 13,40 % |

El activo de referencia sin riesgo (letras del Tesoro a corto plazo) marca el suelo de rentabilidad. La diferencia entre la rentabilidad esperada de la renta variable y el tipo sin riesgo constituye la **prima por riesgo del mercado** ($E(R_M) - r_f$).

### Riesgo individual y riesgo de una cartera

En este modelo el riesgo se mide por la variabilidad de la rentabilidad en torno a su media: la **varianza** $\sigma^2(R)$ o su raíz cuadrada, la **desviación típica** $\sigma(R)$. Para una cartera $P$ formada por dos títulos $A$ y $B$ en proporciones $x_A$ y $x_B$ ($x_A + x_B = 1$):

$$E(R_P) = x_A E(R_A) + x_B E(R_B)$$

$$\sigma^2(R_P) = x_A^2 \sigma^2(R_A) + x_B^2 \sigma^2(R_B) + 2 x_A x_B \operatorname{Cov}(R_A, R_B)$$

Como la covarianza se relaciona con el coeficiente de correlación lineal $\rho_{AB} \in [-1, 1]$ mediante $\operatorname{Cov}(R_A, R_B) = \rho_{AB}\,\sigma(R_A)\,\sigma(R_B)$, también se escribe:

$$\sigma^2(R_P) = x_A^2 \sigma^2(R_A) + x_B^2 \sigma^2(R_B) + 2 x_A x_B \rho_{AB}\,\sigma(R_A)\,\sigma(R_B)$$

Salvo en el caso extremo de correlación perfecta positiva ($\rho_{AB} = +1$), donde $\sigma(R_P) = x_A\sigma(R_A) + x_B\sigma(R_B)$, **la desviación típica de la cartera es estrictamente menor que la media ponderada de las desviaciones típicas individuales**.

> **Ejemplo de clase (Coca-Cola y Reebok):** Se invierte un 65 % en Coca-Cola ($E = 10\,\text{\%}$, $\sigma = 31{,}5\,\text{\%}$) y un 35 % en Reebok ($E = 20\,\text{\%}$, $\sigma = 58{,}5\,\text{\%}$), con correlación $\rho = 0{,}2$.
>
> - Rentabilidad esperada: $E(R_P) = 0{,}65 \times 10\,\text{\%} + 0{,}35 \times 20\,\text{\%} = 13{,}50\,\text{\%}$.
> - Varianza: $\sigma^2(R_P) = 0{,}65^2(31{,}5)^2 + 0{,}35^2(58{,}5)^2 + 2(0{,}65)(0{,}35)(0{,}2)(31{,}5)(58{,}5) = 419{,}23 + 419{,}23 + 167{,}69 = 1.006{,}15$.
> - Desviación típica: $\sigma(R_P) = \sqrt{1.006{,}15} = \mathbf{31{,}72\,\text{\%}}$, prácticamente igual que el riesgo de Coca-Cola en solitario (31,5 %) pese a incluir un 35 % en un título mucho más volátil (58,5 %). La media ponderada habría sido $0{,}65(31{,}5) + 0{,}35(58{,}5) = 40{,}95\,\text{\%}$.

Para una cartera general de $N$ títulos con ponderaciones $\sum_{i=1}^N x_i = 1$:

$$E(R_P) = \sum_{i=1}^N x_i E(R_i), \qquad \sigma^2(R_P) = \sum_{i=1}^N x_i^2 \sigma^2(R_i) + 2 \sum_{i < j} x_i x_j \operatorname{Cov}(R_i, R_j)$$

En la matriz de varianzas-covarianzas de tamaño $N \times N$ hay $N$ términos en la diagonal principal (varianzas individuales) y $N^2 - N$ términos fuera de la diagonal (covarianzas entre pares distintos).

### Límites a la diversificación y Ley de la Covarianza Media

Si repartimos el presupuesto en partes iguales ($x_i = 1/N$) entre $N$ acciones cuya varianza media es $VM$ y cuya covarianza media entre pares es $CM$:

$$\sigma^2(R_P) = N\left(\frac{1}{N}\right)^2 VM + (N^2 - N)\left(\frac{1}{N}\right)^2 CM = \frac{VM}{N} + CM\left(1 - \frac{1}{N}\right)$$

Al hacer crecer el número de títulos ($N \to \infty$), el término $VM/N$ tiende a cero y la varianza converge hacia la covarianza media:

$$\lim_{N \to \infty} \sigma^2(R_P) = CM$$

De esta propiedad nacen los dos componentes del riesgo total:

1. **Riesgo específico, único o diversificable:** variabilidad debida a factores propios de cada empresa (una huelga, el fracaso de un producto, un litigio). Se elimina al diversificar porque unas noticias malas compensan a otras buenas.
2. **Riesgo sistemático o de mercado:** variabilidad ligada a factores macroeconómicos comunes (tipos de interés, inflación, ciclo económico) que hacen que los títulos se muevan juntos ($CM > 0$). No desaparece por mucho que aumente $N$.

\begin{figure}[H]
\centering
\input{src/tex/diversificacion.tex}
\caption{Descomposición del riesgo total de una cartera según el número de títulos.}
\end{figure}

### Contribución marginal al riesgo y coeficiente Beta

En una cartera bien diversificada, el riesgo propio del título ya se ha anulado. Lo único que importa de una acción $i$ al añadirla a la cartera es cuánto covaría su rentabilidad con la del conjunto:

$$\sigma^2(R_P) = \sum_{i=1}^N x_i \operatorname{Cov}(R_i, R_P) \qquad \Longrightarrow \qquad \text{Contribución relativa de } i = x_i \cdot \frac{\operatorname{Cov}(R_i, R_P)}{\sigma^2(R_P)} = x_i \beta_i$$

Cuando la cartera de referencia es la cartera de mercado $M$, obtenemos la **beta de mercado** del título $i$, que es la pendiente de la recta de regresión $R_{it} = a_i + \beta_i R_{Mt} + e_{it}$:

$$\beta_i = \frac{\operatorname{Cov}(R_i, R_M)}{\sigma^2(R_M)} = \frac{\rho_{iM}\,\sigma(R_i)}{\sigma(R_M)}$$

Su lectura financiera es directa:

- $\beta_i > 1$: título **agresivo**; amplifica las subidas y caídas del mercado.
- $0 < \beta_i < 1$: título **defensivo**; acompaña al mercado pero con menor amplitud.
- $\beta_i = 1$: título **normal**; oscila exactamente como el mercado ($\beta_M = 1$, mientras que $\beta_f = 0$).
- $\beta_i < 0$: título **anticíclico** (raro en renta variable); se mueve en sentido opuesto al mercado.

La beta de una cartera es la media ponderada de las betas de sus componentes: $\beta_P = \sum_{i=1}^N x_i \beta_i$.

\begin{ejercicio}[Problema 29 de la relación oficial: diversificación y beta]
Un inversor reparte el mismo porcentaje en 20 acciones, todas con desviación típica del 38 \% y correlación entre pares $\rho = 0{,}2$. La tasa libre de riesgo es del 5 \%. Se pide: (a) varianza y desviación típica de la cartera; (b) desviación típica de una cartera mixta con el 50 \% en el activo libre de riesgo; (c) desviación típica si se endeuda en un 25 \% de su presupuesto inicial para invertirlo todo en la cartera; (d) desviación típica aproximada del mercado si una cartera totalmente diversificada de acciones como estas tiene beta media 1,2.
\end{ejercicio}

**Resolución.**

(a) Con $N = 20$, $x_i = 1/20$, $VM = 38^2 = 1.444$ y $CM = 0{,}2 \times 38 \times 38 = 288{,}8$:
$$\sigma^2(R_p) = \frac{1.444}{20} + 288{,}8\left(1 - \frac{1}{20}\right) = 72{,}20 + 274{,}36 = 346{,}56 \quad (\%^2)$$
$$\sigma(R_p) = \sqrt{346{,}56} = \mathbf{18{,}62\,\text{\%}}$$

(b) En la cartera mixta con $x_1 = 0{,}50$ en $r_f$ ($\sigma(r_f)=0$) y $x_2 = 0{,}50$ en la cartera arriesgada:
$$\sigma(R_{\text{mixta}}) = x_2\,\sigma(R_p) = 0{,}50 \times 18{,}62\,\text{\%} = \mathbf{9{,}31\,\text{\%}}$$

(c) Al endeudarse por un 25 \% adicional del presupuesto inicial, invierte $x_2 = 1{,}25$ en la cartera arriesgada (y $x_1 = -0{,}25$):
$$\sigma(R_{\text{apalancada}}) = 1{,}25 \times 18{,}62\,\text{\%} = \mathbf{23{,}27\,\text{\%}}$$

(d) Si la cartera estuviera totalmente diversificada ($N \to \infty$), su varianza coincidiría con $CM = 288{,}8$, es decir, $\sigma_{\text{div}} = \sqrt{288{,}8} = 16{,}9941\,\text{\%}$. En una cartera diversificada sin riesgo específico, $\sigma_{\text{div}} = |\beta|\,\sigma(R_M)$:
$$\sigma(R_M) = \frac{16{,}9941\,\text{\%}}{1{,}2} = \mathbf{14{,}16\,\text{\%}}$$

## 5.2. Teoría de carteras de Markowitz y carteras mixtas (CML)

Harry Markowitz (1952) demostró que un inversor racional no elige títulos aislados sino combinaciones de ellos, buscando siempre moverse hacia arriba y hacia la izquierda en el plano $(\sigma, E(R))$:

- A igualdad de riesgo ($\sigma$), prefiere la cartera con **mayor rentabilidad esperada**.
- A igualdad de rentabilidad esperada, prefiere la cartera con **menor riesgo**.

### Frontera eficiente y cartera de mínima varianza

El conjunto de carteras que cumplen ambos criterios forma la **frontera eficiente** (rama superior de la hipérbola que va desde la cartera de mínima varianza hacia arriba). Cada inversor escogería un punto distinto sobre ella según su aversión al riesgo, buscando la tangencia con sus curvas de indiferencia.

Para dos títulos $A$ y $B$, las ponderaciones de la **cartera de mínima varianza (CMV)** se obtienen derivando $\sigma^2(R_P)$ respecto a $x_A$ (con $x_B = 1 - x_A$) e igualando a cero:

$$x_A^{\min} = \frac{\sigma_B^2 - \operatorname{Cov}(R_A, R_B)}{\sigma_A^2 + \sigma_B^2 - 2\operatorname{Cov}(R_A, R_B)}, \qquad x_B^{\min} = 1 - x_A^{\min}$$

\begin{ejercicio}[Problemas 32 y 35 de la relación oficial: Markowitz con dos títulos]
\textbf{Parte 1 (Problema 32):} Un inversor tiene el 90 \% en $A$ ($E=11{,}5\,\text{\%}$, $\sigma=5\,\text{\%}$) y el 10 \% en $B$ ($E=15\,\text{\%}$, $\sigma=8\,\text{\%}$), con $\rho_{AB} = -0{,}2$. Calcula rentabilidad y riesgo actuales, proporciones de mínima varianza y decide qué cartera es preferible.

\textbf{Parte 2 (Problema 35):} Un fondo combina Alimentación ($E=12\,\text{\%}$, $\sigma=5\,\text{\%}$) y Banca ($E=10\,\text{\%}$, $\sigma=3\,\text{\%}$) con $\rho = -0{,}3$. Calcula $E(R_p)$ y $\sigma(R_p)$ para $x_1 \in \{100\,\text{\%}, 70\,\text{\%}, 50\,\text{\%}, 30\,\text{\%}, 0\,\text{\%}\}$ y la cartera de mínimo riesgo.
\end{ejercicio}

**Resolución.**

\textbf{Parte 1 (Problema 32):}

- Carteras iniciales (90 \% / 10 \%):
$$E(R_p) = 0{,}90(11{,}5) + 0{,}10(15) = \mathbf{11{,}85\,\text{\%}}$$
$$\sigma(R_p) = \sqrt{0{,}9^2(5)^2 + 0{,}1^2(8)^2 + 2(0{,}9)(0{,}1)(-0{,}2)(5)(8)} = \sqrt{20{,}25 + 0{,}64 - 1{,}44} = \mathbf{4{,}41\,\text{\%}}$$

- Cartera de mínima varianza ($\operatorname{Cov} = -0{,}2 \times 5 \times 8 = -8$):
$$x_A^{\min} = \frac{64 - (-8)}{25 + 64 - 2(-8)} = \frac{72}{105} = \mathbf{68{,}57\,\text{\%}}, \qquad x_B^{\min} = \mathbf{31{,}43\,\text{\%}}$$

- Magnitudes en el mínimo riesgo:
$$E(R_{\min}) = 0{,}6857(11{,}5) + 0{,}3143(15) = \mathbf{12{,}60\,\text{\%}}, \qquad \sigma(R_{\min}) = \mathbf{3{,}82\,\text{\%}}$$
La nueva cartera domina en sentido estricto a la inicial: ofrece **mayor rentabilidad** (12,60 % frente a 11,85 %) y **menor riesgo** (3,82 % frente a 4,41 %). La inicial estaba en la rama ineficiente por debajo de la CMV.

\textbf{Parte 2 (Problema 35):} $\operatorname{Cov} = -0{,}3 \times 5 \times 3 = -4{,}5$. Sustituyendo en $E(R_p) = 12x_1 + 10(1-x_1)$ y $\sigma(R_p) = \sqrt{25x_1^2 + 9(1-x_1)^2 - 9x_1(1-x_1)}$:

| $x_1$ (Alimentación) | $x_2$ (Banca) | $E(R_p)$ | $\sigma(R_p)$ |
| :---: | :---: | :---: | :---: |
| 100 % | 0 % | 12,00 % | 5,00 % |
| 70 % | 30 % | 11,40 % | 3,34 % |
| 50 % | 50 % | 11,00 % | 2,50 % |
| 30 % | 70 % | 10,60 % | 2,18 % |
| 0 % | 100 % | 10,00 % | 3,00 % |

Mínimo riesgo:
$$x_1^{\min} = \frac{9 - (-4{,}5)}{25 + 9 - 2(-4{,}5)} = \frac{13{,}5}{43} = \mathbf{31{,}40\,\text{\%}}, \qquad x_2^{\min} = \mathbf{68{,}60\,\text{\%}}$$
con $E(R_{\min}) = 0{,}314(12) + 0{,}686(10) = \mathbf{10{,}63\,\text{\%}}$ y $\sigma_{\min} = \mathbf{2{,}18\,\text{\%}}$.

### Carteras mixtas, Teorema de Separación de Tobin y CML

Si además de activos con riesgo existe un **activo libre de riesgo** con rentabilidad $r_f$ ($\sigma(r_f)=0$, $\operatorname{Cov}(r_f, R_S)=0$), cualquier combinación de $x_1$ en $r_f$ y $x_2 = 1 - x_1$ en una cartera arriesgada $S$ se sitúa sobre una línea recta en el plano $(\sigma, E(R))$:

$$E(R_P) = r_f x_1 + E(R_S) x_2, \qquad \sigma(R_P) = x_2\,\sigma(R_S) \quad (x_2 \ge 0)$$

Despejando $x_2 = \sigma(R_P)/\sigma(R_S)$ y sustituyendo en $E(R_P)$:

$$E(R_P) = r_f + \frac{E(R_S) - r_f}{\sigma(R_S)}\,\sigma(R_P)$$

El cociente $\frac{E(R_S) - r_f}{\sigma(R_S)}$ es la pendiente de la recta (ratio de Sharpe). Como los inversores prefieren la recta más empinada posible, todos eligen la **cartera tangente $M$** sobre la frontera eficiente (si todos manejan las mismas expectativas, $M$ es la **cartera de mercado**). Así aparece el **Teorema de Separación**: la decisión de invertir se separa en dos pasos: primero se identifica la cartera óptima con riesgo $M$ (igual para todos) y después cada inversor la combina con $r_f$ según su aversión al riesgo:

- Si $x_1 > 0$ ($0 \le x_2 < 1$): presta dinero al tipo $r_f$ (compra letras del Tesoro).
- Si $x_1 < 0$ ($x_2 > 1$): se endeuda al tipo $r_f$ para apalancar la inversión en $M$, alcanzando rentabilidades superiores a la frontera eficiente de solo acciones.

La recta resultante se denomina **Línea del Mercado de Capitales (CML)**:

$$\text{CML:} \quad E(R_P) = r_f + \frac{E(R_M) - r_f}{\sigma(R_M)}\,\sigma(R_P)$$

\begin{figure}[H]
\centering
\input{src/tex/markowitz_cml.tex}
\caption{Frontera eficiente de Markowitz, cartera de mercado $M$ y Línea del Mercado de Capitales (CML).}
\end{figure}

\begin{ejercicio}[Problemas 31, 33 y 34 de la relación oficial: carteras mixtas y de 3 títulos]
\textbf{Problema 31:} Una cartera de renta variable tiene $E(R_S) = 15\,\text{\%}$ y $\sigma(R_S) = 16\,\text{\%}$. El tipo libre de riesgo y de préstamo bancario es $r_f = 5\,\text{\%}$. (a) Rentabilidad y riesgo si la empresa se endeuda en un 100 \% de su riqueza inicial para invertirlo todo en $S$. (b) Si mediante mejor selección sube $E(R_S)$ al 20 \%, ¿cuál es la variación relativa en la rentabilidad de la cartera mixta respecto a la variación relativa de $S$?

\textbf{Problema 33:} Idéntico planteamiento con $E(R_S) = 18\,\text{\%}$, $\sigma(R_S) = 25\,\text{\%}$, $r_f = 5\,\text{\%}$ y endeudamiento igual al 75 \% de la riqueza inicial.

\textbf{Problema 34:} Un inversor posee 100 acciones de OHL (16,97 \euro, $E=10{,}25\,\text{\%}$, $\sigma=38{,}62\,\text{\%}$), 100 de Santander (5,216 \euro, $E=4{,}09\,\text{\%}$, $\sigma=37{,}96\,\text{\%}$) y 100 de BBVA (5,27 \euro, $E=4{,}26\,\text{\%}$, $\sigma=27{,}69\,\text{\%}$), con $r_f = 4{,}5\,\text{\%}$ y correlaciones $\rho_{\text{OHL,SAN}} = 0{,}20$, $\rho_{\text{OHL,BBVA}} = 0{,}15$ y $\rho_{\text{SAN,BBVA}} = 0{,}98$. Calcula: (a) $VA$, $E(R_p)$ y $\sigma(R_p)$; (b) lo mismo tras vender OHL; (c) lo mismo si además se endeuda en el 100 \% del nuevo valor a $r_f$.
\end{ejercicio}

**Resolución.**

\textbf{Problema 31:}
(a) Endeudarse por el 100 \% implica $x_1 = -1$ y $x_2 = 2$:
$$E(R_P) = -1(5\,\text{\%}) + 2(15\,\text{\%}) = \mathbf{25{,}00\,\text{\%}}, \qquad \sigma(R_P) = 2 \times 16\,\text{\%} = \mathbf{32{,}00\,\text{\%}}$$
(b) Si $E(R_S') = 20\,\text{\%}$, la nueva rentabilidad apalancada es $E(R_P') = -5\,\text{\%} + 2(20\,\text{\%}) = 35\,\text{\%}$. En términos relativos (elasticidad de la rentabilidad de la cartera respecto a $S$):
$$\frac{\Delta E(R_P)/E(R_P)}{\Delta E(R_S)/E(R_S)} = \frac{(35 - 25)/25}{(20 - 15)/15} = \frac{0{,}40}{1/3} = \mathbf{1{,}20}$$

\textbf{Problema 33:} Endeudarse en el 75 \% supone $x_1 = -0{,}75$ y $x_2 = 1{,}75$:
$$E(R_P) = -0{,}75(5\,\text{\%}) + 1{,}75(18\,\text{\%}) = \mathbf{27{,}75\,\text{\%}}, \qquad \sigma(R_P) = 1{,}75 \times 25\,\text{\%} = \mathbf{43{,}75\,\text{\%}}$$

\textbf{Problema 34:}
(a) Valores de mercado: OHL $= 1.697{,}00$ \euro{} ($x_1 = 61{,}808\,\text{\%}$), SAN $= 521{,}60$ \euro{} ($x_2 = 18{,}998\,\text{\%}$), BBVA $= 527{,}00$ \euro{} ($x_3 = 19{,}194\,\text{\%}$). Suma: $VA = \mathbf{2.745{,}60\ \text{\euro}}$.
$$E(R_p) = 0{,}61808(10{,}25) + 0{,}18998(4{,}09) + 0{,}19194(4{,}26) = \mathbf{7{,}93\,\text{\%}}$$
Aplicando $\sigma^2(R_p) = \sum x_i^2 \sigma_i^2 + 2\sum_{i<j} x_i x_j \rho_{ij}\sigma_i\sigma_j$:
$$\sigma^2(R_p) = 569{,}74 + 52{,}01 + 28{,}25 + 68{,}96 + 38{,}08 + 75{,}24 = 832{,}28 \quad \Rightarrow \quad \sigma(R_p) = \mathbf{28{,}85\,\text{\%}}$$
(b) Al vender OHL quedan SAN (521,60 \euro, peso $49{,}743\,\text{\%}$) y BBVA (527,00 \euro, peso $50{,}257\,\text{\%}$): $VA' = \mathbf{1.048{,}60\ \text{\euro}}$.
$$E(R_p') = 0{,}49743(4{,}09) + 0{,}50257(4{,}26) = \mathbf{4{,}18\,\text{\%}}$$
$$\begin{aligned}
\sigma^2(R_p') &= 0{,}49743^2(37{,}96)^2 + 0{,}50257^2(27{,}69)^2 + 2(0{,}49743)(0{,}50257)(0{,}98)(37{,}96)(27{,}69) \\
&= 1.065{,}16 \implies \sigma(R_p') = \mathbf{32{,}64\,\text{\%}}
\end{aligned}$$
Al eliminar OHL (poco correlacionada con los bancos: 0,20 y 0,15) y concentrarse en dos bancos con correlación 0,98, cae la rentabilidad esperada y **aumenta el riesgo** por pérdida de diversificación.
(c) Con endeudamiento del 100 \% a $r_f = 4{,}5\,\text{\%}$ ($x_1 = -1$, $x_2 = 2$), el patrimonio neto sigue siendo $\mathbf{1.048{,}60\ \text{\euro}}$, pero como la cartera renta menos que el coste de la deuda ($4{,}18\,\text{\%} < 4{,}5\,\text{\%}$), el apalancamiento destruye rentabilidad esperada y duplica el riesgo:
$$E(R_{\text{mixta}}) = -4{,}50\,\text{\%} + 2(4{,}175\,\text{\%}) = \mathbf{3{,}85\,\text{\%}}, \qquad \sigma(R_{\text{mixta}}) = 2 \times 32{,}64\,\text{\%} = \mathbf{65{,}28\,\text{\%}}$$

## 5.3. El modelo CAPM y la Línea del Mercado de Títulos (SML)

La CML solo sirve para valorar carteras eficientes. Para valorar **cualquier título individual o proyecto real**, William Sharpe (1964), John Lintner y Jan Mossin desarrollaron el Modelo de Equilibrio de Activos Financieros (**CAPM**).

En equilibrio, todo inversor mantiene una cartera bien diversificada. Como el riesgo único se elimina gratis, el mercado solo remunera el riesgo sistemático medido por $\beta_i$:

$$\text{SML:} \quad r_i = E(R_i) = r_f + \beta_i\,[E(R_M) - r_f]$$

Conviene distinguir CML frente a SML:

| Característica | CML (Línea del Mercado de Capitales) | SML (Línea del Mercado de Títulos) |
| :--- | :--- | :--- |
| Medida de riesgo (eje X) | Riesgo total $\sigma(R_P)$ | Riesgo sistemático $\beta_i$ |
| Activos que se sitúan sobre ella | Solo carteras eficientes | Todo activo o cartera en equilibrio |
| Pendiente | $\dfrac{E(R_M) - r_f}{\sigma(R_M)}$ (ratio de Sharpe) | $E(R_M) - r_f$ (prima de riesgo de mercado) |

### Utilidad del CAPM en valoración y en proyectos

- **Valoración de títulos:** si el rendimiento esperado estimado de una acción está **por encima de la SML** ($\alpha_i = E(R_i^{\text{est}}) - r_i^{\text{CAPM}} > 0$), ofrece más rentabilidad de la que exige su riesgo, luego su precio actual es **demasiado bajo (infravalorado)** y conviene comprar. Si está **por debajo de la SML** ($\alpha_i < 0$), su precio es **demasiado alto (sobrevalorado)** y conviene vender.
- **Decisiones de inversión:** un proyecto con $\text{TIR} > r_{\text{CAPM}}$ cae por encima de la SML (región de aceptación, $\text{VAN} > 0$); uno con $\text{TIR} < r_{\text{CAPM}}$ cae por debajo (región de rechazo, $\text{VAN} < 0$).

\begin{figure}[H]
\centering
\input{src/tex/sml_capm.tex}
\caption{Línea del Mercado de Títulos (SML): detección de títulos mal valorados y proyectos aceptables.}
\end{figure}

\begin{ejercicio}[Problemas 40 y 41 de la relación oficial: aplicaciones del CAPM]
\textbf{Problema 40:} En equilibrio, la acción A ($\beta_A = 0{,}5$) ofrece una rentabilidad esperada del 7 \% y la acción B ($\beta_B = 1{,}5$) ofrece un 15 \%. Halla $E(R_M)$ y la prima por riesgo del mercado.

\textbf{Problema 41:} Con $r_f = 7\,\text{\%}$ y $E(R_M) = 15\,\text{\%}$: (1) prima por riesgo del mercado; (2) rentabilidad exigida si $\beta = 1{,}25$; (3) beta de un título con rentabilidad esperada del 11 \%; (4) signo del VAN de un proyecto con $\beta = 1{,}5$ y rentabilidad esperada del 20 \%.
\end{ejercicio}

**Resolución.**

\textbf{Problema 40:} Restando ambas ecuaciones SML ($0{,}15 = r_f + 1{,}5\cdot\text{PRM}$ y $0{,}07 = r_f + 0{,}5\cdot\text{PRM}$):
$$\text{PRM} = E(R_M) - r_f = \frac{15\,\text{\%} - 7\,\text{\%}}{1{,}5 - 0{,}5} = \mathbf{8{,}0\,\text{\%}}$$
Sustituyendo en A: $r_f = 7\,\text{\%} - 0{,}5(8\,\text{\%}) = 3\,\text{\%}$, luego $E(R_M) = 3\,\text{\%} + 8\,\text{\%} = \mathbf{11{,}0\,\text{\%}}$ (opción c).

\textbf{Problema 41:}

1. $\text{PRM} = 15\,\text{\%} - 7\,\text{\%} = \mathbf{8\,\text{\%}}$.
2. $r = 7\,\text{\%} + 1{,}25(8\,\text{\%}) = \mathbf{17\,\text{\%}}$.
3. $11\,\text{\%} = 7\,\text{\%} + \beta(8\,\text{\%}) \implies \beta = 4/8 = \mathbf{0{,}5}$.
4. Para $\beta = 1{,}5$, el CAPM exige $7\,\text{\%} + 1{,}5(8\,\text{\%}) = 19\,\text{\%}$. Como el proyecto rinde el $20\,\text{\%} > 19\,\text{\%}$, su **$\text{VAN} > 0$** (opción d).

### Modelo de mercado: riesgo sistemático, $R^2$ y alfa de Jensen

$$\sigma^2_i = \beta_i^2 \sigma^2_M + \sigma^2_\varepsilon \qquad R^2 = \frac{\beta_i^2 \sigma^2_M}{\sigma^2_i} = \frac{\text{riesgo sistemático}}{\text{riesgo total}}$$

$$\alpha_i = E(R_i) - [r_f + \beta_i(E(R_M) - r_f)]$$

El primer sumando es el riesgo sistemático (no diversificable) y $\sigma^2_\varepsilon$ el específico. Un alfa positivo indica que el título rinde más de lo que exige el CAPM para su beta.

### Inconvenientes empíricos y teóricos del CAPM

Las diapositivas del tema 5 subrayan cuatro críticas que aparecen con frecuencia en preguntas tipo test:

1. **Validez empírica (pendiente más plana):** las carteras de beta baja han rendido históricamente algo más de lo que predice la SML, y las de beta alta algo menos.
2. **Anomalías de tamaño y valor:** empresas pequeñas (*size effect*) y con elevado ratio valor contable / valor de mercado (*value effect*) obtienen rentabilidades superiores a las explicadas por $\beta$ por sí sola.
3. **Inexistencia de un activo verdaderamente libre de riesgo real:** las letras del Tesoro garantizan una rentabilidad nominal, pero soportan incertidumbre por inflación.
4. **Asimetría entre tipos de préstamo y endeudamiento:** en la práctica el tipo al que se endeuda un inversor es superior al que recibe al prestar ($r_d > r_p$).

## 5.4. Teorías alternativas al CAPM

- **CAPM de consumo (Breeden):** en lugar de medir el riesgo por la sensibilidad de la rentabilidad respecto a la riqueza total (cartera de mercado), lo mide por la **beta de consumo**, es decir, la sensibilidad ante cambios en el consumo agregado de los inversores.
- **Teoría de Valoración por Arbitraje (APT o TVA, Ross 1976):** no requiere identificar la cartera de mercado ni supone distribuciones normales. La rentabilidad depende linealmente de $k$ factores macroeconómicos comunes más un ruido específico diversificable:
$$R_i = a_i + b_{i1} F_1 + b_{i2} F_2 + \dots + b_{ik} F_k + e_i$$
En equilibrio por ausencia de arbitraje, la prima de riesgo esperada es la suma ponderada de las primas de cada factor:
$$r_i - r_f = b_{i1}(r_{\text{factor }1} - r_f) + b_{i2}(r_{\text{factor }2} - r_f) + \dots$$

- **Modelo de tres factores de Fama y French (1993):** versión empírica multifactorial que añade al factor de mercado ($R_M - r_f$) el factor tamaño (**SMB**, pequeñas menos grandes) y el factor valor (**HML**, alto ratio contable/mercado menos bajo).

## Trampas de test del Tema 5

> **Trampa:** la diversificación reduce la varianza hacia la **covarianza media ($CM$)**, no hacia cero. Incluso con correlaciones positivas ($\rho = 0{,}2$ o $0{,}3$) es posible diversificar mucho riesgo único.

> **Trampa:** confundir **CML** y **SML**. Un título individual ineficiente nunca está sobre la CML (queda por debajo debido a su riesgo único), pero en equilibrio **sí** está exactamente sobre la SML.

> **Trampa:** cuando una acción está **por debajo de la SML**, su rentabilidad esperada es menor que la exigida: está **sobrevalorada** (precio demasiado alto), no infravalorada.

> **Trampa:** el signo de $\beta$ indica la dirección respecto al mercado, pero la **magnitud de la oscilación** depende de $|\beta|$. Así, $\beta_A = 2{,}5$ y $\beta_B = -2{,}5$ sufren variaciones de **idéntico orden** (magnitud), aunque en sentido contrario (Problema 39).
