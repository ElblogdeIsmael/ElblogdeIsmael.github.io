# VAN ajustado al riesgo, proyectos por fases y equivalentes ciertos

Este patrón evalúa si sabes aplicar la tasa correcta cuando el riesgo cambia a lo largo del proyecto, cuando existe un riesgo específico (diversificable) o cuando se sustituye el descuento al tipo ajustado por riesgo por el método de los equivalentes ciertos (Propuestos de clase Tema 6, DUUSA S.A., Starbucks y Relación 46 y 48).

## Cómo reconocerlo

Aparece una de estas tres situaciones en el enunciado:

1. **Prueba piloto y lanzamiento posterior:** una fase preliminar arriesgada (duración $T$, probabilidad de éxito $p$, tasa alta $r_{\text{alto}}$) seguida, solo si tiene éxito, de una inversión grande a riesgo medio ($r_{\text{medio}}$).
2. **Equivalentes ciertos ($EC_t$ y $\alpha_t$):** piden los flujos seguros equivalentes $EC_t$, los coeficientes $\alpha_t = EC_t / C_t$ o explicar por qué varían a tasa constante cuando $\beta$ es constante.
3. **Riesgo regulatorio o técnico:** amenaza de fracaso puntual (por ejemplo, que no autoricen un fármaco) en un proyecto de riesgo medio.

## Fórmulas base

Equivalente cierto y coeficiente equivalente cierto en el periodo $t$:

$$VA_t = \frac{C_t}{(1+r)^t} = \frac{EC_t}{(1+r_f)^t} \qquad \Longrightarrow \qquad EC_t = C_t\left(\frac{1+r_f}{1+r}\right)^t = \alpha_t C_t$$

$$\alpha_t = \frac{EC_t}{C_t} = \left(\frac{1+r_f}{1+r}\right)^t, \qquad \frac{\alpha_{t+1} - \alpha_t}{\alpha_t} = \frac{1+r_f}{1+r} - 1 = \frac{r_f - r}{1+r}$$

Valoración por fases hacia atrás (con fase piloto hasta $t = T$ y expansión solo si hay éxito):

$$VAN_T^{\text{éxito}} = -I_T + VA_T(r_{\text{medio}}), \qquad VAN_0 = -I_0 + \frac{p \cdot VAN_T^{\text{éxito}} + (1-p)\cdot 0}{(1 + r_{\text{alto}})^T}$$

## Plan de ataque

1. **En proyectos por fases, trabaja de atrás hacia delante.** Calcula primero $VAN_T$ de la fase madura usando $r_{\text{medio}}$ (nunca uses $r_{\text{alto}}$ para toda la vida del proyecto).
2. **Pondera por la probabilidad de éxito** $p$ en el instante de decisión $T$ (en fracaso el pago es $0$, porque la empresa no construye la planta) y descuenta ese valor esperado desde $T$ hasta $t = 0$ a $r_{\text{alto}}$.
3. **En equivalentes ciertos**, halla primero $r$ por el CAPM ($r = r_f + \beta\cdot \text{PRM}$), comprueba que $EC_t < C_t$ (siempre que $\beta > 0$ y $r > r_f$) y verifica que $\sum \frac{EC_t}{(1+r_f)^t}$ coincide al céntimo con $\sum \frac{C_t}{(1+r)^t}$.
4. **En riesgos específicos**, nunca sumes primas a la tasa $r_A$; ajusta la esperanza de los flujos en el numerador multiplicando por la probabilidad de ocurrencia.

## Caso 3A. Proyecto por fases: empresa Vegetron (Propuestos Tema 6 / Diapositivas)

> La empresa Vegetron estudia una prueba piloto de 12 meses con coste inicial de 125.000 € y una probabilidad de éxito del 50 %. Si la prueba funciona bien en $t = 1$, invertirá 1.000.000 € para construir una planta que generará un flujo neto de caja después de impuestos de 250.000 €/año a perpetuidad desde $t = 2$. Si la prueba fracasa, el proyecto se abandona en $t = 1$ sin flujo adicional. La tasa de descuento para proyectos de alto riesgo es del 25 % y el coste de capital de riesgo medio de la empresa es del 10 %.
>
> a) Calcule el error de descontar los flujos esperados directamente a la tasa del 25 %.
> b) Calcule el VAN correcto valorando por fases y decida si conviene aceptar el proyecto.

