# Segmentación, Detección de Objetos y Transformers Visuales

## Tema 5: Tareas Densas y Arquitecturas Modernas *(Contenido Provisional)*

> **Aviso de estado provisional:** Al cierre de esta edición no hay carpeta oficial `t5/` en los materiales locales del curso 2026-27 (previsto en el calendario docente `0.Presentación`, diapo. 31, para la semana del 7 de diciembre). Este capítulo sintetiza los contenidos del Tema 5 apoyándose en la bibliografía oficial de la guía docente (principalmente Szeliski, 2022, §§5.4-5.5 y §§6.3-6.4; Prince, 2023, Cap. 12; y Zhang et al., 2023, Cap. 14) junto con los apuntes históricos de la UGR (`Tema 7` y `Resumen Tema 5` en Wuolah) y preguntas ya evaluadas en exámenes oficiales (`Examen 23-24`, P8; `Cuestionario 1`, P6-P7). Conviene contrastar los detalles finales con las diapositivas que se publiquen en PRADO.

\vspace{0.4cm}

### 1. Taxonomía de Tareas en Visión de Alto Nivel

Más allá de asignar una etiqueta global a toda la imagen (*image classification*), el análisis visual moderno distingue cuatro tareas ordenadas por nivel de detalle espacial (`4.2`, Q11; Szeliski, 2022, §§6.3-6.4):

1. **Localización y Detección de Objetos (*Object Detection*):** determina *qué* objetos hay y *dónde* están mediante cajas delimitadoras (*bounding boxes*, BB (Bounding Box, caja delimitadora)) etiquetadas por clase, manejando múltiples instancias por imagen.
2. **Segmentación Semántica (*Semantic Segmentation*):** asigna una etiqueta de categoría a **cada píxel** de la imagen, sin distinguir entre instancias distintas de una misma clase (por ejemplo, dos coches solapados comparten etiqueta de píxel "coche").
3. **Segmentación de Instancias (*Instance Segmentation*):** combina detección y segmentación para delimitar píxel a píxel cada objeto individual, diferenciando entre instancias distintas de la misma categoría.
4. **Segmentación Panóptica (*Panoptic Segmentation*, Kirillov et al., 2019):** unifica la segmentación semántica para regiones continuas no contables (*stuff*: cielo, carretera, hierba) y la segmentación de instancias para objetos contables (*things*: peatones, vehículos).

\vspace{0.4cm}

### 2. Detección de Objetos

#### Retos y Métricas de Evaluación

Detectar objetos acopla dos subproblemas sobre un mismo tronco extractor de características (*backbone*): **regresión** de coordenadas de la BB y **clasificación** de su contenido (`Cuestionario 1`, P6-P7). Sus dificultades principales son el número combinatorio de rectángulos candidatos, la variación extrema de escalas y relaciones de aspecto, el solapamiento entre objetos y el fuerte desequilibrio entre millones de regiones de fondo y unos pocos objetos reales.

La calidad espacial de una caja predicha $B_p$ respecto a la caja real $B_{gt}$ se mide con la **Intersección sobre Unión (IoU (Intersection over Union, intersección sobre unión))** o índice de Jaccard (Szeliski, 2022, §6.3.3, fig. 6.26):

$$\text{IoU}(B_p, B_{gt}) = \frac{\operatorname{Area}(B_p \cap B_{gt})}{\operatorname{Area}(B_p \cup B_{gt})} \in [0, 1]$$

Para eliminar detecciones duplicadas sobre un mismo objeto se aplica **Supresión de No Máximos (NMS (Non-Maximum Suppression, supresión de no máximos))**: se ordenan las cajas de una clase por confianza descendente, se conserva la de mayor puntuación y se descartan todas las restantes cuyo IoU con ella supere un umbral prefijado (p. ej. $0.5$). La precisión global del detector se evalúa mediante **mean Average Precision (mAP (mean Average Precision, precisión media promedio))**: promedio sobre todas las clases del área bajo la curva Precisión-Recall. En Pascal VOC (Pascal Visual Object Classes, clases de objetos visuales de Pascal) se evalúa a $\text{IoU} \ge 0.50$; en **MS COCO (Common Objects in Context, objetos comunes en contexto)** se promedia sobre diez umbrales $\text{IoU} \in \{0.50, 0.55, \dots, 0.95\}$ (`mAP@[0.50:0.95]`).

\vspace{0.3cm}

#### Del Paradigma Clásico a los Detectores en Dos Etapas

