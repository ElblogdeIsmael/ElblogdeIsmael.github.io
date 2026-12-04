# Resumen: Tema 5 *(Provisional)*

> **Nota:** Síntesis provisional elaborada desde la bibliografía oficial (Szeliski 2022, §§5.5, 6.3-6.4; Prince 2023, Cap. 12; D2L 2023, Cap. 14), apuntes históricos UGR y exámenes previos (`Examen 23-24`, P8; `Cuestionario 1`, P6-P7), al no estar disponibles aún las diapositivas oficiales `t5/` de 2026-27.

## Taxonomía de Tareas

- **Clasificación:** etiqueta global de toda la imagen.
- **Detección de objetos:** clase + *bounding box* (regresión de coordenadas + clasificación).
- **Segmentación semántica:** etiqueta por píxel sin separar instancias distintas de la misma clase.
- **Segmentación de instancias:** máscara píxel a píxel separando cada objeto individual (detección + segmentación).
- **Segmentación panóptica:** une segmentación semántica (*stuff* continuo: cielo, suelo) e instancial (*things* contables: personas, coches).

\vspace{0.4cm}

## Detección de Objetos

- **Métricas:**
  - **IoU (Intersection over Union, intersección sobre unión) (Jaccard):** $\operatorname{Area}(B_p \cap B_{gt}) / \operatorname{Area}(B_p \cup B_{gt}) \in [0, 1]$.
  - **NMS (Non-Maximum Suppression, supresión de no máximos) (Supresión de No Máximos):** conserva la caja de mayor confianza por clase y descarta las solapadas con $\text{IoU} > \text{umbral}$.
  - **mAP (mean Average Precision, precisión media promedio):** media por clases del área bajo Precision-Recall (VOC (Pascal Visual Object Classes, clases de objetos visuales de Pascal) usa $\text{IoU} \ge 0.50$; COCO (Common Objects in Context, objetos comunes en contexto) promedia en $\text{IoU} \in \{0.50, 0.55, \dots, 0.95\}$).
- **Clásicos:** ventana deslizante multiescala; **HOG (Histogram of Oriented Gradients, histograma de gradientes orientados) + SVM (Support Vector Machine, máquina de vectores de soporte)** (peatones, pirámide HOG); modelos basados en partes.
- **Dos etapas (propuesta de regiones + clasificación/regresión):**
  - **R-CNN (Convolutional Neural Network, red neuronal convolucional) (Region-based CNN, CNN basada en regiones):** *Selective Search* ($\sim 2.000$ regiones) + CNN independiente por región + SVMs + regresores (muy lento, no *end-to-end*).
  - **Fast R-CNN:** 1 pase CNN para toda la imagen + **RoI (Region of Interest, región de interés) Pooling** sobre propuestas externas.
  - **Faster R-CNN:** sustituye *Selective Search* por una **RPN (Region Proposal Network, red de propuesta de regiones) (Region Proposal Network)** con **anchors** (anclas de varias escalas y proporciones) + RoI Pooling + cabeza paralela de clasificación y regresión BB (Bounding Box, caja delimitadora).
- **Una etapa (detección directa):**
  - **YOLO (You Only Look Once, solo miras una vez):** rejilla $S\times S$; cada celda predice $B$ cajas $(x, y, w, h, c)$ y probabilidades de clase en un único pase. Muy rápido (tiempo real); en YOLOv1 limitado a un objeto/escala por celda (mejorado en YOLOv3+ con multiescala).
  - **SSD (Single Shot MultiBox Detector, detector multibox de un solo disparo):** predice cajas directamente desde varios mapas convolucionales de distinta resolución usando *anchors* (sin FC (Fully Connected, totalmente conectada)).
  - **FPN (Feature Pyramid Network, red pirámide de características) (Feature Pyramid Network):** vía *top-down* con *upsampling* + conexiones laterales que combinan alta resolución espacial (capas bajas) y semántica fuerte (capas altas) para detección multiescala.
  - **RetinaNet:** FPN + **Focal Loss** (reduce el peso de miles de ejemplos negativos fáciles del fondo para corregir el desequilibrio de clases).
  - **EfficientDet:** *backbone* EfficientNet + BiFPN.

\vspace{0.4cm}

## Segmentación Semántica y de Instancias

- **Mecanismos de expansión espacial:** interpolación bilineal + convolución, *unpooling* por índices o **convoluciones transpuestas** aprendibles.
- **FCN (Fully Convolutional Network, red totalmente convolucional) (Fully Convolutional Network):** reemplaza capas FC por convoluciones y suma mapas gruesos profundos con mapas finos intermedios.
- **SegNet:** *encoder-decoder* que guarda los índices del *max-pooling* del codificador para reubicar activaciones en el *unpooling* del decodificador.
- **U-Net:** arquitectura simétrica en "U" con **connecting paths** (concatenación). Pregunta fija de examen (`Examen 23-24`, P8): combinan **información espacial de las primeras capas** con **información semántica de las últimas capas**.
- **DeepLab:** emplea **convoluciones dilatadas (*atrous*)** y módulos ASPP (Atrous Spatial Pyramid Pooling, agrupamiento pirámide espacial atrous) para ampliar campo receptivo sin perder resolución espacial.
- **Mask R-CNN:** **Faster R-CNN + RoIAlign (Region of Interest Align, alineación de región de interés) + rama FCN paralela** sobre cada RoI para predecir una máscara binaria por clase (RoIAlign evita redondeos cuantizados usando interpolación bilineal).

\vspace{0.4cm}

## Transformers Visuales

- **Autoatención escalada (*scaled dot-product self-attention*):**
  $$\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\left(\frac{Q K^T}{\sqrt{d_k}}\right)V$$
  Requiere **positional encodings** porque la autoatención sin orden es equivariante a permutaciones. Coste cuadrático $O(N^2)$ en el número de *tokens* $N$.
- **Multi-Head Attention + bloque Transformer:** $h$ cabezas en paralelo concatenadas + conexiones residuales + **Layer Normalization** + MLP (Multi-Layer Perceptron, perceptrón multicapa) por *token*.
- **ViT (Vision Transformer, transformer visual) (Vision Transformer, Dosovitskiy et al., 2020):** divide la imagen en parches (p. ej. $16\times 16$), proyecta linealmente a *embeddings*, añade *positional embeddings* 1D y un *token* `<cls>`. Al carecer de sesgo inductivo convolucional (localidad), necesita grandes conjuntos de preentrenamiento o *augmentation* intenso.
- **Swin Transformer:** jerarquía multiescala con autoatención dentro de ventanas locales que se desplazan entre capas alternas (*shifted windows*), bajando la complejidad a lineal respecto al tamaño de imagen.
- **DETR (Detection Transformer, transformer de detección):** *backbone* CNN + Transformer *encoder-decoder* + *object queries* con emparejamiento bipartito (húngaro), **eliminando *anchors* y NMS**.
