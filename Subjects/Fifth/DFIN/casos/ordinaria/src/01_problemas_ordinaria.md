# Tema 1. Objetivo financiero y decisiones de consumo-inversión

## Problema 1. Consumo presente y futuro con un tipo de interés único

**Origen.** Examen de Dirección Financiera, julio de 2020 (cuestión de fundamentos del VAN), y banco de test T1.

**Enunciado.** Un inversor dispone hoy de 100.000 euros y desea consumir exactamente la misma cantidad en el momento 0 y en el momento 1. El tipo de interés del mercado de capitales es del 5 % anual. Se pide calcular cuánto puede consumir en cada periodo si maximiza el consumo total y comprobar que la decisión es independiente de su preferencia temporal.

**Datos.**
- Riqueza inicial: $W_0 = 100.000$ euros.
- Tipo de interés: $r = 5\%$.
- Restricción: $C_0 = C_1 = C$.

**Planteamiento.** La restricción presupuestaria intertemporal es la suma del consumo actual más el valor actual del consumo futuro igualada a la riqueza inicial:

$$C_0 + \frac{C_1}{1+r} = W_0.$$

**Cálculos.**

$$C + \frac{C}{1{,}05} = 100.000 \quad\Longrightarrow\quad C\left(1+\frac{1}{1{,}05}\right)=100.000,$$

$$C = \frac{100.000}{1+1/1{,}05} = \frac{100.000\cdot 1{,}05}{2{,}05} = 51.219{,}51\ \text{euros}.$$

Comprobación: $51.219{,}51 + 51.219{,}51/1{,}05 = 51.219{,}51 + 48.780{,}49 = 100.000$.

**Resultado.** Consume 51.219,51 euros en $t=0$ y otros 51.219,51 euros en $t=1$.

**Interpretación.** Con un mercado de capitales perfecto y un tipo único, el inversor puede trasladar riqueza entre periodos prestando o pidiendo prestado. Su pauta de consumo no altera la decisión de inversión de la empresa: esta solo debe maximizar el VAN. Es la separación de Fisher, que sostiene el objetivo financiero de maximizar el valor de mercado.

# Tema 2. Renta fija, renta variable y coste del capital propio

## Problema 2. Precio, duración y sensibilidad de un bono

**Origen.** Examen tipo test T2 y libro de la asignatura, tema 3.

**Enunciado.** Un bono del Estado tiene un valor nominal de 1.000 euros, paga un cupón anual del 4 % y vence dentro de 5 años. La rentabilidad exigida por el mercado es del 5 % anual. Se pide:
1. Precio teórico del bono.
2. Duración de Macaulay y duración modificada.
3. Variación porcentual aproximada del precio si la rentabilidad sube 100 puntos básicos.
4. Precio exacto con la nueva rentabilidad y comentario sobre la convexidad.

**Datos.** $N=1.000$, $c=4\%$, $C=40$, $T=5$, $y=5\%$.

**Planteamiento.** El precio es el valor actual de los cupones y del nominal. La duración de Macaulay es la media ponderada de los vencimientos, con pesos iguales al valor actual de cada flujo sobre el precio. La duración modificada divide la de Macaulay entre $1+y$.

**Cálculos.**

$$P_0=\sum_{t=1}^{5}\frac{40}{(1{,}05)^t}+\frac{1.000}{(1{,}05)^5}=956{,}71\ \text{euros}.$$

Los valores actuales de los flujos son 38,10, 36,28, 34,55, 32,91 y 814,87. La duración de Macaulay:

$$D=\frac{1\cdot38{,}10+2\cdot36{,}28+3\cdot34{,}55+4\cdot32{,}91+5\cdot817{,}87}{956{,}71}=4{,}6203\ \text{años}.$$

$$D^*=\frac{D}{1+y}=\frac{4{,}6203}{1{,}05}=4{,}4003.$$

$$\frac{\Delta P}{P}\approx -D^*\Delta y=-4{,}4003\cdot0{,}01=-4{,}40\%.$$

Con $y=6\%$:

$$P_1=\sum_{t=1}^{5}\frac{40}{(1{,}06)^t}+\frac{1.000}{(1{,}06)^5}=915{,}75\ \text{euros},$$

lo que supone una caída real del $4{,}28\%$, menor que el $4{,}40\%$ que predice la duración.

**Resultado.** $P_0=956{,}71$ euros, $D=4{,}6203$ años, $D^*=4{,}4003$ y caída aproximada del $4{,}40\%$; la caída exacta es del $4{,}28\%$.

**Interpretación.** La duración modificada aproxima bien cambios pequeños de tipos. Al subir los tipos, la convexidad hace que el precio caiga menos de lo que predice la recta tangente; al bajarlos, sube más. Por eso la convexidad siempre juega a favor del bonista.

## Problema 3. Tipos forward y valoración con la ETTI

**Origen.** Libro de la asignatura, tema 3, y relación oficial de problemas.

**Enunciado.** La curva spot anual es $r_1=3{,}29\%$, $r_2=3{,}42\%$ y $r_3=3{,}55\%$. Se pide:
1. Calcular los tipos implícitos forward $f_{1,2}$ y $f_{2,3}$.
2. Valorar un bono a 3 años, nominal 1.000 euros y cupón anual del 4 %, usando la ETTI.
3. Comparar el resultado con la valoración a una TIR única si el precio de mercado fuera 1.012,79 euros.

**Datos.** $r_1=3{,}29\%$, $r_2=3{,}42\%$, $r_3=3{,}55\%$, $N=1.000$, $C=40$, $T=3$.

