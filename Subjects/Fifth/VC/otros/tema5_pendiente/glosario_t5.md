# Siglas del tema 5 (pendiente)

| Sigla | Significado | Qué es | Tema |
|---|---|---|---|
| ASPP | Atrous Spatial Pyramid Pooling (agrupamiento pirámide espacial atrous) | Módulo de DeepLab que usa convoluciones dilatadas en paralelo para ampliar campo receptivo | Tema 5 |
| BB | Bounding Box (caja delimitadora) | Rectángulo que delimita un objeto detectado (coordenadas x, y, ancho, alto) | Tema 5 |
| COCO | Common Objects in Context (objetos comunes en contexto) | Dataset de detección/segmentación con 80 clases; mAP promedia IoU 0.50 a 0.95 | Tema 5 |
| DETR | Detection Transformer (transformer de detección) | Detector transformer encoder-decoder con object queries y emparejamiento húngaro (sin anchors/NMS) | Tema 5 |
| DPM | Deformable Parts Model (modelo de partes deformables) | Modelo clásico de detección basado en partes deformables y HOG | Tema 5 |
| FCN | Fully Convolutional Network (red totalmente convolucional) | Red puramente convolucional para predicción densa (segmentación); sustituye FC por conv 1x1 | Tema 5 |
| FPN | Feature Pyramid Network (red pirámide de características) | Pirámide top-down con upsampling y conexiones laterales; fusiona semántica y detalle espacial | Tema 5 |
| HW | Height Width (alto ancho) | Alto x Ancho (dimensiones espaciales de tensor imagen) | Tema 5 |
| IoU | Intersection over Union (intersección sobre unión) | Area(intersección) / Area(unión) entre caja predicha y ground truth; métrica de localización | Tema 5 |
| JFT | JFT-300M (JFT-300M) | Dataset JFT-300M (Google, 300M imágenes, ~18K clases); preentrenamiento ViT | Tema 5 |
| MS | Microsoft (microsoft) | Microsoft (COCO dataset, ResNet, etc.) | Tema 5 |
| PRADO | Plataforma de Recursos de Apoyo a la Docencia Online (plataforma de recursos de apoyo a la docencia online) | Plataforma docente de la UGR para materiales y calificaciones | Tema 5 |
| R-CNN | Region-based CNN (CNN basada en regiones) | Detector 2 etapas: Selective Search (~2K regiones) + CNN por región + SVM + regresor BB | Tema 5 |
| RPN | Region Proposal Network (red de propuesta de regiones) | Red fully-conv que desliza ventana y predice objectness + ajuste anchors; reemplaza Selective Search | Tema 5 |
| RoI | Region of Interest (región de interés) | Región de interés (propuesta de región) proyectada sobre mapa de características | Tema 5 |
| RoIAlign | Region of Interest Align (alineación de región de interés) | Como RoI Pooling pero usa interpolación bilineal (sin cuantizar coordenadas); alinea píxel a píxel | Tema 5 |
| SSD | Single Shot MultiBox Detector (detector multibox de un solo disparo) | Detector 1 etapa: predice cajas desde múltiples mapas conv con anchors; sin FC, multiescala | Tema 5 |
| UGR | Universidad de Granada (universidad de granada) | Universidad de Granada; sede de la asignatura Visión por Computador (Doble Grado) | Tema 5 |
| VOC | Pascal Visual Object Classes (clases de objetos visuales de Pascal) | Dataset detección/segmentación 20 clases; mAP@0.5; predecesor de COCO | Tema 5 |
| ViT | Vision Transformer (transformer visual) | Transformer puro en parches de imagen (ej. 16x16); necesita preentrenamiento masivo (JFT/IN-21k) | Tema 5 |
| YOLO | You Only Look Once (solo miras una vez) | Detector 1 etapa tiempo real: rejilla SxS, cada celda predice B cajas + clase en un pase | Tema 5 |
| mAP | mean Average Precision (precisión media promedio) | Media sobre clases del área bajo curva Precision-Recall; VOC usa IoU>=0.5, COCO promedia 0.50:0.95 | Tema 5 |
