# Resumen: Tema 4 (Deep Learning y CNNs)

## 1. Introducción al Deep Learning

Este apartado sitúa el aprendizaje profundo (*Deep Learning*, DL) dentro del aprendizaje automático y explica por qué aprender representaciones jerárquicas resulta más eficiente que diseñar reglas o descriptores a mano.

**Paradigmas y neurona artificial.** Frente a la inteligencia artificial simbólica (basada en reglas y símbolos explícitos), las redes neuronales pertenecen al enfoque subsimbólico o conexionista: parten de datos de bajo nivel y almacenan el conocimiento de forma distribuida en parámetros numéricos. Cada neurona artificial calcula una combinación afín de sus entradas (suma ponderada mediante pesos más un sesgo o *bias*) y aplica después una función de activación que introduce la no linealidad. Aunque la inspiración histórica procede del sistema nervioso biológico, una red actual es una composición de operaciones matemáticas parametrizadas y optimizadas con datos (Chollet, 2018).

**Aprendizaje de representaciones jerárquicas.** Según LeCun, Bengio y Hinton (2015), el DL consiste en modelos compuestos por múltiples capas de procesamiento que aprenden representaciones con distintos niveles de abstracción. En visión, como se observa en el reconocimiento facial, las capas iniciales cercanas a la imagen capturan características de bajo nivel (bordes, esquinas y formas simples), las intermedias combinan esos patrones en partes (ojos, narices o bocas) y las profundas codifican conceptos de alto nivel asociados a la identidad. Aunque suele asociarse a redes neuronales con muchas capas ocultas, el concepto se define por aprender una jerarquía de representaciones y no exclusivamente por el modelo concreto (existen modelos no neuronales como los procesos gaussianos profundos).

**Aplicaciones y despegue de 2012.** El DL abarca tareas de visión (reconocimiento y localización de objetos, estimación de postura, transferencia de estilo, colorización, reconstrucción o *inpainting*, síntesis de imágenes con GAN (*Generative Adversarial Networks*, redes generativas adversarias) y generación de descripciones o *image captioning*), además de ámbitos secuenciales (habla y traducción) o aprendizaje por refuerzo en juegos. Su explosión a partir de 2012, con la victoria de AlexNet en ImageNet (error top-5 del $16.4\,\text{\%}$ con los datos de la competición, $15.3\,\text{\%}$ con datos adicionales, frente al $26.2\,\text{\%}$ del mejor método que no era una red convolucional), se debió a la convergencia de tres factores: grandes conjuntos de datos etiquetados como ImageNet, elevada capacidad de cálculo mediante GPU (*Graphics Processing Unit*, unidad de procesamiento gráfico) y avances algorítmicos y arquitecturales como la activación **ReLU** (*Rectified Linear Unit*, unidad lineal rectificada), *dropout* y el preentrenamiento.

**Teorema de Aproximación Universal y redes profundas.** Una red neuronal superficial con una única capa oculta (es decir, dos capas de pesos, ya que la capa de entrada no tiene pesos aprendidos) puede aproximar cualquier función continua definida sobre un dominio compacto con precisión arbitraria usando activaciones habituales como sigmoide, $\tanh$ o ReLU. Sin embargo, conviene distinguir tres propiedades distintas:

- **Expresividad:** si existe una combinación de pesos capaz de representar la función (lo que garantiza el teorema).
- **Optimización:** si el algoritmo de entrenamiento, como el descenso de gradiente, logra encontrar esos pesos.
- **Generalización:** si el modelo funciona correctamente sobre datos nuevos no vistos.

El teorema solo garantiza la expresividad teórica, no la optimización ni la generalización. En la práctica, las redes profundas representan funciones complejas de forma mucho más eficiente (con menos parámetros) que las redes superficiales.

> **Para el examen**
>
> - El Teorema de Aproximación Universal garantiza **expresividad** para una red con 1 capa oculta (2 capas de pesos) en dominios compactos, pero **no** garantiza ni optimización ni generalización.
> - Una red más profunda no es automáticamente mejor: su ventaja depende de la arquitectura, los datos y el procedimiento de entrenamiento.

\vspace{0.4cm}

## 2. Fundamentos de las Redes Convolucionales

Una red neuronal convolucional (CNN o *ConvNet*, *Convolutional Neural Network*) es una red que incorpora la operación de convolución en al menos una de sus capas para procesar datos organizados en forma de rejilla, como las imágenes.

### Origen, definición y variantes de convolución

**Inspiración biológica y filtros aprendidos.** Las CNN toman como referencia el Neocognitron (Fukushima, 1980) y los estudios de Hubel y Wiesel (años 50 y 60) sobre la corteza visual primaria (V1), organizada de forma retinotópica y parcialmente jerárquica con células simples (sensibles a bordes en posición y orientación concretas) y complejas (menos sensibles a la posición exacta). Mientras que en el procesamiento clásico un experto fija manualmente los coeficientes de una máscara (como un filtro gaussiano o Sobel), en las ConvNets **los coeficientes de los filtros son parámetros libres que se aprenden automáticamente** a partir de los datos, como demostraron LeCun et al. (1989, 1998) en el reconocimiento de dígitos manuscritos.

**Campo receptivo y variantes de convolución.** El **campo receptivo** (*receptive field*, RF) de una unidad es la región de la imagen original de entrada que influye en su activación. Al encadenar capas convolucionales, las unidades más profundas integran información de regiones cada vez mayores: por ejemplo, una primera capa $3\times 3$ tiene un campo receptivo de $3\times 3$, y al encadenar dos convoluciones $3\times 3$ con *stride* $S = 2$ y *padding* $P = 1$ (como en la figura de las diapositivas) alcanza $7\times 7$ ($3 + 2\cdot 2$). Las tareas de reconocimiento de alto nivel requieren campos receptivos amplios para combinar partes locales distribuidas por la imagen. Además de la convolución clásica, existen tres variantes relevantes:

- **Convolución dilatada (*atrous*):** introduce una tasa de dilatación que separa las posiciones de la entrada sobre las que se aplican los pesos del filtro. Un filtro $3\times 3$ con tasa de dilatación $2$ abarca una región de $5\times 5$ píxeles usando solo los mismos $9$ pesos entrenables, por lo que **aumenta el campo receptivo sin aumentar parámetros** ni operaciones aritméticas por posición de salida.
- **Convolución transpuesta:** llamada a veces de forma imprecisa *deconvolución*, aumenta la resolución espacial (*upsampling*, por ejemplo de $2\times 2$ a $4\times 4$ mediante una convolución equivalente $3\times 3$ con *zero-padding* de $2$ y *stride* $1$). No es la inversa matemática de la convolución ni recupera información perdida.
- **Convolución $1\times 1$:** realiza combinaciones lineales entre canales en cada punto espacial $(x, y)$ sin alterar la altura ni la anchura ($H\times W$). Sirve para ajustar el número de mapas de características; colocada como *bottleneck* (cuello de botella) para reducir canales antes de filtros $3\times 3$ o $5\times 5$, disminuye drásticamente el número de multiplicaciones y parámetros.
- **Convolución 3D:** desplaza un filtro tridimensional (por ejemplo, $3\times 3\times 3$) por dos dimensiones espaciales y una temporal para extraer características espaciotemporales conjuntas en datos como vídeo, manteniendo la compartición de pesos y la equivarianza temporal.

> **Para el examen**
>
> - La convolución dilatada (*atrous*) amplía el **campo receptivo** sin aumentar el número de parámetros (`quiz 4.2`, P42).
> - La convolución $1\times 1$ mezcla información entre canales en cada punto $(x, y)$ manteniendo $H\times W$ y reduce parámetros y multiplicaciones cuando actúa como *bottleneck* antes de filtros $3\times 3$ o $5\times 5$.
> - Una red formada únicamente por perceptrones totalmente conectados, normalización por lotes y *dropout* **no** es una ConvNet si carece de capas convolucionales (`quiz 4.2`, P1).

