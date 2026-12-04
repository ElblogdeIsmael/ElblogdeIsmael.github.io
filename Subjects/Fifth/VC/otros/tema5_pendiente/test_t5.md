# Test del tema 5 (pendiente de diapositivas del profesor)

<!-- Tema 5 · Segmentación, Detección de Objetos y Transformers (Provisional) -->

83. ¿Cuál es el principal objetivo de los connecting paths (conexiones de salto o skip connections) empleados en las redes U-Net para segmentación de imágenes?

    - ( ) a) Combinar información espacial de las últimas capas con información semántica de las primeras capas.
    - (x) b) Combinar información espacial de alta resolución presente en las primeras capas del codificador con información semántica presente en las últimas capas del decodificador.
    - ( ) c) Imitar exactamente la suma residual aditiva de ResNet para eliminar por completo la rama expansiva.
    - ( ) d) Reducir la memoria eliminando las capas de convolución transpuesta o upsampling.

    > Correcta: b. En U-Net, el cuello de botella profundo retiene el "qué" semántico pero pierde localización fina tras múltiples poolings; concatenar mediante skip connections los mapas tempranos del codificador devuelve el detalle geométrico de bordes al decodificador. Fuente: Examen Oficial 2023-24 Tipo A (P8).

84. ¿Qué distingue el mecanismo de decodificación de SegNet frente al de U-Net en segmentación semántica?

    - ( ) a) SegNet no utiliza ningún codificador convolucional previo.
    - (x) b) SegNet guarda únicamente los índices espaciales de cada MaxPooling en el codificador para reutilizarlos en un unpooling no lineal dentro del decodificador, mientras U-Net concatena los mapas de características completos.
    - ( ) c) U-Net guarda solo los índices del último MaxPooling y descarta las skip connections tempranas.
    - ( ) d) SegNet predice únicamente cajas delimitadoras rectangulares sin máscara píxel a píxel.

    > Correcta: b. Al almacenar solo índices enteros de posición del máximo (en lugar de tensores densos completos de activación), SegNet reduce consumo de memoria reconstruyendo posiciones espaciales esenciales durante el upsampling. Fuente: Tema-7 / Resumen-tema-5 (Wuolah) y bibliografía.

85. ¿Qué cambio arquitectónico principal introdujo Faster R-CNN respecto a R-CNN y qué papel cumplen los anchors (anclas) en su Region Proposal Network (RPN)?

    - ( ) a) Faster R-CNN aplica Selective Search externo ejecutando AlexNet 2.000 veces por imagen sin compartir cómputo.
    - (x) b) Faster R-CNN extrae un mapa de características compartido para toda la imagen y sustituye las propuestas externas por una RPN interna que evalúa anchors predefinidos de distintas escalas y relaciones de aspecto.
    - ( ) c) Faster R-CNN prescinde completamente de regresión de coordenadas y solo clasifica una cuadrícula 7x7 fija.
    - ( ) d) Los anchors son capas de Batch Normalization que normalizan las imágenes a $[0,1]$.

    > Correcta: b. R-CNN requería evaluar la CNN de forma independiente sobre ~2.000 recortes; Faster R-CNN comparte el backbone convolucional con la RPN, y los anchors actúan como cajas de referencia multiescala cuya existencia de objeto y desplazamiento $(\Delta x, \Delta y, \Delta w, \Delta h)$ se predicen en paralelo. Fuente: Tema-7 / Resumen-tema-5 (Wuolah) y Cuestionario-1 (P6).

86. En comparación con Faster R-CNN y SSD, ¿en qué escenario resulta poco adecuado YOLOv1 debido al diseño original de su cuadrícula?

    - ( ) a) Imágenes con un único objeto centrado de gran tamaño.
    - (x) b) Escenas densas con múltiples objetos pequeños agrupados o muy próximos dentro de la misma celda de la cuadrícula $S\times S$.
    - ( ) c) Aplicaciones donde prima la detección en tiempo real en una sola pasada hacia delante.
    - ( ) d) Escenas con objetos de fondo uniforme.

    > Correcta: b. YOLOv1 divide la imagen en una rejilla fija ($7\times 7$) donde cada celda solo predice una única clase de objeto y un número reducido de cajas ($B=2$), perdiendo objetos pequeños cuando varios centros caen dentro de la misma celda. Fuente: Tema-7 / Preguntas Parcial 1 (Wuolah) y Redmon et al. (2016).

