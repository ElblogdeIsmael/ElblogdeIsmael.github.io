# Resumen: Tema 3

## Tema 3.1: Aprendizaje Automático

Este apartado introduce los conceptos fundamentales del aprendizaje automático (*Machine Learning*, ML), que consiste en combinar datos y algoritmos de aprendizaje para descubrir patrones subyacentes a partir de observaciones. El objetivo no es memorizar los ejemplos disponibles, sino construir modelos capaces de generalizar a datos nuevos.

**Cuándo no aplicar ML (Abu-Mostafa et al., 2012).** Para que el aprendizaje automático tenga sentido deben darse tres condiciones: que exista un patrón, que no podamos describirlo con una fórmula matemática exacta y que dispongamos de datos (como ocurre en un recomendador de películas). Por tanto, no debe aplicarse si el fenómeno es ruido puro sin patrón, si ya existe una fórmula matemática exacta o si no hay datos. En cambio, cuando sí hay datos pero las etiquetas son gruesas, incompletas o ruidosas, el aprendizaje automático sigue siendo aplicable mediante el enfoque débilmente supervisado (*weakly supervised*).

**Paradigmas y tipos de modelos.** Según la señal de aprendizaje disponible, se distinguen cuatro paradigmas principales:

- **Aprendizaje supervisado:** aprende a partir de ejemplos etiquetados (pares entrada-salida).
- **Aprendizaje no supervisado:** busca estructura o agrupamientos (*clustering*) en datos sin etiquetas.
- **Aprendizaje autosupervisado:** extrae la señal de supervisión directamente de los propios datos.
- **Aprendizaje por refuerzo:** aprende una política de acción a partir de la interacción con un entorno y de señales de recompensa o castigo.

Además del escenario débilmente supervisado, existen el aprendizaje semisupervisado (combina datos etiquetados y sin etiquetar) y el aprendizaje con pocos ejemplos (*few-shot*, muy pocos ejemplos etiquetados por clase). Otra distinción básica separa los modelos **discriminativos**, que trazan fronteras entre clases o modelan la probabilidad condicional $p(Y\mid X)$ (aunque algunos, como las SVM (*Support Vector Machines*, máquinas de vectores de soporte), aprenden una función de decisión sin estimar probabilidades explícitas), de los **generativos**, que modelan la distribución conjunta $p(X, Y)$ o $p(X)$ para describir cómo se distribuyen los datos y generar nuevas muestras.

Por lo general, un modelo de aprendizaje (formado por un conjunto de hipótesis y un algoritmo de aprendizaje) aprende **pesos** o parámetros ajustando un error sobre los ejemplos. Sin embargo, existen excepciones como **k-NN** (*k-Nearest Neighbors*, k vecinos más cercanos), que no tiene fase de entrenamiento de pesos: se limita a memorizar los datos para buscar los vecinos más próximos y decidir por votación mayoritaria.

**Optimización y tasa de aprendizaje.** Entrenar modelos paramétricos se plantea como un problema de optimización para minimizar una función de error o pérdida mediante descenso de gradiente. En cada iteración se actualizan los pesos en dirección opuesta al gradiente de la pérdida respecto a ellos, ponderado por la tasa de aprendizaje (*learning rate*, $\eta$). Si $\eta$ es demasiado pequeña, el aprendizaje avanza muy lento y no alcanza el óptimo; si es adecuada, converge en las épocas previstas; si es demasiado alta, el entrenamiento diverge. Para mejorar la convergencia se usan planificaciones de $\eta$ (como *warm-up* seguido de decaimiento) u optimizadores adaptativos como Adam o RMSProp.

Conviene distinguir tres términos operativos del entrenamiento: un **lote** (*batch*) es el subconjunto de ejemplos usado en cada actualización (BGD, *Batch Gradient Descent*, descenso de gradiente por lotes, usa todo el conjunto; SGD, *Stochastic Gradient Descent*, descenso de gradiente estocástico, usa un solo ejemplo; *mini-batch* usa entre $1$ y el total); una **época** (*epoch*) es una pasada completa por todo el conjunto de entrenamiento; y una **iteración** es cada paso de actualización de los pesos. Con $10000$ imágenes y tamaño de *batch* $8$, una época consta de $10000 / 8 = 1250$ iteraciones.

**Linealidad y papel del sesgo.** Un modelo es **lineal** cuando es lineal respecto a sus **pesos** entrenables, con independencia de que las variables de entrada hayan sufrido transformaciones no lineales. Por ejemplo, $y = w_0 + w_1 x_1 + w_2 x_2^2$ es lineal en los pesos ($w$ aparece solo en combinaciones lineales), al igual que añadir términos como $x_1 x_2$ o $x_1^2$ permite obtener fronteras curvas en el espacio original manteniendo la linealidad en los pesos. Por el contrario, expresiones como $y = w_2 w_1 x$, $y = w_0 + w_1^2 x_1 + w_2 x_2$, $y = w_0 \cdot x^{w_1}$ o $y = w_0 + \sin(w_1 x_1) + w_2 x_2$ no son lineales en los pesos. Incluso una red neuronal de dos capas con activaciones identidad y sin sesgos, $y = w_2(w_1 x)$, es lineal en $x$ pero no lineal en $(w_1, w_2)$.

La **regresión logística** sigue siendo un modelo lineal aunque utilice la activación no lineal sigmoide $h(\mathbf{x}) = 1/(1 + e^{-\mathbf{w}^T \mathbf{x}})$, porque su frontera de decisión ($h(\mathbf{x}) = 0.5$) equivale a la ecuación lineal $\mathbf{w}^T \mathbf{x} = 0$ y no mezcla pesos multiplicados entre sí. En estos modelos, el **sesgo** (*bias* o *intercept*, $w_0$) aporta flexibilidad al desplazar la frontera de decisión fuera del origen $(0,0)$; sin él, la frontera queda anclada al origen y la sigmoide solo puede cambiar su pendiente sin desplazarse.

**Pérdida frente a métrica y desbalanceo.** La **función de pérdida** (*loss function*) es el criterio diferenciable que se minimiza durante el entrenamiento: en regresión suele emplearse el error cuadrático medio MSE (*Mean Squared Error*, $E = \frac{1}{N}\sum_{i=1}^N (\hat{y}_i - y_i)^2$) con activación de salida identidad; en clasificación binaria, la entropía cruzada binaria (*binary cross-entropy*, $E = -\frac{1}{N}\sum_{i=1}^N [y_i \log \hat{y}_i + (1-y_i)\log(1-\hat{y}_i)]$, que vale $0$ en aciertos exactos y tiende a $\infty$ cuando la predicción se acerca al extremo opuesto) con activación sigmoide; y en clasificación multiclase, la entropía cruzada categórica con activación *softmax*.