### Capas convolucionales, totalmente conectadas y activaciones

**Capa totalmente conectada frente a capa convolucional.** En una capa **FC** (*Fully Connected*, totalmente conectada) o densa, cada neurona de salida calcula el producto escalar entre toda la entrada aplanada y una fila de la matriz de pesos más un sesgo ($W\mathbf{x} + \mathbf{b}$). Para clasificar una imagen RGB (*Red, Green, Blue*, rojo, verde y azul) de $32\times 32\times 3 = 3072$ valores en $10$ clases, una FC necesita $10\times 3072 + 10 = 30\,730$ parámetros. En cambio, un filtro convolucional de $5\times 5\times 3$ se extiende a toda la profundidad de entrada ($3$ canales) y se desliza por el plano espacial reutilizando los mismos $5\cdot 5\cdot 3 + 1 = 76$ parámetros en todas las posiciones (generando un mapa de $28\times 28$ con *stride* $1$ y sin *padding*); con $6$ filtros se obtiene un volumen de $28\times 28\times 6$ empleando solo $6\cdot 76 = 456$ parámetros.

**Ventajas de las ConvNets frente a las FC:**

1. **Conectividad dispersa (local):** cada unidad de salida solo se conecta con la región local de entrada cubierta por su filtro, lo que reduce el número de conexiones y operaciones frente a las capas globales FC.
2. **Compartición de pesos (*weight sharing*):** el mismo filtro y sesgo se aplican en toda la imagen. Esto introduce un **sesgo inductivo** (asumir que los píxeles cercanos están relacionados y que un patrón puede aparecer en cualquier lugar), reduce drásticamente el número de parámetros y actúa como regularización. Además, el número de pesos no depende de $H$ ni de $W$, sino del tamaño del filtro y de los canales.
3. **Equivarianza a traslación:** una operación $f$ es equivariante respecto a $g$ si $f(g(x)) = g(f(x))$. Las convoluciones estándar con *stride* $1$ son aproximadamente **equivariantes a traslaciones** (salvo en los bordes según el *padding*): si el objeto se desplaza en la entrada, su mapa de activaciones se desplaza en la salida. Sin embargo, **no** son equivariantes a rotación ni a escalado. Conviene distinguirla de la invariancia (que la salida no cambie ante la transformación).
4. **Entradas de tamaño variable:** una capa FC fija exige un número exacto de valores de entrada (por ejemplo, $3072$), mientras que una capa convolucional admite imágenes de cualquier resolución espacial siempre que coincida el número de canales de entrada y siempre que no haya una capa FC de tamaño fijo tras un *flatten*.

**Funciones de activación no lineales.** Las convoluciones y las capas FC son transformaciones afines; si se apilan sin funciones de activación no lineales entre ellas, cualquier red profunda equivale matemáticamente a una única capa afín (Bishop, 2006, p. 229). Por eso se intercalan no linealidades después de las capas con pesos:

- **Sigmoide logística y tangente hiperbólica ($\tanh$):** funciones clásicas que se saturan en los extremos, donde su derivada tiende a cero y provoca el problema del **desvanecimiento del gradiente** (*vanishing gradient*), impidiendo que los pesos de capas tempranas se actualicen durante la retropropagación.
- **ReLU:** definida como $\max(0, x)$, acelera el entrenamiento gracias a su sencillez y derivada constante para entradas positivas. Su inconveniente es el problema de las neuronas muertas (**dying ReLU**): si una neurona queda siempre en la región $x \le 0$, su gradiente es cero y deja de aprender, reduciendo el número de unidades activas. Se mitiga con variantes como **Leaky ReLU** o **PReLU** (*Parametric ReLU*, ReLU paramétrica), que conservan una pendiente no nula para $x < 0$.

> **Para el examen**
>
> - Sin activaciones no lineales, aumentar capas, filtros, tamaño de *kernel* o épocas **no** aumenta la capacidad para aproximar funciones no lineales (`quiz 4.2`, P23).
> - Las funciones sigmoide saturadas sufren **vanishing gradient** (`quiz 4.2`, P24); *dying ReLU* reduce el número de unidades activas que participan en el aprendizaje (`quiz 4.2`, P25).
> - Una capa convolucional es aproximadamente equivariante a traslación (con *stride* $1$), **no** a rotación ni escalado; la operación de *pooling* aporta ligera invariancia a pequeñas traslaciones (`quiz 4.2`, P26).

### Dimensiones, parámetros, operaciones y capas de salida

**Stride y padding.** Al aplicar un filtro de $3\times 3$ sobre una entrada de $7\times 7$ sin relleno (*padding* $P = 0$) y desplazamiento unitario (*stride* $S = 1$), la salida se reduce a $5\times 5$. Aumentar el *stride* a $2$ reduce la salida a $3\times 3$ (con $S = 3$ en PyTorch quedan posiciones sin cubrir y la salida es $2\times 2$). Para evitar que la resolución caiga demasiado rápido y procesar los píxeles de los bordes, se añade *zero-padding* (borde de ceros): con $P = 1$ la entrada $7\times 7$ pasa a $9\times 9$ y la salida con filtro $3\times 3$ y $S = 1$ conserva el tamaño $7\times 7$. En general, si $N$ es la dimensión espacial de entrada, $F$ el tamaño del filtro, $P$ el *padding* y $S$ el *stride*, la dimensión espacial de salida $O$ viene dada por dos expresiones equivalentes:

$$O = \left\lfloor \frac{N + 2P - F}{S} \right\rfloor + 1 = \left\lceil \frac{N + 2P - F + 1}{S} \right\rceil$$

En las capas convolucionales, las dimensiones de entrada y salida de los ejemplos siguientes ilustran cómo se aplica esta fórmula junto al cálculo de parámetros y operaciones aritméticas:

- **Dimensiones con truncamiento al suelo:** una entrada de $224\times 224\times 3$ con $68$ filtros $3\times 3$, $S = 2$ y $P = 0$ produce $\lfloor (224 + 0 - 3)/2 \rfloor + 1 = \lfloor 110.5 \rfloor + 1 = 111$, es decir, $111\times 111\times 68$. Una entrada de $14\times 14$ con $1$ filtro $7\times 7$, $S = 3$ y $P = 2$ da $\lfloor (14 + 4 - 7)/3 \rfloor + 1 = \lfloor 3.6667 \rfloor + 1 = 4$, es decir, $4\times 4\times 1$ (usar techo sobre $(N+2P-F)/S$ daría erróneamente $5$). Con entrada $1743\times 1743$, $1$ filtro $5\times 5$, $S = 2$ y $P = 3$, ambas fórmulas coinciden en $873\times 873\times 1$ ($\lfloor 1744/2 \rfloor + 1 = 873$, o $\lceil 1745/2 \rceil = 873$).
- **Operaciones frente a parámetros:** sobre $32\times 32\times 3$ con $10$ filtros $5\times 5$, $S = 1$ y $P = 2$, la salida es $32\times 32\times 10 = 10\,240$ elementos; hay solo $10\cdot (5\cdot 5\cdot 3 + 1) = 760$ parámetros, pero cada valor de salida realiza $75$ productos escalares, lo que suma $768\,000$ multiplicaciones y $768\,000$ sumas (incluidos los sesgos), es decir, $1.536\text{ M}$ de FLOPs (*Floating Point Operations*, operaciones en coma flotante).
- **Ahorro con convolución $1\times 1$:** pasar de $32\times 32\times 128$ a $28\times 28\times 32$ mediante $16$ filtros $1\times 1$ (salida $32\times 32\times 16$) y $32$ filtros $5\times 5$ sin *padding* (*valid*) requiere $(1\cdot 1\cdot 128\cdot 32\cdot 32\cdot 16) + (5\cdot 5\cdot 16\cdot 28\cdot 28\cdot 32) = 2\,097\,152 + 10\,035\,200 = 12\,132\,352$ ($\approx 12.1\text{ M}$) multiplicaciones.
- **Conteo completo de arquitectura:** en una red con entrada $32\times 32\times 3 \to$ Conv $3\times 3$ ($15$ filtros, salida $30\times 30$) $\to$ BN (*Batch Normalization*, normalización por lotes) $\to$ ReLU $\to$ MaxPool $2\times 2$ ($15\times 15$) $\to$ Conv $3\times 3$ ($10$ filtros, salida $13\times 13$) $\to$ BN $\to$ ReLU $\to$ Dropout $\to$ FC ($1690 \to 50$) $\to$ BN $\to$ ReLU $\to$ FC ($50 \to 25$), el total de pesos entrenables es $(3\cdot 3\cdot 3 + 1)\cdot 15 + 2\cdot 15 + 0 + 0 + (3\cdot 3\cdot 15 + 1)\cdot 10 + 2\cdot 10 + 0 + 0 + (1690\cdot 50 + 50) + 2\cdot 50 + 0 + (50\cdot 25 + 25) = 420 + 30 + 1360 + 20 + 84\,550 + 100 + 1275 = 87\,755$ parámetros.