**Planteamiento.** El forward se obtiene de la relación de no arbitraje $(1+r_t)^t=(1+r_{t-1})^{t-1}(1+f_{t-1,t})$. El bono se valora descontando cada flujo a su tipo spot.

**Cálculos.**

$$f_{1,2}=\frac{(1{,}0342)^2}{1{,}0329}-1=0{,}03550=3{,}55\%,$$

$$f_{2,3}=\frac{(1{,}0355)^3}{(1{,}0342)^2}-1=0{,}03810=3{,}81\%.$$

$$P=\frac{40}{1{,}0329}+\frac{40}{(1{,}0342)^2}+\frac{1.040}{(1{,}0355)^3}=1.012{,}79\ \text{euros}.$$

**Resultado.** $f_{1,2}=3{,}55\%$, $f_{2,3}=3{,}81\%$ y $P=1.012{,}79$ euros.

**Interpretación.** La ETTI permite valorar cada flujo con el tipo correspondiente a su plazo y elimina oportunidades de arbitraje entre bonos y letras. La TIR única es un promedio no lineal de esos tipos spot, útil como resumen pero menos preciso para valorar.

## Problema 4. Precio, VAOC y PER de una acción

**Origen.** Examen de Dirección Financiera, julio de 2020, cuestión 8.

**Enunciado.** Se conocen los siguientes datos de la acción ALFA: beta 1,13; tasa de reparto del 40 %; BPA de 10 euros; ROE del 20 %; tipo de interés de la deuda del Estado a 10 años del 3 %; rentabilidad esperada del mercado del 12 %. Se pide calcular la rentabilidad exigida, la tasa de crecimiento, el precio de la acción, el VAOC y el PER.

**Datos.** $\beta=1{,}13$, $payout=0{,}40$, $BPA_1=10$, $ROE=20\%$, $r_f=3\%$, $E(R_M)=12\%$.

**Planteamiento.** Se usa el CAPM para $r_E$, la tasa sostenible $g=b\cdot ROE$ con $b=1-payout$, Gordon-Shapiro para el precio y la descomposición del precio en valor sin crecimiento más VAOC.

**Cálculos.**

$$r_E=r_f+\beta[E(R_M)-r_f]=3\%+1{,}13(12\%-3\%)=13{,}17\%.$$

$$b=1-0{,}40=0{,}60,\qquad g=b\cdot ROE=0{,}60\cdot0{,}20=12\%.$$

$$Div_1=BPA_1\cdot payout=10\cdot0{,}40=4\ \text{euros}.$$

$$P_0=\frac{Div_1}{r_E-g}=\frac{4}{0{,}1317-0{,}12}=341{,}88\ \text{euros}.$$

$$VAOC=P_0-\frac{BPA_1}{r_E}=341{,}88-\frac{10}{0{,}1317}=341{,}88-75{,}93=265{,}95\ \text{euros}.$$

$$PER=\frac{P_0}{BPA_1}=\frac{341{,}88}{10}=34{,}19.$$

**Resultado.** $r_E=13{,}17\%$, $g=12\%$, $P_0=341{,}88$ euros, $VAOC=265{,}95$ euros y PER de 34,19.

**Interpretación.** Casi el 78 % del precio procede de las oportunidades de crecimiento: la empresa reinvierte a un ROE del 20 %, muy por encima del 13,17 % que exige el mercado. Por eso el PER es alto; no implica por sí solo que la acción esté cara.

## Problema 5. Modelo de dividendos en dos etapas

**Origen.** Banco de test T2, pregunta 5 (examen tipo).

**Enunciado.** Una empresa espera un BPA de 25 euros por acción el próximo año y reparte el 40 % de sus beneficios. Sus dividendos crecerán al 6 % anual durante los cinco primeros años. A partir del año 6 se agotan las oportunidades de crecimiento y repartirá el 100 % de sus beneficios, que se mantendrán constantes. La tasa de capitalización del mercado es del 9 %. Se pide el precio de la acción.

**Datos.** $BPA_1=25$, $payout=0{,}40$, $g=6\%$ durante 5 años, $r=9\%$, payout del 100 % desde el año 6.

**Planteamiento.** Se descuentan los dividendos de los años 1 a 5. En el año 6 el dividendo coincide con el BPA, que ya no crece, y su valor perpetuo se calcula en $t=5$ como $BPA_6/r$. Ese valor terminal se descuenta cinco años.

**Cálculos.**

$$Div_1=25\cdot0{,}40=10.$$

$$Div_t=10(1{,}06)^{t-1},\qquad t=1,\dots,5.$$

$$Div_1=10;\quad Div_2=10{,}60;\quad Div_3=11{,}24;\quad Div_4=11{,}91;\quad Div_5=12{,}62.$$

$$BPA_6=25(1{,}06)^5=33{,}46.$$

$$P_5=\frac{BPA_6}{r}=\frac{33{,}46}{0{,}09}=371{,}73.$$

$$P_0=\frac{10}{1{,}09}+\frac{10{,}60}{1{,}09^2}+\frac{11{,}24}{1{,}09^3}+\frac{11{,}91}{1{,}09^4}+\frac{12{,}62+371{,}73}{1{,}09^5}=285{,}01.$$

**Resultado.** $P_0\approx285{,}01$ euros por acción.

**Interpretación.** El valor terminal pesa mucho porque a partir del año 6 la empresa reparte todo el beneficio como una perpetuidad. Un cambio pequeño en $r$ o en el BPA del año 6 altera bastante el precio, que es la principal limitación del modelo de dos etapas.

