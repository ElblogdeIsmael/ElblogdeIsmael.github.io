\part{Temas 7 y 8: financiación y valor}

# Tema 7. Política de endeudamiento

Hasta aquí hemos analizado qué activos reales conviene comprar (decisiones de inversión) y cómo exigirles rentabilidad según su riesgo de mercado. Ahora nos desplazamos al lado derecho del balance para resolver la pregunta central de la política financiera: **¿puede la empresa crear valor simplemente cambiando la proporción entre deuda y capital propio?**

## 7.1. Panorámica de la financiación empresarial

Las empresas financian sus inversiones combinando **financiación interna** (beneficios retenidos y amortizaciones) y **financiación externa** (emisión de deuda y emisión de acciones nuevas). En los mercados desarrollados, la autofinanciación representa la mayor parte de los fondos totales, seguida de la deuda, mientras que las ampliaciones de capital ordinario suelen cubrir una fracción menor de la inversión neta.

### Apalancamiento financiero, BPA y ROE

Introducir deuda en el pasivo altera la sensibilidad del beneficio por acción ($\text{BPA}$) y de la rentabilidad financiera ($\text{ROE} = \text{BN}/E$) ante cambios en el resultado operativo ($\text{BAIT}$). Suponiendo ausencia de impuestos:

$$\text{ROE} = r_A + \frac{D}{E}(r_A - r_D)$$

donde $r_A = \text{BAIT}/(D+E)$ es la rentabilidad económica de los activos y $r_D$ el coste de la deuda. Cuando $r_A > r_D$, el endeudamiento **multiplica** el $\text{BPA}$ y la $\text{ROE}$; cuando $r_A < r_D$, los hunde por debajo de los de una empresa sin deuda. El **punto de indiferencia en $\text{BPA}$ entre una estructura con deuda y otra sin deuda** se alcanza exactamente cuando $\text{BAIT}/V = r_D$ (es decir, cuando la rentabilidad económica $r_A$ iguala al coste de la deuda $r_D$).

El error intuitivo consiste en creer que, como la deuda aumenta el $\text{BPA}$ esperado cuando la economía va bien, el precio de la acción debería subir. Modigliani y Miller demostraron que en mercados perfectos ese efecto es un espejismo.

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

La conclusión práctica para el director financiero es clara: la empresa no crea valor endeudándose porque cualquier accionista puede replicar o deshacer el apalancamiento por su cuenta en el mercado financiero.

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

## 7.3. La posición tradicional frente a Modigliani y Miller

Antes de 1958, la postura tradicional defendía que existía una estructura óptima de capital incluso sin impuestos:

1. Para niveles moderados de endeudamiento, los accionistas apenas perciben el riesgo financiero adicional, por lo que $r_E$ crece **más despacio** de lo que predice MM-II mientras $r_D$ sigue estable. Como la deuda es más barata que el capital propio, la media ponderada $r_A$ **desciende** y el valor $V$ sube.
2. Superado cierto umbral de endeudamiento excesivo, tanto $r_D$ como $r_E$ se disparan a un ritmo mayor que el de MM, haciendo que $r_A$ vuelva a subir.

Así, bajo la posición tradicional, el coste medio de capital $r_A$ describe una **curva en forma de U** con un mínimo que define la estructura financiera óptima $(D/E)^*$. La crítica de Modigliani y Miller señala que este argumento confunde riesgo de insolvencia con riesgo financiero y subestima la reacción racional de los accionistas ya desde las primeras unidades de deuda.

\begin{figure}[H]
\centering
\input{src/tex/mm_vs_tradicional.tex}
\caption{Comportamiento de $r_A$, $r_E$ y $r_D$ según Modigliani--Miller (sin impuestos) y la Posición Tradicional.}
\end{figure}

## 7.4. Impuestos, costes de insolvencia y teorías modernas

Al levantar los supuestos ideales de mercados perfectos aparecen dos fricciones decisivas: los impuestos (que favorecen la deuda) y los costes de insolvencia financiera (que la frenan).

### Efecto del Impuesto sobre Sociedades

Los intereses de la deuda son un gasto fiscalmente deducible en el Impuesto sobre Sociedades; los dividendos repartidos a los accionistas no lo son. Si una empresa soporta una deuda $D$ al tipo $r_D$ y un tipo impositivo marginal $t_c$, genera cada año un **ahorro fiscal** (*escudo fiscal*):

$$\text{Ahorro fiscal anual} = t_c \cdot r_D \cdot D$$

Si la deuda es fija y perpetua (con riesgo similar al de la propia deuda, luego se descuenta a $r_D$):

$$\text{VA}(\text{Ahorro fiscal perpetuo}) = \frac{t_c \cdot r_D \cdot D}{r_D} = t_c \cdot D$$

