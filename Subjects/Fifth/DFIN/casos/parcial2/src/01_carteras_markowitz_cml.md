# Carteras de Markowitz, mínima varianza y carteras mixtas

Este patrón aparece casi siempre como problema práctico de 2 a 4 puntos tanto en el segundo parcial como en el examen ordinario (enero de 2026 en FICO y ADE, ordinarias de 2024 y 2025, parciales de 2025).

## Cómo reconocerlo

El enunciado da dos o tres acciones (o sectores) con su rentabilidad esperada, su desviación típica y la matriz de coeficientes de correlación $\rho_{ij}$ (o covarianzas). A menudo incluye el número de acciones y la cotización de cada título, la tasa libre de riesgo $r_f$, y pregunta por la cartera de mínima varianza, la contribución de cada título al riesgo o qué pasa si el inversor se endeuda para invertir más.

## Fórmulas base

Para $N$ títulos con ponderaciones a valor de mercado $x_i = \text{Valor}_i / V_{\text{total}}$ ($\sum x_i = 1$):

$$E(R_P) = \sum_{i=1}^{N} x_i E(R_i), \qquad \sigma^2(R_P) = \sum_{i=1}^{N} x_i^2 \sigma_i^2 + 2\sum_{i < j} x_i x_j \rho_{ij}\sigma_i\sigma_j$$

Para dos títulos $A$ y $B$, las proporciones de la **Cartera de Mínima Varianza (CMV)** salen de derivar $\sigma^2(R_P)$ respecto a $x_A$ e igualar a cero:

$$x_A^{\min} = \frac{\sigma_B^2 - \rho_{AB}\sigma_A\sigma_B}{\sigma_A^2 + \sigma_B^2 - 2\rho_{AB}\sigma_A\sigma_B}, \qquad x_B^{\min} = 1 - x_A^{\min}$$

Si se mezcla la cartera arriesgada $S$ con el activo libre de riesgo $r_f$ (peso $x_1$ en $r_f$ y $x_2 = 1 - x_1$ en $S$, donde endeudarse un porcentaje $k$ implica $x_1 = -k$ y $x_2 = 1 + k$):

$$E(R_{\text{mixta}}) = x_1 r_f + x_2 E(R_S), \qquad \sigma(R_{\text{mixta}}) = |x_2|\,\sigma(R_S)$$

La contribución relativa de un título $i$ a la varianza de la cartera $P$ se mide con su peso multiplicado por su sensibilidad respecto a la cartera:

$$\text{Contribución relativa}_i = x_i \frac{\operatorname{Cov}(R_i, R_P)}{\sigma^2(R_P)}, \qquad \operatorname{Cov}(R_i, R_P) = \sum_{j=1}^{N} x_j \operatorname{Cov}(R_i, R_j)$$

## Plan de ataque

1. **Saca los pesos a valor de mercado.** Si el enunciado da número de acciones y precio de cotización, multiplica ambos para hallar el valor de cada posición; nunca dividas el número de acciones entre el total de acciones (es la trampa fija).
2. **Calcula $E(R_P)$ y $\sigma^2(R_P)$** pasando las desviaciones típicas a tanto por uno (o manteniendo todo en porcentaje y sacando la raíz al final, sin mezclar unidades).
3. **Para la CMV (dos títulos)**, sustituye en la fórmula de $x_A^{\min}$ y comprueba que $\sigma_{\min}$ queda por debajo del menor $\sigma_i$ individual cuando $\rho_{AB} < \sigma_{\min}/\sigma_{\max}$.
4. **Para carteras mixtas apalancadas**, fija $x_1 = -k$ y $x_2 = 1 + k$. Si $E(R_S) > r_f$, la rentabilidad sube con el apalancamiento; si $E(R_S) < r_f$, el apalancamiento destruye rentabilidad esperada. El riesgo siempre se multiplica por $(1 + k)$.

## Caso 1A. Ordinaria de enero de 2026 (FICO, problema 2)