## Problema 6. Oportunidades de crecimiento durante cinco años

**Origen.** Examen de Dirección Financiera, convocatoria ordinaria 2023-2024, problema 3.

**Enunciado.** Una empresa dedicada a activos reales del sector tecnológico genera un BPA de 50 euros. Hasta ahora ha invertido solo para mantener los activos, por lo que el BPA ha permanecido constante. A partir del próximo año tendrá la oportunidad de invertir 20 euros por acción fijos cada año en un nuevo proyecto, con una rentabilidad permanente del 15 %. Las oportunidades duran 5 años y después se agotan. Los inversores exigen una rentabilidad del 10 %. Se pide el precio de la acción por descuento de dividendos y el ratio beneficio-precio.

**Datos.** $BPA=50$, inversión anual $I=20$ durante 5 años, $ROE=15\%$, $r=10\%$.

**Planteamiento.** El precio es el valor de la empresa sin crecimiento más el valor actual de las oportunidades de crecimiento. Cada inversión de 20 euros genera a perpetuidad $20\cdot0{,}15=3$ euros anuales. El VAN de cada inversión, medido en el momento en que se realiza, es $-20+3/0{,}10=10$ euros.

**Cálculos.**

$$VAN_{\text{inversión}}=-20+\frac{3}{0{,}10}=10\ \text{euros}.$$

$$VAOC_0=\sum_{t=1}^{5}\frac{10}{(1{,}10)^t}=10\cdot\frac{1-(1{,}10)^{-5}}{0{,}10}=10\cdot3{,}7908=37{,}91\ \text{euros}.$$

$$P_0=\frac{BPA}{r}+VAOC_0=\frac{50}{0{,}10}+37{,}91=537{,}91\ \text{euros}.$$

$$PER=\frac{P_0}{BPA}=\frac{537{,}91}{50}=10{,}76.$$

**Resultado.** $P_0=537{,}91$ euros y PER de 10,76.

**Interpretación.** Sin crecimiento la acción valdría 500 euros. Las oportunidades añaden 37,91 euros porque cada euro invertido rinde un 15 % frente a un coste del 10 %. El VAOC es positivo, pero limitado en el tiempo: al agotarse a los cinco años, no se puede aplicar Gordon a perpetuidad.

# Tema 3. Criterios de selección y coste anual equivalente

## Problema 7. VAN frente a TIR en proyectos mutuamente excluyentes

**Origen.** Banco de test T3 y examen tipo.

**Enunciado.** Una empresa puede realizar solo uno de dos proyectos mutuamente excluyentes. El coste de oportunidad del capital es del 10 %. El proyecto A requiere 1.000 euros y genera un flujo de 1.800 euros en el año 1. El proyecto B requiere 500 euros y genera 1.000 euros en el año 1. Se pide calcular el VAN y la TIR de cada uno, decidir cuál conviene y explicar por qué la TIR puede llevar a error.

**Datos.** $r=10\%$; A: $I_0=1.000$, $FC_1=1.800$; B: $I_0=500$, $FC_1=1.000$.

**Planteamiento.** Se calcula el VAN descontando el flujo al coste de oportunidad y la TIR igualando el VAN a cero.

**Cálculos.**

$$VAN_A=-1.000+\frac{1.800}{1{,}10}=636{,}36\ \text{euros}.$$

$$VAN_B=-500+\frac{1.000}{1{,}10}=409{,}09\ \text{euros}.$$

$$TIR_A=\frac{1.800}{1.000}-1=80\%,\qquad TIR_B=\frac{1.000}{500}-1=100\%.$$

**Resultado.** Por VAN conviene A (636,36 > 409,09). Por TIR convendría B (100 % > 80 %).

**Interpretación.** La TIR mide rentabilidad por euro invertido, no riqueza creada. Como los proyectos tienen distinto tamaño, maximizar la TIR no equivale a maximizar el VAN. Con proyectos mutuamente excluyentes y distinto desembolso, el criterio correcto es el VAN.

## Problema 8. Renovación de una prensa y ahorro de costes

**Origen.** Examen de Dirección Financiera, julio de 2020, cuestión 11.

**Enunciado.** Una editorial se plantea sustituir la prensa actual por otra nueva. Ambas fabrican la misma cantidad: 500 libros mensuales de abril a septiembre y 350 mensuales el resto del año. El precio de venta es 10 euros por libro y el coste de fabricación es 3,5 euros con la prensa antigua y 2,5 euros con la nueva. El valor residual actual de la antigua es 650 euros y la nueva cuesta 30.000 euros. En 10 años el negocio desaparece y ninguna prensa tendrá valor residual. La tasa de actualización es del 10 %. Se pide decidir si conviene comprar la nueva.

**Datos.** Producción anual: $6\cdot500+6\cdot350=5.100$ libros. Ahorro unitario: $3{,}5-2{,}5=1$ euro. Inversión incremental: $30.000-650=29.350$. $r=10\%$, $n=10$.

**Planteamiento.** El ahorro anual de costes es un flujo positivo constante. La inversión incremental es el precio de la nueva menos el valor residual de la antigua. Se calcula el VAN incremental.

**Cálculos.**

$$\text{Ahorro anual}=5.100\cdot1=5.100\ \text{euros}.$$

$$VAN=-29.350+5.100\cdot\frac{1-(1{,}10)^{-10}}{0{,}10}=-29.350+5.100\cdot6{,}1446=1.987{,}29\ \text{euros}.$$

**Resultado.** $VAN=+1.987{,}29$ euros: conviene comprar la prensa nueva.

