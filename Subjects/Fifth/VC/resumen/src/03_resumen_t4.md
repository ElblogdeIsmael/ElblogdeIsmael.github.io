# Resumen: Tema 4 (Deep Learning y CNNs)

## Conceptos y Propiedades de las Capas CNN

- **Teorema de Aproximación Universal:** una red con 1 capa oculta (2 capas de pesos) puede aproximar funciones continuas en dominios compactos (**expresividad**), pero no garantiza **optimización** ni **generalización**. Las redes profundas representan funciones complejas con menos parámetros.
- **Ventajas de ConvNets frente a FC (Fully Connected, totalmente conectada):** conectividad dispersa (local), compartición de pesos (sesgo inductivo + menos parámetros), entradas de tamaño variable (si no hay FC fija tras *flatten*) y **equivarianza a traslación** (con *stride* 1; **no** a rotación ni escalado).
- **Activaciones:** sin no linealidades, varias capas equivalen a una sola capa afín. Sigmoide/tanh sufren *vanishing gradient* por saturación; ReLU (Rectified Linear Unit, unidad lineal rectificada) acelera entrenamiento pero puede provocar *dying ReLU* (neuronas inactivas para $x \le 0$; mitigado con LeakyReLU/PReLU (Parametric ReLU, ReLU paramétrica)).
- **Softmax y calibración:** convierte *logits* en puntuaciones positivas que suman 1, pero **no** garantiza probabilidades calibradas. Calibración: *temperature scaling* (divide *logits* por $T$: $T>1$ suaviza sin cambiar la clase predicha) y *Platt scaling* (binaria).
- **Convolución $1\times 1$:** mezcla canales en cada punto $(x, y)$ sin cambiar $H\times W$; reduce canales antes de filtros $3\times 3$ o $5\times 5$ (*bottleneck*) bajando multiplicaciones y parámetros.
- **Convolución dilatada (*atrous*):** aumenta el campo receptivo sin aumentar parámetros.
- **Pooling y Flatten:** el pooling reduce la resolución espacial y aporta ligera invariancia a pequeñas traslaciones; Flatten solo reordena el tensor en un vector, no reduce nada. Ambos tienen **0 parámetros**. **Global Average Pooling (GAP)** promedia cada canal completo ($H\times W\times C \to 1\times 1\times C$), sustituye grandes capas FC y admite resolución variable.

\vspace{0.4cm}

## Fórmulas de Dimensiones, Parámetros y Multiplicaciones

| Magnitud | Fórmula exacta | Trampa típica |
|---|---|---|
| Salida espacial Conv / Pool | $O = \lfloor (N + 2P - F)/S \rfloor + 1 = \lceil (N + 2P - F + 1)/S \rceil$ | Usar techo sobre $(N+2P-F)/S$ en vez de suelo |
| Parámetros Conv2D | $(F_h \cdot F_w \cdot C_{\text{in}} + 1) \cdot C_{\text{out}}$ | Olvidar multiplicar por $C_{\text{in}}$ o olvidar $+1$ (*bias*) |
| Parámetros BatchNorm | $2 \cdot C$ ($\gamma$ y $\beta$) | Contar $4C$ incluyendo $\mu$ y $\sigma^2$ (no son entrenables) |
| Parámetros FC | $(N_{\text{in}} + 1) \cdot N_{\text{out}}$ | Olvidar calcular $N_{\text{in}} = H_{\text{out}} \cdot W_{\text{out}} \cdot C_{\text{out}}$ tras *flatten* |
| Parámetros ReLU / Pool / Drop / Flatten | $0$ | Asignar pesos al *max-pooling* o *dropout* |
| Multiplicaciones Conv2D | $(O_h \cdot O_w \cdot C_{\text{out}}) \cdot (F_h \cdot F_w \cdot C_{\text{in}})$ | Incluir el *bias* en multiplicaciones (solo suma) |
| Ejemplo con $1\times 1$ (`Examen 25-26`, P11) | $28\times28\times192 \to 28\times28\times32$ con $5\times5$ *same*: sin $1\times1$, $5\cdot5\cdot192\cdot28\cdot28\cdot32 = 120{,}4$ M; con $1\times1$ a 16 canales, $192\cdot28\cdot28\cdot16 + 5\cdot5\cdot16\cdot28\cdot28\cdot32 = 2{,}41 + 10{,}04 = 12{,}44$ M | El cociente es $\approx 9{,}68$, no 11,68: la opción con 11,68 es falsa |
| Campo receptivo $L$ capas $3\times 3$ ($S=1$) | $RF = 2L + 1$ | Para $224\times 224$: $2L+1 \ge 224 \implies L = 112$ |