Por su parte, la **métrica de evaluación** mide el rendimiento del modelo ya entrenado: $R^2$ (coeficiente de determinación), MAE (*Mean Absolute Error*, error absoluto medio) o RMSE (*Root Mean Squared Error*, raíz del error cuadrático medio) en regresión; y matriz de confusión, *Accuracy* (exactitud), *Precision* (precisión), *Recall* (sensibilidad) o $F_1$ en clasificación. Con **clases desbalanceadas**, la exactitud engaña. En el ejemplo de las diapositivas de un sistema de alerta de ciberataques durante $40$ años con un único ataque real y predicción positiva todos los años ($\text{TP} = 1$, $\text{FP} = 39$, $\text{FN} = 0$, $\text{TN} = 0$, donde TP es *True Positives* o verdaderos positivos, FP *False Positives* o falsos positivos, FN *False Negatives* o falsos negativos y TN *True Negatives* o verdaderos negativos), se obtiene $100\text{\%}$ de *Recall* ($1/1$), pero solo $2.5\text{\%}$ de *Accuracy* ($1/40$) y $2.5\text{\%}$ de *Precision* ($1/40$), con $0\text{\%}$ de especificidad ($0/39$). Para abordar el desbalanceo se emplean pérdidas ponderadas por clase, *focal loss*, remuestreo, aumento de datos o recogida de más muestras minoritarias.

**Preprocesado y *data snooping*.** El preprocesado incluye eliminar variables constantes, tratar con cautela los valores atípicos (*outliers*), imputar datos faltantes y escalar las características para ponerlas en rangos similares y acelerar la optimización (especialmente importante en métodos basados en distancias o márgenes como k-NN, *k-means* o SVM, y menos en árboles de decisión). Para variables **categóricas sin orden** (nominales, como rojo, verde y azul) se usa **codificación *one-hot*** (un indicador binario por categoría), evitando imponer un orden numérico arbitrario; las ordinales pueden codificarse con enteros o *one-hot*, y las cíclicas con seno y coseno.

Un error metodológico grave es el ***data snooping***: cualquier fuga o uso del conjunto de *test* para tomar decisiones de modelado. Ocurre al calcular la media y desviación típica de estandarización con todo el conjunto antes de dividir en entrenamiento y *test* (los parámetros de escalado deben calcularse **solo en *train***), al visualizar todo el conjunto para concluir separabilidad lineal y elegir el PLA (*Perceptron Learning Algorithm*, algoritmo de aprendizaje del perceptrón), o al probar varios modelos candidatos (SVM, MLP (*Multilayer Perceptron*, perceptrón multicapa) y RF (*Random Forest*, bosque aleatorio)) y escoger el mejor mirando su error en *test* ($E_{\text{test}}$). El conjunto de *test* solo se evalúa una vez sobre la hipótesis final.

**Validación y curvas de aprendizaje.** La estrategia de validación depende del tamaño de los datos y del coste de entrenamiento: *hold-out* (una única partición *train/valid/test*) en conjuntos enormes y DL (*Deep Learning*, aprendizaje profundo); validación cruzada de $K$ particiones (*K-fold CV*, donde CV es *Cross-Validation*, validación cruzada) con datos moderados o relativamente escasos; **validación cruzada anidada** (*nested CV*) cuando además se ajustan hiperparámetros, usando un bucle interno para seleccionarlos y un bucle externo para estimar el rendimiento sin sesgo (para obtener el modelo final se aplica luego CV estándar y se reentrena sobre todos los datos); y **LOOCV** (*Leave-One-Out Cross-Validation*, validación cruzada *leave-one-out*), el caso extremo con tantos pliegues como ejemplos, útil cuando hay muy pocos datos y entrenar es barato.

Al observar las curvas de aprendizaje en función del tamaño del conjunto de entrenamiento, en el régimen clásico al disponer de **más datos de entrenamiento** el error de entrenamiento sube (cuesta más memorizar todos los ejemplos) y el error de *test* baja, reduciendo la brecha de generalización (*generalization gap*).

**Generalización, sobreajuste y regularización.** El objetivo último es generalizar a datos no vistos, evitando el sobreajuste (*overfitting*), que aparece cuando el modelo memoriza el entrenamiento por tener demasiada capacidad respecto a los datos (compromiso sesgo-varianza: alto sesgo provoca subajuste o *underfitting*; alta varianza provoca *overfitting*). No obstante, en redes neuronales sobreparametrizadas surge el **doble descenso profundo**: tras subir el error de *test* al cruzar la zona de interpolación (régimen clásico), vuelve a bajar a medida que sigue creciendo la capacidad del modelo (régimen moderno).

Para reducir el sobreajuste se aplican técnicas de **regularización**:

- ***Early stopping*:** detener el entrenamiento cuando deja de mejorar el error sobre el conjunto de **validación** (evaluado típicamente al final de cada época).
- ***Data augmentation*:** generar nuevas muestras transformando las de entrenamiento, siempre que la transformación conserve la etiqueta (por ejemplo, rotar en exceso un dígito "6" puede convertirlo en un "9").
- **Penalizaciones de la pérdida:** $L_1$ (*Lasso*) promueve la dispersión anulando pesos; $L_2$ (*Ridge*, Tikhonov o *weight decay*) mantiene los pesos pequeños sin llevarlos necesariamente a cero.
- ***Dropout*:** desactiva aleatoriamente neuronas ocultas en cada iteración de entrenamiento (normalmente en capas totalmente conectadas) para desacoplarlas y mejorar la generalización.
- **Tamaño de *batch* reducido:** lotes más pequeños ayudan a evitar mínimos estrechos que generalizan peor.

Por su parte, *Batch Normalization* (o *BatchNorm*) normaliza las entradas de las capas ocultas (habitualmente antes de la activación) y se emplea sobre todo para acelerar el entrenamiento. En cuanto a la elección de modelos por tipo de datos, en **datos tabulares** suelen imponerse los métodos basados en árboles como RF y GBDT (*Gradient Boosted Decision Trees*, árboles de decisión con *gradient boosting*, como XGBoost, LightGBM o CatBoost), que poseen un sesgo inductivo adecuado para columnas heterogéneas, junto con modelos fundacionales tabulares recientes como **TabPFN** en conjuntos pequeños y medios; para imágenes destacan las ConvNets (*Convolutional Neural Networks*, redes neuronales convolucionales), para secuencias las RNN (*Recurrent Neural Networks*, redes neuronales recurrentes) y *Transformers*, para grafos las GNN (*Graph Neural Networks*, redes neuronales de grafos), para generación las GAN (*Generative Adversarial Networks*, redes generativas antagónicas) y modelos de difusión, y para reducción de dimensionalidad o eliminación de ruido los *autoencoders*.

