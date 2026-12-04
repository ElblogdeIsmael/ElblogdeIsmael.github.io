# Tema 8. Interrelación de las decisiones de inversión y financiación

En el tema 4 calculamos flujos de caja sin mezclar la financiación, usando un coste de oportunidad dado. Cuando la financiación genera ahorros fiscales (porque los intereses son deducibles) o conlleva gastos de emisión o subvenciones, el valor de un proyecto depende tanto de sus flujos operativos como de cómo se financie. Las diapositivas oficiales de la UGR articulan dos métodos para incorporar esos efectos: **ajustar la tasa de descuento ($CMPC^*$)** y **ajustar el valor actual ($VAA$)**, y cierran con la valoración de la flexibilidad directiva mediante **opciones reales**.

## 8.1. El coste medio ponderado del capital después de impuestos ($CMPC^*$)

El beneficio fiscal derivado de la deducibilidad de los intereses reduce el coste efectivo de la deuda en la proporción $(1 - t_c)$. Ponderando cada fuente financiera según su peso **a valores de mercado** sobre el valor total $V = D + E$:

$$CMPC^* = K_{mpc,di} = r_D(1 - t_c)\frac{D}{V} + r_E\frac{E}{V}$$

Si existen más fuentes a largo plazo, como **acciones preferentes** ($P$) con coste $r_P$ (cuyos dividendos no son deducibles en el Impuesto sobre Sociedades), se añaden directamente con su peso de mercado ($V = D + P + E$):

$$CMPC^* = r_D(1 - t_c)\frac{D}{V} + r_P\frac{P}{V} + r_E\frac{E}{V}$$

### Reglas prácticas sobre el pasivo a corto plazo

Las diapositivas del tema 8 fijan dos criterios contables importantes al construir el balance a valores de mercado para el $CMPC^*$:

1. **Deuda financiera a corto plazo:** se excluye del cálculo cuando responde a una financiación meramente **temporal** o estacional (si fuese permanente o renovable de forma continua, sí se incluiría).
2. **Otros pasivos circulantes operativos (proveedores):** no se incluyen en el lado derecho como fuente financiera con coste explícito; se restan del activo circulante en el lado izquierdo formando parte del **Fondo de Maniobra**. La suma de los recursos permanentes a largo plazo se denomina **capitalización total**.

### Hipótesis del $CMPC^*$ y método de los tres pasos

Descontar los flujos operativos después de impuestos (calculados como si la empresa se financiase al 100 % con fondos propios) al $CMPC^*$ de la empresa solo es correcto bajo **dos hipótesis**:

- **Mismo riesgo económico:** el proyecto tiene el mismo riesgo operativo que los activos actuales de la empresa.
- **Mismo riesgo financiero (deuda reequilibrada):** el proyecto soporta exactamente el mismo ratio de endeudamiento $D/V$ que la empresa, y ese ratio se mantiene constante durante toda su vida.

Cuando el proyecto conserva el **mismo riesgo económico** que la empresa pero se financia con un **nuevo ratio de endeudamiento** $D'/V' \neq D/V$, no puede usarse el $CMPC^*$ antiguo ni basta con cambiar solo los pesos en la fórmula, porque al cambiar el endeudamiento también cambia $r_E$ (Proposición II de MM). Se aplica el **procedimiento de los tres pasos** de las diapositivas:

1. **Paso 1 (Desapalancar):** hallar el coste de oportunidad económico $r_A$ con la estructura actual de la empresa:
$$r_A = r_D\frac{D}{V} + r_E\frac{E}{V}$$

