# Glosario de siglas

| Sigla | Significado | Qué es (una línea) | Tema |
|-------|-------------|---------------------|------|
| ADALINE | Adaptive Linear Neuron (neurona lineal adaptativa) | Primer modelo de neurona con pesos ajustables y activación lineal durante entrenamiento | Tema 3.1 |
| AKAZE | Accelerated KAZE (KAZE acelerado) | Detector y descriptor basado en difusión no lineal, preserva bordes mejor que escalas lineales | Tema 3.3 |
| Adam | Adaptive Moment Estimation (estimación de momento adaptativo) | Optimizador adaptativo: momentum + RMSProp; learning rate por parámetro | Tema 4 |
| AdamW | Adam with Weight Decay (Adam con decaimiento de pesos) | Adam desacoplando weight decay del paso adaptativo; mejor generalización | Tema 4 |
| BN | Batch Normalization (normalización por lotes) | Normaliza cada canal con la media y varianza del mini-lote y aprende $\gamma$ y $\beta$ (2 parámetros por canal); acelera el entrenamiento | Tema 4 |
| BRIEF | Binary Robust Independent Elementary Features (características elementales binarias robustas independientes) | Descriptor binario que compara pares de píxeles; distancia de Hamming muy rápida | Tema 3.3 |
| BRISK | Binary Robust Invariant Scalable Keypoints (puntos clave binarios robustos invariantes escalables) | Descriptor binario con muestreo radial; invariante a escala y rotación | Tema 3.4 |
| BoW | Bag of Visual Words (bolsa de palabras visuales) | Representa imagen como histograma de palabras visuales (codebook k-means + TF-IDF) | Tema 3.3 |
| CIFAR | Canadian Institute For Advanced Research (instituto canadiense de investigación avanzada) | Datasets CIFAR-10/100 (32x32, 10/100 clases); benchmark clásico clasificación | Tema 4 |
| CNN | Convolutional Neural Network (red neuronal convolucional) | Red neuronal con convolución; comparte pesos, equivariante a traslación, menos parámetros que FC | Tema 4 |
| CV | Computer Vision (visión por computador) | Disciplina que infiere propiedades 3D y semántica a partir de imágenes 2D | Tema 1 |
| CVPR | Computer Vision and Pattern Recognition (visión por computador y reconocimiento de patrones) | Conferencia principal de visión por computador (IEEE/CVF); publica SOTA anual | Tema 3.3 |
| DT | Decision Tree (árbol de decisión) | Clasificador no paramétrico que divide el espacio por umbrales en características | Tema 3.1 |
| DoG | Difference of Gaussian (diferencia de gaussianas) | Aproximación eficiente de LoG: resta de dos gaussianas con sigmas cercanas | Tema 2 |
| FAST | Features from Accelerated Segment Test (características del test de segmento acelerado) | Detector esquinas tiempo real: test de intensidad en anillo de 16 píxeles | Tema 3.3 |
| FC | Fully Connected (totalmente conectada) | Capa densa donde cada neurona conecta con todas las entradas; muchos parámetros | Tema 4 |
| FFT | Fast Fourier Transform (transformada rápida de Fourier) | Algoritmo O(N log N) para calcular la Transformada de Fourier Discreta (DFT) | Tema 2 |
| FLOPs | Floating Point Operations (operaciones en coma flotante) | Medida de coste computacional; en el examen se cuentan multiplicaciones | Tema 4 |
| FREAK | Fast Retina Keypoint (punto clave de retina rápido) | Descriptor binario inspirado en retina: muestreo denso en centro, escaso en periferia | Tema 3.4 |
| FT | Fourier Transform (transformada de Fourier) | Descompone señal en sinusoides; fase codifica estructura, magnitud codifica energía | Tema 2 |
| GAP | Global Average Pooling (agrupamiento promedio global) | Promedia cada canal completo (HxW -> 1x1); sustituye FC y admite resolución variable | Tema 4 |
| GD | Gradient Descent (descenso de gradiente) | Optimizador que actualiza pesos en dirección opuesta al gradiente: w <- w - eta * grad | Tema 3.1 |
| GHT | Generalized Hough Transform (transformada de Hough generalizada) | Detecta formas arbitrarias mediante tabla $phi$ (R-table) y votación en espacio de parámetros | Tema 3.2 |
| GLCM | Gray Level Co-occurrence Matrix (matriz de coocurrencia de niveles de gris) | Matriz de coocurrencia de niveles de gris; 14 estadísticos de Haralick (no histograma) | Tema 3.2 |
| GNN | Graph Neural Network (red neuronal de grafos) | Red neuronal que opera sobre grafos; propaga información entre nodos vecinos | Tema 3.1 |
| GOFAI | Good Old-Fashioned AI (IA a la antigua) | IA simbólica basada en reglas explícitas (vs. conexionista/subsimbólica de redes neuronales) | Tema 4 |
| GPU | Graphics Processing Unit (unidad de procesamiento gráfico) | Hardware especializado en paralelismo masivo; esencial para entrenamiento DL | Tema 4 |
| HOG | Histogram of Oriented Gradients (histograma de gradientes orientados) | Descriptor denso: histogramas de gradientes orientados en celdas espaciales; clásico en peatones | Tema 3.2 |
| IDF | Inverse Document Frequency (frecuencia inversa de documento) | log(N / n_w); penaliza palabras visuales frecuentes en todo el corpus | Tema 3.3 |
| ILSVRC | ImageNet Large Scale Visual Recognition Challenge (reto de reconocimiento visual a gran escala de ImageNet) | Reto anual de clasificación/detección en ImageNet (1.2M train, 1000 clases); impulsó AlexNet | Tema 4 |
| JPEG | Joint Photographic Experts Group (grupo de expertos fotográficos conjuntos) | Estándar de compresión con pérdida basado en DCT 8x8, cuantilización y codificación Huffman | Tema 1 |
| KAZE | KAZE (nombre propio, no es sigla) | Detector y descriptor con espacio de escalas no lineal (difusión no lineal que preserva bordes) | Tema 3.3 |
| LBP | Local Binary Patterns (patrones binarios locales) | Compara píxel central con 8 vecinos -> código binario 8 bits -> histograma 256 bins; invariante a cambios monótonos de gris | Tema 3.2 |
| LRN | Local Response Normalization (normalización de respuesta local) | Normalización lateral entre canales adyacentes (usada en AlexNet, hoy en desuso) | Tema 4 |
| LTI | Linear Time-Invariant (lineal e invariante en el tiempo) | Sistema lineal e invariante en el tiempo; convolución es su operador fundamental | Tema 2 |
| LoG | Laplacian of Gaussian (laplaciana de la gaussiana) | Laplaciana de Gaussiana (filtro paso banda, 'sombrero mexicano'); detecta blobs y bordes por cruces por cero | Tema 2 |
| MACs | Multiply-Accumulate Operations (operaciones de multiplicación-acumulación) | 1 MAC = 1 multiplicación + 1 suma; en el examen se cuentan multiplicaciones | Tema 4 |
| MAE | Mean Absolute Error (error absoluto medio) | Error absoluto medio: promedio de |y - y_hat|; menos sensible a outliers que MSE | Tema 3.1 |
| MB | Mini-Batch (mini-lote) | Mini-batch: subconjunto de datos (1 < B < N) por iteración; balance ruido/paralelismo | Tema 4 |
| MIT | Massachusetts Institute of Technology (instituto de tecnología de massachusetts) | Instituto Tecnológico de Massachusetts; proyecto verano 1966 (Minsky/Sussman) inició VC | Tema 1 |
| ML | Machine Learning (aprendizaje automático) | Algoritmos que infieren patrones de datos sin programación explícita de reglas | Tema 3.1 |
| MLP | Multi-Layer Perceptron (perceptrón multicapa) | Red feedforward con capas densas; aproximador universal con 1 capa oculta y activación no lineal | Tema 3.1 |
| MSE | Mean Squared Error (error cuadrático medio) | Error cuadrático medio: promedio de (y - y_hat)^2; pérdida estándar en regresión | Tema 3.1 |
| NAS | Neural Architecture Search (búsqueda de arquitectura neuronal) | Neural Architecture Search: búsqueda automática de topología/hiperparámetros (RL/evolutivo/gradiente) | Tema 4 |
| NCC | Normalized Cross Correlation (correlación cruzada normalizada) | Correlación normalizada en [-1, 1]; invariante a cambios de brillo y de contraste positivo ($\alpha>0$); con $\alpha<0$ vale $-1$ | Tema 3.2 |
| NMS | Non-Maximum Suppression (supresión de no máximos) | En Canny, conserva solo el máximo del gradiente en su dirección: bordes de 1 píxel de grosor | Tema 2 |
| NN | Neural Network (red neuronal) | Modelo inspirado en neuronas biológicas; capas de unidades con pesos y activaciones no lineales | Tema 3.1 |
| ORB | Oriented FAST and Rotated BRIEF (FAST orientado y BRIEF rotado) | Combina detector FAST + descriptor BRIEF orientado; libre de patentes, rápido | Tema 3.3 |
| PCA | Principal Component Analysis (análisis de componentes principales) | Reducción dimensionalidad lineal: proyecta a autovectores de mayor varianza (componentes principales) | Tema 3.4 |
| PReLU | Parametric ReLU (ReLU paramétrica) | ReLU con pendiente aprendida para x<0: f(x)=x si x>=0 else a*x; evita dying ReLU | Tema 4 |
| RANSAC | Random Sample Consensus (consenso de muestra aleatoria) | Estimador robusto: itera muestras mínimas, cuenta inliers, elige modelo con más consenso | Tema 1 |
| RBF | Radial Basis Function (función de base radial) | Función de base radial (ej. gaussiana); kernel en SVM o capa de salida en RBF Networks | Tema 4 |
| RF | Receptive Field / Random Forest (campo receptivo / bosque aleatorio) | Campo receptivo: región de imagen que afecta a una unidad; o Random Forest (ensemble de árboles) | Tema 4 / Tema 3.1 |
| RGB | Red Green Blue (rojo, verde, azul) | Modelo de color aditivo con tres canales; a gris por media ponderada con más peso al verde | Tema 2 |
| RMSE | Root Mean Squared Error (raíz del error cuadrático medio) | Raíz del error cuadrático medio: sqrt(MSE); misma unidad que la variable objetivo | Tema 3.1 |
| RNN | Recurrent Neural Network (red neuronal recurrente) | Red con conexiones recurrentes; procesa secuencias paso a paso; sufre vanishing gradient | Tema 3.1 |
| ReLU | Rectified Linear Unit (unidad lineal rectificada) | Activación max(0,x); derivada 1 en zona positiva, evita vanishing gradient; puede causar dying ReLU | Tema 4 |
| SENet | Squeeze-and-Excitation Networks (redes squeeze-and-excitation) | Recalibración de canales: GAP -> 2 FC -> sigmoide -> multiplica canales (attention) | Tema 4 |
| SGD | Stochastic Gradient Descent (descenso de gradiente estocástico) | Descenso de gradiente con un ejemplo (o mini-lote) por iteración; ruido estocástico regulariza | Tema 4 |
| SIFT | Scale-Invariant Feature Transform (transformada de características invariante a escala) | Detector DoG multiescala + descriptor 128D (histogramas gradientes 4x4x8); invariante T/R/Escala | Tema 3.4 |
| SMM | Second Moment Matrix (matriz de segundos momentos) | Matriz de segundos momentos H = sum[Ix^2, IxIy; IxIy, Iy^2]; autovalores clasifican plano/borde/esquina | Tema 3.4 |
| SURF | Speeded Up Robust Features (características robustas aceleradas) | Aproxima filtros con box filters + imágenes integrales; acelera SIFT manteniendo robustez | Tema 3.4 |
| SVM | Support Vector Machine (máquina de vectores de soporte) | Clasificador de margen máximo; kernel trick para fronteras no lineales; base de BoW clásico | Tema 3.1 |
| SfM | Structure from Motion (estructura a partir del movimiento) | Structure from Motion: reconstrucción 3D y poses desde múltiples vistas no calibradas | Tema 1 |
| TF | Term Frequency (frecuencia de término) | Frecuencia de término: n_wI / n_I (ocurrencias de palabra w en imagen I / total palabras en I) | Tema 3.3 |
| TF-IDF | Term Frequency-Inverse Document Frequency (frecuencia de término-frecuencia inversa de documento) | Ponderación TF * IDF = (n_wI/n_I) * log(N/n_w); reduce peso de palabras visuales frecuentes | Tema 3.3 |
| VGG | Visual Geometry Group (grupo de geometría visual) | Arquitectura CNN uniforme: solo conv 3x3 + pool 2x2; 138M params, 61MB activaciones FP32 | Tema 4 |