La siguiente tabla reúne todas las fórmulas exactas y los errores más frecuentes:

| Magnitud | Fórmula exacta | Trampa típica |
|---|---|---|
| Salida espacial Conv / Pool | $O = \lfloor (N + 2P - F)/S \rfloor + 1 = \lceil (N + 2P - F + 1)/S \rceil$ | Usar techo sobre $(N+2P-F)/S$ en vez de suelo |
| Parámetros Conv2D | $(F_h \cdot F_w \cdot C_{\text{in}} + 1) \cdot C_{\text{out}}$ | Olvidar multiplicar por $C_{\text{in}}$ o olvidar $+1$ (*bias*) |
| Parámetros BatchNorm | $2 \cdot C$ ($\gamma$ y $\beta$) | Contar $4C$ incluyendo $\mu$ y $\sigma^2$ (no son entrenables) |
| Parámetros FC | $(N_{\text{in}} + 1) \cdot N_{\text{out}}$ | Olvidar calcular $N_{\text{in}} = H_{\text{out}} \cdot W_{\text{out}} \cdot C_{\text{out}}$ tras *flatten* |
| Parámetros ReLU / Pool / Drop / Flatten | $0$ | Asignar pesos al *max-pooling* o *dropout* |
| Multiplicaciones Conv2D | $(O_h \cdot O_w \cdot C_{\text{out}}) \cdot (F_h \cdot F_w \cdot C_{\text{in}})$ | Incluir el *bias* en multiplicaciones (solo suma) |
| Ejemplo con $1\times 1$ | $28\times28\times192 \to 28\times28\times32$ con $5\times5$ *same*: sin $1\times1$, $5\cdot5\cdot192\cdot28\cdot28\cdot32 = 120{,}4$ M; con $1\times1$ a 16 canales, $192\cdot28\cdot28\cdot16 + 5\cdot5\cdot16\cdot28\cdot28\cdot32 = 2{,}41 + 10{,}04 = 12{,}44$ M | El cociente es $120\,422\,400 / 12\,443\,648 \approx 9{,}68$, no $11{,}68$: la opción con $11{,}68$ es falsa |
| Campo receptivo $L$ capas $3\times 3$ ($S=1$) | $RF = 2L + 1$ | Para $224\times 224$: $2L+1 \ge 224 \implies L = 112$ |

**Pooling, Flatten y Global Average Pooling.** Las capas de **pooling** (*max-pooling* tomando el máximo o *average pooling* tomando la media, con $0$ parámetros entrenables) reducen la resolución espacial y aportan una ligera invariancia a pequeñas traslaciones de la entrada. Para reducir dimensiones espaciales también puede aumentarse el *stride* o emplear filtros mayores sin *padding*. Por su parte, **Flatten** se limita a reordenar el tensor multidimensional en un vector unidimensional sin reducir elementos ni añadir parámetros, paso previo a una capa FC. Como alternativa moderna, el **GAP** (*Global Average Pooling*, promedio global por canal, implementado como `AdaptiveAvgPool2d((1,1))` en PyTorch) promedia todo cada canal ($H\times W\times C \to 1\times 1\times C$): tiene $0$ parámetros, sustituye a las grandes capas FC reduciendo drásticamente el número de pesos, elimina los pesos ligados a posiciones espaciales concretas y permite procesar imágenes de resolución variable.

**Softmax, calibración y aprendizaje *end-to-end*.** En clasificación multiclase, la salida suele pasar por **softmax**, que generaliza la sigmoide y transforma las puntuaciones brutas (*logits*) en valores positivos que suman $1$. Sin embargo, estas salidas **no están necesariamente bien calibradas** (una red sobreconfiada puede asignar un $90\,\text{\%}$ de probabilidad y acertar solo el $60\,\text{\%}$ de las veces). Para calibrarlas sobre un conjunto de validación sin reentrenar la red se usan métodos como:

- ***Temperature scaling*:** divide los *logits* por un parámetro de temperatura $T$ antes de aplicar *softmax*. Con $T > 1$ las probabilidades se suavizan y con $T < 1$ se vuelven más extremas, sin alterar nunca la clase predicha.
- ***Platt scaling*:** aprende los parámetros de una función sigmoide sobre las puntuaciones de un clasificador, desarrollado originalmente para clasificadores binarios como las SVM (*Support Vector Machines*, máquinas de vectores de soporte).

A diferencia de la visión clásica, donde los extractores de características se diseñaban a mano y se pasaban a un clasificador separado, las CNN realizan aprendizaje de extremo a extremo (*end-to-end learning*): optimizan conjuntamente los filtros y la cabeza de decisión bajo una única función de pérdida adaptada al problema. Para que cualquier nueva capa pueda integrarse en este esquema, debe permitir propagar gradientes hacia atrás mediante *backpropagation*.

> **Para el examen**
>
> - En el ejemplo con convolución $1\times 1$ de `Examen 25-26`, P11 ($28\times28\times192 \to 28\times28\times32$), la reducción es de $120{,}4\text{ M}$ a $12{,}44\text{ M}$ multiplicaciones; el cociente exacto es $\approx 9{,}68$ (la opción que indica $11{,}68$ es falsa). Para cálculo de dimensiones, parámetros y multiplicaciones paso a paso, véanse también `quiz 4.2`, P20, P21, P29, P46 y P47.
> - *Softmax* normaliza *logits* en puntuaciones que suman $1$, pero **no** garantiza probabilidades calibradas (`quiz 4.2`, P9); *temperature scaling* con $T > 1$ suaviza las probabilidades sin cambiar la clase predicha.
> - El *average pooling* y el *flatten* añaden **0** parámetros (`quiz 4.2`, P10); en clasificación multiclase las capas FC no son obligatorias porque pueden sustituirse por GAP o *global max pooling* (`quiz 4.2`, P37, P48).
> - Para reducir la resolución espacial sirven tanto *pooling*, como mayor *stride* o filtros grandes sin *padding* (`quiz 4.2`, P31); cualquier nueva capa debe ser diferenciable para propagar gradientes (`quiz 4.2`, P28).

\vspace{0.4cm}

## 3. Entrenamiento, Curvas y Regularización

Una vez definidos los bloques que componen una red convolucional, es necesario entender cómo se ajustan sus pesos mediante optimización, cómo se interpretan las curvas de aprendizaje y qué técnicas estabilizan el entrenamiento o evitan el sobreajuste.