**Interpretación.** El ahorro de un euro por libro, multiplicado por 5.100 libros durante 10 años, supera el desembolso adicional. La decisión se toma sobre flujos incrementales: el precio de venta es el mismo en ambas alternativas y no entra en el cálculo.

## Problema 9. Coste anual equivalente de dos máquinas

**Origen.** Adaptado de la relación oficial y del banco de test T3.

**Enunciado.** Una empresa debe elegir entre dos máquinas mutuamente excluyentes que realizan la misma función. La máquina A cuesta 10.000 euros, tiene unos costes anuales de 2.000 euros y dura 3 años. La máquina B cuesta 15.000 euros, tiene unos costes anuales de 1.500 euros y dura 5 años. El coste de capital es del 10 %. Se pide elegir la mejor alternativa mediante el coste anual equivalente.

**Datos.** A: $I=10.000$, coste anual $=2.000$, $n=3$. B: $I=15.000$, coste anual $=1.500$, $n=5$. $r=10\%$.

**Planteamiento.** Se calcula el VAN de cada máquina con sus costes y se reparte en una anualidad constante de su vida. El CAE es el coste anual uniforme equivalente.

**Cálculos.**

$$VAN_A=-10.000-2.000\cdot\frac{1-(1{,}10)^{-3}}{0{,}10}=-10.000-4.973{,}70=-14.973{,}70.$$

$$CAE_A=\frac{14.973{,}70}{2{,}4869}=6.021{,}15.$$

$$VAN_B=-15.000-1.500\cdot\frac{1-(1{,}10)^{-5}}{0{,}10}=-15.000-5.686{,}18=-20.686{,}18.$$

$$CAE_B=\frac{20.686{,}18}{3{,}7908}=5.456{,}96.$$

**Resultado.** $CAE_A=6.021{,}15$ y $CAE_B=5.456{,}96$: conviene la máquina B.

**Interpretación.** El VAN directo no sirve para comparar vidas distintas porque A se renovaría más veces. El CAE expresa el coste en euros anuales y permite comparar. B tiene mayor desembolso inicial pero su menor coste anual y su mayor duración compensan.

# Tema 4. Flujos de caja, fondo de maniobra y valor residual

## Problema 10. Reducción del plazo de cobro y efecto sobre la tesorería

**Origen.** Examen de Dirección Financiera, julio de 2020, cuestión 3.

**Enunciado.** Una empresa reduce el plazo de cobro a clientes de 75 días en 20X0 a 60 días en 20X1. Las ventas son 90.000 euros anuales en ambos ejercicios, repartidas uniformemente, y el año tiene 360 días. Se pide cuantificar el efecto sobre el fondo de maniobra y sobre el flujo de tesorería de 20X1.

**Datos.** Ventas $=90.000$; plazo inicial $=75$ días; plazo final $=60$ días; año $=360$ días.

**Planteamiento.** El saldo de clientes es ventas por plazo dividido entre días del año. La variación de fondo de maniobra es la diferencia de saldos. Una reducción de clientes libera tesorería.

**Cálculos.**

$$Clientes_{20X0}=\frac{90.000\cdot75}{360}=18.750.$$

$$Clientes_{20X1}=\frac{90.000\cdot60}{360}=15.000.$$

$$\Delta FM=15.000-18.750=-3.750.$$

$$\Delta\text{Tesorería}=-\Delta FM=+3.750\ \text{euros}.$$

**Resultado.** El fondo de maniobra se reduce en 3.750 euros y el flujo de caja aumenta en 3.750 euros.

**Interpretación.** Cobrar antes reduce el dinero inmovilizado en clientes. Es una fuente de tesorería, no un ingreso: la empresa no gana 3.750 euros, sino que adelanta el cobro de ventas que ya tenía.

## Problema 11. Flujos netos de caja, valor residual y VAN de un proyecto

**Origen.** Adaptado del examen ordinario 2023-2024, problema 1.

**Enunciado.** Una empresa evalúa un proyecto de 4 años. La máquina cuesta 100.000 euros, se amortiza linealmente en 5 años con un valor residual contable de 10.000 euros y se vende al final del año 4 por 25.000 euros. Las ventas son 80.000 euros anuales y los costes operativos, sin incluir amortización, 35.000 euros anuales. Se necesita un fondo de maniobra inicial de 10.000 euros, que se recupera íntegramente al final. El impuesto sobre sociedades es del 25 % y el coste de capital del 10 %. Se pide calcular el FNC de cada año, el valor residual neto y el VAN.

**Datos.** $I_0=100.000$; amortización $=(100.000-10.000)/5=18.000$; ventas $=80.000$; costes $=35.000$; $FM=10.000$; venta $=25.000$; $t_c=25\%$; $r=10\%$; $n=4$.

**Planteamiento.** El FNC operativo se calcula como beneficio antes de intereses e impuestos después de impuestos más amortización. El valor residual neto es el precio de venta menos el impuesto sobre la plusvalía o más el ahorro fiscal sobre la pérdida. El fondo de maniobra se recupera al final.

**Cálculos.**

$$BAIT=80.000-35.000-18.000=27.000.$$

$$FNC=BAIT(1-t_c)+Amort=27.000\cdot0{,}75+18.000=38.250\ \text{euros}.$$

Valor contable al final del año 4: $100.000-4\cdot18.000=28.000$. Venta por 25.000, pérdida de 3.000 y ahorro fiscal de $3.000\cdot0{,}25=750$:

$$VR_{neto}=25.000+750=25.750.$$

