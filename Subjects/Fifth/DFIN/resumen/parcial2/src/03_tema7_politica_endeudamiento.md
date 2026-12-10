\part{Estructura financiera e interrelación inversión-financiación}

# Tema 7. Política de endeudamiento

Hasta aquí hemos analizado qué activos reales conviene comprar (decisiones de inversión) y cómo exigirles rentabilidad según su riesgo de mercado. Ahora nos desplazamos al lado derecho del balance para resolver la pregunta central de la política financiera: **¿puede la empresa crear valor simplemente cambiando la proporción entre deuda y capital propio?**

## 7.1. Panorámica de la financiación empresarial

Las empresas financian sus inversiones combinando **financiación interna** (beneficios retenidos y amortizaciones) y **financiación externa** (emisión de deuda y emisión de acciones nuevas). En los mercados desarrollados, la autofinanciación representa la mayor parte de los fondos totales, seguida de la deuda, mientras que las ampliaciones de capital ordinario suelen cubrir una fracción menor de la inversión neta.

## 7.2. Modigliani y Miller en una economía sin impuestos

Franco Modigliani y Merton Miller (1958) partieron de un mercado de capitales **perfecto y eficiente**: sin impuestos, sin costes de transacción ni de quiebra, con información simétrica y con inversores capaces de prestar y pedir prestado exactamente al mismo tipo de interés $r_D$ que las empresas.

### Proposición I de Modigliani y Miller (irrelevancia de la estructura de capital)

**Enunciado:** *El valor de mercado de cualquier empresa es independiente de su estructura financiera y viene determinado únicamente por sus activos reales (capitalizando su flujo de explotación esperado a la tasa $r_A$ correspondiente a su clase de riesgo):*

$$V_L = V_U = \frac{E(\text{BAIT})}{r_A}$$

donde $U$ designa a la empresa no endeudada (*unlevered*, $V_U = E_U$) y $L$ a la empresa endeudada (*levered*, $V_L = D_L + E_L$), ambas con idénticos activos reales.

La demostración de clase se apoya en la **ley de conservación del valor** y en dos estrategias de réplica (arbitraje o **apalancamiento casero**):

1. **Inversor conservador (prefiere la empresa $U$ sin deuda):** compra una fracción $\alpha$ (por ejemplo el $1\,\text{\%}$) de las acciones de $U$, invirtiendo $\alpha E_U = \alpha V_U$ y recibiendo $\alpha\,\text{BAIT}$.
   *Réplica sobre la empresa $L$:* compra la misma fracción $\alpha$ tanto de las acciones como de la deuda de $L$. Desembolsa $\alpha E_L + \alpha D_L = \alpha(V_L - D_L) + \alpha D_L = \alpha V_L$, y cobra $\alpha(\text{BAIT} - \text{Intereses}) + \alpha\,\text{Intereses} = \alpha\,\text{BAIT}$. Como ambos flujos son idénticos en cualquier escenario económico, por ausencia de arbitraje $\alpha V_U = \alpha V_L$, luego **$V_U = V_L$**.

2. **Inversor arriesgado (prefiere la empresa $L$ endeudada):** compra una fracción $\alpha$ de las acciones de $L$, invirtiendo $\alpha E_L = \alpha(V_L - D_L)$ para percibir $\alpha(\text{BAIT} - r_D D_L)$.
   *Réplica sobre $U$ (apalancamiento casero):* compra $\alpha$ de las acciones de $U$ y se endeuda personalmente por $\alpha D_L$ al tipo $r_D$. Su desembolso neto propio es $\alpha V_U - \alpha D_L$ y su flujo neto es $\alpha\,\text{BAIT} - r_D(\alpha D_L) = \alpha(\text{BAIT} - r_D D_L)$. Al generar exactamente el mismo resultado futuro, $\alpha(V_L - D_L) = \alpha(V_U - D_L)$, luego **$V_L = V_U$**.

La conclusión práctica para el director financiero es contundente: la empresa no crea valor endeudándose porque cualquier accionista puede replicar o deshacer el apalancamiento por su cuenta en el mercado financiero.