2. **Paso 2 (Apalancar al nuevo ratio):** aplicar MM-II **según la convención Miles-Ezzell (la usada en la UGR): sin $t_c$ en la fórmula de $r_E$** (difiere de MM con impuestos del Tema 7, donde $r_E = r_A + \frac{D}{E}(1-t_c)(r_A - r_D)$) para obtener el nuevo coste de los fondos propios $r'_E$:
$$r'_E = r_A + \frac{D'}{E'}(r_A - r_D)$$

3. **Paso 3 (Recalcular $CMPC^*$):** ponderar con las nuevas proporciones y el nuevo $r'_E$:
$$CMPC^{*\prime} = r_D(1 - t_c)\frac{D'}{V'} + r'_E\frac{E'}{V'}$$

#### Ejemplo: Corporación Sangría (diapositivas oficiales del Tema 8)

Corporación Sangría tributa al $t_c = 35\,\text{\%}$, tiene $r_E = 14{,}6\,\text{\%}$ y $r_D = 8\,\text{\%}$. Su balance a valores contables suma 100 M\$ (50 M\$ deuda, 50 M\$ capital), mientras que a valores de mercado suma $V = 125$ M\$ ($D = 50$ M\$, $E = 75$ M\$).

1. **Cálculo inicial (usando siempre valores de mercado):** $D/V = 50/125 = 0{,}40$ y $E/V = 75/125 = 0{,}60$.
$$CMPC^* = 0{,}08(1 - 0{,}35)(0{,}40) + 0{,}146(0{,}60) = 0{,}0208 + 0{,}0876 = \mathbf{10{,}84\,\text{\%}}$$
Si invierte $12{,}5$ M\$ en una prensa perpetua que genera $2{,}085$ M\$/año antes de impuestos ($2{,}085 \times 0{,}65 = 1{,}35525 \approx 1{,}355$ M\$ después de impuestos): $VAN = -12{,}5 + \frac{1{,}355}{0{,}1084} = 0$.

2. **Con acciones preferentes:** si el pasivo de 125 M\$ se compone de 50 M\$ deuda (8\,\text{\%}), 25 M\$ acciones preferentes (10 \%) y 50 M\$ capital ordinario (14,6\,\text{\%}):
$$CMPC^* = 0{,}08(0{,}65)\frac{50}{125} + 0{,}10\frac{25}{125} + 0{,}146\frac{50}{125} = 0{,}0208 + 0{,}0200 + 0{,}0584 = \mathbf{11{,}04\,\text{\%}}$$
*(Nota: la expresión oficial aplica $(1-t_c)$ solo a la deuda, nunca a las acciones preferentes.)*

3. **Cambio de ratio de endeudamiento (de $D/V = 40\,\text{\%}$ a $D'/V' = 20\,\text{\%}$, es decir $D'/E' = 0{,}20/0{,}80 = 0{,}25$):**
- *Paso 1:* $r_A = 0{,}08(0{,}40) + 0{,}146(0{,}60) = 0{,}032 + 0{,}0876 = 11{,}96\,\text{\%} \approx \mathbf{12{,}00\,\text{\%}}$.
- *Paso 2:* $r'_E = 12{,}00\,\text{\%} + 0{,}25(12{,}00\,\text{\%} - 8{,}00\,\text{\%}) = \mathbf{13{,}00\,\text{\%}}$.
- *Paso 3:* $CMPC^{*\prime} = 0{,}08(1 - 0{,}35)(0{,}20) + 0{,}13(0{,}80) = 0{,}0104 + 0{,}1040 = \mathbf{11{,}44\,\text{\%}}$ (en diapositiva, redondeando $r_A=0{,}12$ y $\frac{D}{V}r_D(1-t_c)$: $0{,}0104 + 0{,}104 = 11{,}44\,\text{\%}$; la diapositiva escribe $11{,}4\,\text{\%}$).

## 8.2. El criterio del Valor Actual Ajustado ($VAA$)

El método del **Valor Actual Ajustado ($VAA$)**, introducido por Stewart Myers (1974), descompone explícitamente el valor del proyecto en dos piezas separadas:

$$VAA = VAN_{\text{caso base}} + VA(\text{efectos derivados de la financiación})$$

- **$VAN_{\text{caso base}}$:** es el VAN que tendría el proyecto si se financiara al 100 % con fondos propios, es decir, descontando sus flujos operativos después de impuestos al coste económico $r_A$.
- **$VA(\text{efectos derivados de la financiación})$:** suma los impactos propios de la estructura financiera elegida:
  - $(+)$ Valor actual de los ahorros fiscales por los intereses de la deuda ($AF_t = t_c \cdot I_t$).
  - $(-)$ Costes de emisión o comisiones de apertura y estudio del préstamo, netos de impuestos si son fiscalmente deducibles: $-\text{Comisión} \times (1 - t_c)$.
  - $(-)$ Valor actual de los costes de insolvencia financiera provocados por el proyecto.
  - $(+)$ Valor actual de subvenciones financieras o préstamos a tipo bonificado.

### Hipótesis de deuda fija frente a deuda reequilibrada

La tasa a la que se descuentan los ahorros fiscales ($AF_t = t_c \cdot I_t$) marca la gran diferencia conceptual del Tema 8:

| Hipótesis de financiación | Comportamiento de la deuda | Riesgo de los ahorros fiscales | Tasa de descuento de $AF_t$ |
| :--- | :--- | :--- | :--- |
| **Deuda fija ($VAA_{DF}$)** | Plan de amortización preestablecido (en euros); $D/V$ varía en el tiempo | Bajo (similar al de la deuda) | **$r_D$** |
| **Deuda reequilibrada ($VAA_{DR}$)** | Se reajusta cada año para mantener constante la fracción $D/V$ | Alto (similar al de los activos del proyecto) | **$r_A$** |

Como $r_D < r_A$, los ahorros fiscales valen más bajo deuda fija que bajo deuda reequilibrada ($VAA_{DF} > VAA_{DR}$ para una misma senda inicial de deuda). Además, el VAN calculado mediante el $CMPC^*$ coincide teóricamente con el **$VAA_{DR}$** (deuda reequilibrada), porque ambos parten de la hipótesis de $D/V$ constante (Problema 58).

### Casos prácticos integradores de examen

\begin{ejercicio}[Ejercicio real de examen: 2.º Parcial práctica, diciembre 2024]
Una empresa presenta en balance contable Activo $= 100$ (Deuda $= 50$, FP $= 50$) y en balance de mercado Activo $= 150$ (Deuda $= 30$, FP $= 120$). Se sabe que $r_D = 9\,\text{\%}$, $r_E = 14\,\text{\%}$ y $t_c = 30\,\text{\%}$. La empresa acomete un proyecto a perpetuidad con la misma estructura de mercado: Activo $= 15$ \euro{} (Deuda $= 3$ \euro, FP $= 12$ \euro), cuyo $VAN$ calculado al $CMPC^*$ asciende a $1{,}854$ \euro. Se pide: (a) FNC operativo antes de impuestos constante a perpetuidad; (b) $VAN$ del proyecto sin efectos de financiación; (c) qué parte de la creación de valor es económica y qué parte financiera; (d) valor total de las acciones derivadas del proyecto; (e) comparación entre el valor de las acciones obtenido y el FP $= 12$ \euro{} del pasivo inicial del proyecto.
\end{ejercicio}

**Resolución.**

(a) Con los pesos de mercado ($D/V = 30/150 = 0{,}20$ y $E/V = 120/150 = 0{,}80$):
$$CMPC^* = 0{,}20 \times 9\,\text{\%} \times (1 - 0{,}30) + 0{,}80 \times 14\,\text{\%} = 1{,}26\,\text{\%} + 11{,}20\,\text{\%} = \mathbf{12{,}46\,\text{\%}}$$
Como el proyecto es perpetuo y $VAN = -15 + \frac{\text{FNC}_{di}}{0{,}1246} = 1{,}854$ \euro:
$$\text{FNC}_{di} = (15 + 1{,}854) \times 0{,}1246 = 16{,}854 \times 0{,}1246 = 2{,}1000\ \text{\euro/año}$$
Como en perpetuidad sin nueva inversión ni amortización restante $\text{FNC}_{di} = \text{FNC}_{ai}(1 - t_c)$:
$$\text{FNC}_{ai} = \frac{2{,}10}{1 - 0{,}30} = \mathbf{3{,}00\ \text{\euro/año}}$$

(b) Sin considerar efectos fiscales de la deuda, descontamos el $\text{FNC}_{di}$ al coste económico $r_A$:
$$r_A = 0{,}20 \times 9\,\text{\%} + 0{,}80 \times 14\,\text{\%} = 1{,}80\,\text{\%} + 11{,}20\,\text{\%} = \mathbf{13{,}00\,\text{\%}}$$
$$VAN_{\text{caso base}} = -15 + \frac{2{,}10}{0{,}13} = -15 + 16{,}1538 = \mathbf{1{,}1538\ \text{\euro}}$$

(c) Descomposición de la creación de valor total ($1{,}8540$ \euro):
 
- **Valor económico puro** (selección del activo): $VAN_{\text{caso base}} = \mathbf{1{,}1538\ \text{\euro}}$ ($62{,}23\,\text{\%}$ del valor creado).
- **Valor financiero** (escudo fiscal bajo deuda reequilibrada): $VAN_{\text{total}} - VAN_{\text{caso base}} = 1{,}8540 - 1{,}1538 = \mathbf{0{,}7002\ \text{\euro}}$ ($37{,}77\,\text{\%}$).
*(Comprobación: el enunciado da deuda del proyecto de 3 \euro, que es un 17,8 % de $V=16{,}854$. La comprobación siguiente **supone reequilibrio al 20 %** de deuda objetivo: $20\,\text{\%}$ de $16{,}854$ \euro $= 3{,}3708$ \euro, ahorro fiscal anual $3{,}3708 \times 0{,}09 \times 0{,}30 = 0{,}09101$ \euro{} descontado a $r_A = 13\,\text{\%}$ da $0{,}09101/0{,}13 = 0{,}7001$ \euro.)*

(d) y (e) El valor de mercado total generado por el proyecto es $V = 15 + 1{,}854 = 16{,}854$ \euro. Si la deuda comprometida en el proyecto vale $3$ \euro, el valor de mercado de los fondos propios atribuibles al proyecto es $E = 16{,}854 - 3 = \mathbf{13{,}854\ \text{\euro}}$, superior en $\mathbf{1{,}854\ \text{\euro}}$ al desembolso inicial de capital ($FP = 12$ \euro). La diferencia coincide con el **VAN del proyecto**, que es capturado íntegramente por los accionistas como propietarios residuales.

\begin{ejercicio}[Problemas 60 y 61 de la relación oficial: VAA con préstamo francés]
\textbf{Problema 60:} Una máquina cuesta 90.000 \euro{} más 2.000 \euro{} de FM inicial (que se recupera al 100\,\text{\%} en $t=5$). Ventas anuales de 30.000 \euro{} y gastos de explotación de 15.000 \euro. Amortización lineal en 5 años sin VR ($CAF = 18.000$ \euro). Préstamo del 30\,\text{\%} de la máquina (27.000 \euro) al 7\,\text{\%} en 5 años por sistema francés. $r_A = 12\,\text{\%}$, $t_c = 35\,\text{\%}$. Calcula: (a) $VAA_{DF}$; (b) cifra de ingresos anuales para que $VAA_{DF} = 0$.

\textbf{Problema 61:} Sustitución de máquina actual (comprada hace 5 años por 500.000 \euro, amortizada a 50.000 \euro/año durante 10 años, venta hoy por 325.000 \euro) por otra nueva que cuesta 750.000 \euro, se amortiza en 5 años con $VR_c = VR_5 = 25.000$ \euro{} y ahorra un 25\,\text{\%} de los costes operativos actuales (650.000 \euro/año, ventas constantes de 1.000.000 \euro). Sin cambios en FM. Se financia la cuantía neta no cubierta por la venta de la máquina vieja con un préstamo francés a 5 años al 6\,\text{\%} y comisión de tramitación del 1\,\text{\%} en efectivo. $t_c = 35\,\text{\%}$, $r_A = 12\,\text{\%}$. Calcula $\Delta VAA_{DF}$.
\end{ejercicio}

**Resolución.**

\textbf{Problema 60:}
(a) $C_0^{di} = 90.000 + 2.000 = 92.000$ \euro. Flujo anual: $Q^{di} = (30.000 - 15.000)(0{,}65) + 18.000(0{,}35) = 9.750 + 6.300 = 16.050$ \euro. En $t=5$ se suma la recuperación del FM ($+2.000$ \euro). Con $a_{\overline{5}|0{,}12} = 3{,}604776$:
$$\begin{aligned}
VAN_{\text{caso base}} &= -92.000 + 16.050 \times 3{,}604776 + \frac{2.000}{1{,}12^5} \\
&= -92.000 + 57.856{,}66 + 1.134{,}85 = -33.008{,}49\ \text{\euro}
\end{aligned}$$
Cuadro del préstamo francés de $27.000$ \euro{} al $7\,\text{\%}$ ($a_{\overline{5}|0{,}07} = 4{,}100197 \Rightarrow \text{cuota} = 6.585{,}05$ \euro):

\begin{center}
\scriptsize\setlength{\tabcolsep}{4pt}
\begin{tabular}{crrrrr}
\toprule
Año & Capital vivo & Interés (7\,\text{\%}) & Amortización & AF (35\,\text{\%}) & $VA(AF)$ al 7\,\text{\%} \\
\midrule
1 & 27.000,00 & 1.890,00 & 4.695,05 & 661,50 & 618,22 \\
2 & 22.304,95 & 1.561,35 & 5.023,70 & 546,47 & 477,31 \\
3 & 17.281,25 & 1.209,69 & 5.375,36 & 423,39 & 345,61 \\
4 & 11.905,89 & 833,41 & 5.751,64 & 291,69 & 222,53 \\
5 & 6.154,25 & 430,80 & 6.154,25 & 150,78 & 107,50 \\
\midrule
\textbf{Total} & — & — & \textbf{27.000,00} & — & \textbf{1.771,18} \\
\bottomrule
\end{tabular}
\end{center}

$$VAA_{DF} = -33.008{,}49 + 1.771{,}18 = \mathbf{-31.237{,}31\ \text{\euro}}$$

(b) Buscamos los ingresos anuales $V$ tales que $VAA_{DF} = 0$:
$$-92.000 + \left[(V - 15.000)\cdot 0{,}65 + 6.300\right] \cdot 3{,}604776 + 1.134{,}85 + 1.771{,}18 = 0$$
Despejando, $Q^{di} = \frac{89.093{,}97}{3{,}604776} = 24.715{,}54$ \euro, y de ahí $0{,}65(V - 15.000) = 18.415{,}54 \implies \mathbf{V = 43.331{,}59\ \text{\euro}}$. *(Nota: en la relación oficial figura "SOL: 432.331,67 €", que corresponde a una errata tipográfica de dígito sobre 43.331,59 €; con 432 mil euros el VAA superaría el millón de euros).*

\textbf{Problema 61 (Sustitución incremental):}

- Venta neta máquina vieja hoy ($VNC_0 = 500.000 - 5 \times 50.000 = 250.000$ \euro): $325.000 - (325.000 - 250.000)\times 0{,}35 = 298.750$ \euro.
- Desembolso neto incremental: $\Delta C_0^{di} = 750.000 - 298.750 = 451.250$ \euro.
- Ahorro anual de costes operativos: $\Delta Q^{ai} = 0{,}25 \times 650.000 = 162.500$ \euro.
- Amortización incremental: $CAF_{\text{nueva}} = (750.000 - 25.000)/5 = 145.000$ \euro; $\Delta CAF = 145.000 - 50.000 = 95.000$ \euro.
- Flujo incremental tras impuestos: $\Delta Q^{di} = 162.500(0{,}65) + 95.000(0{,}35) = 105.625 + 33.250 = 138.875$ \euro/año.
- Valor residual incremental en $t=5$: $VR_5^{di} = 25.000$ \euro{} (sin plusvalía al coincidir con $VNC_5$).
- $VAN_{\text{caso base}} = -451.250 + 138.875\,a_{\overline{5}|0{,}12} + \frac{25.000}{1{,}12^5} = -451.250 + 500.613{,}30 + 14.185{,}67 = 63.548{,}97$ \euro.
- Préstamo francés de $P = 451.250$ \euro{} al $6\,\text{\%}$ en 5 años (cuota $= 107.125{,}16$ \euro): sumando los ahorros fiscales descontados al $6\,\text{\%}$ se obtiene $VA(AF) = 25.779{,}27$ \euro.
- Comisión del $1\,\text{\%}$ ($4.512{,}50$ \euro) fiscalmente deducible en $t=0$: $-\,4.512{,}50(1 - 0{,}35) = -2.933{,}13$ \euro.
$$\Delta VAA_{DF} = 63.548{,}97 + 25.779{,}27 - 2.933{,}13 = \mathbf{86.395{,}12\ \text{\euro}} > 0 \quad (\text{conviene sustituir})$$

\begin{ejercicio}[Problema 64 de la relación oficial: Bodegas Granadinas S.A. (CAE + VAA)]
Bodegas Granadinas debe elegir entre la prensa \textbf{RM.3500} (3.500.000 \euro, costes 400.000 \euro/año, vida 10 años, $VR_c = 250.000$ \euro) y la \textbf{ATM.3000} (3.000.000 \euro, costes 450.000 \euro/año, vida 8 años, $VR_c = 250.000$ \euro), ambas con amortización lineal y descuento al $r_A$ de la empresa. La empresa mantiene $D/V = 30\,\text{\%}$, $E/V = 70\,\text{\%}$, rentabilidad por dividendos $5\,\text{\%}$, crecimiento $g = 6\,\text{\%}$, $r_D = 6\,\text{\%}$ y $t_c = 30\,\text{\%}$.

Una vez elegida la prensa, la explotación durará \textbf{7 años} con ventas de 1.500.000 \euro/año, pudiendo venderse en $t=7$ la RM.3500 por 1.100.000 \euro{} (o la ATM.3000 por 350.000 \euro). El FM inicial es 100.000 \euro{} y al cierre de los años 1 a 7 asciende al 5\,\text{\%} de las ventas, recuperándose en $t=7$. Se financia el 50\,\text{\%} de la máquina con un préstamo francés a 5 años al 6\,\text{\%} y comisión de apertura del 1\,\text{\%} sobre el nominal. Se pide: (a) seleccionar prensa por CAE; (b) $C_0^{di}$, FNC y $VR^{di}$; (c) $VAA_{DF}$.
\end{ejercicio}

**Resolución.**

\textbf{Cálculo previo del coste económico $r_A$:}
$$r_E = \frac{DIV_1}{P_0} + g = 5\,\text{\%} + 6\,\text{\%} = 11{,}00\,\text{\%}, \qquad r_A = 0{,}30(6\,\text{\%}) + 0{,}70(11\,\text{\%}) = \mathbf{9{,}50\,\text{\%}}$$

\textbf{(a) Elección de prensa mediante CAE después de impuestos (descontando a $r_A = 9{,}50\,\text{\%}$):}

- **Prensa RM.3500 ($n=10$):** $CAF = \frac{3.500.000 - 250.000}{10} = 325.000$ \euro/año; flujo anual de costes neto $= 400.000(0{,}70) - 325.000(0{,}30) = 182.500$ \euro/año; $a_{\overline{10}|0{,}095} = 6{,}278798$.
$$VA(\text{costes}) = 3.500.000 + 182.500 \times 6{,}278798 - \frac{250.000}{1{,}095^{10}} = 4.545.002{,}09\ \text{\euro}$$
$$\text{CAE}(\text{RM.3500}) = \frac{4.545.002{,}09}{6{,}278798} = \mathbf{723.864{,}99\ \text{\euro/año}}$$

- **Prensa ATM.3000 ($n=8$):** $CAF = \frac{3.000.000 - 250.000}{8} = 343.750$ \euro/año; flujo de costes neto $= 450.000(0{,}70) - 343.750(0{,}30) = 211.875$ \euro/año; $a_{\overline{8}|0{,}095} = 5{,}433436$.
$$VA(\text{costes}) = 3.000.000 + 211.875 \times 5{,}433436 - \frac{250.000}{1{,}095^8} = 4.030.253{,}31\ \text{\euro}$$
$$\text{CAE}(\text{ATM.3000}) = \frac{4.030.253{,}31}{5{,}433436} = \mathbf{741.750{,}42\ \text{\euro/año}}$$
Se selecciona la prensa **RM.3500** por presentar menor coste anual equivalente.

\textbf{(b) Inversión, flujos de caja y valor residual de la explotación a 7 años (RM.3500):}

- **Inversión inicial:** $C_0^{di} = 3.500.000 + 100.000\ (\text{FM}_0) = \mathbf{3.600.000\ \text{\euro}}$.
- **Flujo operativo anual constante:** $Q^{ai} = 1.500.000 - 400.000 = 1.100.000$ \euro; $Q^{di} = 1.100.000(0{,}70) + 325.000(0{,}30) = 770.000 + 97.500 = \mathbf{867.500\ \text{\euro}}$.
- **Fondo de maniobra:** $\text{FM}_0 = 100.000$, y para $t = 1\dots 7$ vale $0{,}05 \times 1.500.000 = 75.000$ \euro. Luego en $t=1$ hay $\Delta \text{FM}_1 = 75.000 - 100.000 = -25.000$ (libera $+25.000$ \euro{} de caja $\Rightarrow FNC_1 = \mathbf{892.500\ \text{\euro}}$) y en $t = 2\dots 6$ $\Delta \text{FM}_t = 0$ ($FNC_t = \mathbf{867.500\ \text{\euro}}$).
- **Valor residual en $t=7$:** $VNC_7 = 3.500.000 - 7 \times 325.000 = 1.225.000$ \euro. Como se vende por $1.100.000$ \euro{} (pérdida de $125.000$ \euro), genera ahorro fiscal:
$$VR_{7}^{di}(\text{AF}) = 1.100.000 - (1.100.000 - 1.225.000)\times 0{,}30 = \mathbf{1.137.500\ \text{\euro}}$$
Sumando la recuperación del FM ($75.000$ \euro), el flujo total en $t=7$ es $867.500 + 1.137.500 + 75.000 = \mathbf{2.080.000\ \text{\euro}}$.

\textbf{(c) Valor Actual Ajustado ($VAA_{DF}$):}

- $VAN_{\text{caso base}}$ al $r_A = 9{,}50\,\text{\%}$:
$$VAN_{\text{caso base}} = -3.600.000 + \frac{892.500}{1{,}095} + \sum_{t=2}^6 \frac{867.500}{1{,}095^t} + \frac{2.080.000}{1{,}095^7} = \mathbf{1.358.986{,}19\ \text{\euro}}$$

- Préstamo francés del 50\,\text{\%} de la máquina ($P = 0{,}5 \times 3.500.000 = 1.750.000$ \euro) a 5 años al $6\,\text{\%}$ ($a_{\overline{5}|0{,}06} = 4{,}212364 \Rightarrow \text{cuota} = 415.443{,}70$ \euro):

\begin{center}
\scriptsize\setlength{\tabcolsep}{4pt}
\begin{tabular}{crrrrr}
\toprule
Año & Capital vivo & Interés (6\,\text{\%}) & Amortización & AF (30\,\text{\%}) & $VA(AF)$ al 6\,\text{\%} \\
\midrule
1 & 1.750.000,00 & 105.000,00 & 310.443,70 & 31.500,00 & 29.716,98 \\
2 & 1.439.556,30 & 86.373,38 & 329.070,32 & 25.912,01 & 23.061,60 \\
3 & 1.110.485,98 & 66.629,16 & 348.814,54 & 19.988,75 & 16.782,94 \\
4 & 761.671,43 & 45.700,29 & 369.743,41 & 13.710,09 & 10.859,67 \\
5 & 391.928,02 & 23.515,68 & 391.928,02 & 7.054,70 & 5.271,69 \\
\midrule
\textbf{Total} & — & — & \textbf{1.750.000,00} & — & \textbf{85.692,88} \\
\bottomrule
\end{tabular}
\end{center}

- Comisión de apertura neta de impuestos ($1\,\text{\%}$ sobre $1.750.000 = 17.500$ \euro): $-17.500(1 - 0{,}30) = -12.250{,}00$ \euro.
$$VAA_{DF} = 1.358.986{,}19 + 85.692{,}88 - 12.250{,}00 = \mathbf{1.432.429{,}07\ \text{\euro}}$$

\begin{ejercicio}[Problema 65 de la relación oficial: GOWEX, S.A. (caso integrador completo)]
GOWEX inicia en 2015 un proyecto de 3 años (misma actividad) con un activo fijo de 20.500 \euro{} (amortización lineal en 5 años, $VR_c = 500$ \euro) y un curso de formación inicial de 1.200 \euro. Ventas año 1 de 15.000 \euro{} con crecimiento del 2\,\text{\%} anual acumulativo; costes operativos iguales al 60\,\text{\%} de las ventas. Dotación inicial $\text{FM}_0 = 400$ \euro, y en los balances previsionales de 2015, 2016 y 2017 figuran: Existencias (800, 1.000, 1.250), Clientes (400, 500, 750), Proveedores (700, 1.200, 1.000), además de partidas no operativas o financieras (Tesorería, Acciones c/p, Deuda bancos c/p temporal y Proveedores inmovilizado). Al final del año 3 el activo se vende por 10.000 \euro{} y el FM se recupera al 60\,\text{\%} de su valor contable. $t_c = 30\,\text{\%}$, $\beta_{\text{proy}} = 0{,}5$, $r_M = 10\,\text{\%}$, $r_f = 4\,\text{\%}$, reparto de dividendos 60\,\text{\%}. Se pide: (1) BAIT, BN y Dividendos; (2) $C_0^{di}$, FNC y $VR^{di}$; (3) $VAN_{\text{caso base}}$; (4) $VAA_{DF}$ si el 50\,\text{\%} del activo fijo se financia con préstamo americano al 5\,\text{\%} y comisión de 300 \euro.
\end{ejercicio}

**Resolución.**

\textbf{(1) Cuenta de resultados ($CAF = \frac{20.500 - 500}{5} = 4.000$ \euro/año):}

| Concepto (\euro) | 2015 (Año 1) | 2016 (Año 2) | 2017 (Año 3) |
| :--- | ---: | ---: | ---: |
| Ventas ($+2\,\text{\%}$ anual) | 15.000,00 | 15.300,00 | 15.606,00 |
| Costes operativos ($60\,\text{\%}$) | $-9.000{,}00$ | $-9.180{,}00$ | $-9.363{,}60$ |
| Amortización ($CAF$) | $-4.000{,}00$ | $-4.000{,}00$ | $-4.000{,}00$ |
| **BAIT** | **2.000,00** | **2.120,00** | **2.242,40** |
| Impuestos ($30\,\text{\%}$) | $-600{,}00$ | $-636{,}00$ | $-672{,}72$ |
| **Beneficio Neto (BN)** | **1.400,00** | **1.484,00** | **1.569,68** |
| **Dividendos ($60\,\text{\%}$)** | **840,00** | **890,40** | **941,81** |

\textbf{(2) Inversión inicial, Fondo de Maniobra operativo, FNC y Valor Residual:}

- **Inversión inicial:** el curso de formación de $1.200$ \euro{} es gasto fiscalmente deducible en $t=0$:
$$C_0^{di} = 20.500 + 1.200(1 - 0{,}30) + 400 = \mathbf{21.740{,}00\ \text{\euro}}$$

- **FM operativo ($\text{Existencias} + \text{Clientes} - \text{Proveedores}$):** siguiendo el criterio operativo estricto (excluyendo tesorería, acciones c/p, deuda financiera y proveedores de inmovilizado):
  - $\text{FM}_0 = 400$, $\text{FM}_1 = 800 + 400 - 700 = 500$ ($\Delta \text{FM}_1 = +100$).
  - $\text{FM}_2 = 1.000 + 500 - 1.200 = 300$ ($\Delta \text{FM}_2 = -200$).
  - $\text{FM}_3 = 1.250 + 750 - 1.000 = 1.000$ ($\Delta \text{FM}_3 = +700$).
- **Flujos operativos tras impuestos:** $Q_t^{di} = (V_t - C_t)(0{,}70) + 4.000(0{,}30)$:
  - Año 1: $Q_1^{di} = 4.200 + 1.200 = 5.400{,}00$; $FNC_1 = 5.400 - 100 = \mathbf{5.300{,}00\ \text{\euro}}$.
  - Año 2: $Q_2^{di} = 4.284 + 1.200 = 5.484{,}00$; $FNC_2 = 5.484 - (-200) = \mathbf{5.684{,}00\ \text{\euro}}$.
  - Año 3: $Q_3^{di} = 4.369{,}68 + 1.200 = 5.569{,}68$; $FNC_3 = 5.569{,}68 - 700 = \mathbf{4.869{,}68\ \text{\euro}}$.
- **Valor residual en $t=3$:**
  - Activo fijo ($VNC_3 = 20.500 - 3 \times 4.000 = 8.500$ \euro): $VR_3^{di}(\text{AF}) = 10.000 - (10.000 - 8.500)(0{,}30) = \mathbf{9.550{,}00\ \text{\euro}}$.
  - FM (recuperado al 60\,\text{\%} = 600 \euro; pérdida fiscal de 400 \euro): $VR_3^{di}(\text{FM}) = 600 + 400(0{,}30) = \mathbf{720{,}00\ \text{\euro}}$.
  - Valor residual total: $VR_3^{di} = 9.550 + 720 = \mathbf{10.270{,}00\ \text{\euro}}$ (flujo total año 3 $= 15.139{,}68$ \euro).

\textbf{(3) VAN caso base (CAPM):} $r_A = 4\,\text{\%} + 0{,}5(10\,\text{\%} - 4\,\text{\%}) = \mathbf{7{,}00\,\text{\%}}$.
$$VAN_{\text{caso base}} = -21.740 + \frac{5.300}{1{,}07} + \frac{5.684}{1{,}07^2} + \frac{15.139{,}68}{1{,}07^3} = \mathbf{536{,}39\ \text{\euro}}$$

\textbf{(4) Valor Actual Ajustado ($VAA_{DF}$):}

- Préstamo americano ($P = 0{,}5 \times 20.500 = 10.250$ \euro) al $5\,\text{\%}$ durante 3 años: intereses constantes de $512{,}50$ \euro/año $\Rightarrow$ ahorro fiscal anual $= 512{,}50 \times 0{,}30 = 153{,}75$ \euro/año.
$$VA(AF) = 153{,}75 \times a_{\overline{3}|0{,}05} = 153{,}75 \times 2{,}723248 = \mathbf{418{,}70\ \text{\euro}}$$

- Comisión neta de apertura: $-300(1 - 0{,}30) = -210{,}00$ \euro.
$$VAA_{DF} = 536{,}39 + 418{,}70 - 210{,}00 = \mathbf{745{,}08\ \text{\euro}}$$

## 8.3. Cuándo usar $CMPC^*$ y cuándo $VAA$, y descuento de flujos seguros

La elección entre ambos criterios depende de la política de deuda que siga la empresa sobre el proyecto:

- Usa **$CMPC^*$** (o el método de los 3 pasos si cambia $D/V$) cuando la empresa reequilibra su endeudamiento para mantener **constante el ratio $D/V$** a lo largo de la vida del proyecto y no hay grandes subvenciones ni costes de emisión irregulares.
- Usa **$VAA$** cuando existe un **calendario de deuda fija** (préstamo bancario francés, alemán o americano asociado al proyecto), cuando el endeudamiento cambia año a año, o cuando hay comisiones de apertura y préstamos subvencionados.

### Descuento de flujos nominales y seguros (apartado 8.4 del programa)
 
Un flujo de caja contractual y seguro (sin riesgo de incumplimiento, como el ahorro de alquiler por comprar un activo o el pago garantizado de un contrato estatal) genera un flujo después de impuestos equivalente al de una obligación segura. No tiene sentido descontarlo ni a $r_A$ ni al $CMPC^*$: **un flujo seguro después de impuestos se descuenta al tipo después de impuestos de la deuda sin riesgo, $r_f(1 - t_c)$**.

## 8.4. Las opciones reales
 
El análisis tradicional del VAN es estático: supone que la empresa decide en $t=0$ y permanece pasiva hasta el final. En la realidad, la dirección posee **flexibilidad estratégica** para ampliar, diferir o abandonar un proyecto cuando llega información nueva. Esa flexibilidad equivale a una opción financiera sobre activos reales, y eleva el valor del proyecto:
 
### Paridad put-call (opciones europeas sobre acciones sin dividendos)
 
$$C - P = S_0 - E e^{-r_f t}$$
 
donde $C$ es el precio de la call, $P$ el de la put, $S_0$ el precio del subyacente, $E$ el precio de ejercicio y $r_f$ el tipo libre de riesgo. Permite valorar una put si se conoce la call (o viceversa) y detectar oportunidades de arbitraje.

$$VAN_{\text{ampliado}} = VAN_{\text{estático}} + \text{Valor de la opción real}$$

Los cuatro tipos principales de opciones reales son:

- **Opción de expansión / crecimiento:** equivale a una opción de compra (*Call*), donde la inversión futura necesaria actúa como precio de ejercicio $E$.
- **Opción de abandono:** equivale a una opción de venta (*Put*), donde el valor de liquidación o venta residual actúa como precio de ejercicio $E$.
- **Opción de diferimiento (esperar antes de invertir):** equivale a una *Call* sobre el proyecto cuyo vencimiento es el plazo máximo antes de perder la licencia o ventaja.
- **Opción de flexibilidad productiva:** permite cambiar el *mix* de productos o insumos según precios relativos.

Para valorar una opción real **no sirve descontar al coste de capital $r_A$**, porque el riesgo de la opción cambia dinámicamente en el tiempo. Se aplican los modelos de valoración de opciones en entorno **neutral al riesgo** a la tasa libre de riesgo $r_f$: **Black-Scholes** (tiempo continuo) o el **árbol binomial** (tiempo discreto).

#### Ejemplo: Caso 1 de opciones reales: Blitzen Computers: opción de crecimiento (Black-Scholes)

En 1992, Blitzen estudia lanzar el microordenador *Mark I*. Su $VAN_{\text{estático}}$ al $20\,\text{\%}$ es negativo: $\mathbf{-46{,}45\ \text{M\$}}$. Sin embargo, ejecutar el *Mark I* otorga en 1995 ($t = 3$ años) el derecho a invertir $E = 900$ M\$ para lanzar el *Mark II*, cuyos flujos esperados tienen hoy (en 1992) un valor actual $S_0 = 463$ M\$ (800 M\$ en 1995 descontados al $20\,\text{\%}$), con volatilidad anual $\sigma = 35\,\text{\%}$ y tipo libre de riesgo $r_f = 10\,\text{\%}$.

Aplicando la fórmula de Black-Scholes para una *Call* europea ($C = S_0 N(d_1) - E e^{-r_f t} N(d_2)$):
$$\begin{aligned}
d_1 &= \frac{\ln(463/900) + (0{,}10 + \frac{0{,}35^2}{2})\cdot 3}{0{,}35\sqrt{3}} = \frac{-0{,}6647 + 0{,}4838}{0{,}6062} = -0{,}298 \\
d_2 &= -0{,}298 - 0{,}606 = -0{,}904
\end{aligned}$$
De las tablas normales (redondeadas a centésimas en las diapositivas): $N(-0{,}30) = 0{,}3821$ y $N(-0{,}90) = 0{,}1841$. Por tanto:
$$C = 463 \times 0{,}3821 - 900 e^{-0{,}10 \times 3} \times 0{,}1841 = 176{,}91 - 122{,}75 = \mathbf{54{,}17\ \text{M\$}}$$
$$VAN_{\text{ampliado}} = -46{,}45 + 54{,}17 = \mathbf{+7{,}72\ \text{M\$}} > 0 \quad (\text{se acepta el } Mark\ I)$$

#### Ejemplo: Caso 2 de opciones reales: Motor de aerolínea: opción put de abandono (árbol binomial)

Una aerolínea valora comprar un motor. Al final del año 1 ($t=1$), si la demanda es alta el negocio valdrá $738.000$ \$ (probabilidad real $q = 60\,\text{\%}$), y si es baja valdrá $415.000$ \$ ($1-q = 40\,\text{\%}$). Al coste de capital del proyecto $k = 10\,\text{\%}$, el valor actual sin opción de abandono es:
$$VA_{\text{sin opción}} = \frac{0{,}60(738.000) + 0{,}40(415.000)}{1{,}10} = \frac{608.800}{1{,}10} \approx \mathbf{553.000\ \text{\$}}$$
Sin embargo, si el negocio fracasa en $t=1$, la empresa puede vender el motor por $E = 500.000$ \$, lo que constituye una **opción Put de abandono** a 1 año ($r_f = 5\,\text{\%}$).

1. **Probabilidades neutrales al riesgo ($p$, $1-p$):** garantizan que el activo subyacente rinda $r_f = 5\,\text{\%}$:
$$\begin{aligned}
553.000 &= \frac{738.000\,p + 415.000(1-p)}{1{,}05} \\
p &= \frac{580.650 - 415.000}{738.000 - 415.000} = \frac{165.650}{323.000} \approx \mathbf{51\,\text{\%}}, \quad 1-p = \mathbf{49\,\text{\%}}
\end{aligned}$$

2. **Pagos de la Put en $t=1$:**
 
- En éxito: $P_u = \max(500.000 - 738.000,\ 0) = 0$ \$.
- En fracaso: $P_d = \max(500.000 - 415.000,\ 0) = 85.000$ \$.
3. **Valor de la opción Put y valor ampliado hoy ($t=0$):**
$$P_0 = \frac{0{,}51(0) + 0{,}49(85.000)}{1{,}05} = \frac{41.650}{1{,}05} \approx \mathbf{39.667\ \text{\$}}$$
$$VA_{\text{ampliado}} = \frac{0{,}51(738.000) + 0{,}49(500.000)}{1{,}05} = \frac{621.380}{1{,}05} \approx \mathbf{591.790\ \text{\$}} \;(\approx 553.000 + 39.667\text{; la pequeña diferencia viene de redondear } p \text{ a } 51\,\text{\%})$$

\begin{figure}[H]
\centering
\input{src/tex/arbol_opcion_abandono.tex}
\caption{Valoración por árbol binomial del proyecto con opción \emph{Put} de abandono (Caso 2 del Tema 8).}
\end{figure}

## Trampas de test del Tema 8

> **Trampa:** confundir **deuda fija** con **deuda reequilibrada** (Problemas 57 y 58). Con deuda fija se descuenta a $r_D$ (menor riesgo $\Rightarrow$ mayor $VA(AF)$). Con deuda reequilibrada ($D/V$ constante) se descuenta a $r_A$ (mayor riesgo $\Rightarrow$ menor $VA(AF)$), y solo este último caso coincide con el método del $CMPC^*$.

> **Trampa:** cambiar la estructura $D/V$ en el $CMPC^*$ dejando fijo $r_E$. Al cambiar $D/V$ cambia el riesgo financiero de las acciones; es obligatorio aplicar los **3 pasos** ($r_A \to r'_E \to CMPC^{*\prime}$).

> **Trampa:** incluir **Tesorería**, **Acciones en cartera c/p**, **Deuda bancaria c/p** o **Proveedores de inmovilizado** dentro del Fondo de Maniobra operativo en balances tipo GOWEX. El FM operativo solo suma $\text{Existencias} + \text{Clientes} - \text{Proveedores}$ de explotación.

> **Trampa:** identificar al revés las opciones reales. La opción de **abandono** es una **Put** (derecho a vender los activos a cambio del valor residual $E$); la opción de **ampliación o crecimiento** es una **Call** (derecho a invertir $E$).