> **Para el examen**
>
> - Variables categóricas sin orden (nominales): codificación *one-hot*, no enteros arbitrarios (`quiz 3.1`, P27).
> - Al aumentar los datos de entrenamiento, el error de entrenamiento sube y el de *test* baja (`Examen 25-26`, P10).
> - Reducir el tamaño de *batch* actúa como regularización (`quiz 4.2`, P35); *early stopping* debe vigilar **validación**, nunca *test*.
> - Todo uso del conjunto de *test* para escalar, visualizar propiedades globales o seleccionar modelos es *data snooping*.
> - Un modelo es lineal si lo es respecto a los **pesos** (regresión logística sí lo es; $y = w_2 w_1 x$ no lo es).

\vspace{0.4cm}

## Tema 3.2: Template Matching, Hough y Textura

Este bloque recoge los métodos clásicos diseñados manualmente (*handcrafted*) para localizar patrones concretos mediante plantillas, detectar formas geométricas por votación en espacios de parámetros y describir regiones de textura.

### Template Matching

La idea del *template matching* es buscar una región de la imagen $F$ que coincida con una plantilla conocida $H$ deslizándola por toda la escena y calculando una puntuación de similitud o diferencia en cada desplazamiento $(i, j)$. Cuando se usa una medida de similitud (como la correlación), la mejor coincidencia corresponde al máximo del mapa de respuesta; cuando se usa una medida de error (como SSD), corresponde al mínimo. Incluso en escenas complejas (como el ejemplo de "¿Dónde está Wally?"), el reto no es solo comparar matrices, sino separar la coincidencia correcta de las falsas respuestas del fondo al fijar un umbral.

**Medidas de comparación y sensibilidad a la iluminación.** Las diapositivas analizan cuatro soluciones progresivas usando una plantilla binaria $3\times3$ con tres unos y seis ceros, comparada con dos parches (el coincidente y otro distinto):

1. **Correlación simple ($H \otimes F$):** multiplica y suma los valores solapados. Aunque inicialmente el parche correcto puntúa $3$ y el alternativo $1$, si sumamos un *offset* de $+5$ al parche alternativo su puntuación sube a $16$, y si lo multiplicamos por $\times 5$ sube a $5$, superando en ambos casos al $3$ correcto. El producto escalar mezcla similitud estructural con magnitud de intensidad, por lo que favorece zonas brillantes (en el ejemplo 1D de señales, la correlación ordena $C > B > A$ aunque $A$ sea el patrón exacto).
2. **Plantilla de media cero (*zero-mean template*):** se resta a la plantilla $t$ su media $\mu$ ($t' = t - \mu$) una sola vez por adelantado, de modo que $\sum t' = 0$ (centrar el parche en cada paso da el mismo resultado pero es más lento). En el ejemplo binario de media $3/9 = 1/3$, los unos pasan a $2/3$ y los ceros a $-1/3$; el parche correcto obtiene $2$ y el alternativo $0$. Por linealidad del producto escalar, cualquier constante aditiva $\beta$ desaparece:
   $$t' \otimes (p + \beta) = (t' \otimes p) + (t' \otimes \beta) = (t' \otimes p) + \beta \sum t' = t' \otimes p.$$
   Sin embargo, sigue siendo sensible al escalado multiplicativo: si multiplicamos por $5$ otro parche alternativo distinto, puede llegar a $3.333$ y batir al $2$ correcto. Sobre los $511$ ($2^9 - 1$) parches binarios $3\times3$ posibles, un $+5$ hace fallar a la correlación simple en el $100\text{\%}$ de los casos y a la plantilla de media cero en el $0\text{\%}$; pero con $\times 5$, la correlación simple es superada por el $87.48\text{\%}$ de los parches y la de media cero aún por el $24.46\text{\%}$.
3. **SSD (*Sum of Squared Differences*, suma de diferencias al cuadrado):** mide el error cuadrático entre la plantilla y el parche; la coincidencia exacta da $0$ y el alternativo $4$. No obstante, al multiplicar por $5$ las intensidades del parche correcto, su SSD sube a $48$ y pierde frente al $4$ del parche alternativo. Al desarrollar el cuadrado se obtiene su relación directa con la correlación cruzada:
   $$\text{SSD}(i,j) = \sum_{u,v}\bigl(H(u,v) - F(i+u,j+v)\bigr)^2 = \sum H^2 - 2(H \otimes F) + (F^2 \otimes \mathbf{1}),$$
   donde $\sum H^2$ es constante, $(F^2 \otimes \mathbf{1})$ es la energía local del parche y $H \otimes F$ es la correlación cruzada. Esta descomposición permite implementar SSD mediante filtros lineales.
4. **NCC (*Normalized Cross-Correlation*, correlación cruzada normalizada):** resta la media tanto a la plantilla como a cada parche y divide por sus normas $L_2$:
   $$\text{NCC}(i,j) = \frac{\sum_{u,v}(H(u,v)-\bar{H})(F(i+u,j+v)-\bar{F}_{i,j})}{\sqrt{\sum_{u,v}(H(u,v)-\bar{H})^2}\sqrt{\sum_{u,v}(F(i+u,j+v)-\bar{F}_{i,j})^2}}.$$
   Equivale geométricamente al coseno del ángulo entre ambos parches centrados y coincide con el coeficiente de correlación de Pearson (`TM_CCOEFF_NORMED` en OpenCV `matchTemplate`; otras variantes normalizadas de OpenCV no restan las medias). Está acotada en $[-1, 1]$ y es invariante a transformaciones afines positivas $F = \alpha H + \beta$ ($\alpha > 0$), ya que $\text{NCC} = \alpha / \lvert\alpha\rvert$: vale $+1$ cuando $\alpha > 0$ y $-1$ cuando $\alpha < 0$ (inversión de contraste, caso en el que puede elevarse al cuadrado si la polaridad no importa). Su contrapartida es el mayor coste computacional por calcular media y norma $L_2$ en cada parche.

