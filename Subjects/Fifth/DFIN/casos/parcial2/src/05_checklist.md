# Lista de comprobación para el examen

## Antes de empezar a calcular

- [ ] Lee todos los apartados antes de operar: el último apartado suele aclarar qué método ($CMPC^*$ o $VAA$) pide el problema.
- [ ] Clasifica el problema en su patrón: carteras Markowitz, CAPM/SML, fases/equivalentes ciertos, $CMPC^*$/$VAA$ o (si entra) arbitraje MM.
- [ ] Anota los datos con su símbolo y distingue entre datos **a valor de mercado** y **contables**.

## Carteras, Markowitz y CML

- [ ] Si te dan número de acciones y cotización, calcula primero $V_i = N_i \times P_i$ y saca los pesos $x_i = V_i / V_T$.
- [ ] No mezcles porcentaje y tanto por uno dentro de $\sigma^2(R_P)$; incluye el factor 2 en todos los pares $i < j$.
- [ ] Comprueba que $\sigma_P \le \sum x_i \sigma_i$, y en CMV con dos activos comprueba que $\sigma_{\min}$ mejora la varianza de los extremos.
- [ ] En cartera mixta con endeudamiento del porcentaje $k$: $x_1 = -k$ en $r_f$ y $x_2 = 1 + k$ en la cartera arriesgada.

## CAPM, SML y betas

- [ ] Para dictaminar valoración: compara $E(R_i^{\text{ofrecida}})$ con $r_i^{\text{CAPM}}$. Por encima de la SML = infravalorada (comprar); por debajo = sobrevalorada (vender).
- [ ] Con empresas comparables: primero desapalanca $\beta_E^{\text{comp}} \to \beta_A$ con su $D/E$; luego calcula $r_A$ o reapalanca al $D/E$ propio.
- [ ] Verifica que $\sum (\text{contribuciones relativas al riesgo}) = 100\%$.

## Fases, riesgo específico y equivalentes ciertos

- [ ] En pruebas piloto por fases: valora primero la fase madura a $r_{\text{medio}}$ en $t = T$, multiplica por $p$ (y $0$ en fracaso) y descuenta a $r_{\text{alto}}$ hasta $t = 0$.
- [ ] Riesgos específicos (licencias, fallos técnicos) ajustan el flujo esperado en el numerador, nunca la tasa $r_A$.
- [ ] En equivalentes ciertos: $EC_t = C_t \left(\frac{1+r_f}{1+r}\right)^t < C_t$ siempre que $r > r_f$, y $\sum \frac{EC_t}{(1+r_f)^t} = \sum \frac{C_t}{(1+r)^t}$.

## $CMPC^*$, $VAA$ y bloque Tema 7

- [ ] En $CMPC^*$, pesos siempre a **valores de mercado**; el escudo fiscal $(1 - t_c)$ solo multiplica a $r_D$, nunca a $r_P$ ni a $r_E$.
- [ ] Si cambia $D/V$ con el mismo riesgo económico, aplica los tres pasos: $r_A \to r'_E \to CMPC^{*\prime}$.
- [ ] En $VAA$: $VAN_{\text{caso base}}$ se descuenta a $r_A$; $AF_t$ se descuenta a $r_D$ (deuda fija) o a $r_A$ (deuda reequilibrada); comisiones de apertura netas van como $-\text{Comisión}(1 - t_c)$ en $t = 0$.
- [ ] Si entra arbitraje MM (Tema 7): calcula $E = V - D$, saca $\alpha = \text{Inversión}/E$ y comprueba que inversión neta y flujos coinciden en ambos caminos.
