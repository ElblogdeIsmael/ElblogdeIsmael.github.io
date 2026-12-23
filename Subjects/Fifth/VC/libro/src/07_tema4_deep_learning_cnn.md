# Deep Learning y Redes Convolucionales

## Tema 4: Fundamentos, Aritmética de Capas y Arquitecturas CNN

Este capítulo desarrolla los contenidos de los bloques `4.1.Intro_to_DeepLearning`, `4.2.DL_quizzes` y `4.3.ImageClassificationArchitectures`, junto con la resolución paso a paso de los ejercicios numéricos de dimensiones, parámetros y operaciones trabajados en clase (`vc-vistoenclase.md`).

\vspace{0.4cm}

### 1. Aprendizaje Profundo y Neurona Artificial

La inteligencia artificial distingue de forma orientativa entre sistemas **simbólicos** (GOFAI, basados en reglas y símbolos manipulables explícitamente) y sistemas **subsimbólicos o conexionistas** (como las redes neuronales, donde el conocimiento queda distribuido en millones de pesos aprendidos desde datos; `4.1`, diapo. 7). Existen también enfoques híbridos neurosimbólicos.

Una neurona artificial calcula una combinación afín de sus entradas seguida de una activación: $y = \phi(\mathbf{w}^T \mathbf{x} + b)$. Las redes profundas aprenden **representaciones jerárquicas** con múltiples niveles de abstracción (`4.1`, diapos. 9-12; LeCun et al., 2015): en visión, las primeras capas captan bordes y colores, las intermedias partes de objetos y las últimas conceptos semánticos completos. Aunque históricamente se inspiraron en las células simples y complejas de la corteza visual primaria V1 (Hubel y Wiesel; Neocognitron de Fukushima, 1980), una red moderna se entiende mejor como una composición diferenciable de operaciones matemáticas (`4.1`, diapos. 11, 35-36).

Antes de 2012 predominaban redes superficiales con una sola capa oculta (dos capas de pesos) amparadas en el **Teorema de Aproximación Universal** (`4.1`, diapos. 33-34; Bishop, 2006, Cap. 5). Ese teorema garantiza **expresividad** sobre dominios compactos con suficientes neuronas y activaciones no polinómicas (sigmoide, tanh, ReLU (Rectified Linear Unit, unidad lineal rectificada)), pero no garantiza **optimización** (hallar los pesos con gradiente) ni **generalización** (rendir bien fuera de muestra). Las arquitecturas profundas suelen representar funciones complejas con muchos menos parámetros que una red ancha de una sola capa.

El despegue a partir de **AlexNet (2012)** en ILSVRC (ImageNet Large Scale Visual Recognition Challenge, reto de reconocimiento visual a gran escala de ImageNet) (error top-5 del 15,3 % con datos extra y 16,4 % solo con competición, frente al 26,2 % del segundo mejor método clásico) se debió a la convergencia de tres factores (`4.1`, diapo. 25; `4.3`, diapos. 8-14): grandes conjuntos etiquetados (ImageNet: $\sim 14\text{M}$ imágenes en $\sim 20\text{K}$ clases; reto ILSVRC: $1{,}2\text{M}$ de entrenamiento en $1.000$ clases), cómputo masivo en GPU (Graphics Processing Unit, unidad de procesamiento gráfico) y mejoras algorítmicas (ReLU, *dropout*, *data augmentation*).

\vspace{0.4cm}

### 2. Capas Convolucionales, Pooling y Activaciones

Una **red neuronal convolucional (ConvNet o CNN)** es una red neuronal que incluye la operación de convolución en al menos una de sus capas para procesar datos con estructura de rejilla (`4.1`, diapo. 37). Frente a una capa totalmente conectada (*Fully Connected*, FC), las capas convolucionales aportan cuatro ventajas (`4.1`, diapos. 48-51):