> Un inversor acaba de formar una cartera de renta variable compuesta por 50 acciones de Repsol a un precio de 15 €/acción y 50 acciones de Endesa a un precio de 10 €/acción. Las acciones de Repsol tienen una rentabilidad esperada del 10 % con una desviación típica del 25 %, mientras que las acciones de Endesa tienen una rentabilidad esperada del 5 % con una desviación típica del 15 %, siendo el coeficiente de correlación entre ambos títulos de 0,5. Suponiendo una tasa libre de riesgo del 3 % (tasa a la que el inversor puede prestar y pedir prestado):
>
> a) Calcule la rentabilidad esperada y el riesgo asociado a la cartera.
> b) Si ahora el inversor decidiera endeudarse en un 50 % de su presupuesto inicial para invertir más en su cartera de renta variable, calcule la rentabilidad esperada y el riesgo de la nueva cartera.

**a) Rentabilidad esperada y riesgo de la cartera.** Aunque hay 50 acciones de cada empresa, sus precios son distintos, así que los pesos no son 50 % y 50 %:

- Valor en Repsol: $50 \times 15 = 750\text{ €}$.
- Valor en Endesa: $50 \times 10 = 500\text{ €}$.
- Valor total de la cartera: $750 + 500 = 1.250\text{ €}$.
- Pesos: $x_R = 750/1.250 = \mathbf{0{,}60}$ (60 %) y $x_E = 500/1.250 = \mathbf{0{,}40}$ (40 %).

Rentabilidad esperada:

$$E(R_P) = 0{,}60(10\%) + 0{,}40(5\%) = 6{,}00\% + 2{,}00\% = \mathbf{8{,}00\%}$$

Varianza y desviación típica (operando en tanto por uno):

$$\begin{aligned}
\sigma^2(R_P) &= 0{,}60^2(0{,}25)^2 + 0{,}40^2(0{,}15)^2 + 2(0{,}60)(0{,}40)(0{,}50)(0{,}25)(0{,}15) \\
&= 0{,}0225 + 0{,}0036 + 0{,}0090 = 0{,}0351
\end{aligned}$$

$$\sigma(R_P) = \sqrt{0{,}0351} = 0{,}18735 = \mathbf{18{,}73\%}$$

*(Nota sobre apuntes circulantes: en alguna copia manuscrita de Wuolah de este examen aparece $\sigma^2 = 0{,}07897$ por un error de cálculo en los productos cruzados; la varianza exacta es $0{,}0351$ y $\sigma(R_P) = 18{,}73\%$.)*

**b) Cartera mixta con endeudamiento del 50 %.** Endeudarse en un 50 % del presupuesto inicial (625 € al 3 %) para invertir 1.875 € en la cartera $P$ equivale a $x_1 = -0{,}50$ y $x_2 = 1{,}50$:

$$E(R_{\text{mixta}}) = -0{,}50(3\%) + 1{,}50(8\%) = -1{,}50\% + 12{,}00\% = \mathbf{10{,}50\%}$$

$$\sigma(R_{\text{mixta}}) = 1{,}50 \times 18{,}735\% = \mathbf{28{,}10\%}$$

Como la cartera arriesgada rinde más que el coste de la deuda ($8\% > 3\%$), apalancarse eleva la rentabilidad esperada en 2,50 puntos porcentuales a costa de multiplicar el riesgo por 1,5.

## Caso 1B. Cartera de mínima varianza y frontera eficiente (Relación, problema 32)

> Un inversor es asesorado para formar una cartera compuesta por dos títulos: A ($E(R_A) = 11{,}5\%$, $\sigma_A = 5\%$, peso inicial $x_A = 90\%$) y B ($E(R_B) = 15\%$, $\sigma_B = 8\%$, peso inicial $x_B = 10\%$), con coeficiente de correlación $\rho_{AB} = -0{,}2$. Se pide:
>
> a) Rentabilidad y riesgo de la cartera inicial.
> b) Proporción de ambos títulos para que el riesgo sea mínimo.
> c) Recalcular rentabilidad y riesgo de la nueva cartera y explicar cuál es preferible.

**a) Cartera inicial (90 % A, 10 % B).**

$$E(R_0) = 0{,}90(11{,}5\%) + 0{,}10(15\%) = 10{,}35\% + 1{,}50\% = \mathbf{11{,}85\%}$$