### Backpropagation, optimizadores y tasa de aprendizaje

**Backpropagation frente a descenso de gradiente.** El entrenamiento consta de tres pasos por iteración: pasada hacia delante (*forward pass*) para calcular activaciones y pérdida, pasada hacia atrás (*backward pass*) y actualización de pesos. No deben confundirse ambos algoritmos: **backpropagation** (*retropropagación*) calcula de forma eficiente los gradientes de la función de pérdida respecto a los pesos aplicando la regla de la cadena desde la salida hacia la entrada, mientras que el **descenso de gradiente** es el método de optimización que utiliza esos gradientes para actualizar los parámetros.

**Batch, época e iteración.** Según cuántas muestras se usen en cada actualización, se distingue entre descenso de gradiente por lotes (*batch gradient descent*, todo el conjunto), **SGD** (*Stochastic Gradient Descent*, descenso de gradiente estocástico, un ejemplo) y *mini-batch gradient descent* (un subconjunto intermedio, habitual en GPU). Una **época** (*epoch*) es una pasada completa por el conjunto de entrenamiento y una **iteración** es cada actualización de pesos. Con $N$ ejemplos y tamaño de lote $B$, el número de iteraciones por época es $\lceil N / B \rceil$ si `drop_last=False` (valor por defecto en PyTorch) y $\lfloor N / B \rfloor$ si `drop_last=True` (descarta el último lote incompleto). Por ejemplo, $1000$ imágenes con $B = 100$ requieren $10$ iteraciones; $60\,000$ imágenes con $B = 64$ dan $60\,000/64 = 937.5$, es decir, $938$ iteraciones (`drop_last=False`, con un último lote de $32$ imágenes) o $937$ (`drop_last=True`).

**Tasa de aprendizaje y optimizadores.** La tasa de aprendizaje (*learning rate*, $\eta$) fija el tamaño de paso de cada actualización: un valor demasiado pequeño (por ejemplo, $0.01$ en la ilustración de clase) avanza muy lento y no alcanza el mínimo en $100$ épocas; valores adecuados ($0.1$ o $0.7$) convergen dentro del presupuesto (en menos de $10$ épocas con $0.7$); un valor excesivo ($1.01$) sobrepasa el mínimo y hace diverger el entrenamiento. Para encontrar un rango útil antes de que la optimización se vuelva inestable se utiliza el *Learning Rate Finder*, que ejecuta un entrenamiento corto subiendo progresivamente $\eta$ mientras vigila la pérdida de entrenamiento. Entre los optimizadores más empleados destacan:

- **SGD con Momentum:** acumula un promedio de gradientes pasados para amortiguar oscilaciones, acelerar la convergencia y sortear mínimos locales.
- **Adam (*Adaptive Moment Estimation*, estimación de momento adaptativo):** combina RMSProp (*Root Mean Square Propagation*, propagación de la raíz media cuadrática) y Momentum, manteniendo una tasa de aprendizaje adaptativa por parámetro.
- **AdamW (*Adam with Weight Decay*, Adam con decaimiento de pesos):** corrige la implementación de decaimiento de pesos en Adam desacoplando el *weight decay* de la actualización basada en gradientes adaptativos, lo que suele mejorar la generalización.

**Política 1cycle (Leslie Smith, 2018).** Propone coordinar $\eta$ y el momento en un único ciclo a lo largo de todo el entrenamiento para lograr alta precisión en menos tiempo: durante la primera fase **sube** la tasa de aprendizaje hasta un valor alto (para acelerar y regularizar) mientras **baja** el momento; durante la segunda fase **baja** la tasa de aprendizaje hasta un valor muy pequeño mientras **sube** el momento.

> **Para el examen**
>
> - El descenso de gradiente **usa** *backpropagation* (no al revés) (`quiz 4.2`, P32).
> - Combinar una tasa de aprendizaje alta con un momento alto puede provocar divergencia (`Examen 25-26`, P7).
> - En la política **1cycle**, primero **sube** el *learning rate* y **baja** el momento, y después **baja** el *learning rate* y **sube** el momento en un único ciclo total; la opción que afirma que primero baja el *learning rate* es falsa (`Examen 25-26`, P7; `quiz 4.2`, P52).
> - El *Learning Rate Finder* realiza una ejecución corta incrementando progresivamente el *learning rate* (`quiz 4.2`, P51).

### Curvas de aprendizaje, pérdidas y tamaño de lote

**Pérdidas y activaciones de salida.** La función de pérdida diferenciable que se minimiza y la activación de la última capa dependen del tipo de tarea:

| Problema | Pérdida | Activación de salida |
|---|---|---|
| Regresión | MSE (*Mean Squared Error*, error cuadrático medio) o MAE (*Mean Absolute Error*, error absoluto medio; menos sensible a valores atípicos) | Lineal (identidad) |
| Clasificación binaria | Entropía cruzada binaria | Sigmoide |
| Clasificación multiclase | Entropía cruzada categórica | Softmax |

En regresión sobre imágenes, el **MAE** (*Mean Absolute Error*, error absoluto medio) crece linealmente con el error residual, mientras que el **MSE** (*Mean Squared Error*, error cuadrático medio) penaliza cuadráticamente; por ello, el MAE resulta mucho menos sensible a valores atípicos (*outliers*). Para evaluar modelos de regresión se usan métricas como $R^2$ o el propio MAE, nunca *accuracy* ni *F1-score*.

**Diagnóstico de curvas de entrenamiento y validación.** Observar juntas la pérdida de entrenamiento (`train_loss`) y la de validación (`val_loss`) permite diagnosticar qué ocurre durante el ajuste:

- **Pérdida fija en $-\ln(1/C)$:** en clasificación multiclase con entropía cruzada categórica sobre $C$ clases con etiquetas *one-hot*, $L = -\ln(p_{\text{correcta}})$. Si para $10$ clases la pérdida permanece cerca de $-\ln(0.1) \approx 2.30$, la red asigna probabilidades uniformes ($\approx 0.1$) y predice al azar sin aprender.
- **Pérdida que aumenta continuamente:** suele indicar un error de signo en la actualización (ascenso de gradiente en lugar de descenso).
- **Ambas pérdidas estancadas en valores altos (o aún bajando):** situación de **subajuste** (*underfitting*) por un modelo demasiado simple o por falta de iteraciones de entrenamiento; no debe reducirse la capacidad ni aumentar la regularización.
- **Sobreajuste (*overfitting*):** `train_loss` cae hacia cero mientras `val_loss` se estanca o empieza a subir.
- **`val_loss < train_loss` (mejor rendimiento en validación que en entrenamiento):** puede deberse a que el conjunto de validación sea más sencillo, a que el **aumento de datos (*data augmentation*) sea muy agresivo en entrenamiento**, a que *dropout* esté activo solo en entrenamiento (sacrifica precisión en *train* para ganar robustez en *val*), o a que el *framework* promedie la pérdida de *train* a lo largo de toda la época (cuando los pesos aún están menos entrenados al principio) frente a validar al final de la época.
- **`val_loss` muy oscilante y descorrelacionada:** conjunto de validación demasiado pequeño (alta varianza y menor probabilidad de representar bien las clases minoritarias).
- **Oscilación periódica de la pérdida:** se produce por no barajar (*shuffle*) los datos tras cada época o por usar una tasa de aprendizaje demasiado alta. Para comprobar si la tasa de aprendizaje es excesiva debe mirarse la curva de **entrenamiento**.