1. **Conectividad dispersa (*sparse connectivity*):** cada neurona de salida solo se conecta con una región local de la entrada (su campo receptivo), reduciendo conexiones y operaciones.
2. **Compartición de pesos (*weight sharing*):** el mismo filtro se desliza por toda la imagen. Esto introduce un **sesgo inductivo** (*inductive bias*: invarianza espacial de los patrones locales y dependencia entre píxeles vecinos) y reduce drásticamente el número de parámetros frente a una capa densa, que además depende de la resolución de entrada (`4.1`, diapo. 49).
3. **Representaciones equivariantes a la traslación:** una convolución estándar con *stride* 1 es equivariante ante desplazamientos ($f(g(x)) = g(f(x))$), salvo posibles efectos de borde según el *padding*. **No es equivariante** ni a rotación ni a escalado (`4.1`, diapo. 50; `Examen 24-25`, P13).
4. **Entradas de tamaño espacial variable:** una capa convolucional acepta cualquier alto y ancho si coincide el número de canales (la restricción de tamaño fijo aparece si se conecta a una capa FC con *flatten*, salvo si se usa *Global Average Pooling*; `4.1`, diapo. 51).

\vspace{0.3cm}

#### Activaciones No Lineales y Salida Softmax

Sin activaciones no lineales, encadenar convoluciones o capas densas equivale algebraicamente a una sola transformación afín (`4.1`, diapo. 54; `4.2`, Q23). Las activaciones clásicas (sigmoide logística y tanh) saturan en valores extremos donde su derivada tiende a cero, provocando el **desvanecimiento del gradiente (*vanishing gradient*)** en redes profundas (`4.1`, diapo. 53; `4.2`, Q24).

**ReLU** ($\max(0, x)$) mantiene derivada $1$ en la zona positiva y acelera la convergencia ($6\times$ más rápida que tanh en CIFAR-10 en AlexNet), aunque sufre el problema de las **neuronas muertas (*dying ReLU*)**: si una unidad queda siempre en zona negativa, su gradiente es nulo y deja de participar en el aprendizaje, reduciendo el número de unidades activas (`4.1`, diapo. 53; `4.2`, Q25). Variantes como Leaky ReLU o PReLU (Parametric ReLU, ReLU paramétrica) evitan la pendiente nula para $x < 0$.

En la salida multiclase se aplica **Softmax** sobre los *logits* para obtener puntuaciones positivas que suman 1 (`4.1`, diapos. 68-69; `4.2`, Q9). Esas salidas **no están necesariamente bien calibradas** (una confianza del 90 % no garantiza un 90 % de acierto). Para calibrar sobre validación sin reentrenar la red se emplea **temperature scaling** (escalar *logits* por $1/T$: $T > 1$ suaviza y $T < 1$ afila, sin alterar la clase predicha) o **Platt scaling** (sigmoide logística binaria; `4.1`, diapo. 69).

\vspace{0.3cm}

#### Variantes de Convolución, Pooling y Flatten

- **Convolución $1\times 1$:** proyecta o combina linealmente los canales en cada posición espacial sin alterar $(H, W)$. Permite reducir profundidad antes de filtros $3\times 3$ o $5\times 5$ (cuellos de botella o *bottlenecks*) ahorrando operaciones y parámetros (`4.1`, diapo. 61).
- **Convolución dilatada (*atrous*):** inserta huecos entre coeficientes del kernel para **ampliar el campo receptivo sin aumentar el número de parámetros** (`4.2`, Q42).
- **Convolución *depthwise separable* (Xception):** desacopla una convolución estándar en una convolución espacial independiente por cada canal (*depthwise*) seguida de una convolución $1\times 1$ (*pointwise*; `4.3`, diapo. 35).
- **Convolución 3D:** desliza filtros en alto, ancho y tiempo (útil en vídeo o datos volumétricos; `4.1`, diapos. 62-63).
- **Pooling (*MaxPool*, *AvgPool*, *Global Average Pooling*):** reduce resolución espacial, introduce cierta invariancia local a pequeñas traslaciones y carece de parámetros entrenables (`4.1`, diapos. 64-65; `4.2`, Q10). El **Global Average Pooling (GAP)** promedia cada canal completo ($B\times C\times H\times W \to B\times C\times 1\times 1$), sustituyendo grandes capas FC y permitiendo entradas de tamaño variable (`4.1`, diapo. 65; `4.2`, Q37, Q48).
- **Flatten:** reorganiza un tensor 3D $(H, W, C)$ en un vector 1D de tamaño $H \cdot W \cdot C$ para conectarlo a una capa FC; aporta **0 parámetros** (`4.1`, diapo. 67).

\vspace{0.4cm}

