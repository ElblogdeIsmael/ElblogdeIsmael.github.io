\part{Formulario y repaso final}

# Formulario consolidado

## Tema 1. Objetivo y decisiones financieras

El objetivo financiero es maximizar el valor de mercado de las acciones. Las tres decisiones básicas son inversión, financiación y política de dividendos. En un mercado de capitales perfecto con un tipo único, la decisión de inversión es independiente de las preferencias de consumo (separación de Fisher):

$$VAN = -I_0 + \sum_{t=1}^{n}\frac{FC_t}{(1+r)^t}.$$

El VAN mide la riqueza adicional que el proyecto aporta después de remunerar el coste de oportunidad. Si $VAN>0$, conviene aceptar; si $VAN=0$, es indiferente; si $VAN<0$, conviene rechazar.

## Tema 2. Valor actual y valoración de activos

### Valor actual y Fisher

$$VA=\sum_{t=1}^{n}\frac{FC_t}{(1+r)^t},\qquad VAN=VA-I_0.$$

$$(1+r_{nom})=(1+r_{real})(1+\pi)\quad\Longrightarrow\quad r_{real}=\frac{1+r_{nom}}{1+\pi}-1.$$

### Bonos

Precio con TIR única:

$$P_0=\sum_{t=1}^{T}\frac{C}{(1+y)^t}+\frac{N}{(1+y)^T}=C\frac{1-(1+y)^{-T}}{y}+\frac{N}{(1+y)^T}.$$

Relación cupón-rentabilidad: si $c=y$, el bono cotiza a la par; si $c>y$, sobre la par; si $c<y$, bajo la par.

Valoración con la ETTI:

$$P_0=\sum_{t=1}^{T}\frac{FC_t}{(1+r_t)^t}.$$

Tipos forward:

$$(1+r_t)^t=(1+r_{t-1})^{t-1}(1+f_{t-1,t})\quad\Longrightarrow\quad f_{t-1,t}=\frac{(1+r_t)^t}{(1+r_{t-1})^{t-1}}-1.$$

Duración de Macaulay, duración modificada y convexidad:

$$D=\frac{\sum_{t=1}^{T}t\,\dfrac{FC_t}{(1+y)^t}}{P_0},\qquad D^*=\frac{D}{1+y},$$

$$\frac{\Delta P}{P}\approx-D^*\Delta y+\frac{1}{2}C_{vex}(\Delta y)^2,\qquad C_{vex}=\frac{1}{P_0(1+y)^2}\sum_{t=1}^{T}t(t+1)\frac{FC_t}{(1+y)^t}.$$

### Acciones

$$P_0=\sum_{t=1}^{\infty}\frac{Div_t}{(1+r_E)^t}.$$

Crecimiento sostenible y Gordon-Shapiro:

$$g=b\cdot ROE,\qquad b=1-payout,$$

$$P_0=\frac{Div_1}{r_E-g}\quad (g<r_E),\qquad r_E=\frac{Div_1}{P_0}+g.$$

Descomposición del precio y VAOC:

$$P_0=\frac{BPA_1}{r_E}+VAOC,\qquad VAOC=P_0-\frac{BPA_1}{r_E}.$$

El VAOC es positivo solo si $ROE>r_E$; es cero si $ROE=r_E$ y negativo si $ROE<r_E$.

PER:

$$PER=\frac{P_0}{BPA_1}=\frac{1}{r_E}+\frac{VAOC}{BPA_1}.$$

## Tema 3. Criterios de selección de inversiones

$$VAN=-I_0+\sum_{t=1}^{n}\frac{FC_t}{(1+r)^t}.$$

$$TIR:\quad 0=-I_0+\sum_{t=1}^{n}\frac{FC_t}{(1+TIR)^t}.$$

Plazo de recuperación: número de periodos hasta que la suma de flujos iguala la inversión inicial. No descuenta ni considera flujos posteriores.

Rentabilidad contable media:

$$RCM=\frac{\text{beneficio contable medio}}{\text{inversión media o inicial}}.$$

Valor anual equivalente (VAE) y Coste anual equivalente (CAE):
 
$$VAE = \frac{VAN}{a_{\overline{n}|r}} = \frac{VAN}{\dfrac{1-(1+r)^{-n}}{r}}$$
 
$$CAE = \frac{VA(\text{costes})}{a_{\overline{n}|r}}$$
 
Para proyectos mutuamente excluyentes de distinta duración: si se comparan costes, se elige el menor CAE; si se comparan ingresos/beneficios, se elige el mayor VAE.

## Tema 4. Flujos de caja

Flujo de caja libre operativo:

$$FCF=BAIT(1-t_c)+Amortizaci\acute{o}n-\Delta FM-CAPEX.$$

Flujo neto de caja para valorar un proyecto:

$$FNC_t=(Ingresos-Costes)(1-t_c)+t_c\cdot Amortizaci\acute{o}n-\Delta FM_t.$$

No se restan los intereses: su efecto está en la tasa de descuento. La amortización no es una salida de caja, pero genera ahorro fiscal.

Fondo de maniobra:

$$FM=Activo\ corriente\ operativo-Pasivo\ corriente\ operativo,$$

$$\Delta FM_t=FM_t-FM_{t-1}.$$

Un aumento de FM se resta del flujo; una disminución se suma. El FM se recupera al final del proyecto.

Valor residual neto:

$$VR_{neto}=VR-(VR-VNC)t_c\quad\text{si }VR>VNC,$$

$$VR_{neto}=VR+(VNC-VR)t_c\quad\text{si }VR<VNC.$$

Reglas: excluir costes hundidos; incluir costes de oportunidad; usar flujos incrementales; ser coherente con la inflación (nominal con nominal, real con real).

## Tema 5. Carteras, CML y CAPM

Rentabilidad y varianza de una cartera:

$$E(R_P)=\sum_{i=1}^{N}w_iE(R_i),\qquad \sigma^2(R_P)=\sum_{i=1}^{N}\sum_{j=1}^{N}w_iw_j\operatorname{Cov}(R_i,R_j).$$

Para dos títulos:

$$\sigma^2(R_P)=w_A^2\sigma_A^2+w_B^2\sigma_B^2+2w_Aw_B\rho_{AB}\sigma_A\sigma_B.$$

Cartera de mínima varianza:

$$w_A^{min}=\frac{\sigma_B^2-\operatorname{Cov}_{AB}}{\sigma_A^2+\sigma_B^2-2\operatorname{Cov}_{AB}},\qquad w_B=1-w_A.$$

Ley de la covarianza media con $N$ títulos equiponderados:

$$\sigma^2(R_P)=\frac{VM}{N}+CM\left(1-\frac{1}{N}\right)\xrightarrow{N\to\infty}CM.$$

Beta y CAPM:
 
$$\beta_i=\frac{\operatorname{Cov}(R_i,R_M)}{\sigma^2(R_M)},\qquad r_i=r_f+\beta_i[E(R_M)-r_f].$$
 
Descomposición de la varianza (modelo de índice único):
 
$$\sigma^2_i = \beta_i^2 \sigma^2_M + \sigma^2_\varepsilon$$
 
Coeficiente de determinación ($R^2$):
 
$$R^2 = \frac{\beta_i^2 \sigma^2_M}{\sigma^2_i} = \frac{\text{riesgo sistemático}}{\text{riesgo total}}$$
 
Alfa de Jensen:
 
$$\alpha_i = E(R_i) - [r_f + \beta_i(E(R_M) - r_f)]$$
 
CML (carteras eficientes):

$$E(R_P)=r_f+\frac{E(R_M)-r_f}{\sigma(R_M)}\sigma(R_P).$$

SML (cualquier título o cartera):

$$E(R_i)=r_f+\beta_i[E(R_M)-r_f].$$

Si el título está por encima de la SML, está infravalorado; si está por debajo, sobrevalorado.

## Tema 6. Presupuesto de capital y riesgo

Coste y beta de los activos:

$$r_A=\frac{D}{V}r_D+\frac{E}{V}r_E,\qquad \beta_A=\frac{D}{V}\beta_D+\frac{E}{V}\beta_E,\qquad V=D+E.$$

Desapalancar y reapalancar betas:

$$\beta_A=\frac{\beta_E+\frac{D}{E}\beta_D}{1+\frac{D}{E}}\quad\text{(con }D/E\text{ del comparable)},$$

$$\beta_E=\beta_A+\frac{D}{E}(\beta_A-\beta_D).$$

Apalancamiento operativo:

$$\beta_{activos}=\beta_{ingresos}\left(1+\frac{VA(CF)}{VA(Activos)}\right).$$

Equivalentes ciertos:

$$EC_t=C_t\left(\frac{1+r_f}{1+r}\right)^t=\alpha_tC_t,\qquad VA=\sum_{t=1}^{n}\frac{EC_t}{(1+r_f)^t}.$$

Proyectos por fases: descontar la fase madura a su tasa y traer el resultado al momento inicial a la tasa de la fase de mayor riesgo. No añadir primas subjetivas a la tasa: el riesgo específico se corrige en los flujos esperados.

## Tema 7. Política de endeudamiento
 
MM sin impuestos:
 
$$V_L=V_U,\qquad r_E=r_A+\frac{D}{E}(r_A-r_D),\qquad \beta_E=\beta_A+\frac{D}{E}(\beta_A-\beta_D).$$
 
El CMPC es constante e igual a $r_A$; la estructura de capital es irrelevante.
 