87. ¿Qué diferencia estructural distingue al detector SSD (Single Shot MultiBox Detector) de YOLOv1?

    - ( ) a) SSD aplica dos etapas independientes con Selective Search externo antes de clasificar.
    - (x) b) SSD prescinde de capas totalmente conectadas finales y predice cajas de distintos tamaños usando anchors sobre múltiples mapas convolucionales a diferentes resoluciones.
    - ( ) c) SSD solo utiliza el último mapa $7\times 7$ porque añade dos capas densas para fusionar escalas.
    - ( ) d) SSD sustituye toda la red convolucional por histogramas HOG y máquinas SVM.

    > Correcta: b. Mientras YOLOv1 aplanaba un mapa $7\times 7$ hacia capas densas a una única escala, SSD genera predicciones multiescala desde capas tempranas (objetos pequeños) hasta capas profundas (objetos grandes) mediante filtros convolucionales y cajas por defecto. Fuente: Tema-7 y Resumen-tema-5 (Wuolah).

88. En detectores de una etapa como RetinaNet, ¿qué problema específico resuelve la Focal Loss frente a la entropía cruzada estándar?

    - ( ) a) Sustituye las coordenadas de las cajas por máscaras binarias mediante U-Net.
    - (x) b) Reduce el peso en la pérdida de los ejemplos de fondo fácilmente clasificados, compensando el desequilibrio extremo entre decenas de miles de anclas negativas y pocos objetos positivos reales.
    - ( ) c) Elimina la necesidad de pirámides de características (FPN) al forzar que todos los objetos tengan el mismo tamaño.
    - ( ) d) Convierte automáticamente cualquier problema de regresión en descenso por gradiente de segundo orden.

    > Correcta: b. Un detector denso de una etapa evalúa miles de ubicaciones de fondo fáciles que dominan el gradiente con cross-entropy normal; el factor modulador $(1 - p_t)^\gamma$ de la Focal Loss concentra el entrenamiento en los ejemplos difíciles o mal clasificados. Fuente: Tema-7 / Resumen-tema-5 (Wuolah).

89. ¿Cómo extiende la arquitectura Mask R-CNN a Faster R-CNN para abordar la segmentación de instancias?

    - ( ) a) Añade una capa Softmax global al final del backbone sin localizar cajas delimitadoras.
    - (x) b) Incorpora una tercera rama paralela con una pequeña FCN sobre cada región propuesta (alineada con RoIAlign) para predecir una máscara binaria píxel a píxel por clase, en paralelo a la clasificación y regresión de la caja.
    - ( ) c) Sustituye toda la red por una única capa k-NN sobre los histogramas TF-IDF de los píxeles.
    - ( ) d) Aplica umbralización de Otsu independiente sobre cada canal RGB de la imagen original.

    > Correcta: b. Mask R-CNN conserva la estructura de dos etapas de Faster R-CNN pero añade RoIAlign (evitando errores de redondeo espacial críticos para máscaras) y una cabecera FCN que segmenta cada instancia detectada dentro de su caja. Fuente: Resumen-tema-5 (Wuolah) y bibliografía.

90. ¿Qué diferencia principal introduce un Vision Transformer (ViT) respecto a una CNN estándar en el procesado visual inicial?

    - ( ) a) ViT reemplaza todas las capas lineales por filtros Sobel fijos de $3\times 3$.
    - (x) b) ViT divide la imagen en parches planos con codificación posicional y modela interacciones globales entre todos los parches desde la primera capa mediante self-attention, sin el sesgo inductivo local de convolución ni equivariancia innata a la traslación.
    - ( ) c) ViT requiere obligatoriamente menos datos de entrenamiento que cualquier CNN pequeña desde cero porque memoriza bordes locales en cada parche.
    - ( ) d) ViT opera exclusivamente sobre espectros de Fourier 2D y no admite imágenes RGB.

    > Correcta: b. Al carecer de localidad espacial y pesos compartidos deslizantes por diseño, un ViT puede relacionar regiones distantes desde la capa inicial mediante atención global, pero necesita mucho volumen de entrenamiento (o preentrenamiento y aumento de datos intenso) para compensar ese menor sesgo inductivo. Fuente: Szeliski (2022) §5.5.4 y bloque provisional Tema 5.