### 3. Cálculo de Dimensiones, Parámetros, FLOPs y Campo Receptivo

Estas cuatro cuentas aparecen de forma fija en los exámenes de la asignatura (`vc-vistoenclase.md`; `4.1`, diapos. 55-61; `4.2`, Q20, Q21, Q29, Q46, Q47).

\vspace{0.3cm}

#### 3.1. Fórmulas Generales

Para una entrada cuadrada $N \times N \times C_{\text{in}}$, $K$ filtros de tamaño $F \times F$, *padding* $P$ y *stride* $S$:

1. **Dimensión espacial de salida** (`4.1`, diapo. 58; `4.2`, Q20, Q46, Q47):
   $$O = \left\lfloor \frac{N + 2P - F}{S} \right\rfloor + 1 = \left\lceil \frac{N + 2P - F + 1}{S} \right\rceil$$
   El volumen de salida mide $O \times O \times K$ (la profundidad la fija el número de filtros $K$, nunca $C_{\text{in}}$).

2. **Parámetros entrenables por tipo de capa** (`4.1`, diapos. 58-60; `4.2`, Q21; `Examen 25-26`, P9):
   - **Conv2D:** cada filtro tiene $F_h \cdot F_w \cdot C_{\text{in}}$ pesos y $1$ sesgo (*bias*). Total:
     $$\text{Params}_{\text{Conv}} = (F_h \cdot F_w \cdot C_{\text{in}} + 1) \cdot C_{\text{out}}$$
   - **Batch Normalization (`BN`):** aprende $\gamma$ (escala) y $\beta$ (desplazamiento) por cada canal:
     $$\text{Params}_{\text{BN}} = 2 \cdot C$$
     *(Cuidado de examen: $\mu$ y $\sigma^2$ son medias móviles de estado usadas en inferencia, **no** son parámetros entrenables; contar $4C$ es un distractor clásico en `Examen 25-26`, P9).*
   - **Fully Connected (`FC`):** $\text{Params}_{\text{FC}} = (N_{\text{in}} + 1) \cdot N_{\text{out}}$ (incluyendo sesgos).
   - **ReLU, Pooling, Dropout, Flatten:** **0** parámetros entrenables.

3. **Multiplicaciones y FLOPs (Floating Point Operations, operaciones de punto flotante)** (`4.1`, diapo. 60; `vc-vistoenclase.md`):
   Para obtener cada uno de los $O \cdot O \cdot C_{\text{out}}$ elementos de salida se hace el producto escalar entre un parche y un filtro de tamaño $F_h \cdot F_w \cdot C_{\text{in}}$:
   $$\text{Mults} = (O_h \cdot O_w \cdot C_{\text{out}}) \cdot (F_h \cdot F_w \cdot C_{\text{in}})$$
   Cada elemento requiere $F_h F_w C_{\text{in}}$ multiplicaciones y $(F_h F_w C_{\text{in}} - 1)$ sumas internas más $1$ suma del *bias* ($= F_h F_w C_{\text{in}}$ sumas), por lo que $\text{FLOPs} = 2 \cdot \text{Mults}$ (o $\text{Mults}$ MACs (Multiply-Accumulate Operations, operaciones de multiplicación-acumulación)).

4. **Campo receptivo efectivo de convoluciones $3\times 3$ apiladas ($S=1$):**
   La primera capa ve $3\times 3$, la segunda $5\times 5$, la tercera $7\times 7$; tras $L$ capas consecutivas de $3\times 3$ con *stride* 1 sin *pooling*, el campo receptivo es $(2L + 1) \times (2L + 1)$ (`4.3`, diapo. 14). Para cubrir una entrada de $224 \times 224$ hacen falta $2L + 1 \ge 224 \implies L \ge 111.5$, es decir, **$112$ capas** (`Examen 24-25`, P10).

\vspace{0.3cm}

#### 3.2. Ejercicio Tipo Completo (`vc-vistoenclase.md`)

**Enunciado:** Volumen de entrada $32 \times 32 \times 3$, con $10$ filtros $5 \times 5$, *stride* $S = 1$ y *padding* $P = 2$.

1. **Volumen de salida:**
   $O = \lfloor (32 + 2\cdot 2 - 5)/1 \rfloor + 1 = 31 + 1 = 32$. Con $K = 10$ filtros, la salida mide **$32 \times 32 \times 10$** ($32 \cdot 32 \cdot 10 = 10.240$ neuronas de salida).