$$\sigma^2(R_0) = 0{,}90^2(5)^2 + 0{,}10^2(8)^2 + 2(0{,}90)(0{,}10)(-0{,}2)(5)(8) = 20{,}25 + 0{,}64 - 1{,}44 = 19{,}45$$

$$\sigma(R_0) = \sqrt{19{,}45} = \mathbf{4{,}41\%}$$

**b) Cartera de mínima varianza (CMV).** La covarianza en unidades porcentuales al cuadrado es $\operatorname{Cov}(R_A, R_B) = -0{,}2 \times 5 \times 8 = -8$:

$$x_A^{\min} = \frac{8^2 - (-8)}{5^2 + 8^2 - 2(-8)} = \frac{64 + 8}{25 + 64 + 16} = \frac{72}{105} = \mathbf{68{,}57\%}, \qquad x_B^{\min} = 1 - 0{,}6857 = \mathbf{31{,}43\%}$$

*(Nota sobre el solucionario oficial: el PDF resuelto de la relación usa por errata $\rho = +0{,}2$ desde el apartado b (y por tanto también en el c), obteniendo $76{,}71\%$, $12{,}32\%$ y $4{,}59\%$; con el dato del enunciado $\rho = -0{,}2$, la proporción exacta es $68{,}57\%$.)*

**c) Magnitudes de la CMV y comparación.**

$$E(R_{\min}) = 0{,}6857(11{,}5\%) + 0{,}3143(15\%) = \mathbf{12{,}60\%}$$

$$\sigma(R_{\min}) = \sqrt{0{,}6857^2(25) + 0{,}3143^2(64) + 2(0{,}6857)(0{,}3143)(-8)} = \sqrt{14{,}6286} = \mathbf{3{,}82\%}$$

La cartera de mínima varianza domina estrictamente a la inicial: da **más rentabilidad** ($12{,}60\% > 11{,}85\%$) con **menos riesgo** ($3{,}82\% < 4{,}41\%$). Eso ocurre porque la cartera inicial ($90\%$ en el título más conservador y de menor rendimiento) caía en la rama inferior ineficiente de la hipérbola de Markowitz, por debajo de la CMV.

## Caso 1C. Cartera de 3 títulos y contribución al riesgo (Ordinaria de enero de 2026, ADE, problema 3)

> Un inversor posee 100 acciones de cada una de las siguientes empresas, siendo la tasa libre de riesgo del 3,85 %:
>
> | Empresa | N.º acciones | Cotización | $E(R)$ | $\sigma(R)$ |
> | :--- | :---: | :---: | :---: | :---: |
> | A | 100 | 15,12 € | 12,35 % | 39,11 % |
> | B | 100 | 4,83 € | 4,25 % | 36,95 % |
> | C | 100 | 4,92 € | 4,58 % | 28,22 % |
>
> Matriz de correlaciones: $\rho_{AB} = 0{,}30$, $\rho_{AC} = 0{,}25$ y $\rho_{BC} = 0{,}85$.
>
> a) Rentabilidad esperada y riesgo de la cartera.
> b) Parte de la varianza ($\sigma^2$) de la cartera debida al título A (contribución de A al riesgo).
> c) Rentabilidad esperada y riesgo si se endeuda en un 50 % de su presupuesto inicial para invertir más en esta cartera.

**a) Ponderaciones, rentabilidad y riesgo.**

- Valores de mercado: $V_A = 1.512\text{ €}$, $V_B = 483\text{ €}$, $V_C = 492\text{ €}$. Valor total $V_T = 2.487{,}00\text{ €}$.
- Pesos: $x_A = 1.512/2.487 = \mathbf{0{,}6080}$ ($60{,}80\%$), $x_B = 483/2.487 = \mathbf{0{,}1942}$ ($19{,}42\%$), $x_C = 492/2.487 = \mathbf{0{,}1978}$ ($19{,}78\%$).

$$E(R_P) = 0{,}6080(12{,}35\%) + 0{,}1942(4{,}25\%) + 0{,}1978(4{,}58\%) = 7{,}508\% + 0{,}825\% + 0{,}906\% = \mathbf{9{,}24\%}$$