**Tamaño de lote (*batch size*, `bs`), mínimos y doble descenso.** Aunque un lote grande estima el gradiente con menos ruido y acelera la ejecución por paralelismo en GPU, requiere más memoria y realiza menos actualizaciones por época. En las curvas, un `bs` pequeño (por ejemplo, `bs = 2`) presenta mucha más oscilación en la pérdida de entrenamiento, más iteraciones por época y mayor tiempo por época que uno grande (`bs = 128`), cuyo efecto es suavizar la curva. Estudios como Keskar et al. (2017) asocian los lotes grandes con una tendencia a converger a **mínimos estrechos** (*sharp minima*), mientras que el ruido de los lotes pequeños explora mejor el paisaje de pérdida y favorece **mínimos planos** (*flat minima*, menos sensibles a perturbaciones de los pesos y asociados a mejor generalización). Otras investigaciones matizan esta relación: Hoffer et al. (2017) atribuyen parte de la brecha a realizar menos actualizaciones por época (proponiendo entrenar más épocas o usar *Ghost Batch Normalization*, que calcula estadísticas en subgrupos de $16$ imágenes dentro de lotes de $128$), Smith et al. (2018) proponen aumentar `bs` por un factor $k$ en lugar de dividir $\eta$ por $k$, lo que bajo determinadas aproximaciones tiene un efecto similar (pues bajar $\eta$ o subir demasiado `bs` reduce la estocasticidad de SGD y la regularización implícita, pudiendo favorecer el sobreajuste), y Masters y Luschi (citados por LeCun en 2018) obtienen mejores resultados con lotes entre $2$ y $32$. Asimismo, en redes sobreparametrizadas aparece el **doble descenso profundo** (*deep double descent*): al aumentar el número de parámetros, la precisión en *test* primero sube, luego baja (pico clásico de sobreajuste) y vuelve a subir en el régimen moderno altamente sobreparametrizado (fenómeno emparentado con el *grokking*, donde la generalización mejora de golpe tras un largo periodo de sobreajuste).

> **Para el examen**
>
> - La configuración estándar de pérdida y activación de salida corresponde a `quiz 3.1`, P11 y `quiz 4.2`, P34; las métricas de regresión son $R^2$ y MAE (`quiz 4.2`, P39), siendo MAE menos sensible a *outliers* (`quiz 4.2`, P44).
> - Reducir demasiado el *learning rate* o aumentar mucho el *batch size* reduce la estocasticidad de SGD y puede favorecer el sobreajuste (`Examen 24-25`, P7).
> - Curvas estancadas altas indican **subajuste** (`quiz 4.2`, P14, P30); oscilaciones periódicas apuntan a falta de barajado o *learning rate* alto mirando la curva de **entrenamiento** (`quiz 4.2`, P15); `val_loss < train_loss` se explica por *dropout* y *data augmentation* en *train* o promedio por época (`quiz 4.2`, P18); validación ruidosa sugiere pocos ejemplos (`quiz 4.2`, P16).
> - Lotes pequeños (`bs = 2` frente a `bs = 128`) generan curvas más ruidosas y mayor tiempo por época (`quiz 4.2`, P17); los *flat minima* se asocian a mejor generalización (`quiz 4.2`, P53) y el *deep double descent* recupera el rendimiento en el régimen sobreparametrizado (`quiz 4.2`, P36).

### Normalización, Dropout y estocasticidad

**Regularización clásica.** Además de las penalizaciones en la pérdida y la reducción del tamaño de lote, dos técnicas básicas contra el sobreajuste son **early stopping** (detener el entrenamiento cuando la pérdida de validación deja de mejorar tras un número de épocas de paciencia y recuperar los mejores pesos) y **data augmentation** (generar variaciones de entrenamiento mediante rotaciones, recortes, reflejos o cambios de contraste, cuidando siempre de que conserven la etiqueta: por ejemplo, rotar en exceso un dígito "6" puede transformarlo en un "9").

**Batch Normalization (Ioffe y Szegedy, 2015).** Su propósito principal es **acelerar y estabilizar el entrenamiento** (permitiendo tasas de aprendizaje mayores) normalizando las activaciones de cada canal antes (habitualmente) de la función de activación. Para cada canal de una capa BN, mantiene $4$ magnitudes por canal, pero **solo $2$ son parámetros entrenables** ($\gamma$ para escala y $\beta$ para desplazamiento, es decir, $2C$ parámetros por capa):

$$\hat{x}_i = \frac{x_i - \mu}{\sqrt{\sigma^2 + \varepsilon}}, \qquad y_i = \gamma \hat{x}_i + \beta$$

Con $\varepsilon = 0$, la capa recupera la función identidad ($y_i = x_i$) cuando la red aprende $\gamma = \sigma$ y $\beta = \mu$. La media $\mu$ y la varianza $\sigma^2$ **no** se aprenden por gradiente: durante el entrenamiento se calculan sobre cada mini-lote y se actualizan unas medias móviles exponenciales de estado:

$$\text{moving}_{\mu}(t) = (1 - \alpha)\,\text{moving}_{\mu}(t - 1) + \alpha\,\mu(t), \qquad \text{moving}_{\sigma^2}(t) = (1 - \alpha)\,\text{moving}_{\sigma^2}(t - 1) + \alpha\,\sigma^2(t),$$

con $\alpha = 0.1$ por defecto en PyTorch. Durante la **inferencia** (validación y *test*), BN utiliza esas medias móviles acumuladas durante el entrenamiento, **nunca** la media y varianza del lote de *test*, garantizando una salida determinista para cada imagen individual. Existen además alternativas que cambian el eje de cálculo de estadísticas (Wu y He, 2018): *Layer Normalization* (estadísticas de cada ejemplo individual), *Instance Normalization* (por canal de cada imagen) y *Group Normalization* (por grupos de canales de cada imagen).

**Dropout (Hinton et al., 2012; Srivastava et al., 2014).** Durante el entrenamiento, desactiva aleatoriamente neuronas en cada pasada para romper la co-adaptación entre unidades y actuar como regularizador. Aunque suele aplicarse en capas FC (valor de referencia $0.5$), también puede usarse en capas convolucionales mediante variantes como `nn.Dropout2d` (anula canales completos), donde tasas menores ($0.1$ o $0.2$) suelen funcionar mejor (Park y Kwak, 2016). Entrenar con *dropout* suele hacer más lenta cada época porque exige crear máscaras aleatorias, muestrear números aleatorios y multiplicar activaciones. Según cómo se compense el cambio de escala entre entrenamiento y prueba, existen dos convenciones (con un ejemplo de neurona de activación $6$ y probabilidad de apagarla $p = 0.25$):

- **Dropout clásico:** en entrenamiento la unidad vale $0$ con probabilidad $p$ y $6$ con probabilidad $1-p$ (valor esperado $0.25\cdot 0 + 0.75\cdot 6 = 4.5$). En inferencia todas las unidades están activas, así que la activación se multiplica por **$1 - p$** si $p$ es probabilidad de apagar ($6 \cdot 0.75 = 4.5$), o por **$p$** si $p$ denota la probabilidad de *mantener* la unidad.
- **Inverted dropout (PyTorch):** escala ya durante el entrenamiento dividiendo por $1 - p$ ($6 / 0.75 = 8$ con probabilidad $0.75$, manteniendo el valor esperado $0.25\cdot 0 + 0.75\cdot 8 = 6$). En inferencia no se realiza ningún escalado ($a_{\text{test}} = 6$).

**Estocasticidad y rigor experimental.** Entrenar la misma arquitectura dos veces produce resultados ligeramente distintos por la inicialización aleatoria, el muestreo de lotes, el *dropout* y pequeñas diferencias numéricas del hardware (aritmética en coma flotante no asociativa); en inferencia, con los pesos fijos, la salida es determinista salvo en modelos generativos con muestreo aleatorio. Para evaluar mejoras reales en DL conviene realizar **estudios de ablación** (quitar o aislar componentes para medir su aportación real) y atender a los detalles experimentales.