2. **Parámetros entrenables:**
   Cada filtro tiene $5 \cdot 5 \cdot 3 = 75$ pesos más $1$ sesgo ($76$ parámetros). Con $10$ filtros: $76 \cdot 10 = \mathbf{760}$ parámetros.
3. **Multiplicaciones y FLOPs:**
   Por cada salida: $75$ multiplicaciones y $74 + 1 = 75$ sumas. En total:
   $$\text{Mults} = 75 \cdot 10.240 = 768.000, \qquad \text{Sumas} = 75 \cdot 10.240 = 768.000$$
   $$\text{FLOPs} = 768.000 + 768.000 = \mathbf{1.536.000\text{ FLOPs}}$$

\vspace{0.3cm}

#### 3.3. Cálculo Completo de Parámetros de una Arquitectura de Examen (`Examen 24-25`, P12)

Dada la red sobre entrada $32\times 32\times 3$ (todas las Conv con *padding* 1 y *stride* 1):

| Capa | Kernel | Dimensión entrada / salida | Canales | Cálculo de parámetros | Total |
|---|---|---|---|---|---|
| Conv 1 | $3\times 3$ | $32\times 32 \to 32\times 32$ | $3 \to 64$ | $(3\cdot 3\cdot 3 + 1)\cdot 64 = 28 \cdot 64$ | $1.792$ |
| ReLU + BN 1 | - | $32\times 32$ | $64$ | $0 + 2 \cdot 64$ | $128$ |
| Conv 2 | $3\times 3$ | $32\times 32 \to 32\times 32$ | $64 \to 64$ | $(3\cdot 3\cdot 64 + 1)\cdot 64 = 577 \cdot 64$ | $36.928$ |
| ReLU + BN 2 | - | $32\times 32$ | $64$ | $0 + 2 \cdot 64$ | $128$ |
| MaxPooling | $2\times 2$ | $32\times 32 \to 16\times 16$ | $64$ | - | $0$ |
| Conv 3 | $3\times 3$ | $16\times 16 \to 16\times 16$ | $64 \to 64$ | $(3\cdot 3\cdot 64 + 1)\cdot 64$ | $36.928$ |
| ReLU + BN 3 | - | $16\times 16$ | $64$ | $0 + 2 \cdot 64$ | $128$ |
| Conv 4 | $3\times 3$ | $16\times 16 \to 16\times 16$ | $64 \to 64$ | $(3\cdot 3\cdot 64 + 1)\cdot 64$ | $36.928$ |
| ReLU + BN 4 | - | $16\times 16$ | $64$ | $0 + 2 \cdot 64$ | $128$ |
| MaxPooling | $2\times 2$ | $16\times 16 \to 8\times 8$ | $64$ | - | $0$ |
| Flatten + FC 1 | - | $8\cdot 8\cdot 64 = 4096 \to 128$ | - | $4096 \cdot 128 + 128$ | $524.416$ |
| BN + Drop + ReLU | - | $128$ | - | $2 \cdot 128 + 0 + 0$ | $256$ |
| FC 2 (salida) | - | $128 \to 25$ | - | $128 \cdot 25 + 25$ | $3.225$ |

Sumando la última columna: $1792 + 128 + 36928 + 128 + 36928 + 128 + 36928 + 128 + 524416 + 256 + 3225 = \mathbf{640.985}$ parámetros entrenables.

\vspace{0.3cm}

#### 3.4. Ahorro de Multiplicaciones con Convoluciones $1\times 1$ (`Examen 25-26`, P11)

Se quiere pasar de un volumen $28\times 28\times 192$ a $28\times 28\times 32$ (*same*, *stride* 1):

- **(i) Sin convolución $1\times 1$** ($32$ filtros $5\times 5$ directos):
  $$\text{Mults}_{(i)} = 5\cdot 5 \cdot 192 \cdot 28 \cdot 28 \cdot 32 = 120.422.400$$