\vspace{0.4cm}

## Entrenamiento, Curvas y Regularización

- **Backpropagation vs Descenso de Gradiente:** *backpropagation* calcula los gradientes usando la regla de la cadena; descenso de gradiente usa esos gradientes para actualizar los pesos.
- **Iteraciones por época:** $\lceil N / B \rceil$ (con `drop_last=False`; $\lfloor N/B \rfloor$ si `drop_last=True`).
- **Optimizadores:** SGD (Stochastic Gradient Descent, descenso de gradiente estocástico)+Momentum, Adam (Adaptive Moment Estimation, estimación de momento adaptativo) (RMSProp+Momentum), **AdamW (Adam with Weight Decay, Adam con decaimiento de pesos)** (desacopla *weight decay* de la actualización adaptativa). Combinar *learning rate* alto y momento alto puede provocar divergencia (`Examen 25-26`, P7).
- **Política 1cycle (Leslie Smith):** primero **sube** *learning rate* y **baja** momento; después **baja** *learning rate* y **sube** momento en un único ciclo total. Trampa: la opción que dice que primero **baja** el *learning rate* es falsa (`Examen 25-26`, P7).
- **Pérdida y activación de salida** (quiz 3.1, P11; quiz 4.2, P34):

| Problema | Pérdida | Activación de salida |
|---|---|---|
| Regresión | MSE (o MAE, menos sensible a valores atípicos) | Lineal (identidad) |
| Clasificación binaria | Entropía cruzada binaria | Sigmoide |
| Clasificación multiclase | Entropía cruzada categórica | Softmax |

- **Batch size y mínimos:** *batches* grandes reducen ruido y actualizaciones por época y tienden a *sharp minima*; reducir demasiado $\eta$ o subir mucho el *batch* reduce la estocasticidad de SGD y puede favorecer sobreajuste (`Examen 24-25`, P7). En curvas, *bs* pequeño oscila mucho más que *bs* grande.
- **Diagnóstico de curvas:**
  - Pérdida fija en $-\ln(1/C)$ (p. ej. $\approx 2.30$ para 10 clases): predice al azar, no aprende.
  - `val_loss < train_loss`: validación más fácil, **data augmentation muy agresivo en train**, *dropout* activo en train o promedio por época de *train*.
  - `val_loss` muy oscilante y descorrelacionada: conjunto de validación demasiado pequeño.
  - Pérdidas de entrenamiento y validación que se estancan altas: **subajuste** (modelo pequeño o poco entrenamiento; quiz 4.2, P14).
  - Oscilación periódica de la pérdida: no se barajan los datos entre épocas o el *learning rate* es demasiado alto (quiz 4.2, P15). Para saber si el *learning rate* es alto, mira la curva de **entrenamiento**.
