# Extracción de Características y Aprendizaje Automático

## Tema 3.1: Introducción al Aprendizaje Automático

El aprendizaje automático (*Machine Learning*, ML) sustituye la programación de reglas explícitas por algoritmos que infieren patrones a partir de observaciones (`3.1.IntroToMachineLearning`, diapos. 4-5; Abu-Mostafa et al., 2012):

$$\text{Datos} + \text{Algoritmo de Aprendizaje} \longrightarrow \text{Modelo}$$

Siguiendo a Abu-Mostafa et al. (2012, Cap. 1), no conviene ni es posible aplicar ML cuando el fenómeno es ruido aleatorio sin patrón subyacente, cuando el problema admite una fórmula matemática cerrada exacta o cuando no existen datos. En cambio, disponer de datos con etiquetas ruidosas o parciales sí permite aplicar variantes como el aprendizaje débilmente supervisado (*weakly supervised learning*; `3.1`, diapo. 8).

\vspace{0.4cm}

### 1. Hitos y Paradigmas de Aprendizaje

La evolución inicial de las arquitecturas neuronales parte de tres hitos (`3.1`, diapo. 6):

- **McCulloch y Pitts (1943):** primer modelo de neurona binaria con función umbral escalón y sin pesos entrenables.
- **Arthur Samuel (1959):** acuña el término *machine learning* con un programa autoaprendido para jugar a las damas.
- **Frank Rosenblatt (1957-1962) y Bernard Widrow (1960):** el Perceptrón incorpora pesos ajustables con regla de actualización discreta, mientras que ADALINE (Adaptive Linear Neuron, neurona lineal adaptativa) emplea activación lineal durante el entrenamiento.

Según la señal de supervisión disponible, se distinguen cuatro paradigmas principales (`3.1`, diapos. 8, 13-15):

1. **Aprendizaje supervisado:** ejemplos etiquetados $(x_i, y_i)$ para clasificación o regresión.
2. **Aprendizaje no supervisado:** datos sin etiquetas para descubrir agrupamientos (*clustering*) o reducir dimensionalidad.
3. **Aprendizaje autosupervisado (*self-supervised*):** genera las señales de supervisión a partir de la propia estructura de los datos (por ejemplo, prediciendo fotogramas futuros en vídeo o parches ocultos).
4. **Aprendizaje por refuerzo (*reinforcement learning*):** aprende una política de acción a partir de señales de recompensa o penalización al interactuar con un entorno.

Existen además configuraciones intermedias de etiquetado: *weakly supervised* (etiquetas gruesas, incompletas o ruidosas), *semi-supervised* (mezcla datos etiquetados y sin etiquetar) y *few-shot* (muy pocos ejemplos etiquetados por clase).

Desde un enfoque probabilístico (`3.1`, diapo. 9; Ng y Jordan, 2001), los modelos **discriminativos** trazan fronteras entre clases modelando directamente la probabilidad condicional $p(Y \mid X)$ o una función de decisión sin estimar probabilidades explícitas (como una SVM (Support Vector Machine, máquina de vectores de soporte) estándar), mientras que los modelos **generativos** modelan la distribución conjunta $p(X, Y)$ o la marginal $p(X)$ y permiten muestrear datos nuevos.

\vspace{0.4cm}

### 2. Modelos Lineales, Sesgo y Optimización

La mayoría de los modelos parametrizados aprenden sus pesos $\mathbf{w}$ planteando el entrenamiento como un problema de optimización que minimiza una función de pérdida $E_{\text{in}}$ (`3.1`, diapos. 10, 16-18). Una excepción clásica es *k-Nearest Neighbors* (k-NN (k-Nearest Neighbors, k vecinos más cercanos)), que no posee fase de entrenamiento propiamente dicha: se limita a memorizar los datos y votar por cercanía en predicción (`3.1`, diapo. 10).

El **sesgo o intercepto** ($w_0$) desplaza la frontera de decisión fuera del origen (`3.1`, diapos. 19-21). Sin sesgo, un hiperplano $\mathbf{w}^T \mathbf{x} = 0$ pasa obligatoriamente por $(0, 0)$ y una sigmoide solo puede variar su pendiente sin desplazarse lateralmente.