- **(ii) Con *bottleneck* $1\times 1$** ($16$ filtros $1\times 1$ seguidos de $32$ filtros $5\times 5$):
  $$\text{Mults}_{(ii)} = (1\cdot 1 \cdot 192 \cdot 28 \cdot 28 \cdot 16) + (5\cdot 5 \cdot 16 \cdot 28 \cdot 28 \cdot 32) = 2.408.448 + 10.035.200 = 12.443.648$$
- **Ratio de ganancia:** $120.422.400 / 12.443.648 \approx \mathbf{9.68}$ veces menos multiplicaciones.

\vspace{0.4cm}

### 4. Entrenamiento, Normalización y Regularización

#### Backpropagation frente a Descenso de Gradiente

Es una pregunta fija de examen (`vc-vistoenclase.md`; `4.1`, diapo. 74; `4.2`, Q32):

- **Backpropagation** calcula eficientemente el vector gradiente $\nabla_\theta \mathcal{L}$ aplicando de forma sistemática la **regla de la cadena** desde la salida hacia atrás.
- **Descenso de gradiente** es el método de optimización que actualiza los pesos ($\theta \leftarrow \theta - \eta \nabla_\theta \mathcal{L}$) usando los gradientes calculados por *backpropagation*.

\vspace{0.3cm}

#### Optimizadores, Batch Size y Política 1cycle

- **SGD (Stochastic Gradient Descent, descenso de gradiente estocástico) con momento:** acumula una media móvil de gradientes pasados para amortiguar oscilaciones (`4.1`, diapo. 78). Combinar *learning rate* muy alto con momento muy alto puede hacer divergir el entrenamiento (`Examen 25-26`, P7).
- **Adam (Adaptive Moment Estimation, estimación de momento adaptativo):** combina momento y tasas adaptativas por parámetro (RMSProp + momento).
- **AdamW (Adam with Weight Decay, Adam con decaimiento de pesos)** (Loshchilov y Hutter, 2019): desacopla el decaimiento de pesos (*weight decay*) del paso adaptativo de gradiente de Adam, mejorando la generalización (`4.1`, diapo. 78).
- **Tamaño de *batch* y *learning rate*:** *batches* grandes dan gradientes menos ruidosos y mayor paralelismo en GPU, pero reducen el número de actualizaciones por época y tienden a converger hacia mínimos agudos (*sharp minima*) con peor generalización si no se ajusta el entrenamiento (Keskar et al., 2017; Hoffer et al., 2017; `4.1`, diapos. 115-118). Reducir demasiado el *learning rate* o aumentar mucho el *batch* reduce la estocasticidad regularizadora de SGD y puede favorecer el sobreajuste (Smith et al., 2018; `Examen 24-25`, P7).
- **Política *1cycle*** (Leslie Smith, 2018): en un único ciclo sobre todo el entrenamiento, primero **aumenta** el *learning rate* mientras **disminuye** el momento, y luego **disminuye** el *learning rate* hasta valores muy pequeños mientras vuelve a **subir** el momento (`4.1`, diapo. 120; `4.2`, Q52; `Examen 25-26`, P7). El *Learning Rate Finder* hace una corrida corta aumentando $\eta$ progresivamente para localizar el rango estable antes de que la pérdida diverja (`4.2`, Q51).

\vspace{0.3cm}

#### Diagnóstico de Curvas de Aprendizaje

- **Pérdida plana en $-\ln(1/C)$** (p. ej. $\approx 2.30$ con $C=10$ clases y entropía cruzada): la red predice probabilidades casi uniformes, no está aprendiendo (`4.1`, diapo. 86).
- **Validación mejor que entrenamiento** (`val_loss < train_loss`): puede deberse a un conjunto de validación más fácil, a un **data augmentation agresivo** aplicado solo en entrenamiento, a la activación de **dropout** en entrenamiento (desactivado en validación) o a que la pérdida de entrenamiento se promedia a lo largo de la época (`4.1`, diapo. 89; `4.2`, Q18; `Examen 25-26`, P6).
- **Curvas oscilantes y validación descorrelacionada:** un conjunto de validación muy pequeño presenta varianza elevada y poca representatividad (`4.2`, Q16). Con *batch size* pequeño ($bs=2$ frente a $bs=128$) la curva de pérdida oscila mucho más (`4.2`, Q17).

\vspace{0.3cm}

#### Batch Normalization y Dropout