$$VAN=-100.000-10.000+38.250\cdot\frac{1-(1{,}10)^{-4}}{0{,}10}+\frac{25.750+10.000}{(1{,}10)^4}.$$

$$VAN=-110.000+38.250\cdot3{,}1699+\frac{35.750}{1{,}4641}=-110.000+121.247{,}35+24.417{,}73=35.665{,}08.$$

**Resultado.** $FNC=38.250$ euros anuales, $VR_{neto}=25.750$ euros y $VAN=35.665{,}08$ euros.

**Interpretación.** El proyecto crea valor. La amortización no es una salida de caja, pero reduce impuestos; por eso se suma al beneficio después de impuestos. La venta por debajo del valor contable genera un ahorro fiscal que aumenta el valor residual. El fondo de maniobra se recupera al final y se suma al último flujo.

## Problema 12. Coste de oportunidad de un terreno propio

**Origen.** Examen de enero de 2022, cuestión 4, y banco de test T4.

**Enunciado.** Una empresa es propietaria de un terreno y de unos edificios que piensa usar para una nueva planta. El valor de mercado del terreno y los edificios es 50.000 euros y su valor contable neto es 20.000 euros. Para construir la planta hay que demoler los edificios, con un coste de 5.000 euros. El impuesto sobre sociedades es del 25 %. Se pide calcular el coste de oportunidad que debe incorporarse a la inversión inicial y explicar qué elementos son irrelevantes.

**Datos.** Valor de mercado $=50.000$; valor contable $=20.000$; demolición $=5.000$; $t_c=25\%$.

**Planteamiento.** Usar el terreno impide venderlo. El coste de oportunidad es el valor de mercado después de impuestos, más el coste de demolición. Si se vendiera, la plusvalía sería $50.000-20.000=30.000$ y tributaría.

**Cálculos.**

$$Impuesto_{venta}=30.000\cdot0{,}25=7.500.$$

$$\text{Coste de oportunidad neto}=50.000-7.500=42.500.$$

$$\text{Inversión inicial incremental}=42.500+5.000=47.500.$$

**Resultado.** El coste de oportunidad del terreno es 42.500 euros y la inversión inicial debe incluir 47.500 euros entre terreno y demolición.

**Interpretación.** El valor contable no es relevante para decidir; lo que importa es el valor de mercado y el impuesto que se evitaría o se pagaría. Los costes ya incurridos, como una ruta de acceso construida el año anterior, son hundidos y no se incluyen.

# Tema 5. Carteras, CML, CAPM y beta

## Problema 13. Rentabilidad y beta de una cartera de tres acciones

**Origen.** Examen de Dirección Financiera, julio de 2020, cuestión 4.

**Enunciado.** Una cartera P está formada por las acciones A, B y C con los siguientes datos:

| Acción | Precio | Número de acciones | Rentabilidad esperada | Varianza | Beta |
| :---: | :---: | :---: | :---: | :---: | :---: |
| A | 20 | 1.000 | 10 % | 0,01 | 0,6 |
| B | 10 | 2.000 | 2 % | 0,04 | -0,2 |
| C | 40 | 1.500 | 18 % | 0,09 | 1,4 |

Se pide la rentabilidad esperada y la beta de la cartera.

**Datos.** Valores de mercado: A $=20\cdot1.000=20.000$; B $=10\cdot2.000=20.000$; C $=40\cdot1.500=60.000$. Total $=100.000$.

**Planteamiento.** Las ponderaciones se calculan con valores de mercado. La rentabilidad y la beta de la cartera son medias ponderadas de las de los títulos.

**Cálculos.**

$$w_A=0{,}2;\quad w_B=0{,}2;\quad w_C=0{,}6.$$

$$E(R_P)=0{,}2\cdot10\%+0{,}2\cdot2\%+0{,}6\cdot18\%=13{,}2\%.$$

$$\beta_P=0{,}2\cdot0{,}6+0{,}2(-0{,}2)+0{,}6\cdot1{,}4=0{,}92.$$

**Resultado.** $E(R_P)=13{,}2\%$ y $\beta_P=0{,}92$.

**Interpretación.** La cartera es ligeramente defensiva ($\beta<1$), aunque la acción C, con beta 1,4, domina por su peso del 60 %. La beta negativa de B diversifica y reduce el riesgo sistemático de la cartera.

## Problema 14. Cartera de mínima varianza con dos títulos

**Origen.** Relación oficial de problemas y banco de test T5.

**Enunciado.** El título A tiene una rentabilidad esperada del 10 % y una desviación típica del 15 %. El título B tiene una rentabilidad esperada del 18 % y una desviación típica del 25 %. La correlación entre ambos es 0,3. Se pide la cartera de mínima varianza, su rentabilidad esperada y su desviación típica.

**Datos.** $E_A=10\%$, $\sigma_A=15\%$, $E_B=18\%$, $\sigma_B=25\%$, $\rho=0{,}3$.

**Planteamiento.** Se usa la fórmula de la proporción de mínima varianza y después se calculan la media y la desviación típica de la cartera.

**Cálculos.**

$$Cov_{AB}=0{,}3\cdot0{,}15\cdot0{,}25=0{,}01125.$$

$$x_A^{min}=\frac{\sigma_B^2-Cov_{AB}}{\sigma_A^2+\sigma_B^2-2Cov_{AB}}=\frac{0{,}0625-0{,}01125}{0{,}0225+0{,}0625-0{,}0225}=0{,}82.$$

$$x_B=0{,}18.$$