Un modelo es **lineal** cuando es lineal respecto a sus **pesos entrenables** $\mathbf{w}$, no necesariamente respecto a las entradas $\mathbf{x}$ (`3.1`, diapos. 22-26). Así:

- $y = w_0 + w_1 x_1 + w_2 x_2^2$ sigue siendo lineal en $(w_0, w_1, w_2)$ aunque genere una frontera curva en el espacio original $(x_1, x_2)$.
- La **regresión logística** $h(\mathbf{x}) = 1 / (1 + e^{-\mathbf{w}^T \mathbf{x}})$ se considera un modelo lineal pese a emplear la función sigmoide porque su frontera de decisión ($h(\mathbf{x}) = 0.5 \iff \mathbf{w}^T \mathbf{x} = 0$) es un hiperplano lineal.
- En cambio, $y = w_2 (w_1 x)$ ya no es lineal respecto a los pesos $(w_1, w_2)$ debido al producto $w_1 w_2$, aunque siga siendo lineal en $x$. Sin activaciones no lineales, encadenar capas lineales colapsa en una única transformación lineal equivalente sin capas ocultas (Bishop, 2006, p. 229).

En optimización mediante descenso de gradiente ($\mathbf{w}_{t+1} = \mathbf{w}_t - \eta \nabla E_{\text{in}}(\mathbf{w}_t)$), la tasa de aprendizaje $\eta$ gobierna el paso (`3.1`, diapos. 28-33): si es muy baja, el entrenamiento avanza lento; si es demasiado alta, diverge. Los planificadores combinan un calentamiento inicial (*warm-up*, $\eta$ bajo que sube progresivamente para estabilizar los primeros pasos) con un decaimiento posterior (*decay*) para afinar los pesos.

Cada pasada completa por el conjunto de entrenamiento es una **época** (*epoch*), cada subconjunto procesado es un **lote** (*batch*) y cada actualización de pesos es una **iteración** (`3.1`, diapo. 41). Si hay $N$ ejemplos y *batch size* $B$, se ejecutan $\lceil N/B \rceil$ iteraciones por época (con $B=N$ es *Batch GD (Gradient Descent, descenso de gradiente)*; con $B=1$, *SGD*; con $1 < B < N$, *Mini-Batch GD*).

Las funciones de pérdida optimizadas durante el entrenamiento se distinguen de las métricas usadas para evaluar al modelo (`3.1`, diapo. 42):

| Problema | Pérdida habitual | Activación de salida | Métricas de evaluación |
|---|---|---|---|
| Regresión | Error cuadrático medio (MSE) | Lineal / Identidad | MSE, MAE, RMSE, $R^2$ |
| Clasificación binaria | Entropía cruzada binaria | Sigmoide | Matriz confusión, Accuracy, Precision, Recall, $F_1$ |
| Clasificación multiclase | Entropía cruzada categórica | Softmax | Accuracy, $F_1$, matriz confusión |

Ante **desequilibrio de clases** (*class imbalance*), la exactitud (*accuracy*) resulta engañosa: un sistema que predice siempre la clase mayoritaria puede superar el 95 % de acierto fallando en todos los casos positivos (`3.1`, diapos. 43-44). Se combate mediante pérdidas ponderadas por clase (*class-weighted loss*), *focal loss*, remuestreo y *data augmentation*, evaluando siempre con *precision*, *recall*, especificidad y $F_1$.

\vspace{0.4cm}

### 3. Protocolos de Validación y Preprocesado

La elección del protocolo de evaluación depende del volumen de datos y del coste de entrenamiento (`3.1`, diapos. 34-38):

- **Hold-out** (*train/val/test*): habitual en Deep Learning con conjuntos grandes donde entrenar varias veces es costoso (Bengio, 2016).
- **Validación cruzada (K-fold CV):** divide el conjunto en $K$ pliegues cuando los datos son moderados o escasos. Si la validación cruzada se usa a la vez para ajustar hiperparámetros y estimar el rendimiento final, debe emplearse **validación cruzada anidada (*nested CV*)** (bucle interno para hiperparámetros y bucle externo sobre pliegues intactos para estimar el error fuera de muestra).
- **Leave-One-Out (LOOCV):** caso extremo de $K$-fold con $K=N$ particiones, útil con muy pocos datos y entrenamiento barato.