- **Enfoques previos a las CNN (Convolutional Neural Network, red neuronal convolucional):** la **ventana deslizante** (*sliding window*) evalúa clasificadores sobre miles de posiciones y escalas de imagen, destacando **HOG (Histogram of Oriented Gradients, histograma de gradientes orientados) + SVM (Support Vector Machine, máquina de vectores de soporte)** (Dalal y Triggs, 2005) para peatones y los modelos basados en partes deformables (DPM (Deformable Parts Model, modelo de partes deformables)).
- **R-CNN (Region-based CNN, CNN basada en regiones) (Girshick et al., 2014):** genera unas $\sim 2.000$ propuestas de región mediante *Selective Search* y pasa cada recorte por una CNN preentrenada (AlexNet/VGG (Visual Geometry Group, grupo de geometría visual)), entrenando aparte SVMs lineales y regresores de BB. Es muy lento (hasta $\sim 47\text{ s}$/imagen) y no es extremo a extremo (`Wuolah Tema-7`; Zhang et al., 2023, §14.8).
- **Fast R-CNN (Girshick, 2015):** pasa la imagen completa **una sola vez** por la CNN y proyecta las propuestas sobre el mapa de características compartido mediante **RoI (Region of Interest, región de interés) Pooling**, acelerando drásticamente el proceso, aunque sigue dependiendo de propuestas externas lentas.
- **Faster R-CNN (Ren et al., 2015):** sustituye *Selective Search* por una red neuronal interna llamada **Region Proposal Network (RPN (Region Proposal Network, red de propuesta de regiones))** que desliza una ventana sobre el último mapa convolucional y evalúa cajas de referencia prefijadas de varios tamaños y proporciones llamadas **anchors** (anclas). La RPN predice simultáneamente probabilidad de objeto (*objectness*) y ajuste de coordenadas; tras RoI Pooling, la segunda etapa clasifica la clase específica y refina la BB (Szeliski, 2022, §6.3.3; `Wuolah Tema-7`).

\vspace{0.3cm}

#### Detectores en Una Etapa y Pirámides de Características

Los detectores de una etapa eliminan la propuesta de regiones separada para ganar velocidad en tiempo real:

- **YOLO (You Only Look Once, solo miras una vez) (*You Only Look Once*, Redmon et al., 2016):** divide la imagen en una rejilla $S\times S$. La celda donde cae el centro de un objeto predice $B$ cajas $(x, y, w, h, c)$ (coordenadas relativas a la celda, ancho y alto relativos a la imagen y confianza $c$) junto con las probabilidades de clase en un único pase. YOLOv1 tenía dificultades con objetos pequeños agrupados y múltiples escalas; a partir de YOLOv3 se incorporaron predicciones multiescala y anclas.
- **SSD (Single Shot MultiBox Detector, detector multibox de un solo disparo) (*Single Shot MultiBox Detector*, Liu et al., 2016):** prescinde de capas FC (Fully Connected, totalmente conectada) y predice cajas sobre múltiples mapas de características a distintas resoluciones usando *anchors*, capturando mejor objetos pequeños y grandes en una sola pasada (Zhang et al., 2023, §14.7).
- **Feature Pyramid Networks (FPN (Feature Pyramid Network, red pirámide de características), Lin et al., 2017):** conecta la jerarquía de resoluciones mediante una vía descendente (*top-down*) con *upsampling* y conexiones laterales desde las primeras capas, dotando a todas las escalas de información tanto semántica como espacial de alta resolución (Szeliski, 2022, §6.3.3, fig. 6.30).
- **RetinaNet (Lin et al., 2017) y EfficientDet:** RetinaNet combina FPN con **Focal Loss**, que reduce el peso de los miles de ejemplos de fondo fáciles bien clasificados para centrar el gradiente en los casos difíciles; EfficientDet adopta EfficientNet como *backbone* y pirámide bidireccional (BiFPN).

\vspace{0.4cm}

### 3. Segmentación Semántica y de Instancias

Para producir mapas densos de tamaño igual al de entrada $H\times W\times C_{\text{clases}}$ en lugar de un único vector de clase, se reemplazan las capas FC finales por arquitecturas totalmente convolucionales de tipo codificador-decodificador (*encoder-decoder* o reloj de arena; Szeliski, 2022, §6.4; Zhang et al., 2023, §§14.10-14.11):

- **Convolución transpuesta y *upsampling*:** mientras las convoluciones con *stride* $>1$ o el *pooling* reducen la resolución espacial en el codificador, el decodificador recupera resolución mediante interpolación bilineal seguida de convolución o mediante **convoluciones transpuestas** con pesos aprendibles.
- **FCN (Fully Convolutional Network, red totalmente convolucional) (*Fully Convolutional Networks*, Long et al., 2015):** convierte redes de clasificación en redes puramente convolucionales y fusiona mapas gruesos profundos con mapas finos intermedios (*skip connections* por suma) para recuperar contornos.
- **SegNet (Badrinarayanan et al., 2017):** guarda en el codificador los índices espaciales de cada *max-pooling* y los reutiliza en el decodificador (*unpooling*) para colocar cada activación en su posición original con bajo coste de memoria.
- **U-Net (Ronneberger et al., 2015):** arquitectura simétrica en forma de "U" (codificador contractivo y decodificador expansivo) unida por **connecting paths** (concatenación por canales). Su objetivo evaluable (`Examen 23-24`, P8) es **combinar la información espacial fina de las primeras capas del codificador con la información semántica de las últimas capas del decodificador**, permitiendo localizar bordes con precisión en segmentación biomédica y general.
- **DeepLab (Chen et al., 2017-2018):** sustituye el exceso de submuestreo por **convoluciones dilatadas (*atrous*)** y módulos *Atrous Spatial Pyramid Pooling* (ASPP (Atrous Spatial Pyramid Pooling, agrupamiento pirámide espacial atrous)) para ampliar el campo receptivo manteniendo alta resolución espacial.
- **Mask R-CNN (He et al., 2017):** extiende Faster R-CNN añadiendo, en paralelo a las ramas de clasificación y regresión de BB, una **rama FCN sobre cada RoI** que predice una máscara binaria de segmentación por clase. Además sustituye *RoI Pooling* por **RoIAlign (Region of Interest Align, alineación de región de interés)**, evitando el redondeo de coordenadas mediante interpolación bilineal para conservar la alineación píxel a píxel (`Wuolah Tema-7`; Szeliski, 2022, §6.4.2, fig. 6.36).