$$E(R_P)=0{,}82\cdot10\%+0{,}18\cdot18\%=11{,}44\%.$$

$$\sigma_P=\sqrt{0{,}82^2\cdot0{,}0225+0{,}18^2\cdot0{,}0625+2\cdot0{,}82\cdot0{,}18\cdot0{,}01125}=14{,}31\%.$$

**Resultado.** $x_A=82\%$, $x_B=18\%$, $E(R_P)=11{,}44\%$ y $\sigma_P=14{,}31\%$.

**Interpretación.** La cartera de mínima varianza concentra el 82 % en el título menos arriesgado. Su riesgo es inferior al de A (15 %) gracias a la correlación positiva pero no perfecta. Renunciar a rentabilidad (11,44 % frente al 18 % de B) es el precio de minimizar el riesgo.

## Problema 15. Cartera mixta con endeudamiento en la CML

**Origen.** Examen ordinario 2023-2024, problema 2, y banco de test T5.

**Enunciado.** La cartera de mercado tiene una rentabilidad esperada del 15 % y una desviación típica del 4 %. La tasa libre de riesgo es del 5 %. Un inversor quiere obtener una rentabilidad esperada del 20 %. Se pide la composición de la cartera mixta, la cantidad invertida en el mercado, la prestada o solicitada y el riesgo asumido.

**Datos.** $E(R_M)=15\%$, $\sigma_M=4\%$, $r_f=5\%$, objetivo $E(R_P)=20\%$.

**Planteamiento.** En la CML, $E(R_P)=r_f+x_M[E(R_M)-r_f]$ y $\sigma_P=x_M\sigma_M$. Si $x_M>1$, el inversor se endeuda para invertir más que su riqueza.

**Cálculos.**

$$20\%=5\%+x_M(15\%-5\%)\quad\Longrightarrow\quad x_M=1{,}5.$$

$$x_f=1-1{,}5=-0{,}5.$$

$$\sigma_P=1{,}5\cdot4\%=6\%.$$

**Resultado.** Invierte el 150 % de su riqueza en la cartera de mercado y pide prestado el 50 % al tipo libre de riesgo. Su riesgo es del 6 %.

**Interpretación.** El inversor asume más riesgo que el mercado para alcanzar el 20 %. La cartera mixta se sitúa en la CML a la derecha de la cartera de mercado. Si no pudiera endeudarse al tipo libre de riesgo, no podría alcanzar esa combinación.

# Tema 6. Presupuesto de capital con riesgo y CMPC

## Problema 16. CMPC tras cambiar la estructura de capital

**Origen.** Examen ordinario 2023-2024, cuestión 1.

**Enunciado.** La empresa Lauson se financia solo con recursos propios y la rentabilidad exigida por los accionistas es del 14 %. El director financiero quiere pasar a una estructura con un 45 % de deuda al 9,5 % y un 55 % de recursos propios. El impuesto sobre sociedades es del 25 %. Se pide la rentabilidad exigida al capital propio tras el cambio y el CMPC después de impuestos.

**Datos.** $r_A=14\%$ (empresa sin deuda), $D/V=45\%$, $E/V=55\%$, $r_D=9{,}5\%$, $t_c=25\%$.

**Planteamiento.** Sin impuestos en la proposición II, $r_E=r_A+(D/E)(r_A-r_D)$. Después se calcula el CMPC con el escudo fiscal de la deuda.

**Cálculos.**

$$D/E=\frac{0{,}45}{0{,}55}=0{,}8182.$$

$$r_E=14\%+0{,}8182(14\%-9{,}5\%)=17{,}68\%.$$

$$CMPC=0{,}45\cdot9{,}5\%\cdot(1-0{,}25)+0{,}55\cdot17{,}68\%=3{,}21\%+9{,}72\%=12{,}93\%.$$

**Resultado.** $r_E=17{,}68\%$ y $CMPC=12{,}93\%$.

**Interpretación.** Al endeudarse, los accionistas soportan más riesgo financiero y exigen un 17,68 %. Aun así, el CMPC baja del 14 % al 12,93 % porque la deuda es más barata y sus intereses desgravan. El límite es que la deuda no genere costes de insolvencia que anulen la ventaja.

## Problema 17. CMPC con deuda y acciones preferentes

**Origen.** Examen de enero de 2022, cuestión 5.

**Enunciado.** Blue Corp presenta la siguiente estructura a valores contables: deuda 4.095.000 euros, acciones preferentes 2.002.000 euros y acciones ordinarias 3.003.000 euros. Los costes son $r_D=3\%$, $r_P=8\%$ y $r_E=12\%$. El impuesto sobre sociedades es del 35 %. Se pide el CMPC después de impuestos.

**Datos.** $D=4.095.000$, $P=2.002.000$, $E=3.003.000$, $V=9.100.000$; $r_D=3\%$, $r_P=8\%$, $r_E=12\%$, $t_c=35\%$.

**Planteamiento.** El CMPC pondera las tres fuentes por su valor. Solo la deuda tiene escudo fiscal.

**Cálculos.**

$$CMPC=0{,}03(1-0{,}35)\frac{4.095.000}{9.100.000}+0{,}08\frac{2.002.000}{9.100.000}+0{,}12\frac{3.003.000}{9.100.000}.$$

$$CMPC=0{,}0195\cdot0{,}45+0{,}08\cdot0{,}22+0{,}12\cdot0{,}33=0{,}00878+0{,}01760+0{,}03960=0{,}06598.$$

**Resultado.** $CMPC\approx6{,}60\%$.