**a) Error de aplicar una sola tasa del 25 % a todo el proyecto.** Si alguien calcula los flujos esperados incondicionales ($E(C_1) = -1.000.000 \times 0{,}5 = -500.000\text{ €}$ y $E(C_{2,\dots,\infty}) = 250.000 \times 0{,}5 = 125.000\text{ €}$) y los descuenta todos al 25 %:

$$VAN_{\text{erróneo}} = -125.000 - \frac{500.000}{1{,}25} + \frac{125.000 / 0{,}25}{1{,}25} = -125.000 - 400.000 + 400.000 = \mathbf{-125.000\text{ €}}$$

Con ese método el proyecto parecería ruinoso y se rechazaría. El fallo consiste en seguir castigando al 25 % los flujos perpetuos a partir de $t = 2$, cuando una vez superado el piloto en $t = 1$ el negocio ya tiene riesgo medio (10 %).

**b) Valoración correcta por fases (hacia atrás).**

1. **En $t = 1$, si el piloto tiene éxito** (riesgo medio del 10 %):

$$VAN_1^{\text{éxito}} = -1.000.000 + \frac{250.000}{0{,}10} = -1.000.000 + 2.500.000 = \mathbf{+1.500.000\text{ €}}$$

Si fracasa en $t = 1$, no construye la planta y $VAN_1^{\text{fracaso}} = 0\text{ €}$.

2. **En $t = 0$, trayendo el valor esperado al 25 % (riesgo de la fase piloto):**

$$VAN_0 = -125.000 + \frac{0{,}50 \times 1.500.000 + 0{,}50 \times 0}{1{,}25} = -125.000 + 600.000 = \mathbf{+475.000\text{ €}} > 0$$

El proyecto crea 475.000 € de valor actual neto y debe **aceptarse**.

*(Variante de examen con 2 años de piloto: en **DUUSA S.A.**, prueba piloto de 500.000 € durante 2 años al 40 %, $p = 60\%$, inversión en $t = 2$ de 5.000.000 € para 700.000 €/año perpetuos al 12 %: $VAN_2 = -5.000.000 + 700.000/0{,}12 = 833.333{,}33\text{ €}$ y $VAN_0 = -500.000 + \frac{0{,}60 \times 833.333{,}33}{1{,}40^2} = \mathbf{-244.897{,}96\text{ €}}$.)*

## Caso 3B. Equivalentes ciertos y coeficiente $\alpha_t$ (Propuestos Tema 6)

> Un proyecto requiere una inversión inicial de $C_0 = 100\text{ €}$ y genera flujos esperados arriesgados de $C_1 = 40\text{ €}$, $C_2 = 60\text{ €}$ y $C_3 = 50\text{ €}$. La beta de los activos del proyecto es $\beta_A = 1{,}5$, la rentabilidad esperada del mercado $r_M = 16\%$ y la tasa libre de riesgo $r_f = 7\%$. Se pide:
>
> a) Coste de oportunidad del capital $r_A$ y valor actual $VA$ del proyecto.
> b) Equivalentes ciertos $EC_1, EC_2, EC_3$ de cada flujo.
> c) Coeficientes equivalentes ciertos $\alpha_1, \alpha_2, \alpha_3$ y su interpretación.
> d) Explicar el comportamiento de $\alpha_t$ entre periodos cuando $\beta_A$ es constante.

**a) Tasa ajustada por riesgo y Valor Actual.** Aplicamos el CAPM:

$$r_A = r_f + \beta_A(r_M - r_f) = 7\% + 1{,}5(16\% - 7\%) = 7\% + 13{,}5\% = \mathbf{20{,}50\%}$$

$$VA = \frac{40}{1{,}205} + \frac{60}{1{,}205^2} + \frac{50}{1{,}205^3} = 33{,}195 + 41{,}322 + 28{,}576 = \mathbf{103{,}09\text{ €}}$$

El VAN asciende a $103{,}09 - 100 = +3{,}09\text{ €} > 0$.

**b) Equivalentes ciertos ($EC_t$).** Igualamos $\frac{C_t}{(1+r_A)^t} = \frac{EC_t}{(1+r_f)^t}$ despejando $EC_t = C_t \left(\frac{1{,}07}{1{,}205}\right)^t$:

- $EC_1 = 40 \times \frac{1{,}07}{1{,}205} = \mathbf{35{,}52\text{ €}}$
- $EC_2 = 60 \times \left(\frac{1{,}07}{1{,}205}\right)^2 = \mathbf{47{,}31\text{ €}}$
- $EC_3 = 50 \times \left(\frac{1{,}07}{1{,}205}\right)^3 = \mathbf{35{,}01\text{ €}}$

Comprobación descontando los flujos seguros a $r_f = 7\%$:

$$VA = \frac{35{,}5187}{1{,}07} + \frac{47{,}3091}{1{,}07^2} + \frac{35{,}0074}{1{,}07^3} = 33{,}195 + 41{,}322 + 28{,}576 = \mathbf{103{,}09\text{ €}}$$

**c) Coeficientes $\alpha_t = EC_t / C_t$.** Miden qué fracción de cada euro de flujo arriesgado equivale a un euro seguro:

- $\alpha_1 = 35{,}5187 / 40 = \mathbf{0{,}8880}$ (88,80 %).
- $\alpha_2 = 47{,}3091 / 60 = \mathbf{0{,}7885}$ (78,85 %).
- $\alpha_3 = 35{,}0074 / 50 = \mathbf{0{,}7001}$ (70,01 %).

Cuanto menor es $\alpha_t$, mayor es el descuento aplicado por riesgo sobre el flujo de ese año.

**d) Tasa de variación de $\alpha_t$.** Calculamos la variación relativa año a año:

$$\frac{\alpha_2 - \alpha_1}{\alpha_1} = \frac{0{,}7885 - 0{,}8880}{0{,}8880} = \mathbf{-11{,}20\%}, \qquad \frac{\alpha_3 - \alpha_2}{\alpha_2} = \frac{0{,}7001 - 0{,}7885}{0{,}7885} = \mathbf{-11{,}20\%}$$

Al emplear una tasa constante $r_A = 20{,}50\%$ ($\beta_A$ constante), cada año adicional el factor $\alpha_t$ cae exactamente en la misma proporción ($\frac{1{,}07}{1{,}205} - 1 = -11{,}20\%$), porque se asume de forma implícita que la incertidumbre acumulada de los flujos crece a ritmo geométrico constante con el horizonte temporal.

## Caso 3C. Riesgo específico frente a riesgo sistemático (Diapositivas Tema 6)

> Una farmacéutica evalúa lanzar un medicamento de riesgo medio ($r_A = 10\%$). Si recibe la autorización sanitaria en $t = 1$, el flujo esperado será 1.200.000 € (prob. 25 %), 1.000.000 € (50 %) u 800.000 € (25 %). Sin embargo, existe un 5 % de probabilidad de que no se apruebe la licencia, en cuyo caso el flujo sería 0 €. Calcule el valor actual correcto.

Como el riesgo de denegación de licencia es **específico** (diversificable por los accionistas en sus carteras), **no se suma ninguna prima al 10 %**. Se ajusta el flujo esperado en el numerador multiplicando la esperanza condicional de éxito ($1.000.000\text{ €}$) por la probabilidad de obtener la autorización ($95\%$):

$$E(C_1^*) = 0{,}95 \times 1.000.000 + 0{,}05 \times 0 = 950.000\text{ €} \qquad \Longrightarrow \qquad VA = \frac{950.000}{1{,}10} = \mathbf{863.636{,}36\text{ €}}$$

## Errores típicos

- **Invertir el cociente en equivalentes ciertos:** escribir $C_t \frac{1+r}{1+r_f}$ da un equivalente cierto **mayor** que el flujo arriesgado (como en el distractor del problema 46 de la relación: 178,57 € frente a 126,00 €). Un flujo seguro siempre vale **menos** o igual que el flujo esperado arriesgado si $\beta > 0$.
- **Descontar toda la vida del proyecto a la tasa de la fase piloto:** penaliza injustamente los flujos perpetuos de la fase madura.
- **Usar años equivocados en la fase piloto:** en el problema 48 (Starbucks), de 01/01/2010 a 31/12/2012 van **3 años** ($1{,}30^3$), no 2 años.
