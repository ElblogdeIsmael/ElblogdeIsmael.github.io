# WACC ($CMPC^*$), VAA corto y Modigliani-Miller (Tema 7)

Este bloque reúne los problemas prácticos de interrelación entre inversión y financiación que caen en el Parcial 2: valoración al coste medio ponderado del capital después de impuestos ($CMPC^*$), método de los tres pasos cuando cambia el ratio de endeudamiento y Valor Actual Ajustado ($VAA$) en su versión corta. Al final está el arbitraje casero de Modigliani-Miller (Tema 7), que entra en el parcial (problemas 49 a 55). Los problemas largos de VAA con cuadro de préstamo no entran en el parcial y se han quitado.

## Cómo reconocerlo

El enunciado da una estructura financiera de mercado ($D$, $E$ o porcentajes $D/V$ y $E/V$), costes $r_D$ y $r_E$ y tipo del Impuesto sobre Sociedades $t_c$. A veces plantea varios escenarios (cambia el endeudamiento $D'/V'$, cambia de sector o concede un préstamo específico con comisión de apertura). Si aparecen dos empresas idénticas con distinto endeudamiento en un mercado perfecto sin impuestos y piden replicar los flujos de una invirtiendo en la otra, es un problema de arbitraje casero del Tema 7.

## Fórmulas base

Coste medio ponderado del capital después de impuestos ($CMPC^*$):

$$CMPC^* = r_D(1 - t_c)\frac{D}{V} + r_P\frac{P}{V} + r_E\frac{E}{V}, \qquad V = D + P + E \text{ (valores de mercado)}$$

Método de los tres pasos cuando cambia $D/V$ manteniendo el mismo riesgo económico (convención continua de clase):

1. $r_A = r_D\frac{D}{V} + r_E\frac{E}{V}$ (desapalancar).
2. $r'_E = r_A + \frac{D'}{E'}(r_A - r_D)$ (reapalancar al nuevo ratio $D'/E'$).
3. $CMPC^{*\prime} = r_D(1 - t_c)\frac{D'}{V'} + r'_E\frac{E'}{V'}$.

Valor Actual Ajustado ($VAA$):

$$VAA = VAN_{\text{caso base}}(r_A) + VA(AF) - \text{Comisión}(1 - t_c)$$

- Bajo **deuda fija** ($VAA_{DF}$): $AF_t = t_c \cdot I_t$ se descuenta a **$r_D$**.
- Bajo **deuda reequilibrada** ($VAA_{DR}$): $AF_t$ se descuenta a **$r_A$** (coincide con $VAN$ al $CMPC^*$).

## Caso 4A. Balance contable vs. mercado y proyecto perpetuo al $CMPC^*$ (2.º Parcial, diciembre de 2024)

> Una empresa presenta en balance contable Activo $= 100$ (Deuda $= 50$, Fondos Propios $= 50$) y en balance de mercado Activo $= 150$ (Deuda $= 30$, Fondos Propios $= 120$). Se sabe que $r_D = 9\%$, $r_E = 14\%$ y $t_c = 30\%$. Acomete un proyecto a perpetuidad con la misma estructura de mercado: Activo $= 15\text{ €}$ (Deuda $= 3\text{ €}$, FP $= 12\text{ €}$), cuyo $VAN$ calculado al $CMPC^*$ es $1{,}854\text{ €}$. Calcule:
>
> a) FNC operativo antes de impuestos constante a perpetuidad.
> b) $VAN$ del proyecto sin efectos derivados de la financiación ($VAN_{\text{caso base}}$).
> c) Qué parte de la creación de valor es económica y qué parte financiera.
> d) Valor total de las acciones derivadas del proyecto.
> e) Comparación con $FP = 12\text{ €}$ y justificación financiera.

**a) $CMPC^*$ y flujo operativo perpetuo.** Usamos siempre **valores de mercado** ($D/V = 30/150 = 0{,}20$ y $E/V = 120/150 = 0{,}80$; ignoramos los pesos contables 50/50):

$$CMPC^* = 0{,}20(9\%)(1 - 0{,}30) + 0{,}80(14\%) = 1{,}26\% + 11{,}20\% = \mathbf{12{,}46\%}$$

Como $VAN = -15 + \frac{FNC_{di}}{0{,}1246} = 1{,}854\text{ €}$:

$$FNC_{di} = (15 + 1{,}854) \times 0{,}1246 = 16{,}854 \times 0{,}1246 = 2{,}10\text{ €/año}$$

En perpetuidad sin amortizaciones ni reinversiones, $FNC_{di} = FNC_{ai}(1 - t_c)$, luego:

$$FNC_{ai} = \frac{2{,}10}{1 - 0{,}30} = \mathbf{3{,}00\text{ €/año}}$$

**b) $VAN$ sin efectos de financiación ($VAN_{\text{caso base}}$).** Descontamos al coste económico $r_A$:

$$r_A = 0{,}20(9\%) + 0{,}80(14\%) = 1{,}80\% + 11{,}20\% = \mathbf{13{,}00\%}$$