Cualquier filtración de información del conjunto de test hacia decisiones de modelado o preprocesado constituye **data snooping** (`3.1`, diapos. 45-46): por ejemplo, calcular la media y desviación típica de estandarización usando todo el conjunto antes de dividir en *train/test*, o elegir entre varios modelos (SVM, MLP (Multi-Layer Perceptron, perceptrón multicapa), RF (Random Forest, bosque aleatorio)) mirando $E_{\text{test}}$. Los coeficientes de escalado deben calcularse exclusivamente sobre *train* y aplicarse después a *val* y *test*.

En el preprocesado de variables (`3.1`, diapos. 39-40):

- El escalado acelera la optimización en modelos sensibles a la escala (k-NN, k-Means, SVM, redes) frente a modelos basados en árboles (DT (Decision Tree, árbol de decisión), RF).
- Las variables categóricas nominales se codifican con *one-hot encoding* para no imponer un orden numérico artificial; las ordinales admiten codificación entera; las cíclicas (horas, meses) se transforman con seno y coseno.

\vspace{0.4cm}

### 4. Generalización, Regularización y Doble Descenso

Aunque el entrenamiento minimiza $E_{\text{in}}$, el objetivo real es la **generalización** (minimizar la brecha respecto a datos no vistos; `3.1`, diapo. 47). Un modelo con alto **sesgo** (*bias*) simplifica en exceso y sufre subajuste (*underfitting*); un modelo con alta **varianza** memoriza fluctuaciones del entrenamiento y sufre sobreajuste (*overfitting*; diapo. 53).

En redes modernas sobreparametrizadas aparece el fenómeno de **doble descenso profundo** (*deep double descent*, Nakkiran et al., 2021; `3.1`, diapos. 54-55): al crecer la capacidad del modelo, el error de test primero baja, luego sube en el umbral de interpolación y vuelve a descender en el régimen sobreparametrizado. Un fenómeno relacionado es el **grokking**, donde la generalización mejora bruscamente tras muchas iteraciones después de haber alcanzado error de entrenamiento casi nulo.

Para controlar el sobreajuste se emplean cinco técnicas habituales (`3.1`, diapos. 49, 56-61):

1. **Early stopping:** detiene el entrenamiento cuando el error en el conjunto de validación deja de mejorar tras una paciencia fijada (nunca mirando *test*).
2. **Data augmentation:** genera nuevas muestras aplicando transformaciones que preserven la etiqueta del problema (por ejemplo, rotar un dígito "6" $180^\circ$ lo convierte en "9", por lo que esa rotación sería inválida).
3. **Penalizaciones sobre la pérdida:** $L_1$ (Lasso, favorece pesos exactamente nulos o dispersión) y $L_2$ (Ridge / Tikhonov / *weight decay*, reduce la magnitud de los pesos sin anularlos).
4. **Batch Normalization** (Ioffe y Szegedy, 2015): normaliza activaciones por canal en cada mini-lote, acelerando el entrenamiento.
5. **Dropout** (Hinton et al., 2012): anula aleatoriamente unidades durante el entrenamiento (habitualmente en capas densas) para evitar coadaptación.

Por último, en datos tabulares heterogéneos los modelos basados en árboles (Random Forest, XGBoost, LightGBM, CatBoost) suelen superar a redes neuronales convencionales por su sesgo inductivo, aunque han surgido modelos fundacionales tabulares como TabPFN (`3.1`, diapo. 64). Para imágenes el modelo natural son las CNN (Convolutional Neural Network, red neuronal convolucional) o Vision Transformers; para secuencias, RNN o Transformers; para grafos, GNN (`3.1`, diapo. 65).

\vspace{0.4cm}

### 5. Errores Frecuentes de Examen

- Confundir la linealidad del modelo respecto a los pesos con una frontera de decisión recta en el espacio de entrada (`3.1`, diapos. 22-25).
- Calcular la media y desviación típica de normalización sobre todo el conjunto de datos o sobre el conjunto de test (*data snooping*; `3.1`, diapos. 40, 45).
- Usar *accuracy* como métrica principal en conjuntos muy desbalanceados (`3.1`, diapo. 44).
- Aplicar *early stopping* o selección de arquitectura observando el rendimiento en *test* en lugar de *validation* (`3.1`, diapos. 46, 56).