Para la varianza (en tanto por uno):

$$\begin{aligned}
\sigma^2(R_P) &= 0{,}6080^2(0{,}3911)^2 + 0{,}1942^2(0{,}3695)^2 + 0{,}1978^2(0{,}2822)^2 \\
&\quad + 2(0{,}6080)(0{,}1942)(0{,}30)(0{,}3911)(0{,}3695) \\
&\quad + 2(0{,}6080)(0{,}1978)(0{,}25)(0{,}3911)(0{,}2822) \\
&\quad + 2(0{,}1942)(0{,}1978)(0{,}85)(0{,}3695)(0{,}2822) \\
&= 0{,}05654 + 0{,}00515 + 0{,}00312 + 0{,}01024 + 0{,}00663 + 0{,}00681 = 0{,}08849
\end{aligned}$$

$$\sigma(R_P) = \sqrt{0{,}08849} = \mathbf{29{,}75\%}$$

**b) Contribución del título A a la varianza de la cartera.** Calculamos la covarianza entre $R_A$ y la cartera $R_P$:

$$\begin{aligned}
\operatorname{Cov}(R_A, R_P) &= x_A \sigma_A^2 + x_B \rho_{AB}\sigma_A\sigma_B + x_C \rho_{AC}\sigma_A\sigma_C \\
&= 0{,}6080(0{,}3911)^2 + 0{,}1942(0{,}30)(0{,}3911)(0{,}3695) + 0{,}1978(0{,}25)(0{,}3911)(0{,}2822) \\
&= 0{,}09300 + 0{,}00842 + 0{,}00546 = 0{,}10687
\end{aligned}$$

La sensibilidad relativa de A dentro de la cartera es $\beta_{A,P} = \frac{\operatorname{Cov}(R_A, R_P)}{\sigma^2(R_P)} = \frac{0{,}10687}{0{,}08849} = 1{,}2078$. Multiplicando por su peso $x_A = 0{,}6080$:

$$\text{Contribución de A} = 0{,}6080 \times 1{,}2078 = \mathbf{73{,}43\%}$$

Aunque A pesa un 60,80 % en euros, explica el 73,43 % del riesgo total de la cartera porque es el título más volátil y el que tiene mayor peso.

**c) Endeudamiento del 50 % a $r_f = 3{,}85\%$ ($x_1 = -0{,}50$, $x_2 = 1{,}50$).**

$$E(R_{\text{mixta}}) = -0{,}50(3{,}85\%) + 1{,}50(9{,}240\%) = \mathbf{11{,}93\%}$$

$$\sigma(R_{\text{mixta}}) = 1{,}50 \times 29{,}747\% = \mathbf{44{,}62\%}$$

## Comprobaciones rápidas

- La desviación típica de la cartera ($\sigma_P$) debe ser **menor o igual** que la media ponderada $\sum x_i \sigma_i$. Si te sale mayor, has olvidado multiplicar las covarianzas o has usado un signo incorrecto.
- En carteras de 2 o 3 títulos, la suma de las contribuciones relativas a la varianza ($\sum x_i \beta_{i,P}$) debe dar exactamente **100 %**.
- Si los títulos tienen correlación $-1$, existe una combinación que anula completamente el riesgo ($\sigma_{\min} = 0$) con $x_A = \sigma_B / (\sigma_A + \sigma_B)$.

## Errores típicos

- **Usar el número de acciones como peso** en lugar del valor de mercado ($N_i \times P_i$).
- **Olvidar el factor 2** delante de cada covarianza $x_i x_j \rho_{ij}\sigma_i\sigma_j$ (en 3 títulos hay 3 pares: $AB$, $AC$ y $BC$, cada uno multiplicado por 2).
- **Mezclar tanto por uno y porcentaje** en $\sigma^2(R_P)$: si $x_i$ va en tanto por uno y $\sigma_i$ en porcentaje, $\sigma^2$ sale en $\%^2$ y la raíz ya sale en $\%$; si $\sigma_i$ va en decimal, la raíz sale en decimal. No mezcles unos términos en decimal y otros en porcentaje.