$$VAN_{\text{caso base}} = -15 + \frac{2{,}10}{0{,}13} = -15 + 16{,}1538 = \mathbf{1{,}1538\text{ €}}$$

**c) Descomposición económica y financiera.** De los $1{,}8540\text{ €}$ de valor creado:

- **Valor económico puro** (selección del activo): $VAN_{\text{caso base}} = \mathbf{1{,}1538\text{ €}}$ ($62{,}23\%$).
- **Valor financiero** (escudo fiscal bajo deuda reequilibrada): $1{,}8540 - 1{,}1538 = \mathbf{0{,}7002\text{ €}}$ ($37{,}77\%$). *(Comprobación: sobre el valor total $V = 16{,}854$, el 20 % de deuda reequilibrada es $3{,}3708\text{ €}$, con ahorro fiscal anual $3{,}3708 \times 0{,}09 \times 0{,}30 = 0{,}09101\text{ €}$, que descontado a $r_A = 13\%$ vale $0{,}09101/0{,}13 = 0{,}7001\text{ €}$.)*

**d-e) Valor de las acciones y comparación con $FP = 12\text{ €}$.** El proyecto vale en el mercado $V = 15 + 1{,}854 = 16{,}854\text{ €}$. Restando la deuda inicial comprometida ($3\text{ €}$), el valor atribuible a los fondos propios es $E = 16{,}854 - 3 = \mathbf{13{,}854\text{ €}}$, exactamente $1{,}854\text{ €}$ por encima del desembolso de los socios ($12\text{ €}$). Los accionistas capturan íntegramente el VAN del proyecto como propietarios residuales.

## Caso 4B. Tres escenarios de estructura y sector (Parcial 2 de 2025, Modelo 3)

> Una empresa se financia con un 40 % de deuda ($r_D = 7\%$) y un 60 % de fondos propios ($r_E = 13{,}5\%$), siendo $t_c = 35\%$. Analiza un proyecto con inversión inicial de 180.500 € y flujo neto después de impuestos de 6.500 €/año a perpetuidad. Calcule el VAN incluyendo efectos de financiación en tres escenarios:
>
> 1. **Escenario 1:** mismo riesgo económico y misma estructura ($D/V = 40\%$).
> 2. **Escenario 2:** mismo riesgo económico, pero financiado con un 20 % de deuda ($D'/V' = 20\%$).
> 3. **Escenario 3:** otro sector empresarial (en el sector comparable se financian con un 30 % de deuda, $r_D = 6\%$ y $r_E = 10\%$), financiando el proyecto con un 40 % de deuda ($D''/V'' = 40\%$).

**Escenario 1 (mismo riesgo económico y misma estructura $D/V = 40\%$).** Aplicamos directamente el $CMPC^*$ de la empresa:

$$CMPC^* = 0{,}40(7\%)(1 - 0{,}35) + 0{,}60(13{,}5\%) = 1{,}82\% + 8{,}10\% = \mathbf{9{,}92\%}$$

$$VAN_1 = -180.500 + \frac{6.500}{0{,}0992} = -180.500 + 65.524{,}19 = \mathbf{-114.975{,}81\text{ €}}$$

**Escenario 2 (cambio de $D/V$ al 20 % con igual riesgo económico: método de los tres pasos).**

1. Desapalancar con la estructura actual (40 % / 60 %): $r_A = 0{,}40(7\%) + 0{,}60(13{,}5\%) = 2{,}80\% + 8{,}10\% = \mathbf{10{,}90\%}$.
2. Reapalancar a $D'/V' = 20\%$ ($D'/E' = 0{,}20/0{,}80 = 0{,}25$): $r'_E = 10{,}90\% + 0{,}25(10{,}90\% - 7\%) = \mathbf{11{,}875\%}$.
3. Nuevo $CMPC^{*\prime} = 0{,}20(7\%)(0{,}65) + 0{,}80(11{,}875\%) = 0{,}91\% + 9{,}50\% = \mathbf{10{,}41\%}$.

$$VAN_2 = -180.500 + \frac{6.500}{0{,}1041} = -180.500 + 62.439{,}96 = \mathbf{-118.060{,}04\text{ €}}$$

**Escenario 3 (cambio de sector: desapalancar el comparable y reapalancar al 40 %).** En los apuntes manuscritos que circulan en Wuolah suelen cometer dos errores aquí: olvidan desapalancar el 30 % del sector y toman $180.000$ en vez de $180.500$. Aplicando el procedimiento riguroso de los tres pasos:

1. Desapalancar el sector comparable ($D_{\text{sec}}/V_{\text{sec}} = 30\%$, $E_{\text{sec}}/V_{\text{sec}} = 70\%$):

$$r_{A,\text{sec}} = 0{,}30(6\%) + 0{,}70(10\%) = 1{,}80\% + 7{,}00\% = \mathbf{8{,}80\%}$$

2. Reapalancar al ratio objetivo del proyecto ($D''/V'' = 40\% \implies D''/E'' = 0{,}40/0{,}60 = 2/3$):

$$r''_E = 8{,}80\% + \frac{2}{3}(8{,}80\% - 6\%) = 8{,}80\% + 1{,}8667\% = \mathbf{10{,}6667\%}$$