\begin{ejercicio}[Problema 52 de la relación oficial: Modigliani S.A. y Miller S.A.]
Modigliani S.A. y Miller S.A. son idénticas salvo en su pasivo y operan en un mercado perfecto sin impuestos. Ambas esperan ganar 150 \euro{} en boom económico (50 \%) y 50 \euro{} en crisis (50 \%). Modigliani S.A. no tiene deuda y sus acciones valen $E_{\text{Mo}} = 500$ \euro. Miller S.A. tiene 400 \euro{} de deuda libre de riesgo al 10 \% (intereses anuales de 40 \euro). Se pide: (a) valor del capital propio de Miller S.A.; (b) si inviertes 20 \euro{} en acciones de Modigliani S.A., qué inversión alternativa en Miller S.A. replica exactamente tus pagos en boom y crisis.
\end{ejercicio}

**Resolución.**

(a) Como el valor total de la empresa no cambia con la deuda ($V_{\text{Mi}} = V_{\text{Mo}} = 500$ \euro) y Miller S.A. tiene $D_{\text{Mi}} = 400$ \euro{} de deuda:
$$E_{\text{Mi}} = V_{\text{Mi}} - D_{\text{Mi}} = 500 - 400 = \mathbf{100\ \text{\euro}}$$

(b) Comprar 20 \euro{} en acciones de Modigliani S.A. equivale a adquirir una fracción $\alpha = \frac{20}{500} = 4\,\text{\%}$ de la empresa. Sus flujos futuros serán:

- En boom: $0{,}04 \times 150 = \mathbf{6\ \text{\euro}}$.
- En crisis: $0{,}04 \times 50 = \mathbf{2\ \text{\euro}}$.

Para replicar exactamente ese perfil mediante Miller S.A. (estrategia de inversor conservador), compramos el **4 \% de sus acciones y el 4 \% de su deuda**:

- Inversión en acciones de Miller S.A.: $0{,}04 \times 100 = \mathbf{4\ \text{\euro}}$.
- Inversión en deuda de Miller S.A.: $0{,}04 \times 400 = \mathbf{16\ \text{\euro}}$.
- Desembolso total: $4 + 16 = \mathbf{20\ \text{\euro}}$.

Comprobación de rendimientos (tras intereses de 40 \euro, los accionistas de Miller S.A. perciben $150-40=110$ \euro{} en boom y $50-40=10$ \euro{} en crisis):

- En boom: $0{,}04(110) + 0{,}04(40) = 4{,}40 + 1{,}60 = \mathbf{6\ \text{\euro}}$.
- En crisis: $0{,}04(10) + 0{,}04(40) = 0{,}40 + 1{,}60 = \mathbf{2\ \text{\euro}}$.

Ambas estrategias cuestan 20 \euro{} hoy y pagan exactamente 6 \euro{} en boom y 2 \euro{} en crisis.

### Proposición II de Modigliani y Miller

Si el valor total de los activos y su coste de oportunidad $r_A = \frac{D}{V}r_D + \frac{E}{V}r_E$ permanecen constantes al variar el endeudamiento, la rentabilidad esperada que exigen los accionistas crece linealmente con el ratio deuda/capital propio ($D/E$):

$$r_E = r_A + \frac{D}{E}(r_A - r_D)$$

Y en términos de riesgo sistemático (betas):

$$\beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D)$$

No existe contradicción entre la Proposición I y la II: **el aumento en la rentabilidad esperada del accionista ($r_E$) compensa exactamente el aumento en el riesgo financiero que asume ($\beta_E$)**. Para niveles moderados de deuda, $r_D$ permanece estable (deuda casi sin riesgo) y $r_E$ sube en línea recta. Para niveles altos de deuda, los obligacionistas empiezan a asumir riesgo de impago, por lo que $r_D$ comienza a crecer y la pendiente de $r_E$ se modera (parte del riesgo se traslada a los acreedores), manteniendo siempre constante la media ponderada $r_A$.

## 7.3. Apalancamiento y rentabilidad

Introducir deuda en el pasivo altera la sensibilidad del beneficio por acción ($\text{BPA}$) y de la rentabilidad financiera ($\text{ROE} = \text{BN}/E$) ante cambios en el resultado operativo ($\text{BAIT}$). Suponiendo ausencia de impuestos:

$$\text{ROE} = r_A + \frac{D}{E}(r_A - r_D)$$

donde $r_A = \text{BAIT}/(D+E)$ es la rentabilidad económica de los activos y $r_D$ el coste de la deuda. Cuando $r_A > r_D$, el endeudamiento **multiplica** el $\text{BPA}$ y la $\text{ROE}$; cuando $r_A < r_D$, los hunde por debajo de los de una empresa sin deuda. El punto de indiferencia en $\text{BPA}$ entre dos estructuras de capital se alcanza exactamente cuando $\text{BAIT}/V = r_D$.