La Proposición I de MM corregida por el Impuesto sobre Sociedades (Modigliani y Miller, 1963) establece que el endeudamiento aumenta el valor de la empresa en el valor actual de los escudos fiscales:

$$V_L = V_U + \text{VA}(\text{Ahorros fiscales}) = V_U + t_c \cdot D \quad (\text{deuda fija perpetua})$$

En consecuencia, el coste medio ponderado del capital después de impuestos ($CMPC^*$) desciende al aumentar $D$. Sin embargo, si se consideran también los **impuestos personales** sobre rentas de acciones e intereses (modelo de Miller, 1977), la ventaja fiscal neta de la deuda disminuye si los inversores tributan a un tipo más alto por los intereses recibidos que por las plusvalías y dividendos.

### Costes de insolvencia financiera y conflictos de agencia

Llevar la fórmula anterior al extremo recomendaría un $100\,\text{\%}$ de deuda. No ocurre en la realidad porque el endeudamiento elevado incrementa la probabilidad y el coste esperado de la **insolvencia financiera**:

- **Quiebra legal ($V < D$):** conlleva **costes directos** (honorarios legales, administradores concursales, tasas judiciales) y **costes indirectos** (pérdida de clientes por miedo a falta de garantía, endurecimiento de crédito de proveedores, fuga de directivos valiosos, liquidación de activos por debajo de su valor).
- **Insolvencia sin quiebra (conflictos entre accionistas y acreedores):** cuando la empresa atraviesa dificultades de liquidez, los directivos (alineados con los accionistas, que tienen responsabilidad limitada y poseen una opción *call* sobre los activos) pueden caer en cinco "juegos" destructivos de valor:
  1. *Traslación o sustitución de riesgos:* acometer proyectos muy arriesgados incluso con VAN negativo; si salen bien ganan los accionistas, si salen mal pagan los obligacionistas (Problema 55).
  2. *Rechazo a aportar capital propio (subinversión):* descartar proyectos seguros con VAN positivo porque el grueso de la ganancia iría a reforzar la garantía de los acreedores en lugar de quedar para los accionistas.
  3. *Ordeñar la propiedad ("toma el dinero y corre"):* repartir dividendos extraordinarios en efectivo reduciendo los activos que respaldan la deuda.
  4. *Jugar a ganar tiempo:* maquillar estados contables o retrasar el reconocimiento de pérdidas para evitar la intervención de los acreedores.
  5. *Cebo y anzuelo:* emitir primero deuda pequeña con alta calificación crediticia y emitir luego mucha más deuda subordinando o diluyendo la seguridad de los primeros prestamistas.

### Teoría del Equilibrio (*Trade-Off*) y Teoría de la Jerarquía (*Pecking Order*)

Combinando ambos efectos obtenemos la **Teoría del Equilibrio (Trade-Off)**:

$$V_L = V_U + \text{VA}(\text{Ahorros fiscales}) - \text{VA}(\text{Costes de insolvencia})$$

El endeudamiento óptimo $D^*$ se alcanza en el punto donde **el ahorro fiscal marginal de un euro adicional de deuda iguala exactamente el incremento del valor actual de los costes esperados de insolvencia** (Problema 53). Este modelo explica por qué empresas con activos tangibles fácilmente liquidables y beneficios estables (aerolíneas, inmobiliarias, eléctricas) se endeudan más que empresas intensivas en I+D o activos intangibles (tecnológicas, farmacéuticas).

\begin{figure}[H]
\centering
\input{src/tex/tradeoff_estructura.tex}
\caption{Teoría del Equilibrio (\emph{Trade-Off}): valor de la empresa endeudada frente al nivel de deuda.}
\end{figure}

Frente al *Trade-Off*, Myers (1984) propuso la **Teoría de la Jerarquía Financiera (Pecking Order)**, basada en la asimetría de información entre directivos y mercado: si la dirección sabe que la empresa vale más de lo que refleja la bolsa, emitir acciones infravaloradas perjudica a los accionistas actuales (el mercado interpreta las ampliaciones de capital como una mala señal). De ahí surge un orden estricto de preferencias:

1. **Financiación interna** (beneficios retenidos), que no sufre asimetría informativa.
2. **Deuda segura** (y posteriormente deuda más arriesgada o híbrida), poco sensible a la información privada.
3. **Emisión de nuevas acciones** solo como último recurso.

Esta teoría explica por qué muchas empresas muy rentables mantienen poca deuda: generan caja suficiente para financiar su crecimiento sin acudir al exterior.

## 7.5. Política de dividendos

### Irrelevancia de Modigliani y Miller (mercados perfectos)

En mercados perfectos (sin impuestos, costes de transacción, asimetría de información ni costes de agencia), la política de dividendos **no afecta al valor de la empresa**:

$$V_L = V_U$$

