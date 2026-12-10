# Tema 6. Presupuesto de capital y riesgo

En el tema anterior vimos cómo exige rentabilidad el mercado a las acciones financieras. En este tema trasladamos esa lógica al interior de la empresa: qué tasa de descuento debe usar el director financiero para calcular el VAN de un proyecto real cuando cambia el endeudamiento, cuando el proyecto tiene un riesgo distinto al negocio habitual o cuando los flujos evolucionan por fases.

## 6.1. Cálculo e interpretación de betas

La beta histórica de un título cotizado se estima mediante regresión lineal de sus rentabilidades frente a las de un índice bursátil representativo:

$$\beta_i = \frac{\operatorname{Cov}(R_i, R_M)}{\sigma^2(R_M)}$$

Una estimación individual de $\beta_i$ a partir de una serie histórica presenta un error estándar elevado (a menudo de $\pm 0{,}2$ o superior), porque el ruido específico contamina la pendiente. Por ello, en la práctica corporativa se prefieren **betas sectoriales** (media de las betas desapalancadas de empresas comparables del mismo sector), donde los errores de estimación individuales se compensan entre sí.

## 6.2. Estructura de capital y coste de capital de la empresa

### Balance a valores de mercado y cartera de financiación

Para descontar proyectos de inversión debemos trabajar siempre con **valores de mercado**, nunca con valores contables. Llamamos $V$ al valor de mercado de los activos, $D$ al valor de mercado de la deuda y $E$ al valor de mercado de los fondos propios ($V = D + E$).

1. **Empresa sin deuda ($FT = FP$):** todo el pasivo son fondos propios ($V = E$). A cada acción le corresponde una parte alícuota de los activos reales, luego valor, riesgo, rentabilidad y coste exigido coinciden: $r_A = r_E$ y $\beta_A = \beta_E$.
2. **Empresa endeudada ($FT = FP + FA$):** los activos reales equivalen a una **cartera formada por toda la deuda y todas las acciones de la empresa**. Si un inversor comprase el 100 % de $D$ y el 100 % de $E$, percibiría el 100 % de los flujos de los activos. En ausencia de impuestos:

$$r_A = \frac{D}{V}\,r_D + \frac{E}{V}\,r_E, \qquad \beta_A = \frac{D}{V}\,\beta_D + \frac{E}{V}\,\beta_E$$

Tanto $r_A$ como $\beta_A$ miden exclusivamente el **riesgo económico (operativo)** del negocio y permanecen conectados por el CAPM: $r_A = r_f + \beta_A [E(R_M) - r_f]$.

### CMPC frente a CAPM: el peligro de una tasa única

El coste de capital de la empresa (CMPC antes de impuestos, $r_A$) solo es válido para descontar proyectos de **riesgo medio**, es decir, proyectos con el mismo riesgo económico que el conjunto de activos actuales de la empresa.

Si el director financiero aplica el CMPC de la empresa a todo proyecto sin comprobar su beta:

- **Rechazará proyectos seguros buenos** ($\beta_{\text{proy}} < \beta_{\text{empresa}}$) cuya rentabilidad supera la exigida por el CAPM (SML) pero no llega al CMPC.
- **Aceptará proyectos arriesgados malos** ($\beta_{\text{proy}} > \beta_{\text{empresa}}$) cuya rentabilidad supera el CMPC pero queda por debajo de la SML, destruyendo valor para el accionista.

\begin{figure}[H]
\centering
\input{src/tex/cmpc_vs_capm.tex}
\caption{Comparación entre el CMPC único de la empresa y la SML: zonas de error en la selección de proyectos.}
\end{figure}

### Incidencia de cambios en el ratio de endeudamiento ($L$)

Si la empresa altera su estructura de capital emitiendo capital propio para amortizar deuda (o emitiendo deuda para recomprar acciones) **sin alterar sus activos reales**:

- **$r_A$ y $\beta_A$ no cambian**, porque el riesgo económico del negocio sigue siendo el mismo.
- Si aumenta la deuda ($D/E$ sube): aumenta el riesgo financiero que soportan los accionistas ($\beta_E$ y $r_E$ suben), y si el endeudamiento es elevado también aumenta el riesgo de impago de los acreedores ($\beta_D$ y $r_D$ suben).
- Si se reduce la deuda ($D/E$ baja): bajan tanto $r_E$ y $\beta_E$ como, en su caso, $r_D$ y $\beta_D$.