### Ejemplo de las diapositivas: la reestructuración (Brealey, Myers y Marcus)

Una empresa sin deuda vale 1 millón de \$ (100.000 acciones a 10 \$) y reparte todo el beneficio. Decide emitir 500.000 \$ de deuda al 10 \% y recomprar con ellos 50.000 acciones. Los accionistas reciben 500.000 \$ al contado y quedan 50.000 acciones. Sin deuda, el BPA es el resultado entre 100.000 acciones; con deuda, el resultado menos 50.000 \$ de intereses, entre 50.000 acciones.

| Resultado operativo (\$) | 75.000 | 125.000 | 175.000 | 225.000 |
| :-- | :--: | :--: | :--: | :--: |
| BPA sin deuda | 0,75 | 1,25 | 1,75 | 2,25 |
| BPA con deuda | 0,50 | 1,50 | 2,50 | 3,50 |

- Con un resultado de 100.000 \$ el BPA es el mismo (1 \$) en las dos estructuras. Por encima de esa cifra la deuda sube el BPA y por debajo lo baja.
- El resultado operativo no cambia, así que el riesgo económico es el mismo. La deuda amplifica las subidas y bajadas del BPA, es decir, añade riesgo financiero.
- **Apalancamiento casero:** un inversor puede copiar la empresa endeudada sin que esta se endeude. Pone 10 \$ suyos, pide prestados otros 10 \$ y compra 2 acciones de la empresa sin deuda. También puede deshacer el endeudamiento: compra 1 acción de la empresa endeudada y presta 10 \$.
- Como el accionista puede hacerlo por su cuenta, no paga nada extra por la deuda de la empresa. La rentabilidad esperada sube, pero el riesgo también, y los dos efectos se anulan: el valor para el accionista no cambia.

El error intuitivo consiste en creer que, como la deuda aumenta el $\text{BPA}$ esperado cuando la economía va bien, el precio de la acción debería subir. Modigliani y Miller demostraron que en mercados perfectos ese efecto es un espejismo.

## 7.4. La posición tradicional frente a Modigliani y Miller

Antes de 1958, la postura tradicional defendía que existía una estructura óptima de capital incluso sin impuestos:

1. Para niveles moderados de endeudamiento, los accionistas apenas perciben el riesgo financiero adicional, por lo que $r_E$ crece **más despacio** de lo que predice MM-II mientras $r_D$ sigue estable. Como la deuda es más barata que el capital propio, la media ponderada $r_A$ **desciende** y el valor $V$ sube.
2. Superado cierto umbral de endeudamiento excesivo, tanto $r_D$ como $r_E$ se disparan a un ritmo mayor que el de MM, haciendo que $r_A$ vuelva a subir.

Así, bajo la posición tradicional, el coste medio de capital $r_A$ describe una **curva en forma de U** con un mínimo que define la estructura financiera óptima $(D/E)^*$. La crítica de Modigliani y Miller señala que este argumento confunde riesgo de insolvencia con riesgo financiero y subestima la reacción racional de los accionistas ya desde las primeras unidades de deuda.

\begin{figure}[H]
\centering
\input{src/tex/mm_vs_tradicional.tex}
\caption{Comportamiento de $r_A$, $r_E$ y $r_D$ según Modigliani--Miller (sin impuestos) y la Posición Tradicional.}
\end{figure}

## 7.5. La influencia de los impuestos y de los costes de insolvencia

Al levantar los supuestos ideales de mercados perfectos aparecen dos fricciones decisivas: los impuestos (que favorecen la deuda) y los costes de insolvencia financiera (que la frenan).

### Efecto del Impuesto sobre Sociedades

Los intereses de la deuda son un gasto fiscalmente deducible en el Impuesto sobre Sociedades; los dividendos repartidos a los accionistas no lo son. Si una empresa soporta una deuda $D$ al tipo $r_D$ y un tipo impositivo marginal $t_c$, genera cada año un **ahorro fiscal** (*escudo fiscal*):

$$\text{Ahorro fiscal anual} = t_c \cdot r_D \cdot D$$

Si la deuda es fija y perpetua (con riesgo similar al de la propia deuda, luego se descuenta a $r_D$):