3. $CMPC^{*\prime\prime}$ del proyecto:

$$CMPC^{*\prime\prime} = 0{,}40(6\%)(1 - 0{,}35) + 0{,}60(10{,}6667\%) = 1{,}56\% + 6{,}40\% = \mathbf{7{,}96\%}$$

$$VAN_3 = -180.500 + \frac{6.500}{0{,}0796} = -180.500 + 81.658{,}29 = \mathbf{-98.841{,}71\text{ €}}$$

En todos los escenarios el proyecto debe rechazarse porque su rentabilidad operativa es muy inferior al coste del capital.

## Modigliani-Miller y arbitraje casero (Tema 7)

**Caso 4C. Extraordinaria de 2023 (GADE-Derecho, problema 3): Blue Corp y Whites Corp.**

> Las empresas Blue Corp y Whites Corp tienen unos resultados operativos anuales ($\text{BAIT}$) de 10.000 € y son idénticas en todo excepto en su estructura financiera, en un mercado perfecto sin impuestos:
> - **Blue Corp:** valor de mercado $V = 250.000\text{ €}$, financiada con un 20 % de deuda libre de riesgo al 4 % de interés y el resto con fondos propios.
> - **Whites Corp:** ha emitido deuda libre de riesgo por valor de 60.000 € al 4 %, y el resto mediante fondos propios.
>
> Suponga que un inversor ha invertido 7.600 € en el capital (acciones) de Whites Corp.
> a) Calcule su participación en Whites Corp y el flujo de caja anual de su estrategia inicial.
> b) Indique una estrategia alternativa en Blue Corp que proporcione exactamente los mismos flujos de caja con el mismo desembolso neto.

**a) Estrategia inicial en Whites Corp.** Por MM-I sin impuestos, ambas empresas tienen el mismo valor total de mercado ($V_W = V_B = 250.000\text{ €}$), luego el valor de las acciones de Whites Corp es:

$$E_W = V_W - D_W = 250.000 - 60.000 = \mathbf{190.000\text{ €}}$$

*(Cuidado: en la copia manuscrita de Wuolah de este examen dividieron $7.600$ entre $250.000$, obteniendo erróneamente $3{,}04\%$; la inversión se realiza en el capital propio $E_W$, no en $V_W$.)*

La fracción de acciones adquirida en Whites Corp es:

$$\alpha = \frac{7.600}{190.000} = \mathbf{4{,}00\%}$$

Los intereses anuales de Whites Corp son $0{,}04 \times 60.000 = 2.400\text{ €}$, así que los accionistas cobran $10.000 - 2.400 = 7.600\text{ €}$. El inversor percibe:

$$\text{Flujo inicial} = 0{,}04 \times 7.600 = \mathbf{304{,}00\text{ €/año}}$$

**b) Réplica mediante apalancamiento casero en Blue Corp.** Blue Corp tiene $D_B = 0{,}20 \times 250.000 = 50.000\text{ €}$ (intereses $2.000\text{ €}$) y $E_B = 200.000\text{ €}$. Como Whites Corp está más endeudada que Blue Corp ($60.000 > 50.000$), el inversor replica el apalancamiento adicional por su cuenta:

1. Compra el **4 % de las acciones de Blue Corp**: desembolsa $0{,}04 \times 200.000 = \mathbf{8.000\text{ €}}$.
2. Se **endeuda personalmente al 4 %** por el 4 % de la diferencia de deuda: $0{,}04 \times (60.000 - 50.000) = \mathbf{400\text{ €}}$ (entrada de caja en $t = 0$, con coste anual de intereses de $0{,}04 \times 400 = 16\text{ €}$).

Comprobación en $t = 0$ y en cualquier escenario futuro:

- **Desembolso neto hoy:** $8.000 - 400 = \mathbf{7.600\text{ €}}$ (idéntico al de Whites Corp).
- **Flujo anual:** $0{,}04 \times (10.000 - 2.000) - 16 = 320 - 16 = \mathbf{304{,}00\text{ €}}$ (idéntico al de Whites Corp).

Si en lugar de empezar en la empresa más endeudada ($W$) empezara en la menos endeudada ($B$) y quisiera replicarla usando $W$, la réplica consistiría en comprar el mismo porcentaje de acciones de $W$ y **prestar** (comprar bonos) por la diferencia de deuda al 4 %.

## Errores típicos

- **Usar valores contables en el $CMPC^*$:** el enunciado suele dar ambos balances (como en diciembre de 2024) para comprobar si tomas los pesos de mercado.
- **Cambiar $D/V$ sin reapalancar $r_E$:** si cambia el endeudamiento, hay que aplicar siempre los tres pasos.
- **Dividir entre $V$ en vez de entre $E$ al calcular $\alpha$ en arbitraje casero:** si el inversor compra acciones, su porcentaje de participación es $\text{Inversión}/E$, nunca $\text{Inversión}/V$.
- **Confundir la tasa de descuento del ahorro fiscal en VAA:** deuda fija va a $r_D$; deuda reequilibrada va a $r_A$.