Lo que la empresa no reparte se reinvierte y sube el precio de la acción; lo que reparte cae el precio en la misma cantidad. El accionista puede crear su "dividendo casero" vendiendo acciones si la empresa no reparte, o comprando más si reparte demasiado.

### Efecto señalización (*signaling*)

En mercados con asimetría de información, los directivos conocen mejor las perspectivas que el mercado. Un **aumento inesperado del dividendo** se interpreta como **señal de confianza** en beneficios futuros (los directivos no subirían el dividendo si esperan caer). Por el contrario, una **reducción** suele verse como señal negativa. Esto explica por qué las empresas suavizan el dividendo y el mercado reacciona a los anuncios.

### Modelo de Lintner (ajuste parcial)

Las empresas tienen un **ratio de reparto objetivo** a largo plazo pero ajustan el dividendo gradualmente:

$$Div_t = Div_{t-1} + s \cdot (payout_{objetivo} \cdot BPA_t - Div_{t-1})$$

donde $s$ (0 < $s$ < 1) es la **velocidad de ajuste**. Implica:
- Las empresas suavizan el dividendo (no siguen el beneficio año a año).
- Solo suben el dividendo si el aumento de beneficios se percibe como **permanente**.
- Dan más importancia a la **variación relativa** que al nivel absoluto.

La fórmula de Lintner en forma de tasa de crecimiento del dividendo:

$$g_{Div} = s \cdot (payout_{objetivo} \cdot \frac{BPA_t}{Div_{t-1}} - 1)$$

\begin{ejercicio}[Problema 55 de la relación oficial: juego de traslación de riesgos (risk shifting)]
Una empresa presenta en valor contable: Activo $= 150$ (circulante 50, fijo 100), Deuda $= 100$, Capital propio $= 50$. En valor de mercado: Activo $= 75$ (circulante 50, fijo 25), Deuda $= 50$, Capital propio $= 25$. La deuda vence en un año (nominal 100 \euro). El director financiero decide emprender un proyecto muy arriesgado que cuesta caja circulante hoy y dentro de un año dará 20 \euro{} (probabilidad 5 \%) o 10 \euro{} (probabilidad 95 \%), con $VAN = -12$ \euro. Dictamina a quién favorece o perjudica esta decisión.
\end{ejercicio}

**Resolución.**

1. **Situación inicial:** La empresa está en **insolvencia técnica** (valor de mercado de activos 75 \euro $<$ nominal de deuda 100 \euro). Los obligacionistas son los verdaderos dueños residuales; los accionarios tienen una opción *call* sobre los activos con precio de ejercicio 100 \euro.

2. **Efecto del proyecto:** El proyecto tiene $VAN = -12$ \euro $\Rightarrow$ **destruye valor total** de la empresa ($V$ baja de 75 a 63 \euro). El flujo esperado es $0,05 \times 20 + 0,95 \times 10 = 10,5$ \euro, muy por debajo del nominal de la deuda (100 \euro).

3. **Traslación de riesgos (asset substitution):** 
   - **Accionistas:** se benefician. El proyecto les da una pequeña probabilidad (5 %) de un resultado alto que se quedan ellos (su opción *call* gana valor por la mayor volatilidad), mientras que en el caso malo (95 %) la pérdida recae sobre los obligacionistas, cuya garantía se reduce.
   - **Obligacionistas:** perjudicados. Su valor de garantía disminuye porque la empresa gasta caja hoy en un proyecto de VAN negativo que aumenta la volatilidad de los activos sin compensar con mayor valor esperado.

**Conclusión:** El proyecto **favorece a los accionistas y perjudica a los obligacionistas**. Es el caso clásico de *risk shifting* o traslación de riesgos: en situación de insolvencia, los accionarios incentivan proyectos arriesgados (incluso con VAN negativo) porque ganan en el escenario favorable y la pérdida la asumen los acreedores. La empresa nunca debería aceptarlo ($VAN < 0$ destruye valor total).

## Trampas de test del Tema 7

> **Trampa:** confundir el signo de $(r_A - r_D)$ en MM-II (Problema 50). Si excepcionalmente $r_A < r_D$ ($8\,\text{\%} < 9\,\text{\%}$), al incrementar $D/E$ la rentabilidad exigida $r_E = r_A + \frac{D}{E}(r_A - r_D)$ **decrece**, no crece.

> **Trampa:** en la Posición Tradicional (Problema 51), $r_E$ crece primero **más despacio** que en MM y luego **más deprisa**, mientras $r_D$ es constante hasta cierto nivel y luego crece.

> **Trampa:** en el *Trade-Off* (Problema 53), el óptimo $D^*$ no está donde el ahorro fiscal supera al coste de insolvencia en términos acumulados, sino donde el ahorro fiscal **marginal** iguala al incremento **marginal** del coste de insolvencia.