**Batch Normalization (BN)** normaliza cada canal usando la media y varianza del mini-lote durante el entrenamiento y aprende dos parámetros $\gamma, \beta$ por canal ($y = \gamma \hat{x} + \beta$; para recuperar la identidad con $\varepsilon = 0$, aprende $\gamma = \sigma, \beta = \mu$ si normaliza sin deshacer, o en la forma estándar normalizada $\gamma = 1, \beta = 0$ si $\hat{x}=x$ cuando $\mu=0, \sigma=1$; `4.2`, Q33). Durante la **inferencia**, BN **no** usa las estadísticas del lote de test, sino medias móviles exponenciales calculadas durante el entrenamiento ($\text{moving}_t = (1-\alpha)\text{moving}_{t-1} + \alpha \mu_t$, con $\alpha = 0.1$ en PyTorch; `4.1`, diapo. 91). Existen variantes que no dependen del tamaño de *batch*: LayerNorm (por ejemplo entero), InstanceNorm (por canal y ejemplo) y GroupNorm (por grupos de canales y ejemplo; `4.1`, diapo. 93).

En **Dropout**, sea $p$ la probabilidad de **apagar** una unidad (`4.1`, diapos. 94-96; `Examen 25-26`, P8):

- **Dropout clásico:** en entrenamiento se mantienen activas con probabilidad $1-p$ sin escalar; en **inferencia**, todas las unidades permanecen presentes y sus activaciones o pesos se multiplican por **$1 - p$** (si el enunciado define $p$ como probabilidad de *mantener* la unidad, como en Quiz 22 de `4.2`, se multiplica por $p$).
- **Inverted Dropout (estándar en PyTorch):** en entrenamiento las unidades supervivientes se dividen por $1-p$ para mantener la esperanza invariante, de modo que en inferencia no se escala nada.

Dropout añade **0 parámetros** entrenables, puede aplicarse tanto en capas FC como en convolucionales (`nn.Dropout2d` apaga canales completos) y ralentiza ligeramente cada iteración de entrenamiento por generar y multiplicar máscaras aleatorias (`4.2`, Q12).

\vspace{0.4cm}

### 5. Arquitecturas Clásicas de Clasificación

La evolución de las CNN en ImageNet sigue una línea clara de eficiencia y profundidad (`4.3`, diapos. 5-58):