> **Para el examen**
>
> - En `Examen 23-24`, P9, contar bien los parámetros de BatchNorm ($2C$ frente al error típico de $4C$) decide el resultado exacto: con $2C$ el total es $5.159.298$, mientras que $5.159.454$ solo cuadra contando erróneamente $4C$ (incluyendo $\mu$ y $\sigma^2$).
> - El propósito principal de BatchNorm es **acelerar el entrenamiento** (`quiz 4.2`, P40); con $\varepsilon = 0$ recupera la identidad si $\gamma = \sigma$ y $\beta = \mu$ (`quiz 4.2`, P33). En inferencia usa las medias móviles del entrenamiento, nunca las del lote de *test*.
> - En *dropout* clásico, si $p$ es probabilidad de **apagar** (`Examen 25-26`, P8), en inferencia se multiplica por **$1 - p$**; si $p$ es probabilidad de **mantener** (`quiz 4.2`, P22), en inferencia se multiplica por **$p$**. En *inverted dropout* (PyTorch) se escala en entrenamiento por $1/(1-p)$ y no se escala en inferencia.
> - *Dropout* **sí** puede aplicarse fuera de capas FC (por ejemplo, `Dropout2d`), pero ralentiza cada época (`quiz 4.2`, P12); reducir la tasa de aprendizaje o quitar *dropout* no son métodos de regularización (`quiz 4.2`, P35).

\vspace{0.4cm}

## 4. Arquitecturas CNN para Clasificación de Imágenes y Transfer Learning

Este bloque sigue la evolución histórica de las arquitecturas convolucionales en clasificación de imágenes y extrae los principios de diseño y adaptación a nuevos problemas.

### Primeras arquitecturas: LeNet-5, DanNet, AlexNet y ZFNet

**LeNet-5 (LeCun et al., 1998).** Diseñada para reconocer dígitos manuscritos en entradas de $32\times 32$, alterna convoluciones $5\times 5$ con submuestreo entrenable $2\times 2$: `C1` ($6$ mapas $28\times 28$), submuestreo $2\times 2$ ($6$ de $14\times 14$), `C3` ($16$ mapas $10\times 10$ con **conexiones parciales**: $6$ mapas toman $3$ de entrada, $9$ toman $4$ y $1$ toma los $6$, para reducir conexiones y fomentar diversidad), submuestreo ($16$ de $5\times 5$), `C5` ($120$ filtros $5\times 5$ sobre los $16$ mapas, equivalente a una capa densa), una FC de $120 \to 84$ y salida con $10$ prototipos fijos **RBF** (*Radial Basis Function*, función de base radial) euclídeos (sin pesos entrenables). Usa activaciones $\tanh$ escaladas y suma unos **$60\,\text{K}$ parámetros** (exactamente $60\,000$).

**DanNet e ImageNet / ILSVRC.** Antes de 2012, DanNet (Cireșan et al., 2011) ya demostró el potencial de entrenar CNN profundas en GPU con retropropagación supervisada: con un conjunto (*ensemble*) de $25$ CNN logró un $99.46\,\text{\%}$ de exactitud en señales de tráfico frente al $98.84\,\text{\%}$ humano. Paralelamente, la creación de **ImageNet** ($\approx 14$ millones de imágenes en unas $20\,\text{K}$ clases filtradas con ayuda humana) y la competición **ILSVRC** (*ImageNet Large-Scale Visual Recognition Challenge*, competición de reconocimiento visual a gran escala de ImageNet, $1.2$ millones de imágenes de entrenamiento y $1000$ clases, celebrada anualmente de 2010 a 2017) ofrecieron la escala de datos y evaluación estandarizada que impulsó el salto de 2012.

**AlexNet (Krizhevsky, Sutskever y Hinton, 2012).** Ganó ILSVRC 2012 con un error top-5 del $16.4\,\text{\%}$ usando solo los datos de la competición ($15.3\,\text{\%}$ con datos adicionales), frente al $26.2\,\text{\%}$ del mejor método previo. Consta de **$8$ capas con pesos** ($5$ convolucionales y $3$ FC) y $\approx 60\text{ M}$ de parámetros, de los cuales **aproximadamente el $96\,\text{\%}$ residen en las capas FC**. Sus decisiones clave fueron:

- **ReLU:** alcanzó un error de entrenamiento dado en CIFAR-10 (conjunto de imágenes de 10 clases) hasta **$6\times$ más rápido** que $\tanh$.
- ***Overlapping max-pooling*:** ventanas $3\times 3$ con *stride* $2$.
- **Filtros iniciales grandes y progresivos:** empieza con convoluciones $11\times 11$ y *stride* $4$, seguidas de $5\times 5$ y $3\times 3$. Como detalle aritmético, el artículo cita entradas $224\times 224\times 3$ (que con $F=11, S=4, P=0$ darían $\lfloor(224-11)/4\rfloor + 1 = 54 \implies 54\times 54\times 96$), aunque para que las dimensiones cuadraran en $55\times 55\times 96$ la entrada real debía ser **$227\times 227\times 3$**.
- **Normalización y regularización:** usó *Local Response Normalization* (normalización de respuesta local, hoy en desuso por su mínimo impacto), *dropout* en las dos primeras FC y un intenso aumento de datos ($\times 2048$). Se entrenó en $5\text{--}6$ días repartida entre dos GPU de $3\text{ GB}$.

**ZFNet (Zeiler y Fergus, 2013/2014).** Al visualizar las características internas de AlexNet, detectaron que la primera capa ($11\times 11, S=4$) era demasiado agresiva y generaba artefactos de *aliasing*. Cambiaron la primera convolución a **$7\times 7$ con *stride* $2$** (y ampliaron filtros en capas intermedias en experimentos adicionales), bajando el error top-5 al $13.5\,\text{\%}$ (y Clarifai al $11.7\,\text{\%}$ en ILSVRC 2013).

> **Para el examen**
>
> - LeNet-5 tiene $\approx 60\text{ K}$ parámetros, $\tanh$, $5\times 5$, conexiones parciales en `C3` y salida **RBF** (sin *softmax*).
> - En AlexNet ($\approx 60\text{ M}$ parámetros), alrededor del **$96\,\text{\%}$** de los pesos está en las capas FC; con $11\times 11, S=4$ una entrada $224\times 224$ produce $54\times 54\times 96$, mientras que la dimensión exacta que cuadra con $55\times 55\times 96$ es $227\times 227$.

### Profundidad y eficiencia: VGGNet, GoogLeNet, Inception y Xception

**VGGNet (VGG, *Visual Geometry Group*, grupo de geometría visual; Simonyan y Zisserman, 2014/2015).** Obtuvo el segundo puesto en clasificación en ILSVRC 2014 ($7.3\,\text{\%}$ de error top-5) y el primero en localización, probando configuraciones de $11, 13, 16$ y $19$ capas (**VGG-16** y **VGG-19**). En lugar de mezclar tamaños de filtro, unificó el diseño usando exclusivamente convoluciones **$3\times 3$ con $S = 1, P = 1$** y *max-pooling* **$2\times 2$ con $S = 2$**, duplicando canales ($64 \to 128 \to 256 \to 512$) conforme bajaba la resolución espacial. Apilar tres convoluciones $3\times 3$ tiene el mismo campo receptivo efectivo ($3 \to 5 \to 7$) que una sola convolución $7\times 7$, pero aporta dos ventajas claras: introduce **más no linealidades** ($3$ ReLU en vez de $1$) y emplea **menos parámetros** (con $C$ canales, $3 \cdot (3\cdot 3\cdot C^2) = 27 C^2$ pesos frente a $7\cdot 7\cdot C^2 = 49 C^2$, más los sesgos). Además, sus características de la capa `FC7` mostraron una gran capacidad de transferencia a otras tareas. En coste de memoria, VGG-16 evidencia un contraste clave: suma **$\approx 138\text{ M}$ de parámetros** (concentrados en las FC finales, especialmente la primera que conecta $25\,088$ entradas con $4096$ neuronas) y genera **$\approx 15.24\text{ M}$ de activaciones por imagen** ($\approx 61\text{ MB}$ en precisión FP32, *32-bit Floating Point*, coma flotante de 32 bits, solo en pasada hacia delante), concentradas en las **primeras capas convolucionales** de alta resolución ($224\times 224\times 64$).