**Interpretación.** Las acciones ordinarias son la fuente más cara y, con un peso del 33 %, explican la mayor parte del coste. Las preferentes cuestan un 8 % y no desgravan, mientras que la deuda solo cuesta un 1,95 % después de impuestos.

## Problema 18. Rentabilidad exigida a un proyecto con beta distinta

**Origen.** Examen de Dirección Financiera, julio de 2020, cuestión 6.

**Enunciado.** Las acciones de Martian S.A. tienen una beta de 1,5 y una rentabilidad esperada del 15 %. La empresa se plantea un proyecto con beta 2. La tasa libre de riesgo es del 6 % y las acciones están en equilibrio. Se pide la rentabilidad mínima que debe ofrecer el proyecto para aceptarlo.

**Datos.** $\beta_E=1{,}5$, $E(R_E)=15\%$, $r_f=6\%$, $\beta_{proyecto}=2$.

**Planteamiento.** Primero se obtiene la prima de riesgo del mercado a partir de la SML de la acción. Después se aplica la SML al proyecto.

**Cálculos.**

$$15\%=6\%+\beta_E\,PRM=6\%+1{,}5\,PRM\quad\Longrightarrow\quad PRM=6\%.$$

$$E(R_M)=r_f+PRM=12\%.$$

$$r_{proyecto}=6\%+2\cdot6\%=18\%.$$

**Resultado.** El proyecto debe ofrecer al menos un 18 % de rentabilidad esperada.

**Interpretación.** No sirve comparar con el 15 % de la empresa: el proyecto tiene más riesgo sistemático. Usar el coste de capital de la empresa rechazaría proyectos rentables o aceptaría proyectos demasiado arriesgados. La tasa correcta es la que corresponde a la beta del proyecto.

# Tema 7. Modigliani-Miller, escudo fiscal y arbitraje

## Problema 19. Arbitraje casero entre una empresa endeudada y otra sin deuda

**Origen.** Relación oficial de problemas y banco de test T7.

**Enunciado.** Dos empresas, U y L, generan un EBIT perpetuo de 1.000 euros y tienen el mismo riesgo económico. U no tiene deuda. L tiene una deuda perpetua de 4.000 euros al 6 %. El coste de oportunidad del capital sin apalancamiento es del 10 % y no hay impuestos. Se pide el valor de U, el valor de L, la rentabilidad exigida al capital propio de L y comprobar que un inversor puede replicar por su cuenta el apalancamiento de L.

**Datos.** $EBIT=1.000$, $r_A=10\%$, $D_L=4.000$, $r_D=6\%$.

**Planteamiento.** En MM sin impuestos, $V_U=EBIT/r_A$ y $V_L=V_U$. El valor del capital propio de L es $E_L=V_L-D_L$. La proposición II da $r_E$.

**Cálculos.**

$$V_U=\frac{1.000}{0{,}10}=10.000.$$

$$V_L=V_U=10.000.$$

$$E_L=10.000-4.000=6.000.$$

$$r_E=10\%+\frac{4.000}{6.000}(10\%-6\%)=12{,}67\%.$$

Comprobación del CMPC de L: $0{,}4\cdot6\%+0{,}6\cdot12{,}67\%=10\%$.

**Arbitraje casero.** Un inversor que posea el 10 % de L tiene 600 euros invertidos y recibe $0{,}10\cdot(1.000-240)=76$ euros. Si vende esa participación y compra el 10 % de U por 1.000 euros, financiando 400 con deuda al 6 %, su inversión neta es 600 euros y su rentabilidad es $0{,}10\cdot1.000-0{,}06\cdot400=100-24=76$ euros. Obtiene lo mismo con la misma inversión.

**Resultado.** $V_U=V_L=10.000$, $E_L=6.000$, $r_E=12{,}67\%$ y el inversor replica el apalancamiento sin coste.

**Interpretación.** Si L cotizara por encima de 10.000, el inversor vendería L y compraría U con deuda propia, lo que presionaría los precios hasta la igualdad. La estructura de capital no crea valor en mercados perfectos sin impuestos.

## Problema 20. Valor con impuestos y rentabilidad del capital propio

**Origen.** Banco de test T7 y libro, tema 9.

**Enunciado.** Una empresa sin deuda tiene un valor de 500 euros. Decide emitir 200 euros de deuda perpetua al 5 %. El impuesto sobre sociedades es del 25 % y el coste de oportunidad del capital es del 8 %. Se pide el valor de la empresa endeudada, el valor del capital propio, la rentabilidad exigida a los accionistas y el valor actual del escudo fiscal.

**Datos.** $V_U=500$, $D=200$, $t_c=25\%$, $r_D=5\%$, $r_A=8\%$.

**Planteamiento.** Con impuestos, $V_L=V_U+t_cD$. El escudo fiscal perpetuo vale $t_cD$ porque los intereses son $r_DD$ y se descuentan a $r_D$. La proposición II con impuestos permite obtener $r_E$.

**Cálculos.**

$$V_L=500+0{,}25\cdot200=550.$$

$$E_L=V_L-D=550-200=350.$$

$$VA(\text{escudo fiscal})=t_cD=50.$$

$$r_E=r_A+\frac{D}{E}(r_A-r_D)=8\%+\frac{200}{350}(8\%-5\%)=9{,}71\%.$$

**Resultado.** $V_L=550$, $E_L=350$, $VA(\text{escudo})=50$ y $r_E=9{,}71\%$.