$$\text{VA}(\text{Ahorro fiscal perpetuo}) = \frac{t_c \cdot r_D \cdot D}{r_D} = t_c \cdot D$$

La Proposición I de MM corregida por el Impuesto sobre Sociedades (Modigliani y Miller, 1963) establece que el endeudamiento aumenta el valor de la empresa en el valor actual de los escudos fiscales:

$$V_L = V_U + \text{VA}(\text{Ahorros fiscales}) = V_U + t_c \cdot D \quad (\text{deuda fija perpetua})$$

En consecuencia, el coste medio ponderado del capital después de impuestos ($CMPC^*$) desciende al aumentar $D$.

#### Ejemplos de las diapositivas

- **Empresas U y L** con $t_c = 35\,\text{\%}$. L tiene una deuda de 1.000 \$ al 8 \%. Ahorro fiscal anual: $0{,}35 \times 0{,}08 \times 1.000 = \mathbf{28}$ \$ (L paga 322 \$ de impuesto en vez de 350 \$). Si el inversor tiene las acciones y la deuda de L, cobra $598 + 80 = 678$ \$, que es lo mismo que $650 + 28$: el ahorro fiscal es para los inversores de la empresa endeudada. Su valor actual es $\dfrac{28}{0{,}08} = \mathbf{350}$ \$ $= t_c D$.
- **Reestructuración con impuestos** (Brealey, Myers y Marcus): un ahorro de 17.500 \$ al año para siempre, descontado al 10 \%, vale $17.500/0{,}10 = \mathbf{175.000}$ \$.

Conclusión: con impuestos $V_L = V_U + VA(\text{AF})$, el valor de la empresa sube con la deuda y el $CMPC^*$ baja.

### Costes de insolvencia financiera y conflictos de agencia

Llevar la fórmula anterior al extremo recomendaría un $100\,\text{\%}$ de deuda. No ocurre en la realidad porque el endeudamiento elevado incrementa la probabilidad y el coste esperado de la **insolvencia financiera**:

- **Quiebra legal ($V < D$):** conlleva **costes directos** (honorarios legales, administradores concursales, tasas judiciales) y **costes indirectos** (pérdida de clientes por miedo a falta de garantía, endurecimiento de crédito de proveedores, fuga de directivos valiosos, liquidación de activos por debajo de su valor).
- **Insolvencia sin quiebra:** si la empresa tiene liquidez para ir pagando intereses, puede aplazar la quiebra. Mientras tanto aparecen **costes de agencia** por el conflicto entre accionistas y obligacionistas. La clave es que las acciones se comportan como una *call* sobre los activos con precio de ejercicio igual a la deuda: $E = \max(V - D,\ 0)$. El accionista tiene responsabilidad limitada, así que pierde poco si las cosas van mal y se queda todo lo que sobre de $D$ si van bien. Aquí no hace falta valorar opciones (no entran en el parcial); solo hay que entender esta idea.

#### Los dos juegos de las diapositivas: empresa Fichero Circular

Valor contable: FM 20 y activo fijo 80; deuda 50 y acciones 50. Valor de mercado: FM 20 y activo fijo 10 ($V = 30$); deuda 25 y acciones 5. La deuda vence dentro de un año y el accionista es el director financiero. Las acciones todavía valen 5 porque queda un año hasta el vencimiento.

1. **Juego 1. Trasladar el riesgo a los obligacionistas.** El accionista invierte 10 de la tesorería en un proyecto muy arriesgado: en $t = 1$ da 120 con un 10 \% de probabilidad o 0 con un 90 \%. A la tasa de mercado su valor es 8, así que $VAN = -10 + 8 = \mathbf{-2}$. Tras el proyecto: $V = 28$ (FM 10 y activo fijo 18; la diapositiva pone 18 en el total, pero es una errata), deuda 20 (baja de 25) y acciones 8 (suben de 5). La empresa pierde valor, pero los accionistas ganan: al subir el riesgo sube la volatilidad de $V$ y con ella el valor de la *call* $E$. Pierden los obligacionistas (problemas 54 y 55).
2. **Juego 2. Negarse a aportar capital.** Ahora la empresa no tiene liquidez. Le sale un proyecto seguro que cuesta 10, financiado con una ampliación de capital, y que genera flujos con un valor actual de 15: $VAN = -10 + 15 = \mathbf{+5}$. Tras el proyecto: $V = 45$, deuda 33 (+8) y acciones 12 (+7). El accionista pone 10 y sus acciones solo ganan 7, porque el resto del valor creado se lo queda la deuda. Por eso rechaza un proyecto que crea valor (subinversión).