**GoogLeNet / Inception-v1 (Szegedy et al., 2014/2015).** Ganó ILSVRC 2014 con un $6.67\,\text{\%}$ ($\approx 6.7\,\text{\%}$) de error top-5 usando **$22$ capas** con pesos y apenas **$\approx 6.8\text{ M}$ ($\approx 7\text{ M}$) de parámetros** ($9\times$ menos que AlexNet y $20\times$ menos que VGG-16). Su estructura separa claramente tres partes:

- ***Stem* (ingesta):** secuencia inicial `Conv-Pool-Conv-Conv-Pool` (empieza con $7\times 7, S=2$) que reduce la imagen hasta $28\times 28$.
- ***Body* (procesamiento):** $9$ módulos **Inception** organizados en tres grupos ($28\times 28$, $14\times 14$ y $7\times 7$), separados por *max-pooling* ($S=2$) para reducir resolución entre bloques. Cada módulo procesa la entrada en paralelo con ramas de distinto campo receptivo ($1\times 1$, $3\times 3$, $5\times 5$ y *max-pooling* $3\times 3$ conservando tamaño) y concatena sus canales a la salida. Para evitar la explosión de cómputo, antepone **reducciones $1\times 1$ (*bottlenecks*)** antes de las convoluciones $3\times 3$ y $5\times 5$ y después del *pooling*: en el ejemplo de entrada $28\times 28\times 256$, la versión ingenua produce $28\times 28\times 672$ con $854\text{ M}$ de multiplicaciones, mientras que reducir antes a $64$ canales con convoluciones $1\times 1$ (la salida pasa a $28\times 28\times 480$) baja el coste a $271\text{ M}$, una reducción aproximada del **$68\,\text{\%}$**.
- ***Head* (predicción) y clasificadores auxiliares:** sustituye las pesadas capas FC por un *average pooling* $7\times 7$ sobre el volumen $7\times 7\times 1024$, equivalente a un **GAP** ($1\times 1\times 1024$), seguido de *dropout*, una única capa lineal de $1000$ clases y *softmax*. Además, durante el entrenamiento añade **dos clasificadores auxiliares** intermedios (`AvgPool-1x1Conv-FC-FC-Softmax`) con peso $0.3$ cada uno en la pérdida global para inyectar gradiente a capas bajas y regularizar; en inferencia se descartan.

**Inception-v2, Inception-v3 y Xception.** Posteriormente, **BN-Inception / Inception-v2** (2015) introdujo BatchNorm (eliminando la *Local Response Normalization*) y factorizó cada filtro $5\times 5$ en dos $3\times 3$ consecutivos. **Inception-v3** (2016) añadió factorizaciones asimétricas ($n\times n \to 1\times n$ seguida de $n\times 1$, por ejemplo $7\times 7 \to 1\times 7 \to 7\times 1$) y *label smoothing*. Sus filtros factorizados se aprenden directamente, sin una descomposición SVD (*Singular Value Decomposition*, descomposición en valores singulares).

**Xception** (Chollet, 2017) llevó al extremo la separación entre correlaciones espaciales y entre canales combinando conexiones residuales con **convoluciones *depthwise separable***: primero aplica un filtro espacial por separado a cada canal (*depthwise*) y luego combina canales con una convolución $1\times 1$ (*pointwise*). Así, pasar de una imagen RGB $10\times 10\times 3$ a $8\times 8\times 64$ con filtros $3\times 3$ sin *padding* pasa de $3\cdot 3\cdot 3\cdot 64 + 64 = 1792$ parámetros a $(3\cdot 3\cdot 1\cdot 3 + 3) + (1\cdot 1\cdot 3\cdot 64 + 64) = 286$ parámetros.

> **Para el examen**
>
> - Reemplazar filtros grandes (como $7\times 7$ o $9\times 9$) por pilas de $3\times 3$ aumenta la profundidad y las no linealidades con menos parámetros ($27C^2$ frente a $49C^2$ para $7\times 7$) y mayor eficiencia (`quiz 4.2`, P45).
> - En VGG-16, la memoria de activaciones ($\approx 61\text{ MB}$/imagen en FP32) se concentra en las **primeras** capas convolucionales, mientras que los parámetros ($\approx 138\text{ M}$) se concentran en las **últimas** FC.
> - GoogLeNet usa $\approx 7\text{ M}$ de parámetros ($20\times$ menos que VGG-16) gracias a los *bottlenecks* $1\times 1$ y a sustituir las FC por GAP; sus clasificadores auxiliares solo operan en entrenamiento.

### Conexiones residuales y arquitecturas modernas: ResNet, DenseNet, SENet y redes eficientes

**Problema de degradación y ResNet (He et al., 2015/2016).** Al apilar capas en una red convolucional plana sin atajos, una red de $56$ capas sobre CIFAR-10 obtiene **peor error tanto en *test* como en entrenamiento** que una de $20$ capas. Este **problema de degradación** (*degradation problem*) no se debe a sobreajuste (el error de entrenamiento también sube) ni a un simple desvanecimiento de gradientes (ocurre incluso con BatchNorm), sino a que los optimizadores tienen dificultad para aprender transformaciones cercanas a la identidad a través de muchas capas apiladas. **ResNet** ganó ILSVRC 2015 ($3.57\,\text{\%}$ de error top-5 con un conjunto de modelos, alcanzando $152$ capas en ImageNet y $1202$ en CIFAR-10) reformulando cada bloque para que aprenda la función residual respecto a la entrada $\mathbf{x}$:

$$H(\mathbf{x}) = F(\mathbf{x}) + \mathbf{x} \iff F(\mathbf{x}) = H(\mathbf{x}) - \mathbf{x}.$$

Si el bloque no necesita transformar la señal, basta con llevar $F(\mathbf{x}) \to 0$. El atajo (*skip*, *shortcut* o conexión residual) realiza una **suma elemento a elemento** (nunca una concatenación de canales), suaviza el paisaje de la función de pérdida (Li et al., 2018) y crea un camino directo para que los gradientes fluyan hacia las primeras capas. Sus detalles clave son:

- **Dos diseños de bloque:** ResNet-18 y ResNet-34 usan bloques básicos de dos convoluciones $3\times 3\text{--}3\times 3$. Las variantes más profundas (ResNet-50, 101 y 152) usan bloques **bottleneck** $1\times 1\text{--}3\times 3\text{--}1\times 1$: para procesar $28\times 28\times 256 \to 28\times 28\times 256$, dos $3\times 3$ directas requieren $2\cdot (3\cdot 3\cdot 256\cdot 28\cdot 28\cdot 256) \approx 924\text{ M}$ de multiplicaciones, mientras que reducir a $64$ canales, aplicar $3\times 3$ y expandir a $256$ baja el coste a $(1\cdot 1\cdot 256\cdot 28\cdot 28\cdot 64) + (3\cdot 3\cdot 64\cdot 28\cdot 28\cdot 64) + (1\cdot 1\cdot 64\cdot 28\cdot 28\cdot 256) \approx 54\text{ M}$.
- **Cambio de dimensiones en el atajo:** al reducir la resolución a la mitad con *stride* $2$ y duplicar filtros (por ejemplo, de $56\times 56\times 64$ a $28\times 28\times 128$), el atajo adapta dimensiones mediante *zero-padding* de canales (opción A, sin parámetros) o con una **proyección $1\times 1$ con *stride* $2$** (opción B, ligeramente superior en precisión).
- **Estructura global:** capa inicial (*stem*) con convolución $7\times 7$ y *max-pooling*, BatchNorm tras cada convolución antes de la activación, **sin *dropout***, y cabeza con GAP seguida de una única FC de $1000$ clases.