**Interpretación.** La deuda añade 50 euros de valor por el ahorro fiscal, pero también eleva la rentabilidad exigida a los accionistas del 8 % al 9,71 %. El valor total aumenta porque el escudo fiscal es un activo real para la empresa, siempre que no aparezcan costes de insolvencia.

# Tema 8. CMPC después de impuestos, VAA y opciones reales

## Problema 21. Método de los tres pasos al cambiar el endeudamiento

**Origen.** Relación oficial de problemas y banco de test T8.

**Enunciado.** Una empresa tiene un ratio $D/V$ del 30 %, un coste de la deuda del 6 % y un coste del capital propio del 12 %. El impuesto sobre sociedades es del 25 %. Quiere aumentar el endeudamiento hasta un $D/V$ del 50 %, manteniendo el mismo riesgo económico, y el coste de la deuda pasará al 6,5 %. Se pide el coste de los activos, el nuevo coste del capital propio y el nuevo CMPC.

**Datos.** $D/V=30\%$, $E/V=70\%$, $r_D=6\%$, $r_E=12\%$, $t_c=25\%$, $D'/V'=50\%$, $r_D'=6{,}5\%$.

**Planteamiento.** Se desapalanca para obtener $r_A$, se reapalanca con el nuevo ratio y se recalcula el CMPC.

**Cálculos.**

$$r_A=\frac{D}{V}r_D+\frac{E}{V}r_E=0{,}30\cdot6\%+0{,}70\cdot12\%=10{,}2\%.$$

$$r_E'=r_A+\frac{D'}{E'}(r_A-r_D')=10{,}2\%+1\cdot(10{,}2\%-6{,}5\%)=13{,}9\%.$$

$$CMPC'=0{,}50\cdot6{,}5\%\cdot(1-0{,}25)+0{,}50\cdot13{,}9\%=2{,}44\%+6{,}95\%=9{,}39\%.$$

**Resultado.** $r_A=10{,}2\%$, $r_E'=13{,}9\%$ y $CMPC'=9{,}39\%$.

**Interpretación.** Al aumentar la deuda, el CMPC baja del 10,2 % inicial al 9,39 % por el mayor peso de la deuda barata y su escudo fiscal, aunque los accionistas exigen más. El método es válido si el riesgo económico no cambia y la deuda se reequilibra para mantener el ratio.

## Problema 22. VAA con deuda fija y con deuda reequilibrada

**Origen.** Banco de test T8 y examen ordinario 2024-2025.

**Enunciado.** Un proyecto tiene un VAN de caso base de 100 euros, calculado descontando sus flujos operativos al coste de los activos. Se financia con una deuda perpetua de 200 euros al 5 %. El impuesto sobre sociedades es del 25 % y el coste de los activos es del 10 %. Se pide el VAA bajo deuda fija y bajo deuda reequilibrada.

**Datos.** $VAN_{base}=100$, $D=200$, $r_D=5\%$, $t_c=25\%$, $r_A=10\%$.

**Planteamiento.** El escudo fiscal anual es $t_c\cdot r_DD=0{,}25\cdot0{,}05\cdot200=2{,}5$. Bajo deuda fija se descuenta a $r_D$; bajo deuda reequilibrada, a $r_A$.

**Cálculos.**

$$AF=0{,}25\cdot0{,}05\cdot200=2{,}5.$$

$$VA(AF)_{fija}=\frac{2{,}5}{0{,}05}=50.$$

$$VAA_{fija}=100+50=150.$$

$$VA(AF)_{reequilibrada}=\frac{2{,}5}{0{,}10}=25.$$

$$VAA_{reequilibrada}=100+25=125.$$

**Resultado.** $VAA_{fija}=150$ euros y $VAA_{reequilibrada}=125$ euros.

**Interpretación.** Bajo deuda fija, el escudo fiscal es más seguro y vale más. Bajo deuda reequilibrada, el escudo fluctúa con el valor del proyecto y se descuenta a una tasa mayor. El VAA reequilibrado coincide con descontar los flujos al CMPC después de impuestos.

## Problema 23. Valoración de una opción real de crecimiento

**Origen.** Libro, tema 10, y banco de test T8.

**Enunciado.** Un proyecto tiene hoy un valor de 100 euros. Dentro de un año valdrá 150 si el mercado sube o 80 si baja. La empresa puede ampliar entonces invirtiendo 110 euros. La tasa libre de riesgo es del 5 %. Se pide el valor de la opción de crecimiento mediante un árbol binomial de un periodo.

**Datos.** $S_0=100$, $S_u=150$, $S_d=80$, $K=110$, $r_f=5\%$.

**Planteamiento.** La opción es una call sobre el valor del proyecto con precio de ejercicio 110. Se calcula la probabilidad neutral al riesgo y se descuentan los pagos esperados al tipo libre de riesgo.

**Cálculos.**

$$p=\frac{S_0(1+r_f)-S_d}{S_u-S_d}=\frac{100\cdot1{,}05-80}{150-80}=\frac{25}{70}=0{,}3571.$$

$$C_u=\max(150-110;0)=40,\qquad C_d=\max(80-110;0)=0.$$

$$C_0=\frac{p\,C_u+(1-p)C_d}{1+r_f}=\frac{0{,}3571\cdot40}{1{,}05}=13{,}61.$$

**Resultado.** La opción de crecimiento vale 13,61 euros.

**Interpretación.** La flexibilidad de ampliar solo si el proyecto va bien tiene un valor positivo. El VAN ampliado sería el VAN estático más 13,61 euros. Se descuenta a $r_f$ porque la opción se replica con el activo subyacente y un préstamo, no porque el proyecto sea seguro.