Despejando $r_E$ y $\beta_E$ de las medias ponderadas anteriores obtenemos las expresiones de apalancamiento (que en el tema 7 reaparecerán como Proposición II de Modigliani-Miller):

$$r_E = r_A + \frac{D}{E}(r_A - r_D), \qquad \beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D)$$

#### Ejemplo de las diapositivas: emitir capital para amortizar deuda

La empresa tiene activos de 100 financiados con $D = 40$ ($r_D = 8\,\text{\%}$, $\beta_D = 0{,}2$) y $E = 60$ ($r_E = 15\,\text{\%}$, $\beta_E = 1{,}2$).

- **Antes:** $r_A = 0{,}4(8\,\text{\%}) + 0{,}6(15\,\text{\%}) = \mathbf{12{,}2\,\text{\%}}$ y $\beta_A = 0{,}4(0{,}2) + 0{,}6(1{,}2) = \mathbf{0{,}8}$.
- **Refinanciación:** emite 10 de capital propio y con ese dinero amortiza 10 de deuda. Queda $D = 30$ y $E = 70$. Como hay menos deuda, los prestamistas corren menos riesgo: $r_D$ baja al $7{,}3\,\text{\%}$ y $\beta_D$ a $0{,}1$.
- **Después:** $r_A$ y $\beta_A$ no cambian porque los activos son los mismos. Despejando:
$$12{,}2\,\text{\%} = 0{,}3(7{,}3\,\text{\%}) + 0{,}7\,r_E^* \implies r_E^* = \mathbf{14{,}3\,\text{\%}}, \qquad 0{,}8 = 0{,}3(0{,}1) + 0{,}7\,\beta_E^* \implies \beta_E^* = \mathbf{1{,}1}$$

Al bajar la deuda, los accionistas soportan menos riesgo financiero y exigen menos ($15\,\text{\%} \to 14{,}3\,\text{\%}$). Es el mismo razonamiento de los problemas 44 y 45, pero al revés.

\begin{ejercicio}[Problemas 42 y 44 de la relación oficial: estructura de capital, $r_A$ y $\beta_A$]
\textbf{Problema 42:} Una empresa presenta $r_D = 12\,\text{\%}$, $\beta_E = 1{,}5$, $r_f = 10\,\text{\%}$, $E(R_M) = 18\,\text{\%}$ y $D/V = 0{,}5$. Calcula $r_E$, $\beta_D$, $r_A$ y $\beta_A$.

\textbf{Problema 44:} La empresa Z tiene un valor de mercado $V = 300$ ($D = 150$, $E = 150$), con $\beta_D = 0{,}3$, $r_M = 16\,\text{\%}$, $r_f = 4\,\text{\%}$ y $r_A = 22\,\text{\%}$. Si sustituye 15 u.m. de fondos propios por deuda y $\beta_D$ sube a $0{,}4$, calcula $r_A$, $r_D$ y $r_E$ tras la operación.
\end{ejercicio}

**Resolución.**

\textbf{Problema 42:}

1. Por CAPM: $r_E = 10\,\text{\%} + 1{,}5(18\,\text{\%} - 10\,\text{\%}) = \mathbf{22{,}00\,\text{\%}}$.
2. Despejando $\beta_D$ del CAPM de la deuda ($12\,\text{\%} = 10\,\text{\%} + \beta_D(8\,\text{\%})$): $\beta_D = \mathbf{0{,}25}$.
3. Con $D/V = E/V = 0{,}5$: $r_A = 0{,}5(12\,\text{\%}) + 0{,}5(22\,\text{\%}) = \mathbf{17{,}00\,\text{\%}}$.
4. $\beta_A = 0{,}5(0{,}25) + 0{,}5(1{,}50) = \mathbf{0{,}875}$ (comprobación CAPM: $10\,\text{\%} + 0{,}875 \times 8\,\text{\%} = 17\,\text{\%}$, opción b).

