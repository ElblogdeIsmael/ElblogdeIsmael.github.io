# Glosario de siglas

| Sigla | Significado | Qué es (una línea) | Tema |
|-------|-------------|---------------------|------|
| Adam | Adaptive Moment Estimation (estimación de momento adaptativo) | Optimizador adaptativo: momentum + RMSProp; learning rate por parámetro | Tema 4 |
| AdamW | Adam with Weight Decay (Adam con decaimiento de pesos) | Adam desacoplando weight decay del paso adaptativo; mejor generalización | Tema 4 |
| BGR | Blue, Green, Red (azul, verde, rojo) | Orden de canales con que OpenCV carga las imágenes en color | Tema 2 |
| BN | Batch Normalization (normalización por lotes) | Normaliza activaciones con media y varianza del lote y reescala con $\gamma$, $\beta$ aprendidos | Tema 4 |
| BoF / BoVW | Bag of Features / Bag of Visual Words (bolsa de características / de palabras visuales) | Otros nombres de BoW | Tema 3.3 |
| BoW | Bag of Visual Words (bolsa de palabras visuales) | Representa imagen como histograma de palabras visuales (codebook k-means + TF-IDF) | Tema 3.3 |
| CCD | Charge-Coupled Device (dispositivo de carga acoplada) | Tipo de sensor de imagen de las cámaras digitales | Tema 2 |
| CDF | Cumulative Distribution Function (función de distribución acumulada) | Base de la ecualización del histograma: $s = 255 \cdot \text{CDF}(r)$ | Tema 2 |
| CMOS | Complementary Metal-Oxide-Semiconductor (semiconductor complementario de óxido metálico) | Tipo de sensor de imagen de las cámaras digitales | Tema 2 |
| CNN | Convolutional Neural Network (red neuronal convolucional) | Red neuronal con convolución; comparte pesos, equivariante a traslación, menos parámetros que FC | Tema 4 |
| CV | Computer Vision (visión por computador) | Disciplina que infiere propiedades 3D y semántica a partir de imágenes 2D | Tema 1 |
| DC | Direct Current (componente continua) | Frecuencia cero del espectro: intensidad media de la imagen | Tema 2 |
| DFT | Discrete Fourier Transform (transformada discreta de Fourier) | Versión discreta de la FT; se calcula con la FFT | Tema 2 |
| DL | Deep Learning (aprendizaje profundo) | Aprendizaje de representaciones jerárquicas con redes de muchas capas | Tema 3.1 |
| DoG | Difference of Gaussian (diferencia de gaussianas) | Aproximación eficiente de LoG: resta de dos gaussianas con sigmas cercanas | Tema 2 |
| FAST | Features from Accelerated Segment Test | Detector de esquinas rápido; solo detecta, no describe | Tema 3.3 |
| FC | Fully Connected (totalmente conectada) | Capa densa donde cada neurona conecta con todas las entradas; muchos parámetros | Tema 4 |
| FFT | Fast Fourier Transform (transformada rápida de Fourier) | Algoritmo O(N log N) para calcular la Transformada de Fourier Discreta (DFT) | Tema 2 |
| FT | Fourier Transform (transformada de Fourier) | Descompone señal en sinusoides; fase codifica estructura, magnitud codifica energía | Tema 2 |
| GAN | Generative Adversarial Networks (redes generativas antagónicas) | Generador y discriminador entrenados enfrentados para sintetizar imágenes | Tema 3.1 |
| GAP | Global Average Pooling (agrupamiento promedio global) | Promedia cada canal completo (HxW -> 1x1); sustituye FC y admite resolución variable | Tema 4 |
| GBDT | Gradient Boosted Decision Trees (árboles de decisión con *gradient boosting*) | Conjuntos de árboles (XGBoost, LightGBM); muy usados con datos tabulares | Tema 3.1 |
| GDL | Grados de libertad | Número de parámetros independientes de una transformación (homografía: 8; afín: 6) | Tema 1 |
| GHT | Generalized Hough Transform (transformada de Hough generalizada) | Detecta formas arbitrarias mediante tabla $phi$ (R-table) y votación en espacio de parámetros | Tema 3.2 |
| GLCM | Gray Level Co-occurrence Matrix (matriz de coocurrencia de niveles de gris) | Matriz de coocurrencia de niveles de gris; 14 estadísticos de Haralick (no histograma) | Tema 3.2 |
| GNN | Graph Neural Networks (redes neuronales de grafos) | Redes para datos con estructura de grafo | Tema 3.1 |
| GPU | Graphics Processing Unit (unidad de procesamiento gráfico) | Hardware paralelo que hizo viable entrenar redes profundas | Tema 4 |
| HOG | Histogram of Oriented Gradients (histograma de gradientes orientados) | Descriptor denso: histogramas de gradientes orientados en celdas espaciales; clásico en peatones | Tema 3.2 |
| IDF | Inverse Document Frequency (frecuencia inversa de documento) | log(N / n_w); penaliza palabras visuales frecuentes en todo el corpus | Tema 3.3 |
| IFT | Inverse Fourier Transform (transformada inversa de Fourier) | Vuelve del dominio de frecuencias al espacial | Tema 2 |
| ILSVRC | ImageNet Large-Scale Visual Recognition Challenge | Competición anual sobre ImageNet; AlexNet la ganó en 2012 | Tema 4 |
| LBP | Local Binary Patterns (patrones binarios locales) | Compara píxel central con 8 vecinos -> código binario 8 bits -> histograma 256 bins; invariante a cambios monótonos de gris | Tema 3.2 |
| LoG | Laplacian of Gaussian (laplaciana de la gaussiana) | Laplaciana de Gaussiana (filtro paso banda, 'sombrero mexicano'); detecta blobs y bordes por cruces por cero | Tema 2 |
| LOOCV | Leave-One-Out Cross-Validation (validación cruzada dejando uno fuera) | K-fold con $K = N$: cada ejemplo es una vez el conjunto de validación | Tema 3.1 |
| MAE | Mean Absolute Error (error absoluto medio) | Error absoluto medio: promedio de |y - y_hat|; menos sensible a outliers que MSE | Tema 3.1 |
| MB | Mini-Batch (mini-lote) | Mini-batch: subconjunto de datos (1 < B < N) por iteración; balance ruido/paralelismo | Tema 4 |
| MIT | Massachusetts Institute of Technology (instituto de tecnología de massachusetts) | Instituto Tecnológico de Massachusetts; proyecto verano 1966 (Minsky/Sussman) inició VC | Tema 1 |
| ML | Machine Learning (aprendizaje automático) | Algoritmos que infieren patrones de datos sin programación explícita de reglas | Tema 3.1 |
| MLP | Multilayer Perceptron (perceptrón multicapa) | Red de capas totalmente conectadas | Tema 3.1 |
| MSE | Mean Squared Error (error cuadrático medio) | Error cuadrático medio: promedio de (y - y_hat)^2; pérdida estándar en regresión | Tema 3.1 |
| MVS | Multiview Stereo (estéreo multivista) | Reconstrucción 3D densa a partir de varias vistas | Tema 1 |
| NAS | Neural Architecture Search (búsqueda neuronal de arquitecturas) | Diseño automático de arquitecturas (p. ej. EfficientNet) | Tema 4 |
| NCC | Normalized Cross Correlation (correlación cruzada normalizada) | Correlación normalizada en [-1, 1]; invariante a cambios de brillo y de contraste positivo ($\alpha>0$); con $\alpha<0$ vale $-1$ | Tema 3.2 |
| NMS | Non-Maximum Suppression (supresión de no máximos) | En Canny, conserva solo el máximo del gradiente en su dirección: bordes de 1 píxel de grosor | Tema 2 |
| NN | Neural Network (red neuronal) | Modelo inspirado en neuronas biológicas; capas de unidades con pesos y activaciones no lineales | Tema 3.1 |
| PLA | Perceptron Learning Algorithm (algoritmo de aprendizaje del perceptrón) | Ajusta los pesos del perceptrón corrigiendo cada ejemplo mal clasificado | Tema 3.1 |
| PReLU | Parametric ReLU (ReLU paramétrica) | ReLU con pendiente aprendida para x<0: f(x)=x si x>=0 else a*x; evita dying ReLU | Tema 4 |
| RANSAC | Random Sample Consensus (consenso de muestra aleatoria) | Estimador robusto: itera muestras mínimas, cuenta inliers, elige modelo con más consenso | Tema 1 |
| RBF | Radial Basis Function (función de base radial) | Función de base radial (ej. gaussiana); kernel en SVM o capa de salida en RBF Networks | Tema 4 |
| ReLU | Rectified Linear Unit (unidad lineal rectificada) | Activación max(0,x); derivada 1 en zona positiva, evita vanishing gradient; puede causar dying ReLU | Tema 4 |
| RF | Receptive Field / Random Forest (campo receptivo / bosque aleatorio) | Campo receptivo: región de imagen que afecta a una unidad; o Random Forest (ensemble de árboles) | Tema 4 / Tema 3.1 |
| RGB | Red Green Blue (rojo, verde, azul) | Modelo de color aditivo con tres canales; a gris por media ponderada con más peso al verde | Tema 2 |
| RMSE | Root Mean Squared Error (raíz del error cuadrático medio) | Raíz del error cuadrático medio: sqrt(MSE); misma unidad que la variable objetivo | Tema 3.1 |
| RNN | Recurrent Neural Networks (redes neuronales recurrentes) | Redes para secuencias (habla, traducción) | Tema 3.1 |
| SENet | Squeeze-and-Excitation Networks (redes squeeze-and-excitation) | Recalibración de canales: GAP -> 2 FC -> sigmoide -> multiplica canales (attention) | Tema 4 |
| SfM | Structure from Motion (estructura a partir del movimiento) | Structure from Motion: reconstrucción 3D y poses desde múltiples vistas no calibradas | Tema 1 |
| SGD | Stochastic Gradient Descent (descenso de gradiente estocástico) | Descenso de gradiente con un ejemplo (o mini-lote) por iteración; ruido estocástico regulariza | Tema 4 |
| SIFT | Scale-Invariant Feature Transform (transformada de características invariante a escala) | Detector DoG multiescala + descriptor 128D (histogramas gradientes 4x4x8); invariante T/R/Escala | Tema 3.4 |
| SSD | Sum of Squared Differences (suma de diferencias al cuadrado) | Medida de disimilitud en *template matching* y en el error de Harris | Tema 3.2 |
| SVD | Singular Value Decomposition (descomposición en valores singulares) | Descomposición en valores singulares: A = U Σ V^T; rango, compresión, separabilidad | Tema 1 |
| SVM | Support Vector Machine (máquina de vectores de soporte) | Clasificador de margen máximo; kernel trick para fronteras no lineales; base de BoW clásico | Tema 3.1 |
| TF | Term Frequency (frecuencia de término) | Frecuencia de término: n_wI / n_I (ocurrencias de palabra w en imagen I / total palabras en I) | Tema 3.3 |
| TF-IDF | Term Frequency-Inverse Document Frequency (frecuencia de término-frecuencia inversa de documento) | Ponderación TF * IDF = (n_wI/n_I) * log(N/n_w); reduce peso de palabras visuales frecuentes | Tema 3.3 |
| TP / FP / TN / FN | True/False Positives/Negatives (verdaderos y falsos positivos y negativos) | Casillas de la matriz de confusión | Tema 3.1 |
| VGG | Visual Geometry Group (grupo de geometría visual) | Arquitectura CNN uniforme: solo conv 3x3 + pool 2x2; 138M params, 61MB activaciones FP32 | Tema 4 |
| WRN | Wide Residual Networks (redes residuales anchas) | ResNet que prioriza anchura sobre profundidad | Tema 4 |