**DenseNet, variantes residuales, SENet y redes eficientes.** A partir de ResNet surgieron múltiples familias:

- **DenseNet (*Densely Connected Convolutional Networks*, redes convolucionales densamente conectadas, Huang et al., 2017):** dentro de cada bloque denso conecta cada capa con todas las anteriores, pero **concatena** los mapas de características por canales en lugar de sumarlos como ResNet. Añade capas de transición para comprimir canales y reducir resolución; una DenseNet-BC (*Bottleneck and Compression*) de $100$ capas igualó a una ResNet de $1001$ capas en CIFAR-10 con aprox. un $90\,\text{\%}$ menos de parámetros.
- **Wide ResNet (WRN, *Wide Residual Networks*, redes residuales anchas, Zagoruyko y Komodakis, 2016):** prioriza aumentar la **anchura** ($F \times k$ filtros por capa) frente a la profundidad; una WRN de $16$ capas superó a redes residuales de unas $1000$ capas.
- **ResNeXt (Xie et al., 2017):** introduce la **cardinalidad**, dividiendo el bloque residual en múltiples ramas paralelas homogéneas que se agregan por suma.
- **SENet (Hu et al., 2017/2018):** las redes *Squeeze-and-Excitation* añaden un módulo de **recalibración por canales** formado por GAP (*squeeze*) seguido de dos capas FC y una sigmoide (*excitation*) que ponderan multiplicativamente cada mapa de características según su importancia para la imagen. SENet-154 contribuyó a ganar ILSVRC 2017 ($\approx 2.25\,\text{\%}$ de error top-5). En ILSVRC 2016 ya había ganado la fusión multiescala (*ensembling*) de Inception, Inception-ResNet, ResNet y Wide ResNet (Shao et al., 2016).
- **Redes eficientes y NAS (*Neural Architecture Search*, búsqueda neuronal de arquitecturas):** SqueezeNet (precisión de AlexNet con $50\times$ menos parámetros y $< 0.5\text{ MB}$), MobileNet (convoluciones *depthwise separable*), MobileNetV2 (residuales invertidos y *bottlenecks* lineales) y ShuffleNet (convoluciones agrupadas y *channel shuffle*). Por su parte, NAS automatiza el diseño (Zoph y Le, 2017) y **EfficientNet** (Tan y Le, 2019) parte de una base obtenida por NAS (EfficientNet-B0, optimizando exactitud y FLOPs) para aplicar **escalado compuesto** (*compound scaling*), aumentando de forma equilibrada **profundidad, anchura y resolución** de entrada. Un estudio de OpenAI (*AI and Efficiency*) cuantificó que entre 2012 y 2019 el cómputo necesario para alcanzar la precisión de AlexNet en ImageNet se redujo por un factor de $44$.

> **Para el examen**
>
> - ResNet ataca el **problema de degradación** (una red más profunda falla ya en entrenamiento sin ser sobreajuste) y combina las ramas mediante **suma elemento a elemento**; DenseNet las combina mediante **concatenación** de canales.
> - ResNet-18/34 usan bloques $3\times 3\text{--}3\times 3$; ResNet-50/101/152 usan bloques *bottleneck* $1\times 1\text{--}3\times 3\text{--}1\times 1$; los cambios de resolución/canales en el atajo usan proyección $1\times 1$ con *stride* $2$.
> - Wide ResNet prioriza anchura sobre profundidad; ResNeXt añade cardinalidad (ramas paralelas); SENet recalibra canales mediante GAP + $2$ FC + sigmoide; EfficientNet aplica *compound scaling* sobre profundidad, anchura y resolución.

### Principios de diseño, Transfer Learning y trucos de entrenamiento

**Principios generales de diseño.** De la evolución histórica emergen cuatro pautas recurrentes (no reglas rígidas): emplear filtros espaciales pequeños y factorizaciones; usar convoluciones $1\times 1$ para reducir o expandir canales; introducir *skip connections* o múltiples ramas paralelas; y **aumentar el número de canales conforme disminuye la resolución espacial** en capas más profundas, permitiendo representar combinaciones más ricas sin disparar el coste.

**Transfer Learning y Fine-Tuning.** En la práctica conviene partir de implementaciones abiertas contrastadas y aprovechar modelos preentrenados mediante **transfer learning** (aprendizaje por transferencia), sustituyendo la cabeza de clasificación original por una adaptada al nuevo problema y usando *data augmentation* compatible con las etiquetas. Cuando las dimensiones o la tarea cambian entre el conjunto origen A y el conjunto destino B, deben aplicarse los siguientes criterios:

- **Adaptación de entrada y preprocesado:** pueden modificarse las capas iniciales (o bloques convolucionales) o preprocesar las imágenes de B. Si se mantiene la arquitectura preentrenada en A (por ejemplo, $224\times 224$ y $10$ clases) para clasificar un conjunto B ($128\times 128$ y $5$ clases), se sustituye la capa final por una de $5$ salidas, se **reescalan las imágenes de B al tamaño de A** ($224\times 224$) y se **normalizan con la media y desviación típica de A** (no con las de B).
- **Cambio de clasificación a regresión:** se sustituye la última capa FC por la salida continua deseada, se reemplaza la activación *softmax* por una activación **lineal** (identidad) y se entrena con pérdida **MSE** (o MAE).
- **Estrategia de reentrenamiento (*fine-tuning*):** pueden congelarse las primeras capas (extractores genéricos de bajo nivel) y reentrenar sobre todo las capas **cercanas a la salida**, o bien aplicar **discriminative fine-tuning** (tasas de aprendizaje menores en capas tempranas para preservar representaciones generales y mayores en capas finales para adaptarlas a la tarea nueva).

**Trucos prácticos de entrenamiento.** Más allá de la arquitectura, el rendimiento final depende de la inicialización de pesos (LeCun 1998, Glorot o Xavier 2010 y He o Kaiming 2015, adaptadas a las activaciones para evitar gradientes que desaparecen o explotan), esquemas de normalización como *batch renormalization* y estrategias de regularización y entrenamiento como **Mixup** (combinaciones ponderadas de pares de imágenes y sus etiquetas), **label smoothing** (suaviza etiquetas *one-hot* para reducir la sobreconfianza), **test-time augmentation** (promediar predicciones sobre recortes o reflejos en test) y **progressive resizing** (aumentar gradualmente la resolución de las imágenes durante el entrenamiento).

> **Para el examen**
>
> - Para adaptar una CNN preentrenada en un conjunto A ($224\times 224$, $10$ clases) a un conjunto B ($128\times 128$, $5$ clases): sustituir la capa final, **reescalar las imágenes de B al tamaño de A** y **normalizar con la media y desviación típica de A** (`Examen 25-26`, P18).
> - Para pasar de clasificación a regresión: sustituir la última FC, usar pérdida **MSE** y activación de salida **lineal** (`Examen 23-24`, P2; `quiz 4.2`, P43).
> - En *fine-tuning* se ajustan sobre todo las capas **cercanas a la salida** (`quiz 4.2`, P38), y el *discriminative fine-tuning* usa tasas de aprendizaje más bajas en las primeras capas y más altas en las últimas (`quiz 4.2`, P50). En arquitecturas convencionales, el número de canales **aumenta** al avanzar hacia capas más profundas mientras baja la resolución (`quiz 4.2`, P49); si cambia la resolución de entrada respecto al modelo original, se adapta la arquitectura o se preprocesa la entrada (`quiz 4.2`, P27).