\textbf{Problema 44:}
Tras emitir 15 de deuda para retirar 15 de capital propio, la nueva estructura de mercado es $D' = 165$, $E' = 135$ ($V' = 300$, sin variación en los activos):

- $r_A$ permanece inalterada en el $\mathbf{22{,}00\,\text{\%}}$ (la opción a, 16,867 \%, es falsa).
- Nueva rentabilidad exigida a la deuda: $r_D' = 4\,\text{\%} + 0{,}4(16\,\text{\%} - 4\,\text{\%}) = \mathbf{8{,}80\,\text{\%}}$ (la opción b, 7,6 \%, es falsa).
- Nueva rentabilidad exigida a los fondos propios:
$$r_E' = r_A + \frac{D'}{E'}(r_A - r_D') = 22\,\text{\%} + \frac{165}{135}(22\,\text{\%} - 8{,}80\,\text{\%}) = 22\,\text{\%} + 16{,}133\,\text{\%} = \mathbf{38{,}13\,\text{\%}}$$
La respuesta correcta es la **c**.

## 6.3. Determinación de tasas de descuento cuando no se puede utilizar la beta

Las diapositivas del tema 6 distinguen dos situaciones reales donde no basta con buscar una beta bursátil directa, además del problema de proyectos en dos etapas.

### Situación A: Riesgos específicos frente a riesgos sistemáticos

Muchos proyectos conllevan amenazas puntuales que preocupan a los directivos: que no aprueben un fármaco, que una planta sufra un problema técnico o que un país expropie una concesión. Esos factores son **riesgos específicos (diversificables)**.

La regla práctica de la cátedra es tajante: **nunca se añaden primas subjetivas ("factores de engaño") a la tasa de descuento** para castigar un riesgo específico. La tasa $r_A$ solo remunera riesgo sistemático. Lo que debe ajustarse es el **numerador**, recalculando el flujo de caja esperado $E(C_t)$ con todas las probabilidades de ocurrencia, incluido el escenario de fracaso.

#### Ejemplo: Caso oficial de la empresa farmacéutica (diapositivas Tema 6)

Una farmacéutica estudia una variante de sus medicamentos habituales ("riesgo medio", $r_A = 10\,\text{\%}$). Si recibe autorización sanitaria, el flujo en $t=1$ depende del ciclo económico: $1.200.000$ \euro{} (25 \%), $1.000.000$ \euro{} (50 \%) o $800.000$ \euro{} (25 \%), con media $E(C_1) = 1.000.000$ \euro{} y $VA = 1.000.000/1{,}10 = 909.090{,}91$ \euro.

Sin embargo, existe una probabilidad del **5 \% de no obtener la licencia** (en cuyo caso el flujo sería 0 \euro). Como el riesgo regulatorio de esa licencia es específico, no se altera el $10\,\text{\%}$; se ponderan las probabilidades de éxito ($95\,\text{\%}$) sobre los escenarios anteriores:

- $1.200.000$ \euro{} con prob. $0{,}95 \times 0{,}25 = 23{,}75\,\text{\%}$.
- $1.000.000$ \euro{} con prob. $0{,}95 \times 0{,}50 = 47{,}50\,\text{\%}$.
- $800.000$ \euro{} con prob. $0{,}95 \times 0{,}25 = 23{,}75\,\text{\%}$.
- $0$ \euro{} con prob. $5{,}00\,\text{\%}$.

El nuevo flujo esperado cae a $E(C_1^*) = 0{,}95 \times 1.000.000 = 950.000$ \euro{} y el valor actual ajustado es:
$$VA^* = \frac{950.000}{1{,}10} = \mathbf{863.636{,}36\ \text{\euro}}$$

### Situación B: Empresas no cotizadas, comparables y apalancamiento operativo

Cuando el proyecto se realiza en una empresa que no cotiza o pertenece a un sector distinto, el director financiero estima $\beta_A$ por dos vías complementarias:

1. **Comparables puros cotizados:** buscar empresas dedicadas exclusivamente a esa actividad, **desapalancar** su beta de fondos propios ($\beta_E \to \beta_A$) eliminando su estructura financiera, y si es necesario **reapalancar** al endeudamiento objetivo de nuestra empresa.
2. **Determinantes económicos de la beta de activos:**
   - *Carácter cíclico de ingresos y flujos:* las empresas muy sensibles al ciclo económico (automoción, lujo, construcción) tienen betas contables o de ingresos altas; las poco cíclicas (alimentación básica, suministros), bajas.
   - *Apalancamiento operativo:* la presencia de costes fijos amplifica la variabilidad del beneficio operativo ante oscilaciones de las ventas. Descomponiendo el flujo operativo como $\text{FCO} = \text{Ingresos} - \text{Costes Fijos} - \text{Costes Variables}$, en valor actual $\text{VA}(\text{Ingresos}) = \text{VA}(\text{CF}) + \text{VA}(\text{CV}) + \text{VA}(\text{Activos})$. Suponiendo $\beta_{\text{CV}} = \beta_{\text{Ingresos}}$ y $\beta_{\text{CF}} = 0$ (son ciertos respecto al volumen de actividad):

$$\beta_{\text{activos}} = \beta_{\text{ingresos}} \left(1 + \frac{\text{VA}(\text{Costes Fijos})}{\text{VA}(\text{Activos})}\right)$$

A mayor proporción de costes fijos sobre el valor de los activos, mayor es la beta económica $\beta_A$ y mayor es la tasa de descuento exigida. Combinando ambos apalancamientos (operativo y financiero):

$$\beta_E = \beta_{\text{ingresos}}\left(1 + \frac{\text{VA}(\text{Costes Fijos})}{\text{VA}(\text{Activos})}\right) + (\beta_A - \beta_D)\frac{D}{E}$$

\begin{ejercicio}[Problema 47 de la relación oficial: empresas comparables]
La empresa X evalúa fabricar calderas de calefacción. La beta media de las acciones de fabricantes comparables es $\beta_E^{\text{comp}} = 1{,}6$ con ratio $D/E = 0{,}4$. La empresa X planea mantener $D/E = 0{,}3$. Con $r_f = 5\,\text{\%}$, $\text{PRM} = 10\,\text{\%}$ y $\beta_D = 0$, halla: (a) la rentabilidad exigida al proyecto ($r_A$); (b) la rentabilidad exigida a las acciones de la empresa ($r_E$).
\end{ejercicio}

**Resolución.**

(a) Con $D/E = 0{,}4$, los pesos en el sector comparable son $E/V = \frac{1}{1 + 0{,}4} = \frac{1}{1{,}4}$ y $D/V = \frac{0{,}4}{1{,}4}$. Como $\beta_D = 0$, desapalancamos la beta del sector:
$$\beta_A = \frac{1}{1{,}4}\,\beta_E^{\text{comp}} = \frac{1{,}6}{1{,}4} = 1{,}1429 \quad (\approx 1{,}142 \text{ redondeando a milésimas})$$
Por CAPM, la tasa económica exigida al proyecto es:
$$r_A = 5\,\text{\%} + 1{,}1429(10\,\text{\%}) = \mathbf{16{,}43\,\text{\%}} \quad (\text{con } \beta_A = 1{,}142 \text{ resulta la SOL oficial } \mathbf{16{,}42\,\text{\%}})$$

(b) Reapalancamos al ratio propio $D/E = 0{,}3$ (con $\beta_D = 0$):
$$\beta_E = \beta_A\left(1 + \frac{D}{E}\right) = 1{,}1429 \times 1{,}3 = 1{,}4857 \quad (1{,}485 \text{ con } 1{,}142)$$
$$r_E = 5\,\text{\%} + 1{,}4857(10\,\text{\%}) = \mathbf{19{,}86\,\text{\%}} \quad (\text{SOL oficial: } \mathbf{19{,}85\,\text{\%}})$$

### Proyectos por fases con riesgo decreciente

Cuando un proyecto arranca con una prueba piloto muy incierta (alto riesgo) y, si tiene éxito, continúa en una fase industrial madura (riesgo medio), **no se puede descontar todo el proyecto a la tasa alta inicial**. Usar la tasa de la fase piloto durante toda la vida perpetua castiga en exceso los flujos futuros de la fase madura, que una vez superada la prueba ya solo soportan riesgo normal. El método correcto evalúa **de atrás hacia delante**:

1. En el instante de decisión futura ($t = T$), se calcula el $VAN_T$ de la fase madura descontando sus flujos a la tasa de riesgo medio ($r_{\text{medio}}$).
2. Se pondera ese $VAN_T$ por la probabilidad de éxito de la fase piloto (en caso de fracaso, la empresa abandona y no invierte, luego el pago es $0$).
3. Se descuenta ese valor esperado desde $T$ hasta $t = 0$ usando la tasa de alto riesgo ($r_{\text{piloto}}$) y se resta el desembolso inicial de la prueba piloto.

\begin{ejercicio}[Caso oficial de fase piloto (Tema 6) y Problema 48 (Starbucks)]
\textbf{Parte 1 (Diapositivas Tema 6):} Prueba piloto de 12 meses con coste inicial de 125.000 \euro{} y 50 \% de probabilidad de éxito. Si funciona en $t=1$, se invierten 1.000.000 \euro{} en una planta que genera 250.000 \euro/año a perpetuidad. La tasa para alto riesgo es 25 \% y para riesgo medio es 10 \%. Calcula el VAN correcto frente al error de descontar todo al 25 \%.

\textbf{Parte 2 (Problema 48, Starbucks):} El 01/01/2010 Starbucks invierte 200.000 \$ en un piloto en Seattle (tasa de alto riesgo 30\,\text{\%}) sin flujos positivos hasta final de 2012 (3 años). Si triunfa (prob. 70\,\text{\%}), a 31/12/2012 invertirá 10.000.000 \$ para ampliar a Atlanta y Carolina del Sur con flujos perpetuos de 1.000.000 \$/año. Tras superar el piloto, la expansión tiene riesgo medio; Starbucks no tiene deuda, su rentabilidad por dividendos es 1,47\,\text{\%} y el crecimiento esperado de dividendos es 5\,\text{\%}. Calcula: (1) $VAN_{31.12.2012}$ de la expansión; (2) $VAN_{01.01.2010}$ completo; (3) tasa para el resto de EE. UU.
\end{ejercicio}

**Resolución.**

\textbf{Parte 1 (Caso de diapositivas):}
Si se descuenta todo al 25\,\text{\%}, sale un error grave: $VAN = -125.000 + \frac{-500.000 + 125.000/0{,}25}{1{,}25} = -125.000$ \euro{} (parece rechazable). Evaluando por fases:

- En $t=1$, si hay éxito: $VAN_1 = -1.000.000 + \frac{250.000}{0{,}10} = +1.500.000$ \euro{} (si fracasa, $0$ \euro).
- En $t=0$: $VAN_0 = -125.000 + \frac{0{,}50 \times 1.500.000 + 0{,}50 \times 0}{1{,}25} = -125.000 + 600.000 = \mathbf{+475.000\ \text{\euro}}$.

\textbf{Parte 2 (Problema 48, Starbucks):}

1. Al no tener deuda ($FT = FP$), su coste de oportunidad de riesgo medio es $r_A = r_E = \frac{DIV_1}{P_0} + g = 1{,}47\,\text{\%} + 5\,\text{\%} = 6{,}47\,\text{\%}$. A 31/12/2012:
$$VAN_{31.12.2012} = -10.000.000 + \frac{1.000.000}{0{,}0647} = -10.000.000 + 15.455.950{,}54 = \mathbf{5.455.950{,}54\ \text{\$}}$$

2. Desde el 01/01/2010 hasta el 31/12/2012 transcurren exactamente **3 años** completos (2010, 2011 y 2012). Descontando la esperanza al 30\,\text{\%}:
$$\begin{aligned}
VAN_{01.01.2010} &= -200.000 + \frac{0{,}70 \times 5.455.950{,}54 + 0{,}30 \times 0}{1{,}30^3} \\
&= -200.000 + \frac{3.819.165{,}38}{2{,}197} = \mathbf{1.538.354{,}75\ \text{\$}}
\end{aligned}$$

3. Para el despliegue posterior en el resto de EE. UU. (ya validado el modelo en Seattle, Atlanta y Carolina del Sur), la actividad ya presenta **riesgo medio**, por lo que debe aplicarse la tasa ordinaria del $6{,}47\,\text{\%}$.

## 6.4. Valoración de Flujos Equivalentes Ciertos

Existen dos vías matemáticamente equivalentes para valorar un flujo futuro arriesgado $C_t$:

1. **Ajuste en la tasa de descuento (riesgo y tiempo juntos):** se descuenta el flujo esperado arriesgado $C_t$ al tipo ajustado por riesgo $r = r_f + \beta(E(R_M) - r_f)$.
2. **Método del Equivalente Cierto (primero riesgo, luego tiempo):** se convierte el flujo arriesgado $C_t$ en un flujo seguro equivalente $EC_t$ (el importe sin riesgo que el inversor valoraría exactamente igual) y después se descuenta ese $EC_t$ a la tasa libre de riesgo $r_f$:

$$VA_t = \frac{C_t}{(1+r)^t} = \frac{EC_t}{(1+r_f)^t} \qquad \Longrightarrow \qquad EC_t = C_t \left(\frac{1+r_f}{1+r}\right)^t = \alpha_t\,C_t$$

Al cociente $\alpha_t = EC_t / C_t = \left(\frac{1+r_f}{1+r}\right)^t$ se le llama **coeficiente equivalente cierto**. Obsérvese que al usar una tasa única $r > r_f$, la deducción porcentual por riesgo $(1 - \alpha_t)$ crece exponencialmente con el tiempo: estamos asumiendo de forma implícita que el riesgo acumulado de los flujos aumenta a una tasa constante cada año (la beta del proyecto es constante durante toda su vida).

Si $\frac{1+r}{1+r_f} = 1 + \delta$, siendo $\delta = \frac{r - r_f}{1 + r_f}$ la prima anual de deducción por riesgo sobre el flujo arriesgado, entonces:

$$EC_t = \frac{C_t}{(1+\delta)^t}$$

#### Ejemplo: Ejemplo oficial de las diapositivas del Tema 6

Un proyecto genera $C_t = 100\ \text{\$}$ anuales durante 3 años. Con $r_f = 6\,\text{\%}$, $\text{PRM} = 8\,\text{\%}$ y $\beta = 0{,}75$, el CAPM fija $r = 6\,\text{\%} + 0{,}75(8\,\text{\%}) = 12\,\text{\%}$. La prima es $\delta = \frac{1{,}12}{1{,}06} - 1 = 5{,}66\,\text{\%}$ y la deducción anual por riesgo es $1 - \frac{1{,}06}{1{,}12} = 5{,}36\,\text{\%} \approx 5{,}4\,\text{\%}$ (es decir, $94{,}6$ para el año 1, $89{,}6$ para el año 2 y $84{,}8$ para el año 3, usando $\frac{1{,}06}{1{,}12} = 0{,}9464$).

| Año $t$ | Flujo arriesgado $C_t$ | $VA$ al $12\,\text{\%}$ | Equivalente cierto $EC_t = C_t (1{,}06/1{,}12)^t$ | $VA$ de $EC_t$ al $6\,\text{\%}$ |
| :---: | :---: | :---: | :---: | :---: |
| 1 | 100,00 | 89,29 | 94,64 | 89,29 |
| 2 | 100,00 | 79,72 | 89,57 | 79,72 |
| 3 | 100,00 | 71,18 | 84,77 | 71,18 |
| **Total** | — | **240,18** | — | **240,18** |

Con el redondeo de las diapositivas ($94{,}6$; $89{,}6$; $84{,}8$) se obtiene $89{,}3 + 79{,}7 + 71{,}2 = 240{,}2$ por ambos caminos.

## Trampas de test del Tema 6

> **Trampa:** confundir riesgo específico con riesgo sistemático. Un problema regulatorio o medioambiental diversificable se corrige **en los flujos esperados**, nunca sumando una prima arbitraria a la tasa $r$.

> **Trampa:** pensar que aumentar la deuda altera $r_A$ o $\beta_A$. Mientras no cambien los activos de la empresa, $r_A$ y $\beta_A$ son **constantes** (sin impuestos); solo suben $r_E$, $\beta_E$ y, si hay riesgo de impago, $r_D$ y $\beta_D$.

> **Trampa:** en el Problema 46 de equivalentes ciertos, cuidado con invertir el cociente: $EC_t = C_t \frac{(1+r_f)^t}{(1+r)^t}$, que siempre es **menor** que $C_t$ cuando $\beta > 0$ ($126{,}00$ \euro{} en lugar de $178{,}57$ \euro{}).