| Medida | Invariante a *offset* ($+\beta$) | Invariante a escala ($\times\alpha > 0$) | Notas clave |
|---|---|---|---|
| Correlación simple $H\otimes F$ | No | No | Favorece zonas brillantes |
| *Template* media cero | Sí ($\sum t' = 0$) | No | Precomputar una sola vez |
| SSD | No | No | Se implementa con filtros lineales: $\sum H^2 - 2(H\otimes F) + (F^2\otimes \mathbf{1})$ |
| **NCC** (Pearson, `TM_CCOEFF_NORMED`) | Sí | Sí ($\alpha > 0$) | Acotada en $[-1, 1]$; si $F = \alpha H + \beta$, $\text{NCC} = \alpha/\lvert\alpha\rvert$ ($+1$ con $\alpha>0$, $-1$ con $\alpha<0$) |

**Filtros como plantillas y cambios de escala.** Como señala Forsyth y Ponce (2012), los filtros lineales responden con mayor fuerza a patrones que se parecen a su propio *kernel*, por lo que el filtrado lineal puede verse como un *template matching*. Con todo, la comparación directa de plantillas falla cuando cambia la escala, la orientación, la perspectiva, o aparecen oclusiones parciales y desenfoque. Para detectar objetos a varias escalas se construye una **pirámide gaussiana** de la imagen manteniendo fijo el tamaño de la plantilla (y pueden probarse rotaciones de la plantilla si cambia la orientación).

> **Para el examen**
>
> - Si $F = \alpha H + \beta$, la NCC vale $\alpha / \lvert\alpha\rvert$: $+1$ para $\alpha > 0$ y $-1$ para $\alpha < 0$ (`Examen 25-26`, P15).
> - Para buscar a varias escalas en *template matching* se construye una pirámide gaussiana de la imagen con el tamaño de la plantilla fijo (`3.2`, diapo. 42).
> - No todas las variantes normalizadas de `matchTemplate` en OpenCV restan las medias; la que implementa Pearson es `TM_CCOEFF_NORMED`.

### Transformada de Hough

La transformada de Hough (patente de Hough, 1962; formulada por Duda y Hart, 1972) permite detectar estructuras geométricas a partir de un mapa de bordes (por ejemplo, de Canny) mediante un esquema de **votación** en un espacio de parámetros discretizado en una matriz acumuladora. Al agregar evidencias puntuales, tolera ruido, bordes desconectados y oclusiones parciales.

**Detección de rectas.** Con la ecuación $y = mx + c$, cada punto de borde $(x_i, y_i)$ del espacio imagen genera la recta $c = -m x_i + y_i$ en el espacio de parámetros $(m, c)$; puntos colineales producen rectas que se cortan en el mismo par $(m, c)$. Sin embargo, esta parametrización falla en rectas verticales ($m \to \infty$) y exige un acumulador enorme porque $m \in (-\infty, \infty)$.

Para resolverlo se usa la **forma normal de Hesse**:

$$x\sin\theta - y\cos\theta + \rho = 0,$$

donde $\theta \in [0, \pi)$ es la orientación y $|\rho|$ es la distancia desde el origen a la recta, acotada por las dimensiones de la imagen. Restringir $\theta$ a $[0, \pi)$ evita contar dos veces la misma recta en $(\theta, \rho)$ y $(\theta + \pi, -\rho)$. Con esta parametrización, cada punto de borde vota a lo largo de una **sinusoide** en el acumulador $A(\theta, \rho)$. La resolución de la rejilla plantea un compromiso: celdas muy grandes agrupan rectas distintas y celdas muy pequeñas dispersan los votos cuando los bordes tienen ruido (algo que se mitiga votando también en celdas vecinas antes de buscar máximos locales).

**Detección de circunferencias.** Una circunferencia de centro $(a, b)$ y radio $r$ cumple $(a - x_i)^2 + (b - y_i)^2 = r^2$. Si $r$ es conocido (por ejemplo, al localizar monedas de diámetro calibrado), el acumulador es 2D, $A(a, b)$, y cada punto de borde vota a lo largo de una **circunferencia** de radio $r$. Si $r$ es desconocido, el acumulador pasa a ser 3D, $A(a, b, r)$: al variar el radio, las circunferencias de posibles centros forman la superficie de un **cono** circular recto con vértice en $(x_i, y_i, 0)$ y eje paralelo a $r$. Al aumentar la dimensión del acumulador crecen con rapidez la memoria y el coste computacional.

**Transformada de Hough Generalizada (GHT).** Propuesta por Ballard (1981) para detectar formas arbitrarias sin ecuación analítica sencilla. Primero se elige un punto de referencia $(x_c, y_c)$ del objeto (que no tiene por qué coincidir con su centro geométrico) y se construye una **$\phi$-table** (o *R-table*) indexada por la orientación del gradiente $\phi$ de cada punto de borde del contorno, almacenando pares $(r, \alpha)$ con la distancia $r$ y el ángulo $\alpha$ respecto al eje horizontal desde el borde hasta $(x_c, y_c)$. En detección, cada punto de borde $(x_i, y_i)$ de la imagen con orientación $\phi_i$ recupera sus pares $(r, \alpha)$ de la $\phi$-table y vota en el acumulador por las posiciones candidatas $x_c = x_i + r\cos\alpha$ e $y_c = y_i + r\sin\alpha$. La GHT es tolerante a bordes rotos y oclusiones parciales, pero la dimensionalidad del acumulador crece con los grados de libertad admitidos:

- Solo traslación: **2** dimensiones, $(x_c, y_c)$.
- Con rotación y escalado uniforme: **4** dimensiones, $(x_c, y_c, \theta, s)$.
- Con rotación y escalado no uniforme: **5** dimensiones, $(x_c, y_c, \theta, s_x, s_y)$.

> **Para el examen**
>
> - $y = mx + c$ falla en rectas verticales ($m \to \infty$); la forma normal de Hesse $x\sin\theta - y\cos\theta + \rho = 0$ con $\theta \in [0, \pi)$ acota los parámetros y cada punto vota por una **sinusoide**.
> - Circunferencias: acumulador 2D (vota en circunferencia) si $r$ es conocido; acumulador 3D (vota en **cono**) si $r$ es desconocido.
> - Dimensionalidad del acumulador en GHT: $2$ (traslación), $4$ (rotación y escala uniforme) y $5$ (rotación y escala no uniforme).

### Textura

Una textura es un patrón compuesto por la repetición (regular, casi regular, irregular o estocástica) de elementos locales llamados **textones** (*textons*), como ladrillos o manchas en la piel de un guepardo. Caracterizar una textura exige siempre una **región** de imagen, nunca un píxel aislado. Además de identificar materiales, la deformación espacial de una textura aporta pistas sobre la orientación tridimensional de una superficie (*shape from texture*). En el tema se estudia el **análisis de texturas** (su representación numérica), diferenciándolo de la síntesis.

**Bancos de filtros.** La primera familia de métodos aplica filtros que responden a estructuras elementales (bordes, barras, manchas) a distintas orientaciones y escalas, y resume estadísticamente sus respuestas (media, máximo o desviación típica) sobre una ventana local. Destacan dos bancos clásicos:

- **Banco de Leung-Malik (2001):** consta de **48 filtros** en total, repartidos en **18** de primera derivada de gaussiana ($6$ orientaciones $\times$ $3$ escalas, sensibles a bordes), **18** de segunda derivada de gaussiana ($6$ orientaciones $\times$ $3$ escalas, sensibles a barras, crestas y valles), filtros **LoG** (*Laplacian of Gaussian*, laplaciana de la gaussiana, isotrópicos para manchas) a varias escalas y filtros gaussianos a varias escalas. Genera un vector de $48$ componentes por píxel.
- **Banco de Gabor (Grigorescu et al., 2002):** útil para patrones periódicos y orientados; en el ejemplo de las diapositivas combina $3$ escalas y $8$ orientaciones ($24$ filtros).

Los vectores de resumen regional se comparan mediante distancia euclídea o similitud coseno, o sirven de entrada a clasificadores (SVM, RF, MLP). Elegir el tamaño de la ventana supone un equilibrio: una ventana demasiado pequeña no capta suficientes repeticiones del patrón (por ejemplo, cae dentro de una sola franja blanca o negra de una cebra) y una demasiado grande mezcla texturas vecinas. Como heurística se busca el menor tamaño de ventana a partir del cual el descriptor estadístico se estabiliza.

**Características de Haralick y GLCM.** Propuestas por Haralick, Shanmugam y Dinstein (1973), describen la textura mediante relaciones estadísticas entre pares de intensidades vecinas recogidas en la **GLCM** (*Gray Level Co-occurrence Matrix*, matriz de coocurrencia de niveles de gris). Para una distancia y dirección fijas, la entrada $(i, j)$ cuenta cuántas veces aparece un píxel de intensidad $i$ junto a otro de intensidad $j$, y se normaliza por el total de pares para obtener probabilidades $p(i, j)$. En el ejemplo de las diapositivas (Löfstedt et al., 2019), una imagen $4\times4$ con $3$ niveles de gris y adyacencia horizontal hacia la derecha contiene $4 \cdot 3 = 12$ pares horizontales, generando una GLCM $3\times3$ normalizada entre $12$. A partir de ella se calculan estadísticos como el contraste (pondera diferencias grandes de gris) o la homogeneidad (pondera elementos cercanos a la diagonal).

Haralick definió **14 estadísticos** que se calculan para las **4 direcciones** principales ($0^\circ, 45^\circ, 90^\circ, 135^\circ$: horizontal, vertical y ambas diagonales), dando una matriz $4\times14$ cuyo promedio por columnas produce un vector final de $14$ elementos más robusto a rotaciones (aunque no estrictamente invariante). En Python (`mahotas.features.haralick`), por defecto se devuelven **13 estadísticos**, dejando el 14.º como opcional (`compute_14th_feature=True`) por ser numéricamente inestable. Haralick **no** es un histograma.

**LBP (*Local Binary Patterns*, patrones binarios locales).** Introducidos por Ojala et al. (2002), en lugar de resumir pares globales en una matriz, codifican directamente la vecindad de cada píxel. En una ventana $3\times3$ se compara el píxel central con sus **8 vecinos** (asignando $1$ si el centro es mayor o igual que el vecino y $0$ en caso contrario) y se recorren los bits en un orden fijo (horario o antihorario, siempre consistente en todo el conjunto de datos) para formar un código entero entre $0$ y $255$ ($2^8 = 256$ combinaciones). Contando las apariciones de cada código en la región se construye un **histograma de 256 *bins***.

LBP es computacionalmente muy ligero (apto para tiempo real) e invariante a transformaciones **monótonas** crecientes del nivel de gris, ya que mantienen intactas las relaciones de orden entre vecinos. Sin embargo, es **sensible al ruido puntual**: en el ejemplo de las diapositivas, variar un solo píxel vecino de $8$ a $3$ invierte un bit y cambia el código decimal de $23$ a $151$. También existen extensiones con vecindades circulares e interpolación bilineal para capturar texturas a distintas escalas (disponibles en `mahotas` y `scikit-image`).

> **Para el examen**
>
> - Banco de Leung-Malik: $48$ filtros ($18$ de 1.ª derivada, $18$ de 2.ª derivada, LoG y gaussianas).
> - Haralick (GLCM): $14$ estadísticos ($13$ por defecto en `mahotas`) promediados en $4$ direcciones ($0^\circ, 45^\circ, 90^\circ, 135^\circ$); **no** es un histograma.
> - LBP: $8$ vecinos ($2^8 = 256$ códigos) y **histograma de 256 *bins***; invariante a cambios monótonos crecientes de intensidad, pero sensible a ruido puntual.

\vspace{0.4cm}

## Tema 3.3: Puntos de Interés, BoW y Detección de Blobs

En este apartado se aborda cómo resumir una imagen mediante características locales distintivas, cómo agregar un número variable de descriptores locales en un vector de dimensión fija mediante *Bag of Words* y cómo detectar estructuras de tipo *blob* seleccionando automáticamente su escala.

**Detectores, descriptores y propiedades.** Para tareas como el seguimiento, el reconocimiento, la reconstrucción 3D o la creación de panoramas (*image stitching*), se sigue un flujo en tres pasos: detectar **puntos de interés** (*keypoints*), extraer un vector **descriptor** de su vecindad y realizar el **emparejamiento** (*matching*) entre imágenes (seguido a menudo de verificación geométrica frente a correspondencias erróneas o *outliers* mediante algoritmos como RANSAC, *Random Sample Consensus*, consenso de muestra aleatoria).

Aunque un mismo algoritmo puede encargarse de ambas tareas (como SIFT, *Scale-Invariant Feature Transform* o transformada de características invariante a escala, o KAZE, mientras que Harris o FAST (*Features from Accelerated Segment Test*) solo detectan y GLCM o LBP solo describen), conviene distinguir sus requisitos matemáticos frente a una transformación geométrica $T$:

- El **detector** $D$ localiza la posición (y, en su caso, escala u orientación) y debe ser **covariante o equivariante**: detectar en la imagen transformada debe equivaler a transformar los puntos detectados en la original, es decir, $D(T(I)) \approx T(D(I))$.
- El **descriptor** $f$ resume numéricamente el entorno local y debe ser **invariante**: los descriptores de regiones correspondientes deben mantenerse similares tras la transformación, $f(T(I), T(p)) \approx f(I, p)$.

Una buena característica visual reúne cuatro propiedades: **saliencia** (contenido visual expresivo), **representación bien definida** (discriminativa para comparar), **repetibilidad** (localizable de forma consistente ante cambios geométricos y fotométricos) y **compacidad y eficiencia**. Como los detectores locales generan un número variable de puntos por imagen, para alimentar un clasificador estándar hace falta convertir esa colección variable en un vector de longitud fija.

**Bag of Visual Words (BoW).** Inspirado en el modelo homónimo de procesamiento de texto (donde un documento se representa por las frecuencias de las palabras de un diccionario sin tener en cuenta su orden, de modo que "ab" y "ba" producen el mismo vector al promediar las codificaciones *one-hot* de sus letras), el modelo BoW (*Bag of Words*, bolsa de palabras), también denominado BoVW (*Bag of Visual Words*, bolsa de palabras visuales) o BoF (*Bag of Features*, bolsa de características), adapta esta idea en cuatro etapas:

1. **Extracción local de características:** puede hacerse de forma **selectiva** sobre puntos de interés (más habitual en problemas geométricos) o de forma **densa** y uniforme sobre una rejilla de parches solapados a varias escalas (por ejemplo con SIFT denso, ventajoso en clasificación de imágenes porque cubre también zonas homogéneas sin esquinas). Ambos muestreos son complementarios.
2. **Construcción del vocabulario visual (*codebook*):** se reúnen los descriptores locales de entrenamiento (como vectores SIFT de $128$ dimensiones) y se agrupan mediante ***clustering* no supervisado** (habitualmente *k-means*) en $K$ grupos. Cada centroide define una palabra visual (*codeword*). El tamaño $K$ del vocabulario es un hiperparámetro (valores ilustrativos: aprox. $2\text{K}$ en CIFAR100, aprox. $20\text{K}$ en ImageNet, y entre $1\text{K}$ y $100\text{K}$ en grandes conjuntos): un $K$ muy pequeño pierde detalle discriminativo y uno muy grande eleva el coste y favorece el sobreajuste.
3. **Histograma de frecuencias y ponderación TF-IDF:** cada descriptor de la imagen se asigna a la palabra visual más cercana, obteniendo un histograma de longitud fija $K$. Opcionalmente puede aplicarse la ponderación **TF-IDF** (*Term Frequency-Inverse Document Frequency*, frecuencia de término por frecuencia inversa de documento) para atenuar palabras muy comunes en toda la colección y poco discriminativas:
   $$\text{TF-IDF}(w, I) = \frac{n_{wI}}{n_I} \log\left(\frac{N}{n_w}\right) \in [0, \log N],$$
   donde $n_{wI}$ son las apariciones de la palabra visual $w$ en la imagen $I$, $n_I$ el total de apariciones en $I$ (siendo $\text{TF} = n_{wI}/n_I \in [0,1]$), $N$ el total de imágenes de la base de datos y $n_w$ el número de imágenes que contienen $w$ (con $\log$ como logaritmo natural $\ln$). En el ejemplo numérico de las diapositivas ($N = 100$ imágenes, $n_I = 20$), dos palabras con $n_{wI} = 10$ ($\text{TF} = 0.5$) reciben pesos muy distintos si una aparece en $n_w = 2$ imágenes ($\text{IDF} = \ln(100/2) = 3.912$, $\text{TF-IDF} = 1.956$) y la otra en $n_w = 80$ ($\text{IDF} = \ln(100/80) = 0.223$, $\text{TF-IDF} = 0.112$). Esta ponderación es opcional y no garantiza mejor clasificación.
4. **Comparación y clasificación:** los histogramas se comparan mediante **similitud coseno** o **distancia $\chi^2$**, o sirven como entrada de un clasificador (como una SVM).

**Limitación espacial y *Spatial Pyramid Matching*.** La ventaja de BoW (vector de longitud fija insensible a cambios de disposición) es también su **limitación principal**: suprime toda la **información espacial**, por lo que no distingue si una palabra visual de cielo o arena está arriba o abajo y resulta poco adecuado para localizar objetos. Para recuperar parcialmente esa geometría, **Spatial Pyramid Matching** (Lazebnik, Schmid y Ponce, 2006) divide la imagen en cuadrículas jerárquicas: nivel 0 (imagen completa, $1$ región), nivel 1 (rejilla $2\times2$, $4$ regiones) y nivel 2 (rejilla $4\times4$, $16$ regiones). Al concatenar los $1 + 4 + 16 = 21$ histogramas resulta un vector de **$21K$ componentes**, dando mayor peso en la comparación a las coincidencias en las celdas más finas del nivel 2.

**Detección de *blobs* y selección automática de escala (Lindeberg, 1998).** Un *blob* ("masa informe", "mancha" o "borrón") es una región de intensidad relativamente uniforme que contrasta con su entorno. Para detectarlos se convoluciona la imagen con un filtro de perfil similar, como la **LoG** (*Laplacian of Gaussian*, laplaciana de la gaussiana), aproximable por **DoG** (*Difference of Gaussians*, diferencia de gaussianas), a múltiples escalas.

Como la amplitud de respuesta de las derivadas gaussianas decae al aumentar $\sigma$ (la primera derivada se escala por $\sigma$ y la segunda por $\sigma^2$), se emplea la **Laplaciana normalizada por escala**, $\sigma^2 \nabla^2 G$:

$$\nabla^2_{\text{norm}} g = \sigma^2 \left(\frac{\partial^2 g}{\partial x^2} + \frac{\partial^2 g}{\partial y^2}\right).$$

De este modo las respuestas son comparables entre escalas: la **escala característica** de un punto es el valor de $\sigma$ donde $|\nabla^2_{\text{norm}} g|$ alcanza un extremo local en escala (bajo la convención habitual de signo de la LoG, los *blobs* claros sobre fondo oscuro dan mínimos y los oscuros sobre fondo claro dan máximos). Para un círculo binario ideal de radio $r$, la respuesta máxima en el centro se produce cuando los ceros de la LoG ($\frac{x^2+y^2}{2\sigma^2} - 1 = 0$, es decir, $x^2 + y^2 = 2\sigma^2$) coinciden con el contorno del círculo ($x^2 + y^2 = r^2$):

$$\sigma = \frac{r}{\sqrt{2}} \qquad \Longleftrightarrow \qquad r = \sigma\sqrt{2}.$$

Bajo un escalado uniforme ideal, el cociente entre escalas características coincide con el cociente entre los tamaños del objeto. En la práctica se buscan extremos locales en el espacio 3D posición-escala $(x, y, \sigma)$ (por ejemplo, buscando máximos del cuadrado de la respuesta para capturar máximos y mínimos a la vez). Para evitar convolucionar con ventanas cada vez mayores, el detector puede implementarse con una **pirámide gaussiana** y un tamaño de ventana fijo, reescalando luego las coordenadas y escalas detectadas. Por último, la LoG es **isotrópica** (invariante a rotación) y, por tanto, **no asigna orientación** al *blob*; si se necesita orientación hay que estimarla aparte mediante los gradientes locales, como hace SIFT.

> **Para el examen**
>
> - El detector debe ser **covariante/equivariante** ($D(T(I)) \approx T(D(I))$) y el descriptor **invariante** ($f(T(I), T(p)) \approx f(I, p)$).
> - BoW suprime la información espacial; Spatial Pyramid Matching concatena $1 + 4 + 16 = 21$ histogramas ($21K$ componentes).
> - En la LoG normalizada $\sigma^2 \nabla^2 G$, el factor $\sigma^2$ evita que los máximos decaigan con la escala; para un círculo binario de radio $r$, el máximo se alcanza en $\sigma = r/\sqrt{2}$ ($r = \sigma\sqrt{2}$).
> - La LoG es isotrópica: detecta posición y escala $(x, y, \sigma)$, pero **no** asigna orientación.

\vspace{0.4cm}

## Tema 3.4: Harris y SIFT

En este apartado se estudian dos algoritmos clásicos para encontrar puntos de interés: el detector de esquinas de Harris y SIFT, que además de detectar puntos los describe para poder emparejarlos entre imágenes. La idea común es buscar regiones distintivas, que se puedan localizar sin ambigüedad en otra imagen de la misma escena.

### Detector de Harris (Harris y Stephens, 1988)

**Por qué esquinas.** Una esquina se puede localizar con precisión porque la intensidad varía en varias direcciones a la vez. En una región homogénea ninguna dirección cambia nada, y en un borde la intensidad solo cambia al cruzarlo: si nos desplazamos a lo largo del borde no notamos la diferencia. Esta ambigüedad a lo largo del borde se conoce como **problema de apertura** (*aperture problem*).

**Lo que dicen las derivadas.** Harris trabaja con las derivadas de la imagen, $I_x$ e $I_y$, calculadas por ejemplo con Sobel. Las diapositivas lo muestran con cuatro casos sobre una imagen binaria (0 y 255), suponiendo que el patrón continúa fuera de la ventana de $3\times3$:

| Caso | $I_x$ | $I_y$ | Qué se observa en el vecindario |
|---|---|---|---|
| Borde vertical | $1020$ | $0$ | Todos los gradientes son horizontales, perpendiculares al borde |
| Borde horizontal | $0$ | $1020$ | Todos los gradientes son verticales |
| Borde diagonal | $765$ | $-765$ | Las dos derivadas son grandes, pero todos los gradientes apuntan en la misma dirección |
| Esquina | $765$ | $765$ | Los píxeles vecinos tienen gradientes en direcciones distintas (uno vertical, otro horizontal) |

La conclusión es que mirar un solo píxel no basta: el borde diagonal y la esquina dan valores parecidos. Lo que las distingue es la **variedad de orientaciones de los gradientes dentro de una ventana**.

**La matriz de segundos momentos.** Si se dibuja cada píxel de la ventana como un punto de coordenadas $(I_x, I_y)$, en una zona plana los puntos se agrupan cerca del origen, en un borde se alinean en una dirección y en una esquina se dispersan en varias. Esa nube se resume con la matriz $H$ de $2\times2$:

$$H = \sum_{W} w \begin{bmatrix} I_x^2 & I_x I_y \\ I_x I_y & I_y^2 \end{bmatrix}$$

Usa solo **primeras derivadas**. Intervienen dos escalas distintas que no deben confundirse: $\sigma_D$, la del filtro con el que se calculan $I_x$ e $I_y$, y $\sigma_I$, la de la ventana gaussiana $w$ con la que se suman los productos dentro de la ventana $W$ (los píxeles del centro pesan más).

**De dónde sale $H$.** Se mide cuánto cambia la ventana al desplazarla $(u, v)$ con el error SSD (*Sum of Squared Differences*, suma de diferencias al cuadrado). Calcularlo para muchos desplazamientos es caro, así que se aproxima con Taylor de primer orden, $I(x+u, y+v) \approx I(x,y) + I_x u + I_y v$. Las intensidades originales se cancelan y queda

$$E(u, v) \approx \sum_W (I_x u + I_y v)^2 = [u\ v]\, H\, [u\ v]^T,$$

válido para desplazamientos pequeños. Al dibujar $E(u,v)$ se ve la diferencia entre los tres casos: en una zona plana apenas crece, en un borde forma un valle (no crece a lo largo del borde) y en una esquina forma un cuenco que crece en todas las direcciones.

**Interpretación con autovalores.** Los autovectores de $H$ dan las direcciones principales en las que cambia $E$ y los autovalores $\lambda_1, \lambda_2$ miden cuánto cambia en cada una. $H$ nunca tiene autovalores negativos, porque $E$ es una suma de cuadrados.

- Ambos pequeños: región plana.
- Uno grande y otro pequeño: borde. Aquí entran también los bordes diagonales, en los que $I_x$ e $I_y$ son grandes pero están alineados.
- Ambos grandes: esquina. Lo importante es que incluso el menor sea grande, es decir, que el error crezca en cualquier dirección.

Las curvas de nivel $E(u,v) = c$ son elipses cuyos ejes siguen los autovectores. El autovector de $\lambda_{\max}$ da el **semieje corto**: en esa dirección basta un desplazamiento pequeño para alcanzar el mismo cambio $c$.

**Respuesta de Harris.** Para no calcular autovalores se usa que $\det(H) = \lambda_1\lambda_2$ y $\operatorname{traza}(H) = \lambda_1 + \lambda_2$:

$$R = \det(H) - k\,\operatorname{traza}(H)^2 = \lambda_1\lambda_2 - k(\lambda_1+\lambda_2)^2, \qquad k \in [0.04, 0.06]$$

$R$ es grande y positivo en esquinas, negativo en bordes y cercano a cero en zonas planas. La variante de Shi-Tomasi usa directamente $R = \min(\lambda_1, \lambda_2)$.

**El algoritmo completo.** Se calculan $I_x$ e $I_y$; se forman las imágenes $I_x^2$, $I_y^2$ e $I_x I_y$ y se suavizan con la gaussiana de integración; se calcula $R$ en cada píxel; se aplica un umbral y, por último, **supresión de no máximos**, que conserva solo los máximos locales para no detectar varias veces la misma esquina. El umbral y el tamaño de ventana dependen del problema.

**Propiedades.** Harris es un detector **fotométrico**, basado en gradientes de intensidad. Es **equivariante a traslación y a rotación**: si la imagen se desplaza o gira, las esquinas lo hacen con ella, porque la rotación gira $H$ sin alterar sus autovalores. **No lo es a escala**, porque usa una ventana de tamaño fijo: una esquina vista a una escala puede parecer un borde si se amplía la imagen. Esta limitación es la que motiva los detectores multiescala como SIFT. A diferencia de Harris, que trabaja con una ventana fija, el detector DoG de SIFT busca extremos en $(x, y, \sigma)$ y por eso elige la escala de cada punto.

> **Para el examen**
>
> - Que $I_x$ e $I_y$ sean grandes no basta para una esquina: un borde diagonal también lo cumple (`Examen 24-25`, P2).
> - Harris frente a DoG: ventana de escala fija frente a búsqueda en el espacio de escala.
> - El autovector de $\lambda_{\max}$ corresponde al semieje corto de la elipse $E = c$.

### SIFT (Lowe, 2004; Rey-Otero y Delbracio, 2014)

SIFT (*Scale-Invariant Feature Transform*, transformada de características invariante a escala) separa dos tareas: **detectar** dónde están los puntos característicos y **describir** su entorno para poder emparejarlos. Tiene tres etapas.

**1. Detección en el espacio de escala.** Se construye una pirámide gaussiana organizada en **octavas**: dentro de una octava todas las imágenes tienen la misma resolución y cada vez más suavizado; al pasar a la siguiente se reduce la resolución a la mitad.

- *Imagen inicial.* Se supone que la imagen de entrada ya trae un desenfoque de adquisición $\sigma_{\text{in}} = 0.5$ (es una hipótesis del modelo, no una medida). Se amplía $\times 2$ con interpolación bilineal; como $\sigma$ es una distancia y no un área, ese desenfoque pasa a valer $2 \cdot 0.5 = 1.0$ píxeles de la imagen ampliada. Para llegar al nivel base $\sigma_0 = 1.6$ no se aplica una gaussiana de 1.6, sino solo lo que falta, porque los suavizados sucesivos suman varianzas: $\sqrt{1.6^2 - 1.0^2} \approx 1.249$.
- *Niveles de la octava.* Con $s = n_{\text{spo}} = 3$ escalas principales por octava, las sigmas totales siguen $\sigma_k = \sigma_0\, 2^{k/s}$. Los filtros que se aplican entre imágenes consecutivas son las sigmas incrementales (aprox. 1.23, 1.55 y 1.95 en los primeros pasos), no las totales.
- *Paso de octava.* Al llegar a $2\sigma_0 = 3.2$ se submuestrea a la mitad. El suavizado no desaparece: cambia la unidad con la que se mide, así que en píxeles de la nueva octava vuelve a valer $3.2/2 = 1.6$. Por eso todas las octavas reutilizan los mismos filtros.
- *DoG.* Cada octava tiene **6 gaussianas**; restando las consecutivas se obtienen **5 DoG** (*Difference of Gaussians*, diferencia de gaussianas), que aproximan la laplaciana normalizada por escala y responden a estructuras tipo *blob*. Se examinan los **3 niveles centrales**, comparando cada píxel con sus **26 vecinos** en un cubo $3\times3\times3$ (posición y escala); las otras dos DoG solo aportan los vecinos de escala. Los extremos son candidatos: después se refina su posición y se descartan los de bajo contraste y los de respuesta de borde.
- *Por qué tres escalas por octava.* Lowe lo eligió experimentalmente, porque maximizaba la repetibilidad de los puntos; no es un óptimo universal.

**2. Orientación.** Alrededor de cada punto se calcula un histograma de orientaciones del gradiente con **36 intervalos** de $10^\circ$, sobre la imagen gaussiana de escala $\sigma_k$. Cada gradiente vota con su magnitud y con un peso gaussiano de $\sigma_w = 1.5\,\sigma_k$. El máximo del histograma da la orientación de referencia, y cada pico que alcance al menos el **80 %** del máximo crea otro *keypoint* con la misma posición y escala (si el máximo vale 100, sirve cualquier otro pico de 80 o más). Después se expresan posiciones y orientaciones respecto a esa referencia, lo que da la invariancia aproximada a la rotación.

**3. Descriptor (128D).** La región de soporte se escala con el punto: las posiciones se miden respecto al centro y normalizadas por su escala (una estructura a 6 píxeles con $\sigma = 2$ cae en la misma celda que a 12 píxeles con $\sigma = 4$). La región se divide en una cuadrícula de $4\times4$ celdas y en cada una se construye un histograma de **8 orientaciones**, con interpolación trilineal para que un gradiente no salte bruscamente de una celda o un intervalo a otro. Resultan $4 \cdot 4 \cdot 8 = 128$ componentes. Por último se normaliza en $L_2$ (compensa los cambios globales de contraste, que multiplican todas las magnitudes), se recortan las componentes a **0.2** (*clipping*, para que unos pocos gradientes muy intensos no dominen) y se vuelve a normalizar en $L_2$.

**Propiedades.** SIFT es invariante a traslación, rotación y escala, y **robusto**, aunque no estrictamente invariante, a cambios de iluminación y a cambios moderados de perspectiva (aprox. hasta $30^\circ$ a $60^\circ$). Con cambios de punto de vista muy grandes, la repetibilidad y la similitud de los descriptores bajan.

**Alternativas.** SURF acelera los cálculos; ORB y BRISK usan descriptores binarios; FAST es solo un detector y BRIEF y FREAK solo descriptores; KAZE construye el espacio de escala con difusión no lineal; HOG es un descriptor denso, muy usado para detectar peatones. Los métodos aprendidos (SuperPoint, R2D2, DISK) obtienen las características a partir de datos. No hay un método mejor en general: depende de las transformaciones esperadas, la precisión y el coste.

> **Para el examen**
>
> - *Upsampling* $\times 2$ duplica $\sigma$, *downsampling* $/2$ la divide por 2 y los suavizados consecutivos suman varianzas: $\sigma_{\text{total}}^2 = \sum \sigma_i^2$.
> - 6 gaussianas, 5 DoG, 3 niveles examinados, 26 vecinos; 36 intervalos y 80 % en la orientación; $4\times4\times8 = 128$ y *clipping* a 0.2 en el descriptor.
> - Descriptores con histogramas: LBP, BoW, HOG (*Histogram of Oriented Gradients*, histograma de gradientes orientados) y SIFT. **Sin** histogramas: Haralick y Harris (`Examen 25-26`, P13).