\vspace{0.4cm}

### 4. Transformers en Visión por Computador

A diferencia de las CNN, cuyo sesgo inductivo es local y equivariante a traslación, los **Transformers** (Vaswani et al., 2017) modelan dependencias globales entre cualquier par de elementos desde la primera capa mediante **autoatención (*self-attention*)** (Prince, 2023, Cap. 12; Szeliski, 2022, §5.5.3).

\vspace{0.3cm}

#### Autoatención Escalada y Atención Multicabeza

Dada una matriz de $N$ *tokens* de entrada $X \in \mathbb{R}^{N\times D}$, se proyectan linealmente en consultas (*Queries* $Q = X W_Q$), claves (*Keys* $K = X W_K$) y valores (*Values* $V = X W_V$). La **scaled dot-product self-attention** calcula pesos normalizados por similitud entre cada consulta y todas las claves:

$$\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\left(\frac{Q K^T}{\sqrt{d_k}}\right) V$$

El factor $1/\sqrt{d_k}$ evita que los productos escalares crezcan con la dimensión $d_k$ y saturen la *softmax*. Como esta operación es **permutacionalmente equivariante** (no distingue el orden espacial), es obligatorio sumar **codificaciones posicionales (*positional encodings*)** a los *tokens*. En **Multi-Head Attention**, se ejecutan $h$ cabezas de atención en paralelo con proyecciones menores y se concatenan sus salidas; cada bloque Transformer se completa con conexiones residuales, **Layer Normalization** y una red MLP (Multi-Layer Perceptron, perceptrón multicapa) por *token* (Prince, 2023, §12.4).

\vspace{0.3cm}

#### Vision Transformer (ViT), Swin y DETR

Aplicar autoatención directamente píxel a píxel tiene complejidad cuadrática $O((HW)^2)$, inviable en imágenes de alta resolución (como ocurre en ImageGPT; Prince, 2023, §12.10.1).

- **Vision Transformer (ViT (Vision Transformer, transformer visual), Dosovitskiy et al., 2020):** divide la imagen en una rejilla de parches planos (por ejemplo, $16\times 16$ píxeles), proyecta linealmente cada parche a un *embedding* de dimensión $D$, añade un *positional embedding* 1D aprendible e inserta un *token* especial `<cls>` al inicio de la secuencia. El codificador Transformer procesa la secuencia y la cabeza de clasificación lee únicamente el estado final de `<cls>` (Prince, 2023, §12.10.2, fig. 12.17). Al carecer del sesgo inductivo de localidad y compartición espacial de las CNN, ViT suele rendir peor que las CNN en conjuntos pequeños y requiere grandes conjuntos de preentrenamiento (como JFT o ImageNet-21k) o *data augmentation* fuerte.
- **Swin Transformer (Liu et al., 2021):** introduce jerarquía multiescala (como una CNN) calculando autoatención local dentro de ventanas de parches y desplazando esas ventanas entre capas alternas (*shifted windows*) para conectar ventanas vecinas con coste lineal respecto al tamaño de imagen (Prince, 2023, §12.10.3, fig. 12.18).
- **DETR (Detection Transformer, transformer de detección) (*Detection Transformer*, Carion et al., 2020):** combina un *backbone* CNN con un Transformer *encoder-decoder* y un conjunto fijo de *object queries* entrenado mediante emparejamiento bipartito (pérdida húngara), **eliminando tanto los *anchors* como la etapa de NMS** en detección de objetos (Szeliski, 2022, §§5.5.3, 6.3.3).

\vspace{0.4cm}

### 5. Errores Frecuentes de Examen

- Invertir la dirección de los *connecting paths* en **U-Net**: combinan **información espacial de las primeras capas** (alta resolución) con **información semántica de las últimas capas** (baja resolución), nunca al revés (`Examen 23-24`, P8).
- Confundir qué añade **Mask R-CNN** sobre Faster R-CNN: añade una rama FCN paralela sobre cada RoI (con *RoIAlign*) para segmentar instancias, manteniendo la clasificación y el refinado de BB (`Wuolah Tema-7`; Szeliski, 2022, §6.4.2).
- Olvidar que la autoatención de los Transformers es insensible al orden si no se añaden *positional encodings*, y que su coste cuadrático respecto al número de *tokens* motiva partir la imagen en parches en ViT o en ventanas locales en Swin (Prince, 2023, §12.10).