- **Batch Normalization en inferencia:** usa medias móviles exponenciales acumuladas en entrenamiento ($\alpha = 0.1$ en PyTorch), **no** la media y varianza del lote de test. Con $\varepsilon = 0$, la capa recupera la identidad si $\gamma = \sigma$ y $\beta = \mu$ (quiz 4.2, P33). Su propósito principal es **acelerar el entrenamiento** (quiz 4.2, P40). Ojo con `Examen 23-24`, P9: con $2C$ el total sale 5.159.298 y la opción 5.159.454 solo cuadra contando $4C$, que es el error típico.
- **Dropout en inferencia:** si $p$ es la probabilidad de **apagar** la unidad (`Examen 25-26`, P8), el *dropout* clásico multiplica pesos/activaciones en test por **$1 - p$** (si $p$ es probabilidad de *mantener*, multiplica por $p$). En *inverted dropout* (PyTorch) se divide por $1-p$ en entrenamiento y no se escala en test.

\vspace{0.4cm}

## Arquitecturas CNN y Transfer Learning

- **LeNet-5 (1998):** ~60K parámetros, tanh, $5\times 5$, C3 parciales, salida RBF (Radial Basis Function, función de base radial).
- **AlexNet (2012):** 8 capas (5 Conv + 3 FC), ~60M params (**~96 % en las FC**), ReLU ($6\times$ más rápida que tanh), *overlapping max-pool* ($3\times 3, S=2$), primera Conv $11\times 11, S=4$ (entrada $227\times 227$; sobre $224\times 224$ da $54\times 54\times 96$).
- **ZFNet (2013):** cambia la primera Conv a $7\times 7, S=2$ para evitar *aliasing* y pérdida de detalle.
- **VGG (Visual Geometry Group, grupo de geometría visual)-16/19 (2014):** solo Conv $3\times 3$ ($S=1, P=1$) + Pool $2\times 2$ ($S=2$). Tres $3\times 3$ igualan el campo receptivo de una $7\times 7$ con más no linealidades y menos parámetros ($27 C^2$ vs $49 C^2$). ~138M parámetros (sobre todo en FC) y ~61 MB de activaciones/imagen FP32 (sobre todo en primeras Conv).
- **GoogLeNet / Inception (2014):** 22 capas, solo ~7M parámetros. *Stem*, *body* (9 módulos Inception con ramas paralelas $1\times 1, 3\times 3, 5\times 5$, pool y **reducciones $1\times 1$**), clasificadores auxiliares y *head* con **Global Average Pooling**.
- **Xception (2017):** reemplaza Inception por convoluciones **depthwise separable** (espacial por canal + *pointwise* $1\times 1$).
- **ResNet (2015):** ataca el **problema de degradación** (redes muy profundas planas entrenan peor que menos profundas sin ser sobreajuste). Aprende el residuo $F(\mathbf{x}) = H(\mathbf{x}) - \mathbf{x}$ mediante **suma elemento a elemento** (nunca concatenación). ResNet-18/34: bloques $3\times 3\text{--}3\times 3$; ResNet-50/101/152: *bottleneck* $1\times 1\text{--}3\times 3\text{--}1\times 1$. Cambio de tamaño con proyección $1\times 1, S=2$.
- **DenseNet (2017):** **concatena** canales de todas las capas previas dentro de cada bloque denso (frente a la suma de ResNet).
- **ResNeXt / Wide ResNet / SENet (Squeeze-and-Excitation Networks, redes squeeze-and-excitation) / EfficientNet:** cardinalidad (ramas paralelas); anchura sobre profundidad; recalibración por canales (GAP + 2 FC + sigmoide); *compound scaling* (profundidad, anchura y resolución).
- **Transfer Learning / Fine-Tuning:** para adaptar un modelo preentrenado en dataset A a un dataset B (p. ej. de 224x224 y 10 clases a 128x128 y 5 clases): cambiar la capa final, **reescalar imágenes de B al tamaño de A** y **normalizar con la media y desviación típica de A** (`Examen 25-26`, P18). Para pasar de clasificación a regresión: sustituir la última FC, usar pérdida **MSE (Mean Squared Error, error cuadrático medio)** y activación de salida **lineal** (`Examen 23-24`, P2). En *fine-tuning* se reentrenan sobre todo las capas **cercanas a la salida** (quiz 4.2, P38).