En los dos juegos la decisión que conviene al accionista va en contra del objetivo financiero de la empresa. Ese desvío es el **coste de insolvencia** que nace del conflicto de agencia. En los libros aparecen otros juegos, como repartir la tesorería en dividendos, ganar tiempo o el «cebo y anzuelo», pero las diapositivas solo desarrollan estos dos.

### Teoría del Equilibrio (*Trade-Off*)

Combinando ambos efectos obtenemos la **Teoría del Equilibrio (Trade-Off)**:

$$V_L = V_U + \text{VA}(\text{Ahorros fiscales}) - \text{VA}(\text{Costes de insolvencia})$$

El endeudamiento óptimo $D^*$ se alcanza en el punto donde **el ahorro fiscal marginal de un euro adicional de deuda iguala exactamente el incremento del valor actual de los costes esperados de insolvencia** (Problema 53). Este modelo explica por qué empresas con activos tangibles fácilmente liquidables y beneficios estables (aerolíneas, inmobiliarias, eléctricas) se endeudan más que empresas intensivas en I+D o activos intangibles (tecnológicas, farmacéuticas).

\begin{figure}[H]
\centering
\input{src/tex/tradeoff_estructura.tex}
\caption{Teoría del Equilibrio (\emph{Trade-Off}): valor de la empresa endeudada frente al nivel de deuda.}
\end{figure}

> **Nota:** la teoría de la jerarquía financiera (*Pecking Order*, Myers 1984: primero beneficios retenidos, después deuda y por último acciones nuevas) no viene en las diapositivas. Basta con saber que existe.

\begin{ejercicio}[Problema 55 de la relación oficial: juego de traslación de riesgos]
Una empresa presenta en valor contable Activo $= 150$ (circulante 50, fijo 100) frente a Deuda $= 100$ y Capital propio $= 50$; y en valor de mercado Activo $= 75$ (circulante 50, fijo 25) frente a Deuda $= 50$ y Capital propio $= 25$. La deuda vence en un año (nominal 100 \euro). El director financiero decide emprender un proyecto muy arriesgado que cuesta caja circulante hoy y dentro de un año dará 20 \euro{} (5 \%) o 10 \euro{} (95 \%), con $VAN = -12$ \euro. Dictamina a quién favorece o perjudica esta decisión.
\end{ejercicio}

**Resolución.**

Es el Juego 1 de las diapositivas aplicado a otra empresa.

1. **Situación:** la empresa debe 100 dentro de un año, pero sus activos valen hoy 75. Está en insolvencia técnica y las acciones solo valen 25 porque todavía queda un año, como una *call* $E = \max(V - D, 0)$.
2. **El proyecto destruye valor:** $VAN = -12$, así que el valor total de la empresa baja en 12.
3. **Tampoco ayuda a pagar la deuda:** lo más probable (95 \%) es que dé solo 10. A cambio se gasta tesorería que hoy respalda la deuda, así que es probable que al vencimiento no haya recursos para devolverla.
4. **Quién gana y quién pierde:** el proyecto sube el riesgo. Si sale bien, ganan los accionistas; si sale mal, el coste recae casi entero sobre los obligacionistas, porque los accionistas tienen responsabilidad limitada.

**Respuesta c:** la decisión favorece a los accionistas, pero no a los obligacionistas, porque probablemente no habrá recursos para amortizar la deuda.

## Trampas de test del Tema 7

> **Trampa:** confundir el signo de $(r_A - r_D)$ en MM-II (Problema 50). Si excepcionalmente $r_A < r_D$ ($8\,\text{\%} < 9\,\text{\%}$), al incrementar $D/E$ la rentabilidad exigida $r_E = r_A + \frac{D}{E}(r_A - r_D)$ **decrece**, no crece.

> **Trampa:** en la Posición Tradicional (Problema 51), $r_E$ crece primero **más despacio** que en MM y luego **más deprisa**, mientras $r_D$ es constante hasta cierto nivel y luego crece.

> **Trampa:** en el *Trade-Off* (Problema 53), el óptimo $D^*$ no está donde el ahorro fiscal supera al coste de insolvencia en términos acumulados, sino donde el ahorro fiscal **marginal** iguala al incremento **marginal** del coste de insolvencia.
