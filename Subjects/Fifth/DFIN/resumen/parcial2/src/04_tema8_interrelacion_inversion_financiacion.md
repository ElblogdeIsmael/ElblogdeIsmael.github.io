# Tema 8. Interrelación de las decisiones de inversión y financiación

En el tema 4 calculamos flujos de caja sin mezclar la financiación, usando un coste de oportunidad dado. Cuando la financiación genera ahorros fiscales (porque los intereses son deducibles) o conlleva gastos de emisión o subvenciones, el valor de un proyecto depende tanto de sus flujos operativos como de cómo se financie. Las diapositivas oficiales de la UGR articulan dos métodos para incorporar esos efectos: **ajustar la tasa de descuento ($CMPC^*$)** y **ajustar el valor actual ($VAA$)**.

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

2. **Paso 2 (Apalancar al nuevo ratio):** aplicar MM-II (sin $t_c$, según la convención continua seguida en las diapositivas de la UGR) para obtener el nuevo coste de los fondos propios $r'_E$:
$$r'_E = r_A + \frac{D'}{E'}(r_A - r_D)$$

3. **Paso 3 (Recalcular $CMPC^*$):** ponderar con las nuevas proporciones y el nuevo $r'_E$:
$$CMPC^{*\prime} = r_D(1 - t_c)\frac{D'}{V'} + r'_E\frac{E'}{V'}$$

#### Ejemplo: Corporación Sangría (diapositivas oficiales del Tema 8)

Corporación Sangría tributa al $t_c = 35\,\text{\%}$, tiene $r_E = 14{,}6\,\text{\%}$ y $r_D = 8\,\text{\%}$. Su balance a valores contables suma 100 M\$ (50 M\$ deuda, 50 M\$ capital), mientras que a valores de mercado suma $V = 125$ M\$ ($D = 50$ M\$, $E = 75$ M\$).

1. **Cálculo inicial (usando siempre valores de mercado):** $D/V = 50/125 = 0{,}40$ y $E/V = 75/125 = 0{,}60$.
$$CMPC^* = 0{,}08(1 - 0{,}35)(0{,}40) + 0{,}146(0{,}60) = 0{,}0208 + 0{,}0876 = \mathbf{10{,}84\,\text{\%}}$$
Si invierte $12{,}5$ M\$ en una prensa perpetua que genera $2{,}085$ M\$/año antes de impuestos ($2{,}085 \times 0{,}65 = 1{,}35525 \approx 1{,}355$ M\$ después de impuestos): $VAN = -12{,}5 + \frac{1{,}355}{0{,}1084} = 0$.

2. **Con acciones preferentes:** si el pasivo de 125 M\$ se compone de 50 M\$ deuda (8\,\text{\%}), 25 M\$ acciones preferentes (10 \%) y 50 M\$ capital ordinario (14,6\,\text{\%}):
$$CMPC^* = 0{,}08(0{,}65)\frac{50}{125} + 0{,}10\frac{25}{125} + 0{,}146\frac{50}{125} = 0{,}0208 + 0{,}0200 + 0{,}0584 = \mathbf{9{,}92\,\text{\%}}$$
*(Nota: la expresión oficial aplica $(1-t_c)$ solo a la deuda, nunca a las acciones preferentes.)*

3. **Cambio de ratio de endeudamiento (de $D/V = 40\,\text{\%}$ a $D'/V' = 20\,\text{\%}$, es decir $D'/E' = 0{,}20/0{,}80 = 0{,}25$):**
- *Paso 1:* $r_A = 0{,}08(0{,}40) + 0{,}146(0{,}60) = 0{,}032 + 0{,}0876 = \mathbf{11{,}96\,\text{\%}}$ (la diapositiva usa este valor, sin redondear).
- *Paso 2:* $r'_E = 11{,}96\,\text{\%} + 0{,}25(11{,}96\,\text{\%} - 8\,\text{\%}) = \mathbf{12{,}95\,\text{\%}}$.
- *Paso 3:* $CMPC^{*\prime} = 0{,}08(1 - 0{,}35)(0{,}20) + 0{,}1295(0{,}80) = 0{,}0104 + 0{,}1036 = \mathbf{11{,}40\,\text{\%}}$, como en la diapositiva.

Con menos deuda el $CMPC^*$ sube (de 10,84 \% a 11,40 \%), porque se pierde parte del ahorro fiscal. Fíjate también en que $r_A = 11{,}96\,\text{\%}$ es **mayor** que el $CMPC^* = 10{,}84\,\text{\%}$: el $CMPC^*$ es más bajo que el coste de oportunidad del capital precisamente por el ahorro fiscal de la deuda.

#### Caso práctico de las diapositivas: el proyecto se financia con un 20 \% de deuda

La empresa tiene un 40 \% de deuda, $r_D = 6\,\text{\%}$, $r_E = 12{,}4\,\text{\%}$ y $t_c = 35\,\text{\%}$. Su $CMPC^* = 0{,}4(6\,\text{\%})(0{,}65) + 0{,}6(12{,}4\,\text{\%}) = 1{,}56\,\text{\%} + 7{,}44\,\text{\%} = \mathbf{9{,}0\,\text{\%}}$. El nuevo negocio tiene el mismo riesgo económico, pero se financia solo con un 20 \% de deuda, y $r_D$ sigue en el 6 \%.

1. **Desapalancar:** $r_A = 0{,}4(6\,\text{\%}) + 0{,}6(12{,}4\,\text{\%}) = \mathbf{9{,}84\,\text{\%}}$.
2. **Apalancar al 20 \%** ($D/E = 0{,}25$): $r'_E = 9{,}84\,\text{\%} + 0{,}25(9{,}84\,\text{\%} - 6\,\text{\%}) = \mathbf{10{,}8\,\text{\%}}$. Es menor que el 12,4 \% porque el riesgo financiero baja.
3. **Nuevo $CMPC^*$:** $0{,}2(6\,\text{\%})(0{,}65) + 0{,}8(10{,}8\,\text{\%}) = 0{,}78\,\text{\%} + 8{,}64\,\text{\%} = \mathbf{9{,}42\,\text{\%}}$.

La gráfica de la diapositiva lo resume: al subir $D/V$, $r_A$ y $r_D$ se quedan planos, $r_E$ sube y el $CMPC^*$ baja poco a poco por debajo de $r_A$.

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

### Caso práctico de examen (ejercicio corto)

\begin{ejercicio}[Ejercicio real de examen: 2.º Parcial práctica — diciembre 2024]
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
*(Comprobación: con $V = 16{,}854$, el $20\,\text{\%}$ de deuda reequilibrada es $3{,}3708$ \euro, cuyo ahorro fiscal anual $3{,}3708 \times 0{,}09 \times 0{,}30 = 0{,}09101$ \euro{} descontado a $r_A = 13\,\text{\%}$ da $0{,}09101/0{,}13 = 0{,}7001$ \euro.)*

(d) y (e) El valor de mercado total generado por el proyecto es $V = 15 + 1{,}854 = 16{,}854$ \euro. Si la deuda comprometida en el proyecto vale $3$ \euro, el valor de mercado de los fondos propios atribuibles al proyecto es $E = 16{,}854 - 3 = \mathbf{13{,}854\ \text{\euro}}$, superior en $\mathbf{1{,}854\ \text{\euro}}$ al desembolso inicial de capital ($FP = 12$ \euro). La diferencia coincide con el **VAN del proyecto**, que es capturado íntegramente por los accionistas como propietarios residuales.

## 8.3. Cuándo usar $CMPC^*$ y cuándo $VAA$

La elección entre ambos criterios depende de la política de deuda que siga la empresa sobre el proyecto:

- Usa **$CMPC^*$** (o el método de los 3 pasos si cambia $D/V$) cuando la empresa reequilibra su endeudamiento para mantener **constante el ratio $D/V$** a lo largo de la vida del proyecto y no hay grandes subvenciones ni costes de emisión irregulares.
- Usa **$VAA$** cuando existe un **calendario de deuda fija** (préstamo bancario francés, alemán o americano asociado al proyecto), cuando el endeudamiento cambia año a año, o cuando hay comisiones de apertura y préstamos subvencionados.

## Trampas de test del Tema 8

> **Trampa:** confundir **deuda fija** con **deuda reequilibrada** (Problemas 57 y 58). Con deuda fija se descuenta a $r_D$ (menor riesgo $\Rightarrow$ mayor $VA(AF)$). Con deuda reequilibrada ($D/V$ constante) se descuenta a $r_A$ (mayor riesgo $\Rightarrow$ menor $VA(AF)$), y solo este último caso coincide con el método del $CMPC^*$.

> **Trampa:** cambiar la estructura $D/V$ en el $CMPC^*$ dejando fijo $r_E$. Al cambiar $D/V$ cambia el riesgo financiero de las acciones; es obligatorio aplicar los **3 pasos** ($r_A \to r'_E \to CMPC^{*\prime}$).

> **Trampa:** incluir **Tesorería**, **Acciones en cartera c/p**, **Deuda bancaria c/p** o **Proveedores de inmovilizado** dentro del Fondo de Maniobra operativo en balances tipo GOWEX. El FM operativo solo suma $\text{Existencias} + \text{Clientes} - \text{Proveedores}$ de explotación.