MM con impuestos (deuda perpetua):
 
$$V_L=V_U+t_cD,\qquad r_E=r_A+\frac{D}{E}(1-t_c)(r_A-r_D).$$
 
**Convención UGR (Miles-Ezzell, usada en Tema 8):** en el CMPC y los 3 pasos se usa MM-II **sin** $t_c$ en $r_E$ ($r_E = r_A + \frac{D}{E}(r_A - r_D)$), y solo el CMPC incorpora $(1-t_c)$ en la deuda. MM con impuestos (Tema 7) incluye $(1-t_c)$ en la fórmula de $r_E$.
 
Escudo fiscal anual: $t_c\,r_DD$. Su valor actual con deuda perpetua y fija es $t_cD$.
 
### Política de dividendos
 
Irrelevancia MM: $V_L = V_U$ (mercados perfectos).
 
Modelo de Lintner (ajuste parcial):
 
$$Div_t = Div_{t-1} + s \cdot (payout_{objetivo} \cdot BPA_t - Div_{t-1})$$
 
donde $s$ = velocidad de ajuste (0 < $s$ < 1).

Trade-off:

$$V_L=V_U+VA(\text{ahorros fiscales})-VA(\text{costes de insolvencia}).$$

El óptimo se alcanza cuando el ahorro fiscal marginal iguala el aumento del valor actual de los costes de insolvencia. En dificultades financieras, los accionistas prefieren proyectos arriesgados (traslación de riesgos) y los obligacionistas proyectos seguros.

## Tema 8. CMPC después de impuestos, VAA y opciones reales
 
CMPC después de impuestos:
 
$$CMPC^*=r_D(1-t_c)\frac{D}{V}+r_E\frac{E}{V}\quad\left(+\ r_P\frac{P}{V}\text{ si hay preferentes}\right).$$
 
Paridad put-call (opciones europeas, sin dividendos):
 
$$C - P = S_0 - E e^{-r_f t}$$

Método de los tres pasos cuando cambia $D/V$:

$$r_A=r_D\frac{D}{V}+r_E\frac{E}{V},$$

$$r_E'=r_A+\frac{D'}{E'}(r_A-r_D'),$$

$$CMPC^{*\prime}=r_D'(1-t_c)\frac{D'}{V'}+r_E'\frac{E'}{V'}.$$

Valor Actual Ajustado:

$$VAA=VAN_{base}(r_A)+VA(\text{efectos de la financiación}).$$

Con deuda fija, los ahorros fiscales se descuentan a $r_D$; con deuda reequilibrada, a $r_A$. La comisión de apertura se resta neta de impuestos: $Comision(1-t_c)$.

Opciones reales:

$$VAN_{ampliado}=VAN_{estatico}+Prima_{opcion}.$$

En un árbol binomial de un periodo:

$$p=\frac{S_0(1+r_f)-S_d}{S_u-S_d},\qquad C_0=\frac{pC_u+(1-p)C_d}{1+r_f}.$$

La opción de crecimiento es una call; la de abandono es una put con precio de ejercicio igual al valor de liquidación.

# Lista de comprobación para el examen

1. Leer el enunciado dos veces y anotar qué se pide exactamente: ¿VAN, TIR, precio, CMPC, VAA, beta o estructura?
2. Identificar el tema y la fórmula base. Escribirla antes de sustituir para no mezclar unidades.
3. Comprobar si los valores son de mercado o contables. En $r_A$, $\beta_A$ y CMPC se usan valores de mercado.
4. En flujos de caja: excluir costes hundidos, incluir costes de oportunidad, no restar intereses, tratar bien el FM y el valor residual.
5. En renta fija: si el cupón es menor que la rentabilidad exigida, el precio está bajo la par. Si se vende antes del vencimiento, usar el plazo residual.
6. En acciones: distinguir $Div_0$ de $Div_1$; comprobar $g<r_E$; si hay varias etapas, descontar el valor terminal en el año correcto.
7. En carteras: ponderar por valores de mercado; la beta de la cartera es la media ponderada de betas.
8. En CAPM: si el título está por encima de la SML, infravalorado; por debajo, sobrevalorado.
9. En MM: sin impuestos $V_L=V_U$ y el CMPC no cambia; con impuestos $V_L=V_U+t_cD$ y el CMPC baja por el escudo fiscal, hasta que aparecen costes de insolvencia.
10. En VAA: separar el VAN del caso base (a $r_A$) del valor actual de la financiación. No mezclar la tasa de descuento del escudo fiscal con la del proyecto.
11. Verificar el resultado con una comprobación rápida: suma de pesos, CMPC entre $r_D$ y $r_E$, VAN con signo coherente, precio del bono entre descuento y prima.
12. Escribir la interpretación económica en una frase: qué decisión se toma y por qué.