1. **LeNet-5 (LeCun et al., 1998):** entrada $32\times 32$, filtros $5\times 5$, submuestreo $2\times 2$ entrenable, conexiones parciales en C3, activación tanh y salida RBF (Radial Basis Function, función de base radial) euclídea. Solo $\sim 60.000$ parámetros (`4.3`, diapo. 5).
2. **DanNet (Cireșan et al., 2011):** ensamble de 25 CNN profundas entrenadas en GPU, récord en señales de tráfico (99,46 %) antes de AlexNet (`4.3`, diapo. 6).
3. **AlexNet (Krizhevsky et al., 2012):** 8 capas con pesos (5 Conv + 3 FC), $\sim 60\text{M}$ parámetros (~96 % en las FC), ReLU, *overlapping max-pooling* ($3\times 3$, *stride* 2), LRN (Local Response Normalization, normalización de respuesta local) (en desuso), *dropout* y *data augmentation*. Primera capa $11\times 11$ *stride* 4 (sobre $227\times 227\times 3$ para cuadrar a $55\times 55\times 96$; sobre $224\times 224$ con $P=0, S=4$ da $\lfloor(224-11)/4\rfloor + 1 = 54$; `4.3`, diapo. 9; `Examen 25-26`, P3).
4. **ZFNet / Clarifai (Zeiler y Fergus, 2013):** reduce la primera convolución a $7\times 7$ *stride* 2 para evitar pérdida de detalle y *aliasing* observados al visualizar filtros (`4.3`, diapo. 12).
5. **VGG (Visual Geometry Group, grupo de geometría visual)-16 / VGG-19 (Simonyan y Zisserman, 2014):** diseño uniforme con solo convoluciones $3\times 3$ (*stride* 1, *pad* 1) y *max-pool* $2\times 2$ (*stride* 2), duplicando canales al reducir resolución. Tres capas $3\times 3$ igualan el campo receptivo de una $7\times 7$ con más no linealidades y menos parámetros ($27 C^2$ frente a $49 C^2$ pesos). Error top-5 de 7,3 %, pero **$\sim 138\text{M}$ parámetros** y **$\sim 61\text{ MB}$/imagen en activaciones FP32** (los tensores de activación dominan en las primeras capas; los pesos en las últimas FC; `4.3`, diapos. 13-17).
6. **GoogLeNet / Inception-v1 (Szegedy et al., 2014):** ganadora de ILSVRC 2014 (6,7 % top-5) con 22 capas y solo **$\sim 6.8\text{--}7\text{M}$ parámetros**. Separa claramente *stem*, *body* (9 módulos Inception paralelos de $1\times 1$, $3\times 3$, $5\times 5$ y *max-pool* con reducciones $1\times 1$ para evitar explosión de cómputo) y *head* con **Global Average Pooling** en lugar de grandes FC, más clasificadores auxiliares (`4.3`, diapos. 19-31).
7. **ResNet (He et al., 2015):** resuelve el **problema de degradación** (una red plana de 56 capas entrena peor que una de 20 capas sin sufrir sobreajuste ni desvanecimiento puro de gradientes) mediante **bloques residuales** $H(\mathbf{x}) = F(\mathbf{x}) + \mathbf{x}$ (suma elemento a elemento, **no** concatenación). Si la identidad es óptima, basta llevar $F(\mathbf{x}) \to 0$, lo que suaviza el paisaje de pérdida y da paso directo al gradiente (`4.3`, diapos. 37-48). ResNet-18/34 usan bloques básicos ($3\times 3 - 3\times 3$); ResNet-50/101/152 usan bloques *bottleneck* ($1\times 1 - 3\times 3 - 1\times 1$). Cuando cambia la dimensión espacial o de canales, el atajo usa proyección $1\times 1$ con *stride* 2 (opción B). Error top-5 de 3,57 % con 152 capas.
8. **Evoluciones posteriores:** **DenseNet** (concatena canales de todas las capas previas del bloque, menos parámetros que ResNet), **Wide ResNet** (más canales en lugar de más capas), **ResNeXt** (cardinalidad / múltiples ramas paralelas), **SENet (Squeeze-and-Excitation Networks, redes squeeze-and-excitation)** (recalibración de canales mediante GAP + 2 FC + sigmoide), **MobileNet / ShuffleNet / SqueezeNet** (convoluciones *depthwise separable* y eficiencia móvil) y **EfficientNet** (búsqueda NAS (Neural Architecture Search, búsqueda de arquitectura neuronal) + *compound scaling* equilibrando profundidad, anchura y resolución; `4.3`, diapos. 52-56).

En **Transfer Learning y Fine-Tuning** sobre un modelo preentrenado en un dataset A para adaptarlo a un dataset B (`4.2`, Q27, Q38, Q43, Q50; `Examen 25-26`, P18; `Examen 23-24`, P2):

- Se sustituye la cabeza final por el nuevo número de clases (o por salida lineal y MSE (Mean Squared Error, error cuadrático medio) si se pasa a regresión).
- Se reescalan las imágenes de B al tamaño esperado por el modelo preentrenado en A y se estandarizan usando la **media y desviación típica de A** (no las de B, para no desplazar las activaciones iniciales de las capas congeladas o preentrenadas).
- Si se descongelan capas, las **tasas de aprendizaje discriminativas** usan un *learning rate* menor en las primeras capas (filtros genéricos) y mayor en las últimas (específicas de tarea).

\vspace{0.4cm}

### 6. Errores Frecuentes de Examen

- Contar $4C$ parámetros entrenables por capa de Batch Normalization en lugar de $2C$ ($\gamma$ y $\beta$; `Examen 25-26`, P9).
- Olvidar la profundidad $C_{\text{in}}$ en el cómputo de pesos de una convolución: cada filtro mide $F \times F \times C_{\text{in}}$, no $F \times F$.
- Confundir suma residual (ResNet) con concatenación por canales (DenseNet e Inception; `4.3`, diapos. 43, 54).
- Usar la media y desviación típica del dataset nuevo B al hacer *fine-tuning* rápido de un modelo preentrenado en A (`Examen 25-26`, P18).
- Invertir *backpropagation* (cálculo de gradientes) y *gradient descent* (actualización de pesos; `4.1`, diapo. 74; `4.2`, Q32).
