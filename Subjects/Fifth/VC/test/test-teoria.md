# Visión por Computador · Test Completo de Teoría (Temas 1 a 5)

* **Autor:** Ismael Sallami Moreno
* **Descripción:** Banco de 90 preguntas tipo test de los Temas 1 a 5 de Visión por Computador (UGR), recopiladas y deduplicadas a partir de los exámenes oficiales (2023-24, 2024-25 y 2025-26), cuestionarios oficiales de PRADO y exámenes de Wuolah, con soluciones verificadas y explicación breve. El Tema 5 se incluye como bloque provisional basado en bibliografía y apuntes de referencia al no figurar todavía diapositivas oficiales en el repositorio local.
* **Titulación:** Doble Grado en Ingeniería Informática y ADE (UGR) · Visión por Computador · Criterios de calificación UGR (+1 acierto, -0,333 fallo, mín. 0)

---

<!-- Tema 1 · Introducción a la Visión por Computador -->

1. En el planteamiento general de la Visión por Computador, ¿cuáles son los dos grandes propósitos complementarios que se distinguen al extraer información de imágenes y vídeo?

    - ( ) a) Compresión sin pérdidas de vídeo y generación sintética de texturas.
    - (x) b) Visión para la medida (reconstrucción geométrica 3D) y visión para la percepción e interpretación (reconocimiento semántico).
    - ( ) c) Binarización de escala de grises y transmisión eficiente por red.
    - ( ) d) Eliminación de ruido gaussiano y calibración exclusiva de color.

    > Correcta: b. En el Tema 1 se diferencian dos bloques históricos con pocas técnicas en común: extraer propiedades geométricas del mundo 3D (visión estérea, reconstrucción) e interpretar semánticamente el contenido (objetos, escenas, acciones). Fuente: diapositivas Tema 1 (1.Introduction_comentada y Tema-1).

2. ¿Por qué reconstruir la geometría y la identidad de los objetos de una escena 3D a partir de una única fotografía 2D resulta un problema inverso ambiguo?

    - ( ) a) Porque los sensores RGB actuales cuantizan cada píxel únicamente en 4 bits.
    - ( ) b) Porque la perspectiva lineal conserva las longitudes reales pero invierte los ángulos.
    - (x) c) Porque la proyección perspectiva colapsa la dimensión de profundidad sobre un plano 2D y una misma imagen es compatible con infinitas escenas 3D.
    - ( ) d) Porque los ordenadores carecen de aritmética en coma flotante para matrices 3x3.

    > Correcta: c. Al proyectar puntos 3D sobre el plano imagen 2D se pierde información de profundidad y escala absoluta, por lo que múltiples objetos o disposiciones a distintas distancias y tamaños generan idéntica proyección retiniana. Fuente: diapositivas Tema 1 y Szeliski (2022), §1.1.

3. ¿Qué relación recoge el esquema estadístico general $y = f(g(I))$ empleado para interpretar una imagen $I$?

    - ( ) a) $g(I)$ comprime la imagen en JPEG y $f$ aplica un filtro gaussiano invariante.
    - (x) b) $g(I)$ representa la extracción de un vector o mapa de características de la imagen y $f$ es la función de predicción estimada sobre datos de entrenamiento.
    - ( ) c) $g(I)$ mide exclusivamente el histograma de color y $f$ calcula la matriz homográfica respecto al origen.
    - ( ) d) $g(I)$ genera imágenes sintéticas y $f$ ajusta los píxeles originales por mínimos cuadrados.

    > Correcta: b. En el marco de aprendizaje estadístico presentado en el Tema 1, $x = g(I)$ extrae una representación descriptiva y $y = f(x)$ mapea esas características a la salida deseada tras entrenar sobre ejemplos etiquetados. Fuente: Tema-1 (Presentación e Introducción).

4. ¿Cuál es la diferencia esencial entre los enfoques de Visión por Computador anteriores a 2010 y el paradigma dominante con Deep Learning?

    - ( ) a) Antes de 2010 se usaban redes de atención global y después se pasó a histogramas locales SIFT.
    - ( ) b) Antes de 2010 no se utilizaban modelos matemáticos ni lineales ni estadísticos.
    - (x) c) En el enfoque clásico las características se diseñaban manualmente para entrenar un modelo lineal o clasificador simple, mientras que el aprendizaje profundo aprende la jerarquía de características directamente desde los píxeles.
    - ( ) d) El enfoque clásico trabajaba siempre con vídeo temporal y el aprendizaje profundo solo admite imágenes binarias.

    > Correcta: c. Hasta 2010 el grueso del esfuerzo consistía en diseñar extractores manuales de características (SIFT, HOG, BoW); con redes convolucionales profundas se aprende conjuntamente una jerarquía de representaciones y el clasificador final. Fuente: Tema-1 y Tema 4.1.

5. Un modelo predice para cada imagen una máscara de clase por píxel sin distinguir entre dos coches distintos que aparecen solapados en la escena. ¿De qué tarea se trata?

    - ( ) a) Detección de objetos.
    - ( ) b) Clasificación de imágenes.
    - (x) c) Segmentación semántica.
    - ( ) d) Segmentación de instancias.

    > Correcta: c. La clasificación asigna una etiqueta global a la imagen; la detección localiza cada objeto mediante su bounding box y clase; la segmentación semántica etiqueta cada píxel por categoría sin separar instancias individuales; la segmentación de instancias sí distingue cada objeto separado. Fuente: cuestionario 4.2.DL (Q11) y Tema 5.

6. ¿Cuál de las siguientes fuentes de variabilidad NO constituye por sí sola un obstáculo clásico en el reconocimiento visual descrito en el Tema 1, sino una pista o señal auxiliar utilizada para inferir estructura 3D?

    - ( ) a) Oclusiones parciales entre objetos en la escena.
    - ( ) b) Cambios drásticos de iluminación y punto de vista.
    - (x) c) El gradiente de textura y el sombreado coherente sobre una superficie continua.
    - ( ) d) Variabilidad intra-clase de objetos dentro de una misma categoría.

    > Correcta: c. Oclusiones, cambios de punto de vista, escala, iluminación y variación intra-clase dificultan el reconocimiento; en cambio, el gradiente de textura, la perspectiva y las sombras aportan pistas físicas sobre profundidad, forma y orientación de las superficies. Fuente: Tema-1 (1.Introduction_comentada).

7. ¿Cuál de estas operaciones corresponde a la visión geométrica más que a la visión semántica?

    - ( ) a) Clasificar una fotografía en playa, montaña o ciudad mediante Bag of Words.
    - (x) b) Reconstruir la profundidad de una escena mediante triangulación entre dos cámaras calibradas (visión estérea).
    - ( ) c) Etiquetar todos los píxeles de una calle que pertenecen a peatones.
    - ( ) d) Detectar expresiones faciales en un retrato.

    > Correcta: b. La visión estérea y la estimación de homografías calculan relaciones métricas y profundidad 3D de la escena, mientras que clasificar escenas, segmentar categorías o reconocer expresiones pertenecen al bloque semántico. Fuente: Tema-1.

<!-- Tema 2 · Representación, Filtrado, Pirámides y Fourier -->

8. ¿Cuál diría que es el principal efecto que proporciona el siguiente filtro 2D aplicado en remuestreo o reconstrucción sobre una rejilla discreta? $K = \begin{bmatrix} 1/4 & 1/2 & 1/4 \\ 1/2 & 1 & 1/2 \\ 1/4 & 1/2 & 1/4 \end{bmatrix}$

    - ( ) a) Suavizado Gaussiano.
    - ( ) b) Detección de bordes.
    - (x) c) Interpolación bilineal.
    - ( ) d) Ninguna de las anteriores.

    > Correcta: c. La suma de sus coeficientes es $1 + 4(1/2) + 4(1/4) = 4$ (no suma 1, luego no es suavizado gaussiano normalizado sino un núcleo triangular separable $[1/2, 1, 1/2]^\top [1/2, 1, 1/2]$). Al insertarlo sobre una imagen con ceros intercalados al duplicar resolución, interpola exactamente de forma bilineal los valores entre muestras. Fuente: Examen Oficial 2023-24 Tipo A (P1).

9. ¿Qué propiedad relativa a la convolución es la que, principalmente, permite la creación y composición de filtros más complejos a partir de filtros más sencillos?

    - (x) a) Asociativa.
    - ( ) b) Conmutativa.
    - ( ) c) Distributiva.
    - ( ) d) Teorema de la Convolución.

    > Correcta: a. Gracias a la propiedad asociativa $(I * H_1) * H_2 = I * (H_1 * H_2)$, múltiples pasos de filtrado lineal (por ejemplo, dos kernels 1D o suavizado seguido de derivación) pueden combinarse previamente en un único filtro compuesto $H = H_1 * H_2$. Fuente: Examen Oficial 2023-24 Tipo A (P3).

10. ¿Qué tipo de filtro representa la matriz $K = \begin{bmatrix} 0 & -1 & 0 \\ -1 & 5 & -1 \\ 0 & -1 & 0 \end{bmatrix}$?

    - ( ) a) Suavizado Gaussiano.
    - ( ) b) Laplaciana de la Gaussiana.
    - (x) c) Sharpening (realce de detalles).
    - ( ) d) Ninguna de las anteriores.

    > Correcta: c. El filtro equivale a $I + (I - \bar{I})$ o $2I - \text{media}$: en concreto, $I$ menos la Laplaciana discreta de 4 vecinos, es decir $[0,0,0;0,1,0;0,0,0] + [0,-1,0;-1,4,-1;0,-1,0]$, cuya suma es 1 y refuerza las altas frecuencias manteniendo el nivel medio. Fuente: Examen Oficial 2023-24 Tipo A (P5).

11. Considere un pseudocódigo de convolución separable sobre una imagen $I$ ya acolchada (padding incluido, modo valid) con $w$ impar, $\tilde{w} = (w-1)/2$, y filtros 1D horizontal $gh$ y vertical $gv$: primero recorre cada fila y calcula `tmp[r, c] = sum_{k=-w~}^{w~} I[r, c + w~ + k] * gh[k + w~]`, y en un segundo bucle calcula `out[r, c] = sum_{k=-w~}^{w~} tmp[r + w~ + k, c] * gv[k + w~]`. ¿Es correcto este algoritmo?

    - (x) a) Sí, el pseudocódigo es correcto y realiza adecuadamente la convolución separable.
    - ( ) b) Es incorrecto porque al pasar el segundo filtro no se almacenan los resultados intermedios del primero.
    - ( ) c) Es incorrecto porque no se desplazan adecuadamente los filtros por filas y columnas.
    - ( ) d) Es incorrecto porque un filtro gaussiano 2D siempre exige rango 2 para separarse.

    > Correcta: a. Un filtro 2D separable de rango 1 equivale exactamente a convolucionar primero todas las filas con el vector $gh$ guardando en el búfer temporal `tmp`, y convolucionar después las columnas de `tmp` con $gv$ para producir `out`. Fuente: Examen Oficial 2023-24 Tipo A (P6).

12. El rango de una matriz es el número máximo de filas (o columnas) linealmente independientes. ¿Cuál es el rango que debe tener un kernel 3x3 para ser directamente separable en dos kernels 1D?

    - ( ) a) 0.
    - (x) b) 1.
    - ( ) c) 2.
    - ( ) d) 3.

    > Correcta: b. Un kernel $K \in \mathbb{R}^{m \times n}$ puede escribirse exactamente como un producto exterior $K = u v^\top$ de dos vectores 1D si y solo si tiene un único valor singular no nulo, es decir, $\operatorname{rango}(K) = 1$. Fuente: Examen Oficial 2024-25 Tipo A (P5).

13. ¿Cuáles de los siguientes kernels 2D son directamente separables en dos únicos kernels 1D? <br> (I) $\frac{1}{8}\begin{bmatrix}-1 & 0 & 1 \\ -2 & 0 & 2 \\ -1 & 0 & 1\end{bmatrix}$, (II) $\frac{1}{16}\begin{bmatrix}1 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 1\end{bmatrix}$, (III) $\begin{bmatrix}0 & -1 & 0 \\ -1 & 4 & -1 \\ 0 & -1 & 0\end{bmatrix}$, (IV) $\frac{1}{9}\begin{bmatrix}1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1\end{bmatrix}$.

    - (x) a) (I), (II) y (IV) son directamente separables en dos kernels 1D.
    - ( ) b) Todos los kernels lo son.
    - ( ) c) (II) y (IV) son directamente separables en dos kernels 1D.
    - ( ) d) Solo los kernels (I) y (II) son directamente separables en dos kernels 1D.

    > Correcta: a. En (I) Sobel horizontal es $[1, 2, 1]^\top [-1, 0, 1] / 8$ (rango 1); en (II) Gaussiano es $[1, 2, 1]^\top [1, 2, 1] / 16$ (rango 1); en (IV) Box es $[1, 1, 1]^\top [1, 1, 1] / 9$ (rango 1). En cambio, (III) el Laplaciano tiene tres filas linealmente independientes (rango 3), por lo que no puede factorizarse en un único producto exterior 1D. Fuente: Examen Oficial 2025-26 Tipo A (P16).

14. Tenemos una imagen tricanal (RGB) y queremos escalarla al intervalo $[0, 1]$ conservando los colores, es decir, conservando la relación entre los valores de cada canal (rojo, verde, azul). ¿Cómo deberíamos operar?

    - ( ) a) Deberíamos escalar de modo independiente cada canal, restando la media de cada canal y dividiendo por su desviación típica.
    - ( ) b) Deberíamos escalar de modo independiente cada canal, restando el mínimo de cada canal y dividiendo por la diferencia entre el máximo y el mínimo de cada canal.
    - (x) c) Deberíamos escalar los 3 canales conjuntamente asumiendo que el máximo es 255 y el mínimo 0.
    - ( ) d) Deberíamos pasar la imagen a escala de grises, escalarla allí y luego volver a RGB.

    > Correcta: c. Dividir los tres canales por el mismo factor ($255.0$ en imágenes de 8 bits) mantiene intactos los cocientes $R:G:B$ y no distorsiona el tono. Estandarizar o normalizar cada canal por separado altera las proporciones cromáticas entre R, G y B. Fuente: Examen Oficial 2024-25 Tipo A (P3).

15. ¿Cuál de las siguientes afirmaciones sobre el procesado de imagen es cierta?

    - ( ) a) Las derivadas en $X$ detectan bordes horizontales, y las derivadas en $Y$ detectan bordes verticales.
    - ( ) b) La magnitud del gradiente puede tener valores negativos, dado que el gradiente puede referirse a pendientes positivas o negativas.
    - ( ) c) El gradiente en una imagen es máximo en las regiones planas y mínimo en las zonas con bordes.
    - (x) d) Ninguna de las anteriores es correcta.

    > Correcta: d. Todas son falsas: la derivada en $X$ detecta cambios horizontales de intensidad (bordes verticales) y viceversa; la magnitud $\|\nabla I\| = \sqrt{I_x^2 + I_y^2}$ es siempre no negativa; y el gradiente es mínimo (cercano a 0) en zonas planas y máximo en los bordes. Fuente: Examen Oficial 2024-25 Tipo A (P8).

16. Consideremos la siguiente imagen de $5\times 5$ píxeles y el siguiente kernel $3\times 3$. ¿Cuál sería el resultado de convolucionar la imagen con el kernel en modo `valid` y con `stride=2`? <br><table style="border-collapse:collapse; margin:8px 0; font-size:0.92em;"><tr><td style="padding-right:18px; vertical-align:top;"><strong>Imagen 5x5:</strong><br><table border="1" cellpadding="4" style="border-collapse:collapse; text-align:center;"><tr><td>0</td><td>1</td><td>1</td><td>2</td><td>1</td></tr><tr><td>2</td><td>3</td><td>3</td><td>3</td><td>1</td></tr><tr><td>5</td><td>5</td><td>5</td><td>5</td><td>1</td></tr><tr><td>6</td><td>6</td><td>6</td><td>6</td><td>1</td></tr><tr><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr></table></td><td style="vertical-align:top;"><strong>Kernel 3x3:</strong><br><table border="1" cellpadding="4" style="border-collapse:collapse; text-align:center;"><tr><td>-1</td><td>-2</td><td>-1</td></tr><tr><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>2</td><td>1</td></tr></table></td></tr></table>

    - ( ) a) $\begin{bmatrix} 17 & 10 \\ 4 & 8 \end{bmatrix}$
    - (x) b) $\begin{bmatrix} -17 & -10 \\ -4 & -8 \end{bmatrix}$
    - ( ) c) $\begin{bmatrix} 7 & 12 & 5 \\ 11 & 12 & 3 \\ -18 & -24 & -8 \end{bmatrix}$
    - ( ) d) $\begin{bmatrix} -7 & -12 & -5 \\ -11 & -12 & -3 \\ 18 & 24 & 8 \end{bmatrix}$

    > Correcta: b. En modo valid sobre $5\times 5$ con filtro $3\times 3$ y stride 2, el tamaño de salida es $(5-3)/2 + 1 = 2\times 2$. Al ser convolución (no correlación), el kernel se gira 180 grados: la fila superior pasa a $[1, 2, 1]$ y la inferior a $[-1, -2, -1]$. En la ventana superior izquierda: $(0+2+1) - (5+10+5) = 3 - 20 = -17$; superior derecha: $(1+4+1) - (5+10+1) = 6 - 16 = -10$; inferior izquierda: $(5+10+5) - (6+12+6) = 20 - 24 = -4$; inferior derecha: $(5+10+1) - (6+12+6) = 16 - 24 = -8$. Fuente: Examen Oficial 2025-26 Tipo A (P14).

17. Considere una máscara 2D extraída de la discretización de $\partial G(x,y)/\partial x$. Si se aplica dicha máscara a una misma imagen una vez por correlación y otra por convolución, ¿qué tienen en común y en qué se diferencian ambas salidas?

    - (x) a) Comparten la magnitud de la derivada, y se diferencian en el signo al invertirse horizontalmente una máscara impar antisimétrica.
    - ( ) b) Comparten el signo en cada píxel, pero difieren en un factor de escala $2\pi$.
    - ( ) c) Ambas operaciones producen exactamente la misma matriz porque todas las derivadas gaussianas son simétricas.
    - ( ) d) La correlación obtiene la primera derivada y la convolución la segunda derivada.

    > Correcta: a. Como $\partial G/\partial x$ es impar respecto a $x$, rotarla 180 grados (convolución frente a correlación) cambia el signo de la máscara en $x$ manteniendo invariante la simetría en $y$; por tanto, las salidas tienen signo opuesto e idéntica magnitud. Fuente: Cuestionario-1 (P4) y Parcial 1 Wuolah.

18. La siguiente figura representa el perfil de un kernel 1D evaluado entre $-7$ y $+7$ con valor máximo $1.0$ en el centro. ¿Qué tipo de filtro representa? <br>![Perfil de kernel 1D](media/perfil_kernel_24_25_p14.png)

    - ( ) a) Un kernel de suavizado Gaussiano.
    - ( ) b) Un kernel de primeras derivadas.
    - ( ) c) Un kernel de segundas derivadas.
    - (x) d) Ninguno de los anteriores.

    > Correcta: d. Un kernel de suavizado gaussiano debe estar normalizado para que sus pesos sumen 1 y conserve el brillo medio; aquí el peso central vale 1.0 y la suma sobre los 15 puntos supera 6. Tampoco es de primera ni segunda derivada, porque ambos alternan signos positivos y negativos con suma nula. Fuente: Examen Oficial 2024-25 Tipo A (P14).

19. Si suavizamos una imagen tres veces consecutivas con un filtro Gaussiano de desviación típica $\sigma$, ¿cuál sería la desviación típica equivalente que permite obtener el mismo resultado suavizando una única vez?

    - (x) a) $\sigma\sqrt{3}$
    - ( ) b) $\sqrt{3\sigma}$
    - ( ) c) $3\sqrt{\sigma}$
    - ( ) d) Ninguna de las anteriores.

    > Correcta: a. Al convolucionar gaussianas independientes se suman sus varianzas: $\sigma_{\text{eq}}^2 = \sigma^2 + \sigma^2 + \sigma^2 = 3\sigma^2$, luego $\sigma_{\text{eq}} = \sqrt{3\sigma^2} = \sigma\sqrt{3}$. Fuente: Examen Oficial 2023-24 Tipo A (P17).

20. Imaginemos que tenemos un kernel Gaussiano $5\times 5$ y queremos suavizar 10 veces una imagen con este kernel. Siguiendo las convenciones explicadas en clase (discretizar cubriendo al menos $3\sigma$ en cada semilado), ¿cuál sería el tamaño del kernel necesario para producir el suavizado equivalente en una única convolución?

    - ( ) a) $13\times 13$
    - (x) b) $15\times 15$
    - ( ) c) $17\times 17$
    - ( ) d) $41\times 41$

    > Correcta: b. En un kernel $5\times 5$, el radio es $r = (5-1)/2 = 2 \approx 3\sigma$, de donde $\sigma = 2/3 \approx 0.667$. Tras 10 convoluciones consecutivas, $\sigma_{\text{eq}} = \sigma\sqrt{10} = \frac{2}{3}\sqrt{10} \approx 2.108$, de modo que $3\sigma_{\text{eq}} \approx 6.325$. Al exigir cubrir al menos $3\sigma_{\text{eq}}$, tomamos $r_{\text{eq}} = \lceil 6.325 \rceil = 7$, que da un kernel de tamaño $2\cdot 7 + 1 = 15\times 15$. Fuente: Examen Oficial 2025-26 Tipo A (P20).

21. ¿Cuál de las siguientes afirmaciones sobre los algoritmos de Canny y Otsu es correcta?

    - (x) a) El detector de bordes de Canny no se comporta como un filtro lineal dado que incorpora operaciones no lineales como thresholding, hysteresis y non-maxima suppression.
    - ( ) b) El umbral óptimo en el algoritmo de Otsu se obtiene minimizando la varianza inter-clase o maximizando la varianza intra-clase.
    - ( ) c) En el algoritmo de Canny obtendremos bordes más discontinuos y fragmentados si reducimos el umbral bajo.
    - ( ) d) Las tres respuestas anteriores son correctas.

    > Correcta: a. Aunque el suavizado gaussiano y las derivadas iniciales en Canny son lineales, la magnitud del gradiente, la supresión de no máximos y la histéresis hacen no lineal al algoritmo completo. En b el criterio es al revés (maximizar varianza inter-clase / minimizar intra-clase), y en c reducir el umbral bajo conecta más bordes débiles haciéndolos menos fragmentados. Fuente: Examen Oficial 2024-25 Tipo A (P16) y variante 2023-24 (P18).

22. En el contexto del algoritmo de detección de bordes de Canny, ¿cuál de las siguientes afirmaciones es correcta?

    - ( ) a) Si disminuimos el umbral bajo y aumentamos el $\sigma$ del filtro de derivadas de la Gaussiana, detectaremos más bordes finos.
    - ( ) b) El proceso de hysteresis por sí solo produce bordes de 1 píxel de ancho.
    - (x) c) La orientación del gradiente es perpendicular al borde, y esta información se emplea para realizar la supresión de no máximos.
    - ( ) d) Las tres respuestas anteriores son erróneas.

    > Correcta: c. El vector gradiente apunta en la dirección de máxima variación de intensidad, perpendicular al contorno, y a lo largo de esa normal se comprueba si el píxel es máximo local en NMS (que es el paso que adelgaza los bordes a 1 píxel, no la histéresis). Aumentar $\sigma$ suaviza y elimina detalles finos. Fuente: Examen Oficial 2025-26 Tipo A (P19).

23. ¿Cuál de las siguientes afirmaciones sobre el dominio de Fourier es correcta?

    - ( ) a) Convolución en el dominio del espacio es equivalente a multiplicación en el dominio de la frecuencia.
    - ( ) b) Asumiendo que una imagen de Fourier centrada muestra la magnitud de las frecuencias entre $-k$ y $k$, las frecuencias más bajas se representan en torno al centro de la imagen.
    - ( ) c) La transformada de Fourier de una Gaussiana es otra Gaussiana con una anchura inversamente proporcional al $\sigma$ empleado en el espacio.
    - (x) d) Todas las anteriores son correctas.

    > Correcta: d. El teorema de la convolución convierte la convolución espacial en producto espectral; con `fftshift` las bajas frecuencias rodean el origen central; y la dualidad Gaussiana implica $\sigma_f \propto 1/\sigma_x$. Fuente: Examen Oficial 2024-25 Tipo A (P4).

24. Consideremos la siguiente imagen de magnitud de Fourier centrada (con frecuencias bajas en el centro y ejes horizontal $u$ / vertical $v$) y los 6 patrones sinusoidales 2D numerados del 1 al 6. ¿Cuáles son los emparejamientos correctos? <br>![Espectro 2D de Fourier y patrones](media/fourier_23_24_p15.png)

    - ( ) a) A-2, B-6, C-5, D-3, E-1, F-4
    - (x) b) A-5, B-1, C-2, D-4, E-6, F-3
    - ( ) c) A-1, B-5, C-6, D-4, E-2, F-3
    - ( ) d) A-6, B-2, C-1, D-3, E-5, F-4

    > Correcta: b. En el espectro centrado, la dirección desde el centro indica el vector perpendicular a las franjas y la distancia al centro mide la frecuencia: A (eje vertical arriba, alta frecuencia) corresponde a barras horizontales finas (5); B (eje horizontal izquierda, media-alta frecuencia) a barras verticales (1); C (eje vertical cerca del centro) a barras horizontales gruesas (2); D (cuadrante superior derecho a 45 grados) a la diagonal fina (4); E (junto al centro en eje horizontal) a la onda horizontal muy suave (6); y F (cuadrante inferior derecho) a la diagonal intermedia (3). Fuente: Examen Oficial 2023-24 Tipo A (P15).

25. Si trabajamos en el dominio de la frecuencia, ¿qué efecto ocurre tras aplicar un filtro paso-bajo de suavizado Gaussiano a una imagen?

    - ( ) a) Realza las altas frecuencias presentes en las regiones lejanas al centro de la imagen de Fourier.
    - ( ) b) Reduce el ruido y, como consecuencia, atenúa las frecuencias presentes en torno al centro de la imagen de Fourier.
    - (x) c) Reduce el ruido y, como consecuencia, atenúa frecuencias lejanas al centro de la imagen de Fourier.
    - ( ) d) Reduce el ruido y, como consecuencia, elimina por completo todas las altas frecuencias de la imagen.

    > Correcta: c. El espectro de una Gaussiana es otra Gaussiana centrada en el origen sin ceros finitos: atenúa de forma suave y progresiva las altas frecuencias (alejadas del centro), reduciendo el ruido sin aniquilar por completo ninguna banda (a diferencia de un filtro paso-bajo ideal con corte brusco). Fuente: Examen Oficial 2025-26 Tipo A (P12).

26. Imaginemos una pirámide Gaussiana en cuya base no se encuentra la imagen original (es decir, el nivel 0 no incluye la imagen original sino una versión suavizada o submuestreada). ¿Es posible reconstruir exactamente dicha imagen original a partir exclusivamente de la pirámide Gaussiana?

    - ( ) a) Sí, podemos ir haciendo upsampling de cada uno de los niveles hasta recuperar la imagen original.
    - (x) b) No, no es posible.
    - ( ) c) Sí, pero depende del $\sigma$ empleado para suavizar.
    - ( ) d) Sí, pero depende del tipo de interpolación utilizada al submuestrear.

    > Correcta: b. El suavizado y submuestreo eliminan altas frecuencias que la pirámide gaussiana no guarda; sin la imagen original ni los residuos de detalle almacenados en una pirámide laplaciana, la reconstrucción exacta es imposible. Fuente: Examen Oficial 2023-24 Tipo A (P12).

27. Construimos una pirámide Gaussiana sin aplicar suavizado antes de submuestrear y, a partir de ella, obtenemos la pirámide Laplaciana. ¿Es posible reconstruir a la perfección (RMSE = 0.0 tras redondear al entero más próximo) la imagen original desde la pirámide Laplaciana?

    - ( ) a) No, el suavizado previo al submuestreo es imprescindible para que la pirámide Laplaciana sea invertible.
    - (x) b) Sí, se puede reconstruir la imagen original a la perfección igualmente.
    - ( ) c) No, solo sería reconstruible cambiando el esquema de interpolación al reducir.
    - ( ) d) No, solo sería posible usando interpolación bilineal tanto en el análisis como en la reconstrucción.

    > Correcta: b. Sea $L_k = G_k - \text{Expand}(G_{k+1})$ la diferencia entre cada nivel y la expansión del siguiente; al sumar en sentido inverso $\hat{G}_k = L_k + \text{Expand}(\hat{G}_{k+1})$ desde la cima $G_N$ se cancela telescópicamente el término expandido sea cual sea el suavizado o interpolador usado (habrá más aliasing en la pirámide, pero sigue siendo exactamente invertible si se conserva el residuo). Fuente: Examen Oficial 2024-25 Tipo A (P20) y variante 2025-26 (P5a).

28. ¿Cuál de las siguientes afirmaciones sobre pirámides Gaussianas y Laplacianas es correcta?

    - ( ) a) Sin suavizado en la pirámide Gaussiana es imposible reconstruir la imagen original desde la Laplaciana.
    - ( ) b) La reconstrucción exacta de la pirámide Laplaciana depende del $\sigma$ usado al generar la Gaussiana.
    - (x) c) En cada nivel (salvo la cima), la pirámide Laplaciana se obtiene restando a un nivel gaussiano una versión más suavizada del mismo nivel, conservando principalmente las altas frecuencias y detalles.
    - ( ) d) Todas las anteriores son incorrectas.

    > Correcta: c. Cada nivel de la pirámide laplaciana actúa como un filtro paso-banda: $L_k = G_k - \text{Expand}(G_{k+1})$, aislando los detalles de alta frecuencia que se pierden entre una escala y la siguiente. Fuente: Examen Oficial 2025-26 Tipo A (P5).

<!-- Tema 3 · Extracción de Características, Machine Learning, BoW, Harris y SIFT -->

29. ¿Cuál es la idea central del aprendizaje automático (Machine Learning)?

    - ( ) a) Redactar reglas explícitas y manuales para describir todos los casos posibles.
    - (x) b) Usar datos junto con algoritmos de aprendizaje para descubrir patrones subyacentes.
    - ( ) c) Construir sistemas basados únicamente en razonamiento simbólico lógico.
    - ( ) d) Evitar cualquier función de coste u optimización numérica.

    > Correcta: b. Tal como recoge Abu-Mostafa (2012) en las diapositivas 3.1, el aprendizaje automático deduce un proceso subyacente a partir de un conjunto de observaciones cuando no es viable programar reglas exactas a mano. Fuente: Quiz oficial 3.1.IntroToMachineLearning (Q1).

30. ¿En qué situación NO se pueden aplicar algoritmos de Machine Learning?

    - ( ) a) Cuando sospechamos que hay un patrón pero no sabemos formularlo analíticamente.
    - ( ) b) Cuando conocemos el problema pero resulta demasiado costoso programarlo a mano.
    - (x) c) Cuando no disponemos de ningún dato ni observación en absoluto.
    - ( ) d) Cuando disponemos de datos aunque sepamos que están parcialmente ruidosos o mal anotados.

    > Correcta: c. Las tres condiciones necesarias vistas en clase para aplicar ML son: existe un patrón, no podemos describirlo matemáticamente con exactitud y tenemos datos. Con ruido se puede entrenar (aunque peor); sin datos no hay aprendizaje posible. Fuente: Quiz oficial 3.1.IntroToMachineLearning (Q2).

31. ¿Qué enunciado describe mejor el paradigma de aprendizaje auto-supervisado (self-supervised learning)?

    - ( ) a) Utiliza etiquetas anotadas manualmente por humanos para cada ejemplo.
    - ( ) b) Aprende una política exclusivamente mediante recompensas devueltas por un entorno.
    - (x) c) Deriva señales de supervisión o etiquetas objetivo automáticamente a partir de los propios datos.
    - ( ) d) Requiere obligatoriamente un único ejemplo etiquetado por clase.

    > Correcta: c. En self-supervised learning se construyen tareas pretexto (como predecir parches ocultos, rotación o contexto temporal) generando el objetivo de supervisión directamente desde la estructura interna de datos no anotados. Fuente: Quiz oficial 3.1.IntroToMachineLearning (Q3).

32. ¿Qué modelo de aprendizaje automático carece de una fase de entrenamiento paramétrica tradicional y se limita esencialmente a memorizar el conjunto de entrenamiento?

    - ( ) a) Regresión logística.
    - (x) b) k-Vecinos Más Cercanos (k-NN).
    - ( ) c) Support Vector Machine (SVM).
    - ( ) d) Árbol de decisión.

    > Correcta: b. En k-NN el entrenamiento consiste únicamente en almacenar las muestras y sus etiquetas en memoria; todo el cálculo de distancias y votación mayoritaria ocurre en tiempo de inferencia (método lazy). Fuente: Quiz oficial 3.1.IntroToMachineLearning (Q6).

33. Con entradas $X$ y salidas $Y$, ¿qué emparejamiento distingue correctamente los modelos discriminativos de los generativos?

    - ( ) a) Discriminativo modela $p(X)$; generativo modela $p(Y|X)$.
    - (x) b) Discriminativo modela $p(Y|X)$; generativo modela $p(X)$ o $p(X,Y)$.
    - ( ) c) Discriminativo modela $p(X,Y)$; generativo modela $p(Y|X)$.
    - ( ) d) Ambos modelan exclusivamente la distribución marginal $p(X)$.

    > Correcta: b. Los modelos discriminativos estiman directamente la frontera o probabilidad condicional de clase $p(Y|X)$, mientras que los generativos modelan la distribución conjunta $p(X,Y)$ o marginal $p(X)$ pudiendo generar muestras sintéticas. Fuente: Quiz oficial 3.1.IntroToMachineLearning (Q7).

34. ¿Qué función desempeña el término de sesgo (bias) en modelos lineales y redes neuronales?

    - ( ) a) Obliga a que todas las fronteras de decisión pasen por el origen de coordenadas.
    - (x) b) Desplaza las fronteras de decisión y aporta flexibilidad funcional al modelo.
    - ( ) c) Elimina por completo el sobreajuste durante el entrenamiento.
    - ( ) d) Normaliza automáticamente las variables de entrada al intervalo $[0, 1]$.

    > Correcta: b. Sin sesgo $w_0$, el hiperplano $w^\top x = 0$ pasa siempre por el origen y una sigmoide queda anclada en $0.5$ en $x=0$; el bias traslada la frontera o la activación mejorando la capacidad representativa. Fuente: Quiz oficial 3.1.IntroToMachineLearning (Q13).

35. ¿Qué se entiende por "data snooping" al evaluar o diseñar un modelo de Machine Learning?

    - ( ) a) Utilizar únicamente el subconjunto de entrenamiento para ajustar hiperparámetros.
    - (x) b) Cualquier filtración de información del conjunto de test hacia las decisiones de modelado o preprocesado.
    - ( ) c) Realizar validación cruzada de $k$ particiones sobre el bloque de entrenamiento.
    - ( ) d) Inicializar aleatoriamente los pesos antes de la primera época.

    > Correcta: b. Calcular medias o desviaciones usando todo el dataset antes de separar test, escoger arquitectura mirando todas las etiquetas o elegir entre modelos según el rendimiento en test contamina la estimación de generalización. Fuente: Quiz oficial 3.1.IntroToMachineLearning (Q18 y Q19).

36. ¿Qué par diferencia correctamente una función de pérdida (loss function) frente a una métrica de evaluación?

    - ( ) a) La pérdida mide capacidad de generalización final y la métrica dirige los pasos de gradiente.
    - (x) b) La pérdida se optimiza directamente durante el entrenamiento (debe ser diferenciable) y la métrica evalúa el rendimiento en la tarea.
    - ( ) c) La pérdida se calcula solo en test y la métrica solo en entrenamiento.
    - ( ) d) Ambas funciones deben coincidir siempre de forma exacta.

    > Correcta: b. Entrenamos minimizando una pérdida diferenciable (como cross-entropy) mediante descenso por gradiente, pero medimos el éxito real con métricas interpretables (accuracy, F1, IoU, mAP) que no suelen ser diferenciables. Fuente: Quiz oficial 3.1.IntroToMachineLearning (Q20).

37. ¿Qué coeficientes deben emplearse para estandarizar o escalar las variables del conjunto de test y con qué objetivo principal se realiza el escalado de variables?

    - ( ) a) Los coeficientes calculados sobre el propio conjunto de test, para interpretar mejor el significado de cada rasgo.
    - (x) b) Los coeficientes calculados previamente sobre entrenamiento, con el fin de colocar las variables en rangos similares y acelerar la optimización.
    - ( ) c) Resulta indiferente usar estadísticas de entrenamiento o de test siempre que se conviertan a enteros.
    - ( ) d) Se calcula la media conjunta de entrenamiento y test para evitar sesgos de partición.

    > Correcta: b. Estandarizar en escalas similares evita valles alargados que ralentizan el descenso por gradiente; además, en test deben aplicarse $\mu_{\text{train}}$ y $\sigma_{\text{train}}$ para simular datos nuevos no vistos y no incurrir en data snooping. Fuente: Quiz oficial 3.1.IntroToMachineLearning (Q22 y Q23).

38. Suponiendo mini-batch gradient descent estándar recorriendo todo el conjunto una vez por época, si entrenamos con $10.000$ imágenes y tamaño de batch $8$, ¿cuántas iteraciones de actualización de pesos hay en una época?

    - ( ) a) 1
    - ( ) b) 10
    - ( ) c) 1000
    - (x) d) Ninguna de las anteriores (1250 iteraciones).

    > Correcta: d. Cada época divide el conjunto completo en lotes disjuntos de tamaño 8: $10.000 / 8 = 1.250$ iteraciones (actualizaciones de parámetros) por época. Fuente: Quiz oficial 3.1.IntroToMachineLearning (Q24).

39. ¿Qué afirmación distingue correctamente la regularización L1 frente a la L2?

    - (x) a) L1 tiende a producir pesos dispersos (anula pesos exactamente a cero), mientras que L2 reduce sus magnitudes de forma uniforme sin anularlos necesariamente.
    - ( ) b) L1 y L2 producen siempre exactamente los mismos parámetros óptimos.
    - ( ) c) L2 genera pesos exactamente nulos y L1 únicamente acota el sesgo $w_0$.
    - ( ) d) Ambas garantizan generalización perfecta en cualquier tamaño muestral.

    > Correcta: a. La geometría en rombo de la bola $L_1$ favorece soluciones en los vértices donde múltiples pesos se vuelven exactamente cero (selección implícita de variables), mientras que la esfera $L_2$ penaliza pesos grandes cuadráticamente reduciéndolos hacia cero sin anularlos. Fuente: Quiz oficial 3.1.IntroToMachineLearning (Q29).

40. Dentro del contexto de template matching, ¿puede la suma de diferencias al cuadrado (SSD) entre un template $H$ y un parche $F$ de una imagen implementarse con filtrado lineal?

    - ( ) a) No, porque la diferencia al cuadrado es no lineal en los píxeles de la imagen y nunca puede expresarse con correlaciones.
    - (x) b) Sí, calculándola como una constante ($\sum H^2$) menos 2 veces la correlación de $H$ con $F$, más la correlación de $F^2$ con un kernel de unos.
    - ( ) c) Sí, calculándola como una constante ($\sum H^2$) más 2 veces la correlación de $H$ con $F$, menos la correlación de $F^2$ con un kernel de unos.
    - ( ) d) Sí, basta minimizar directamente la correlación cruzada entre $H$ y $F$.

    > Correcta: b. Desarrollando el cuadrado: $\sum (H - F)^2 = \sum H^2 - 2\sum H F + \sum F^2 = \|H\|^2 - 2(H \star F) + (\mathbf{1} \star F^2)$, donde ambos términos espaciales son correlaciones lineales (sobre $F$ y sobre $F^2$) y el primero es constante. Fuente: Examen Oficial 2023-24 Tipo A (P10).

41. En el contexto de template matching, ¿cuál de las siguientes afirmaciones es correcta?

    - ( ) a) Restar al template su valor medio (zero-mean template) proporciona invarianza frente a desplazamientos aditivos de intensidad ($F = H + \beta$).
    - ( ) b) La Normalized Cross-Correlation (NCC) es invariante a transformaciones afines en la intensidad ($F = \alpha H + \beta$), salvo por el signo de $\alpha$.
    - ( ) c) La suma de diferencias al cuadrado (SSD) puede implementarse con filtros lineales.
    - (x) d) Todas las anteriores son correctas.

    > Correcta: d. Al tener media cero ($\sum (H-\bar{H}) = 0$), el producto escalar $(H-\bar{H})\cdot \beta = 0$ anula offsets aditivos; la división por las normas de ambos parches centrados en NCC cancela además todo factor multiplicativo $\alpha > 0$; y SSD se descompone con correlaciones lineales. Fuente: Examen Oficial 2025-26 Tipo A (P15).

42. ¿Cuál sería la dimensionalidad del espacio de parámetros (acumulador) si quisiésemos detectar un objeto arbitrario mediante la Generalized Hough Transform incorporando también rotación y escalado NO uniforme?

    - ( ) a) 3
    - ( ) b) 4
    - (x) c) 5
    - ( ) d) 6

    > Correcta: c. Se necesitan 2 parámetros para el centro de referencia $(x_c, y_c)$, 1 para el ángulo de orientación $\theta$ y 2 para los factores de escala independientes en cada eje $(s_x, s_y)$, sumando 5 dimensiones (con escalado uniforme sería $s_x=s_y=s$, 4 dimensiones). Fuente: Examen Oficial 2024-25 Tipo A (P19) y 2025-26 Tipo A (P1).

43. ¿Cuántos de los siguientes métodos NO emplean una representación basada en histogramas: Local Binary Patterns (LBP), Bag of Words (BoW), Histogram of Oriented Gradients (HOG), Haralick Texture Features, Harris Corner Detector y Scale-Invariant Feature Transform (SIFT)?

    - ( ) a) 0
    - ( ) b) 1
    - (x) c) 2
    - ( ) d) 3

    > Correcta: c. Tanto LBP, BoW, HOG como el descriptor SIFT construyen histogramas locales o globales de patrones, palabras visuales u orientaciones de gradiente. En cambio, las características de textura de Haralick calculan estadísticos escalares (contraste, homogeneidad, energía, correlación) sobre una matriz de coocurrencia (GLCM), y el detector de Harris evalúa los autovalores o respuesta $R$ de la matriz de segundos momentos sin formar histogramas. Fuente: Examen Oficial 2025-26 Tipo A (P13).

44. En el análisis clásico de texturas con bancos de filtros (como el banco de 48 filtros de Leung y Malik, 2001), ¿cómo se construye la representación discreta de cada textura en una imagen?

    - ( ) a) Aplicando una homografía por cada píxel y descartando el canal de luminancia.
    - (x) b) Filtrando la imagen con las 48 máscaras (derivadas orientadas, LoG y gaussianas) para obtener un vector de respuesta por píxel y agrupando esos vectores mediante k-medias en prototipos llamados textones.
    - ( ) c) Calculando exclusivamente la media global de intensidad de la imagen y un solo valor de Fourier en $(0,0)$.
    - ( ) d) Sustituyendo el k-medias por supresión de no máximos sobre cada bloque 2x2.

    > Correcta: b. Cada píxel queda descrito por un vector de 48 respuestas a distintas escalas y orientaciones; tras agrupar esos vectores por k-medias en $K$ textones representativos, cada textura se modela por su histograma de frecuencia de textones. Fuente: Diapositivas 3.2 y Examen Extraordinario (P7).

45. ¿Cuál de las siguientes afirmaciones sobre homografías es correcta?

    - ( ) a) Una homografía es una matriz $3\times 3$ con 8 grados de libertad.
    - ( ) b) Una homografía es una matriz cuyo determinante es distinto de cero.
    - ( ) c) Una homografía relaciona dos imágenes de una misma superficie plana (o tomadas por rotación pura sobre el centro óptico).
    - (x) d) Todas las anteriores son correctas.

    > Correcta: d. Una matriz proyectiva $H \in \mathbb{R}^{3\times 3}$ está definida salvo factor de escala global ($\lambda \neq 0$, lo que deja $9-1=8$ grados de libertad), debe ser invertible ($\det(H) \neq 0$) y mapea exactamente proyecciones de un mismo plano 3D o giros puros alrededor del centro óptico. Fuente: Examen Oficial 2023-24 Tipo A (P7) y variante 2024-25 (P6).

46. Señale cuál de las siguientes afirmaciones sobre transformaciones geométricas 2D y homografías es correcta:

    - ( ) a) Para calcular una homografía basta detectar 4 keypoints en total entre las dos imágenes.
    - ( ) b) Una transformación afín tiene la última fila igual a $[0, 0, 1]$, pero la traslación va en la tercera fila.
    - ( ) c) Una homografía relaciona siempre dos vistas de cualquier escena 3D aunque la cámara se traslade libremente por la escena.
    - (x) d) Todas las anteriores son incorrectas.

    > Correcta: d. Para estimar 8 grados de libertad hacen falta al menos 4 *parejas* de puntos en correspondencia (8 ecuaciones), no 4 puntos aislados; en una matriz afín $3\times 3$, la última fila es $[0, 0, 1]$ y la traslación $(t_x, t_y)^\top$ ocupa las dos primeras filas de la tercera columna; y ante traslación sobre una escena 3D con distinta profundidad aparece paralaje que una sola homografía no puede modelar. Fuente: Examen Oficial 2025-26 Tipo A (P2).

47. Considere una cámara estática que gira sobre su centro óptico para capturar $10$ imágenes solapadas consecutivas y construir un mosaico. ¿Cuántas parejas de puntos en correspondencia se necesitan como mínimo en proyección planar frente a proyección esférica o cilíndrica?

    - ( ) a) $40$ parejas en planar y $10$ en esférica.
    - (x) b) $36$ parejas en planar ($9$ homografías $\times 4$ parejas) y $9$ parejas en esférica o cilíndrica ($9$ traslaciones $\times 1$ pareja).
    - ( ) c) $18$ parejas en planar y $18$ en esférica.
    - ( ) d) $4$ parejas en total en ambos casos independientemente del número de imágenes.

    > Correcta: b. Entre 10 imágenes adyacentes existen $10 - 1 = 9$ transformaciones consecutivas. En mosaico planar cada transición exige una homografía (mínimo 4 parejas no colineales: $9\times 4 = 36$), mientras que tras reproyectar a coordenadas esféricas o cilíndricas con focal conocida la rotación pura se reduce a una traslación 2D (1 pareja por transición: $9\times 1 = 9$). Fuente: Cuestionario-2 oficial (P5).

48. ¿Cuál es, posiblemente, la principal limitación del modelo Bag of Words (BoW) en visión por computador?

    - ( ) a) Complejidad computacional cuadrática en el número de clases.
    - ( ) b) Dificultad para crear el vocabulario visual mediante aprendizaje supervisado con descenso por gradiente.
    - ( ) c) Imposibilidad de aplicarse con descriptores SIFT densos.
    - (x) d) Los histogramas de palabras visuales suprimen toda la información espacial de dónde apareció cada palabra en la imagen.

    > Correcta: d. BoW representa la imagen como una bolsa desordenada de frecuencias visuales, ignorando geometría y disposición relativa (por ejemplo, cielo arriba y arena abajo), limitación que se mitiga con Spatial Pyramid Matching. Fuente: Examen Oficial 2023-24 Tipo A (P11).

49. ¿Cuál de las siguientes afirmaciones sobre Bag of Words (BoW) y el esquema TF-IDF es correcta?

    - ( ) a) La ponderación $\text{TF-IDF}(w,I) = \frac{n_{wI}}{n_I}\log\left(\frac{N}{n_w}\right)$ asigna mayor peso a palabras frecuentes en una imagen pero raras en el corpus (cota superior $\log N$).
    - ( ) b) La extracción inicial de características puede hacerse tanto sobre puntos de interés dispersos como mediante muestreo denso en cuadrícula uniforme.
    - ( ) c) Tras extraer descriptores locales se construye el vocabulario visual (normalmente mediante clustering k-medias).
    - (x) d) Todas las anteriores son correctas.

    > Correcta: d. En TF-IDF, $n_{wI}/n_I \in [0, 1]$ mide la frecuencia en la imagen $I$ y $\log(N/n_w) \in [0, \log N]$ penaliza palabras omnipresentes que aparecen en casi todas las $N$ imágenes. Tanto sampling selectivo como denso son válidos antes de cuantizar en el diccionario visual. Fuente: Examen Oficial 2025-26 Tipo A (P17) y 2024-25 (P18).

50. Teniendo en cuenta la Laplaciana de la Gaussiana sin normalizar $\nabla^2 g(x,y) = \frac{1}{\pi\sigma^4}\left(1 - \frac{x^2+y^2}{2\sigma^2}\right)e^{-\frac{x^2+y^2}{2\sigma^2}}$ y un círculo binario de radio $r$ centrado en el origen ($x^2+y^2=r^2$), ¿a qué escala $\sigma$ alcanza máxima respuesta la LoG normalizada por escala?

    - (x) a) $\sigma = r / \sqrt{2}$
    - ( ) b) $\sigma = r \cdot \sqrt{2}$
    - ( ) c) $\sigma = \sqrt{2} / r$
    - ( ) d) $\sigma = 2r$

    > Correcta: a. Los cruces por cero de $\nabla^2 g$ tienen lugar cuando $1 - (x^2+y^2)/(2\sigma^2) = 0$, es decir, $x^2+y^2 = 2\sigma^2$. Al hacer coincidir el anillo positivo/negativo exacto de la máscara con la circunferencia del disco de radio $r$, se cumple $r^2 = 2\sigma^2 \implies \sigma = r / \sqrt{2}$. Fuente: Examen Oficial 2024-25 Tipo A (P15).

51. ¿Por qué suele emplearse el determinante de la matriz Hessiana normalizada por escala (DoH) en lugar de la Laplaciana de la Gaussiana (LoG) en detectores de regiones como SURF?

    - ( ) a) Porque el determinante de la Hessiana no requiere calcular segundas derivadas.
    - (x) b) Porque el producto de autovalores $\lambda_1\lambda_2$ elimina las respuestas intensas sobre bordes rectos donde solo hay curvatura en una dirección ($\lambda_2 \approx 0$).
    - ( ) c) Porque DoH proporciona por sí mismo un vector descriptor de 128 dimensiones invariante a la iluminación.
    - ( ) d) Porque la LoG no puede calcularse mediante filtros gaussianos separables ni pirámides.

    > Correcta: b. La LoG suma las dos curvaturas principales ($\lambda_1 + \lambda_2$), por lo que responde fuerte incluso a lo largo de aristas donde solo una es alta; el determinante ($\lambda_1\lambda_2$) solo es grande cuando existen variaciones en dos direcciones ortogonales (blobs). Fuente: Diapositivas 3.3 y Cuestionario-2 (P2).

52. Imaginemos que, en el contexto de SIFT, partimos de una imagen con $\sigma_{\text{ini}} = 0.3$ y queremos llevarla a $\sigma_{\text{fin}} = 1.0$. ¿Con qué $\sigma_{\text{incr}}$ tenemos que suavizar la imagen inicial?

    - (x) a) $\sigma_{\text{incr}} = \sqrt{1.0^2 - 0.3^2} \approx 0.954$
    - ( ) b) $\sigma_{\text{incr}} = 1.0 - 0.3 = 0.700$
    - ( ) c) $\sigma_{\text{incr}} = \sqrt{1.0^2 + 0.3^2} \approx 1.044$
    - ( ) d) $\sigma_{\text{incr}} = 1.0 / 0.3 \approx 3.333$

    > Correcta: a. Al aplicar un suavizado incremental sobre una imagen ya suavizada se suman varianzas: $\sigma_{\text{fin}}^2 = \sigma_{\text{ini}}^2 + \sigma_{\text{incr}}^2 \implies \sigma_{\text{incr}} = \sqrt{1 - 0.09} = \sqrt{0.91} \approx 0.954$. Fuente: Examen Oficial 2024-25 Tipo A (P1).

53. Partiendo en SIFT de una imagen con $\sigma_{\text{ini}} = 0.8$, duplicamos su resolución (upsampling $\times 2$), aplicamos después un suavizado gaussiano con $\sigma = 1.0$, a continuación otro con $\sigma = 1.5$, y finalmente reducimos filas y columnas a la mitad (downsampling $/2$). ¿Cuál es el $\sigma_{\text{equiv}}$ final en unidades de la escala espacial original?

    - (x) a) $\approx 1.21$
    - ( ) b) $\approx 3.69$
    - ( ) c) $\approx 1.97$
    - ( ) d) Ninguna de las anteriores.

    > Correcta: a. Duplicar la resolución espacial duplica el $\sigma$ efectivo en píxeles actuales: $0.8 \times 2 = 1.6$. Sumando las varianzas de ambos suavizados en esa resolución: $\sqrt{1.6^2 + 1.0^2 + 1.5^2} = \sqrt{2.56 + 1.0 + 2.25} = \sqrt{5.81} \approx 2.4104$. Al reducir a la mitad al final, $\sigma_{\text{equiv}} = 2.4104 / 2 \approx 1.205 \approx 1.21$. Fuente: Examen Oficial 2025-26 Tipo A (P4).

54. ¿Cuál de las siguientes afirmaciones sobre las propiedades del descriptor SIFT es correcta?

    - ( ) a) Es invariante ante cambios arbitrarios del punto de vista 3D de la cámara.
    - (x) b) Es invariante a rotaciones en el plano y cambios de escala.
    - ( ) c) Es invariante ante cualquier oclusión fuerte y cambios arbitrarios de intensidad.
    - ( ) d) Todas las anteriores son correctas.

    > Correcta: b. SIFT logra invarianza a escala detectando extremos en el espacio de escalas DoG y a rotación alineando el descriptor con la orientación dominante del gradiente; frente a cambios de punto de vista (hasta ~30 grados), iluminación o pequeñas oclusiones es robusto gracias a la normalización y umbralización en $0.2$, pero no estrictamente invariante. Fuente: Examen Oficial 2023-24 Tipo A (P16).

55. ¿Cuál de las siguientes afirmaciones comparando Harris y SIFT es correcta?

    - ( ) a) Harris usa primeras derivadas en la second moment matrix (SMM) para detectar esquinas, mientras que SIFT usa segundas derivadas (DoG) para detectar regiones.
    - ( ) b) SIFT emplea una aproximación multiescala en un espacio de escalas Gaussiano y construye un descriptor basado en histogramas locales de orientación del gradiente.
    - ( ) c) Harris propone un enfoque más fotométrico que geométrico, pudiendo detectar suficientes esquinas incluso sobre texturas con pocos objetos geométricos bien definidos.
    - (x) d) Todas las anteriores son correctas.

    > Correcta: d. Las tres proposiciones caracterizan con exactitud a ambos métodos (en el Examen 2024-25 P2 aparecen variantes alteradas erróneas como afirmar segundas derivadas en Harris o invarianza plena de perspectiva en SIFT). Fuente: Examen Oficial 2023-24 Tipo A (P20) y contraste con 2024-25 (P2).

<!-- Tema 4 · Deep Learning y Redes Convolucionales (CNNs) -->

56. Tenemos una red convolucional preentrenada para clasificación de imágenes y queremos adaptarla para resolver un problema de regresión continua. ¿Cómo deberíamos proceder?

    - ( ) a) No es posible adaptar una CNN de clasificación a regresión; es obligatorio diseñar y entrenar una red desde cero.
    - ( ) b) Discretizar la variable continua en intervalos para seguir entrenando con cross-entropy loss.
    - ( ) c) Sustituir la última capa FC y reentrenar con cross-entropy loss y softmax a la salida.
    - (x) d) Sustituir la última capa FC adaptando las unidades de salida y reentrenar o hacer fine-tuning usando MSE (o MAE) y función de activación lineal en la salida.

    > Correcta: d. Una tarea de regresión requiere salidas no acotadas (activación identidad/lineal) y una función de pérdida sobre valores continuos (MSE o MAE), manteniendo el extractor convolucional preentrenado. Fuente: Examen Oficial 2023-24 Tipo A (P2) y Quiz 4.2 (Q43).

57. Partimos de un modelo preentrenado en el dataset A ($224\times 224$ px, 10 clases, preprocesado estandarizando cada imagen con la media y desviación típica del dataset A) y queremos hacer un breve fine-tuning sobre el dataset B ($128\times 128$ px, 5 clases). ¿Cuál es el procedimiento estándar?

    - ( ) a) Cambiar solo la capa de salida de 10 a 5 unidades sin modificar imágenes ni preprocesado.
    - ( ) b) Adaptar la capa final a 5 salidas y reescalar las imágenes de B a $224\times 224$, estandarizando con las estadísticas que vengan por defecto.
    - (x) c) Adaptar la capa final a 5 salidas, reescalar las imágenes de B al tamaño $224\times 224$ de A y estandarizarlas usando la media y desviación típica del dataset A.
    - ( ) d) Adaptar la capa final a 5 salidas, reescalar B a $224\times 224$ y estandarizar usando la media y desviación típica calculadas sobre B.

    > Correcta: c. Los filtros preentrenados esperan la misma distribución de entrada y escala geométrica que vieron durante su entrenamiento en A; aplicar estadísticas distintas de B desplazaría las activaciones antes de cada capa convolucional y dificultaría el fine-tuning breve. Fuente: Examen Oficial 2025-26 Tipo A (P18).

58. Imaginemos que disponemos de un volumen de entrada de tamaño $28\times 28\times 128$ y aplicamos una convolución con $96$ filtros de tamaño $5\times 5$, `padding=1` y `stride=5`. ¿Cuáles serán las dimensiones del volumen de salida?

    - ( ) a) $96\times 5\times 5$ (o $5\times 5\times 96$)
    - (x) b) $96\times 6\times 6$ (o $6\times 6\times 96$)
    - ( ) c) $128\times 5\times 5$
    - ( ) d) $128\times 6\times 6$

    > Correcta: b. Aplicando la fórmula espacial $\lfloor (N + 2P - F)/S \rfloor + 1 = \lfloor (28 + 2\cdot 1 - 5)/5 \rfloor + 1 = 25/5 + 1 = 6$. Como hay 96 filtros, la salida posee 96 canales de tamaño espacial $6\times 6$. Fuente: Examen Oficial 2023-24 Tipo A (P14).

59. Disponemos de un volumen de entrada de tamaño $14\times 14\times 64$ y aplicamos convolución con $128$ filtros $7\times 7$, `padding=2` y `stride=3`. ¿Cuáles serán las dimensiones del volumen de salida?

    - ( ) a) $5\times 5\times 128$
    - ( ) b) $4\times 4\times 64$
    - (x) c) $4\times 4\times 128$
    - ( ) d) $5\times 5\times 64$

    > Correcta: c. $\lfloor (14 + 2\cdot 2 - 7)/3 \rfloor + 1 = \lfloor 11/3 \rfloor + 1 = 3 + 1 = 4$. Con 128 filtros, el volumen resultante mide $4\times 4\times 128$. Fuente: Examen Oficial 2024-25 Tipo A (P9) y Quiz 4.2 (Q46).

60. En AlexNet (Krizhevsky et al., 2012), dada una entrada estándar de $224\times 224\times 3$ convolucionada en el primer bloque con $96$ filtros $11\times 11$, `padding=0` y `stride=4`, ¿qué dimensiones tiene el volumen de salida?

    - ( ) a) $96\times 53\times 53$
    - (x) b) $96\times 54\times 54$
    - ( ) c) $96\times 55\times 55$
    - ( ) d) Ninguno de los anteriores.

    > Correcta: b. Con entrada exacta $224\times 224$, $(224 + 0 - 11)/4 + 1 = 213/4 + 1 = 53.25 + 1$, cuya parte entera es $\lfloor 53.25 \rfloor + 1 = 54$, dando $96\times 54\times 54$ (en la práctica el paper contenía un conocido error tipográfico diciendo $55\times 55$ por usar en realidad $227\times 227$). Fuente: Examen Oficial 2025-26 Tipo A (P3).

61. Si partimos de una imagen de entrada de $224\times 224$, ¿cuántas capas convolucionales $3\times 3$ consecutivas (con `stride=1`) debemos encadenar para que el campo receptivo de una neurona ocupe al menos toda la imagen ($224\times 224$)?

    - ( ) a) 1
    - ( ) b) 56
    - (x) c) 112
    - ( ) d) Ninguna de las anteriores.

    > Correcta: c. Cada capa $3\times 3$ con `stride=1` amplía en 2 píxeles el tamaño del campo receptivo previo: tras $L$ capas el campo receptivo mide $R_L = 1 + 2L$. Imponiendo $1 + 2L \ge 224$ obtenemos $2L \ge 223 \implies L = 112$ capas ($R_{112} = 225 \ge 224$). Fuente: Examen Oficial 2024-25 Tipo A (P10).

62. ¿Cuántos parámetros entrenables (incluyendo bias y Batch Normalization) tiene la siguiente red neuronal? <br><table border="1" cellpadding="4" style="border-collapse:collapse; margin:8px 0; font-size:0.9em; text-align:center;"><tr><th>Layer Type</th><th>Kernel Size</th><th>Input | Output dim</th><th>In | Out channels</th></tr><tr><td>Conv</td><td>3x3</td><td>32x32 | 30x30</td><td>3 | 15</td></tr><tr><td>BN + ReLU</td><td>-</td><td>30x30 | 30x30</td><td>15 | 15</td></tr><tr><td>MaxPooling</td><td>2x2</td><td>30x30 | 15x15</td><td>15 | 15</td></tr><tr><td>Conv</td><td>3x3</td><td>15x15 | 13x13</td><td>15 | 10</td></tr><tr><td>BN + ReLU + Dropout</td><td>-</td><td>13x13 | 13x13</td><td>10 | 10</td></tr><tr><td>FC</td><td>-</td><td>1690 | 50</td><td>-</td></tr><tr><td>BN + ReLU</td><td>-</td><td>50 | 50</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>50 | 25</td><td>-</td></tr></table>

    - ( ) a) $85.755$
    - (x) b) $87.755$
    - ( ) c) $87.655$
    - ( ) d) $86.420$

    > Correcta: b. Conv1: $(3\cdot 3\cdot 3 + 1)\cdot 15 = 420$; BN1: $2\cdot 15 = 30$; Pool: $0$; Conv2: $(3\cdot 3\cdot 15 + 1)\cdot 10 = 1.360$; BN2: $2\cdot 10 = 20$; FC1: $(1.690 + 1)\cdot 50 = 84.550$; BN3: $2\cdot 50 = 100$; FC2: $(50 + 1)\cdot 25 = 1.275$. Total: $420+30+1.360+20+84.550+100+1.275 = 87.755$. Fuente: Quiz oficial 4.2.DL (Q21).

63. ¿Cuántos parámetros entrenables (incluyendo bias y los parámetros $\gamma, \beta$ de cada Batch Normalization) tiene esta red neuronal? <br><table border="1" cellpadding="4" style="border-collapse:collapse; margin:8px 0; font-size:0.9em; text-align:center;"><tr><th>Layer Type</th><th>Kernel</th><th>Input | Output</th><th>In | Out Ch</th></tr><tr><td>Conv</td><td>11x11</td><td>224x224 | 214x214</td><td>3 | 68</td></tr><tr><td>BN + ReLU</td><td>-</td><td>214x214 | 214x214</td><td>-</td></tr><tr><td>MaxPool</td><td>2x2</td><td>214x214 | 107x107</td><td>-</td></tr><tr><td>Conv</td><td>7x7</td><td>107x107 | 101x101</td><td>68 | 10</td></tr><tr><td>BN + ReLU + Dropout</td><td>-</td><td>101x101 | 101x101</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>102010 | 50</td><td>-</td></tr><tr><td>ReLU</td><td>-</td><td>50 | 50</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>50 | 10</td><td>-</td></tr></table>

    - ( ) a) $6.977.686$
    - ( ) b) $5.159.160$
    - ( ) c) $5.159.454$
    - (x) d) Ninguno de los anteriores ($5.159.298$).

    > Correcta: d. Desglose: Conv1 $(11^2\cdot 3 + 1)\cdot 68 = 24.752$; BN1 $2\cdot 68 = 136$; Conv2 $(7^2\cdot 68 + 1)\cdot 10 = 33.330$; BN2 $2\cdot 10 = 20$; FC1 $(102.010 + 1)\cdot 50 = 5.100.550$; FC2 $(50 + 1)\cdot 10 = 510$. Suma total $= 5.159.298$, cifra que no coincide con ninguna de las tres primeras opciones. Fuente: Examen Oficial 2023-24 Tipo A (P9).

64. ¿Cuántos pesos entrenables (incluyendo bias y BN) tiene esta CNN (calculando previamente el aplanamiento indicado con `???`)? <br><table border="1" cellpadding="4" style="border-collapse:collapse; margin:8px 0; font-size:0.9em; text-align:center;"><tr><th>Layer Type</th><th>Kernel</th><th>Input | Output</th><th>In | Out Ch</th></tr><tr><td>Conv</td><td>3x3</td><td>32x32 | 32x32</td><td>3 | 64</td></tr><tr><td>ReLU + BN</td><td>-</td><td>32x32 | 32x32</td><td>-</td></tr><tr><td>Conv</td><td>3x3</td><td>32x32 | 32x32</td><td>64 | 64</td></tr><tr><td>ReLU + BN + MaxPool 2x2</td><td>-</td><td>32x32 | 16x16</td><td>-</td></tr><tr><td>Conv</td><td>3x3</td><td>16x16 | 16x16</td><td>64 | 64</td></tr><tr><td>ReLU + BN</td><td>-</td><td>16x16 | 16x16</td><td>-</td></tr><tr><td>Conv</td><td>3x3</td><td>16x16 | 16x16</td><td>64 | 64</td></tr><tr><td>ReLU + BN + MaxPool 2x2</td><td>-</td><td>16x16 | 8x8</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>??? | 128</td><td>-</td></tr><tr><td>BN + Dropout + ReLU</td><td>-</td><td>128 | 128</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>128 | 25</td><td>-</td></tr></table>

    - (x) a) $640.985$
    - ( ) b) $648.921$
    - ( ) c) $640.576$
    - ( ) d) Ninguno de los anteriores.

    > Correcta: a. El flattening mide $8\cdot 8\cdot 64 = 4.096$. Conv1: $(27+1)\cdot 64 = 1.792$; Conv2/3/4: $3\cdot (576+1)\cdot 64 = 110.784$; las 4 BN conv: $4\cdot (2\cdot 64) = 512$; FC1: $(4.096 + 1)\cdot 128 = 524.416$; BN5: $2\cdot 128 = 256$; FC2: $(128 + 1)\cdot 25 = 3.225$. Suma total $= 640.985$. Fuente: Examen Oficial 2024-25 Tipo A (P12).

65. ¿Cuántos parámetros entrenables (incluyendo bias y BN) tiene la red convolucional siguiente? <br><table border="1" cellpadding="4" style="border-collapse:collapse; margin:8px 0; font-size:0.9em; text-align:center;"><tr><th>Layer Type</th><th>Kernel</th><th>Input | Output</th><th>In | Out Ch</th></tr><tr><td>Conv</td><td>3x3</td><td>224x224 | 224x224</td><td>3 | 128</td></tr><tr><td>ReLU + BN + MaxPool 2x2</td><td>-</td><td>224x224 | 112x112</td><td>-</td></tr><tr><td>Conv</td><td>3x3</td><td>112x112 | 112x112</td><td>128 | 64</td></tr><tr><td>ReLU + BN + MaxPool 2x2</td><td>-</td><td>112x112 | 56x56</td><td>-</td></tr><tr><td>Conv</td><td>3x3</td><td>56x56 | 56x56</td><td>64 | 32</td></tr><tr><td>ReLU + BN + MaxPool 2x2</td><td>-</td><td>56x56 | 28x28</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>??? | 256</td><td>-</td></tr><tr><td>ReLU + BN + Dropout</td><td>-</td><td>256 | 256</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>256 | 128</td><td>-</td></tr><tr><td>ReLU + BN</td><td>-</td><td>128 | 128</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>128 | 50</td><td>-</td></tr></table>

    - (x) a) $6.559.186$
    - ( ) b) $6.465.586$
    - ( ) c) $6.560.402$
    - ( ) d) Ninguno de los anteriores.

    > Correcta: a. El flattening tras el tercer MaxPooling es $28\cdot 28\cdot 32 = 25.088$. Desglose: Conv1 $(27+1)\cdot 128 = 3.584$; BN1 $256$; Conv2 $(1152+1)\cdot 64 = 73.792$; BN2 $128$; Conv3 $(576+1)\cdot 32 = 18.464$; BN3 $64$; FC1 $(25.088+1)\cdot 256 = 6.422.784$; BN4 $512$; FC2 $(256+1)\cdot 128 = 32.896$; BN5 $256$; FC3 $(128+1)\cdot 50 = 6.450$. Suma $= 6.559.186$. Fuente: Examen Oficial 2025-26 Tipo A (P9).

66. ¿Cuántas multiplicaciones (ignorando sesgos) se realizan en un bloque residual tipo bottleneck que recibe un tensor $28\times 28\times 256$ y encadena: `Conv 1x1, 64` $\to$ `Conv 3x3, 64` $\to$ `Conv 1x1, 256` (todas con `stride=1` y `padding='same'`) antes de la suma residual?

    - (x) a) $\approx 54\text{M}$ ($54.591.488$)
    - ( ) b) $\approx 231\text{M}$
    - ( ) c) $\approx 42\text{M}$
    - ( ) d) Ninguno de los anteriores.

    > Correcta: a. Las dimensiones espaciales se mantienen en $28\times 28$ ($784$ posiciones): primera rama $1\cdot 1\cdot 256\cdot 64\cdot 784 = 12.845.056$; segunda rama $3\cdot 3\cdot 64\cdot 64\cdot 784 = 28.901.376$; tercera rama $1\cdot 1\cdot 64\cdot 256\cdot 784 = 12.845.056$. Total $= 54.591.488 \approx 54\text{M}$. Fuente: Examen Oficial 2023-24 Tipo A (P13).

67. ¿Cuántas multiplicaciones (ignorando sesgos) intervienen en un módulo Inception aplicado sobre un volumen de entrada $64\times 64\times 256$ (todas las capas con `stride=1` y `padding='same'`) formado por 4 ramas paralelas: (1) `1x1 conv, 128`, (2) `1x1 conv, 64` $\to$ `3x3 conv, 192`, (3) `1x1 conv, 64` $\to$ `5x5 conv, 96`, y (4) `3x3 pool` $\to$ `1x1 conv, 64`?

    - (x) a) $\approx 1.417\text{M}$ ($1.417.674.752$)
    - ( ) b) $\approx 854\text{M}$
    - ( ) c) $\approx 271\text{M}$
    - ( ) d) Ninguno de los anteriores.

    > Correcta: a. Con $64\times 64 = 4.096$ posiciones espaciales, multiplicamos $4.096$ por el total de multiplicaciones por posición en todas las convoluciones: rama 1: $1\cdot 256\cdot 128 = 32.768$; rama 2: $1\cdot 256\cdot 64 + 9\cdot 64\cdot 192 = 16.384 + 110.592 = 126.976$; rama 3: $1\cdot 256\cdot 64 + 25\cdot 64\cdot 96 = 16.384 + 153.600 = 169.984$; rama 4: pooling no multiplica + $1\cdot 256\cdot 64 = 16.384$. Suma por píxel $= 346.112$, y $346.112 \times 4.096 = 1.417.674.752 \approx 1.417\text{M}$. Fuente: Examen Oficial 2024-25 Tipo A (P17).

68. Queremos pasar de un tensor $28\times 28\times 192$ a uno $28\times 28\times 32$. En el esquema (i) aplicamos directamente 32 filtros $5\times 5$ en modo `same`. En el esquema (ii) comprimimos primero con 16 filtros $1\times 1$ (a $28\times 28\times 16$) y luego aplicamos los 32 filtros $5\times 5$. ¿Qué relación hay entre el número de multiplicaciones de (i) y (ii)?

    - ( ) a) La versión sin convoluciones $1\times 1$ hace $\approx 11.68$ veces más multiplicaciones que la versión con $1\times 1$.
    - ( ) b) La versión con convoluciones $1\times 1$ hace $\approx 11.68$ veces más multiplicaciones que la versión sin $1\times 1$.
    - ( ) c) Ambas realizan el mismo número de multiplicaciones.
    - (x) d) Ninguna de las anteriores (el ratio real es $\approx 9.68$ veces).

    > Correcta: d. En (i): $28\cdot 28\cdot 5^2\cdot 192\cdot 32 = 120.422.400$ multiplicaciones. En (ii): $28\cdot 28\cdot (1\cdot 192\cdot 16 + 25\cdot 16\cdot 32) = 784\cdot (3.072 + 12.800) = 12.443.648$. El cociente vale $120.422.400 / 12.443.648 \approx 9.677$, distinto de $11.68$. Fuente: Examen Oficial 2025-26 Tipo A (P11).

69. Imaginemos que obtenemos las curvas de pérdida mostradas a continuación (Validation loss consistentemente por debajo de Training loss, descendiendo ambas de forma suave). ¿Cuál es la interpretación más pertinente? <br>![Curvas de aprendizaje 2023-24](media/curva_23_24_p19.png)

    - ( ) a) Presenciamos un fenómeno claro de sobreentrenamiento al separarse las curvas.
    - (x) b) El conjunto de validación posiblemente es más "fácil" o menos diverso que el de entrenamiento.
    - ( ) c) El learning rate es demasiado bajo y no avanza la optimización.
    - ( ) d) El inicio del entrenamiento es excesivamente lento por mala inicialización.

    > Correcta: b. Cuando ambas curvas descienden de manera estable pero el conjunto de validación exhibe una pérdida menor desde el inicio hasta el final, suele deberse a que las muestras de validación resultan más sencillas que las de entrenamiento (o a que el entrenamiento incluye regularizadores activos como dropout o data augmentation ausentes en validación). Fuente: Examen Oficial 2023-24 Tipo A (P19).

70. Observando las dos evoluciones de la métrica F1 durante el entrenamiento (izquierda: entrenamiento y validación muy juntos en torno a 65-70; derecha: entrenamiento sube cerca de 78 mientras validación se estanca en torno a 62), ¿qué afirmación sobre dropout tiene más sentido? <br>![Comparativa de curvas con y sin dropout](media/curvas_dropout_24_25_p11.png)

    - (x) a) La gráfica de la izquierda posiblemente emplea dropout y la de la derecha no.
    - ( ) b) La gráfica de la izquierda posiblemente no emplea dropout y la de la derecha sí.
    - ( ) c) Ambas emplean dropout porque las dos oscilan en sus métricas.
    - ( ) d) Ninguna emplea dropout porque alcanzan valores altos de F1 en pocas iteraciones.

    > Correcta: a. El dropout regulariza penalizando ligeramente el ajuste sobre entrenamiento para reducir la brecha respecto a validación; sin dropout (derecha) el modelo alcanza un F1 superior en entrenamiento a costa de sobreajustar y rendir peor fuera de muestra. Fuente: Examen Oficial 2024-25 Tipo A (P11).

71. En las curvas siguientes de pérdida por época (`train` desciende lentamente entre 3.85 y 3.70, mientras `valid` baja claramente por debajo entre 3.77 y 3.49 con cierta varianza), ¿cuál es la explicación más plausible? <br>![Curvas con data augmentation agresivo](media/curvas_aug_25_26_p6.png)

    - ( ) a) Sobreentrenamiento severo porque ambas curvas están separadas.
    - ( ) b) Learning rate demasiado elevado causando oscilaciones en validación.
    - ( ) c) Uso de medias móviles en Batch Normalization.
    - (x) d) Aplicación de un data augmentation excesivamente agresivo sobre el conjunto de entrenamiento.

    > Correcta: d. Si las transformaciones de aumento de datos distorsionan demasiado las imágenes de entrenamiento, el modelo afronta ejemplos mucho más difíciles en `train` (pérdida alta y descenso lento) que en `valid` limpio. Fuente: Examen Oficial 2025-26 Tipo A (P6).

72. ¿Cuál de las siguientes afirmaciones sobre el ajuste de batch size y learning rate es correcta?

    - ( ) a) Reducir el batch size está asociado siempre con entrenamientos más rápidos por época en GPU.
    - ( ) b) Los mínimos de pérdida hallados con grandes batch sizes tienden a ubicarse en flat minima mejorando la generalización.
    - (x) c) Reducir el learning rate se asocia con mayor riesgo de sobreajuste o estancamiento en mínimos agudos, e incrementarlo dentro de ciertos límites acelera la convergencia.
    - ( ) d) Todas las anteriores son correctas.

    > Correcta: c. Batches muy grandes tienden a caer en mínimos agudos (peor generalización) y batches pequeños realizan más actualizaciones secuenciales reduciendo el paralelismo en GPU; en cambio, un learning rate demasiado bajo avanza despacio o sobreajusta ruido local mientras que subirlo dentro del rango estable acelera la convergencia. Fuente: Examen Oficial 2024-25 Tipo A (P7).

73. ¿Cuál de las siguientes afirmaciones sobre el entrenamiento de modelos profundos y la política one-cycle es correcta?

    - (x) a) La combinación de learning rate elevado y momentum elevado puede resultar problemática y provocar que el entrenamiento diverja.
    - ( ) b) La one-cycle policy de Leslie N. Smith comienza bajando el learning rate y subiendo el momentum para invertir luego el proceso.
    - ( ) c) Por defecto, la one-cycle policy se repite varias veces completas a lo largo del entrenamiento.
    - ( ) d) Todas las anteriores son correctas.

    > Correcta: a. En la política 1cycle de Smith hay un único ciclo durante todo el entrenamiento, donde el learning rate sube primero hasta un máximo mientras el momentum baja (evitando divergencias inestables cuando ambos son altos simultáneamente), y luego el LR desciende a valores mínimos mientras el momentum vuelve a subir. Fuente: Examen Oficial 2025-26 Tipo A (P7) y Quiz 4.2 (Q52).

74. A nivel teórico (sin utilizar inverted dropout), si una capa aplica dropout con probabilidad $p$ de apagar o eliminar cada unidad durante el entrenamiento, ¿cómo opera en tiempo de inferencia?

    - ( ) a) La unidad está siempre presente y los pesos se dividen por $p$.
    - ( ) b) La unidad está siempre presente y los pesos se dividen por $1-p$.
    - ( ) c) La unidad está siempre presente y los pesos se multiplican por $p$.
    - (x) d) La unidad está siempre presente y los pesos se multiplican por $1-p$.

    > Correcta: d. Si $p$ es la probabilidad de apagar la neurona, la probabilidad de mantenerla activa durante entrenamiento es $1-p$. En inferencia se conservan todas las neuronas y se multiplican los pesos (o activaciones) por $1-p$ para igualar el valor esperado de activación. Fuente: Examen Oficial 2025-26 Tipo A (P8) y variante Quiz 4.2 (Q22, donde $p$ denotaba probabilidad de mantener).

75. ¿Cuál de las siguientes afirmaciones relativas a la operación de convolución en CNNs es correcta?

    - ( ) a) La convolución es equivariante con la traslación.
    - ( ) b) La convolución no es equivariante con el escalado.
    - ( ) c) La convolución no es equivariante con la rotación.
    - (x) d) Todas las anteriores son correctas.

    > Correcta: d. Al compartir el mismo filtro deslizado espacialmente, trasladar la entrada traslada exactamente el mapa de salida (equivarianza a la traslación), pero escalar o rotar el objeto no equivale a escalar ni rotar de forma automática el mapa convolucionado con filtros fijos orientados. Fuente: Examen Oficial 2024-25 Tipo A (P13).

76. ¿Cuál de las siguientes afirmaciones sobre tamaño muestral, número de parámetros y Deep Double Descent es correcta?

    - ( ) a) A mayor número de ejemplos de entrenamiento, el error de entrenamiento tiende a subir y el de test a disminuir.
    - ( ) b) A mayor número de parámetros, el error de entrenamiento tiende a disminuir mientras el de test baja y luego sube en el régimen clásico (sobreajuste).
    - ( ) c) En modelos sobreparametrizados entrenados el tiempo suficiente, el rendimiento fuera de muestra primero mejora, luego empeora alrededor del umbral de interpolación y finalmente vuelve a mejorar.
    - (x) d) Todas las anteriores son correctas.

    > Correcta: d. Más datos dificultan memorizar (sube train error, baja test error); aumentar capacidad sigue la U clásica en el régimen subparametrizado; y superar el punto de interpolación desencadena la segunda bajada del error de test conocida como Deep Double Descent. Fuente: Examen Oficial 2025-26 Tipo A (P10) y Quiz 4.2 (Q36).

77. Si eliminamos todas las funciones de activación no lineales de una red convolucional profunda, ¿cómo podemos recuperar o aumentar su capacidad para aproximar funciones no lineales?

    - ( ) a) Aumentando el número de filtros por bloque convolucional.
    - ( ) b) Añadiendo muchas más capas convolucionales sucesivas.
    - ( ) c) Aumentando el tamaño espacial de los kernels y entrenando más épocas.
    - (x) d) Ninguna de las anteriores; toda composición de operadores puramente lineales colapsa en una única transformación lineal equivalente.

    > Correcta: d. Como destaca Bishop (2006) en el Quiz 4.2, componer capas puramente lineales $W_L \cdots W_2 W_1 x$ equivale algebraicamente a una sola matriz $W_{\text{eq}} x$, por grande que sea la anchura o profundidad. Fuente: Quiz oficial 4.2.DL (Q23).

78. ¿Qué problema característico afecta a funciones de activación saturantes como la sigmoide en redes profundas y qué efecto principal provocan las "dead ReLU units"?

    - ( ) a) La sigmoide provoca explosión de gradientes; las dead ReLU aceleran el cómputo sin reducir capacidad.
    - (x) b) La sigmoide sufre desvanecimiento de gradientes (vanishing gradients) en sus zonas planas saturadas; las dead ReLU quedan permanentemente inactivas reduciendo el número de unidades que contribuyen al aprendizaje.
    - ( ) c) La sigmoide produce valores no acotados; las dead ReLU solo aparecen durante validación.
    - ( ) d) Ambas causan necesariamente sobreajuste extremo sin pérdida de señal hacia atrás.

    > Correcta: b. En $|z| \gg 0$ la derivada $\sigma'(z) \approx 0$ anula la retropropagación en capas tempranas; en $\text{ReLU}(z)=\max(0,z)$, si un paso grande deja $z < 0$ para todo ejemplo, el gradiente es 0 y la neurona no vuelve a actualizarse. Fuente: Quiz oficial 4.2.DL (Q24 y Q25).

79. Dada la transformación de Batch Normalization $y_{i,j} = \gamma \frac{x_{i,j} - \mu}{\sqrt{\sigma^2 + \varepsilon}} + \beta$, suponiendo $\varepsilon = 0$, ¿qué valores deben aprender $\gamma$ y $\beta$ para recuperar exactamente la función identidad $y_{i,j} = x_{i,j}$?

    - ( ) a) $\gamma = 0, \beta = 1$
    - ( ) b) $\gamma = 1, \beta = 0$
    - (x) c) $\gamma = \sigma, \beta = \mu$
    - ( ) d) $\gamma = \mu, \beta = \sigma$

    > Correcta: c. Al sustituir $\gamma = \sigma$ y $\beta = \mu$ (con $\varepsilon = 0$), el denominador $\sigma$ se cancela y queda $\sigma \frac{x_{i,j}-\mu}{\sigma} + \mu = x_{i,j}$. Así la red conserva la capacidad de deshacer la normalización si la tarea lo requiere. Fuente: Quiz oficial 4.2.DL (Q33).

80. ¿Qué ventaja aporta sustituir una cabeza `Flatten + Fully Connected` por `Global Average Pooling (GAP)` y cuál es la finalidad de usar convoluciones dilatadas (atrous)?

    - ( ) a) GAP aumenta los parámetros entrenables y las convoluciones dilatadas reducen la profundidad de canales a 1.
    - (x) b) GAP reduce drásticamente el número de parámetros entrenables y elimina pesos específicos por posición espacial, mientras que las convoluciones dilatadas amplían el campo receptivo sin aumentar parámetros.
    - ( ) c) GAP solo funciona en clasificación binaria y las convoluciones dilatadas realizan pooling sin gradientes.
    - ( ) d) GAP equivale siempre a un perceptrón multicapa y las convoluciones dilatadas obligan a usar padding cero de radio 5.

    > Correcta: b. Promediar cada mapa de características completo evita capas densas masivas y aporta cierta invarianza espacial global; intercalar huecos (tasa de dilatación $d > 1$) expande el campo receptivo manteniendo solo $k\times k$ pesos activos por filtro. Fuente: Quiz oficial 4.2.DL (Q37, Q42 y Q48).

81. ¿Por qué en redes modernas (como VGG) se prefiere apilar varias capas $3\times 3$ en lugar de una capa con kernel grande $9\times 9$, y por qué conviene usar MAE frente a MSE cuando existen valores atípicos (outliers)?

    - (x) a) Apilar bloques $3\times 3$ es computacionalmente más eficiente en parámetros/FLOPs e introduce más no linealidades aumentando la capacidad expresiva; además, MAE crece linealmente con el error reduciendo la influencia de outliers frente al crecimiento cuadrático de MSE.
    - ( ) b) Los kernels $3\times 3$ evitan tener que usar descenso por gradiente y MSE es completamente insensible a outliers.
    - ( ) c) Los kernels $9\times 9$ no son diferenciables en frameworks modernos y MAE siempre converge más rápido al ser cuadrática.
    - ( ) d) Apilar capas $3\times 3$ reduce la profundidad de la red y MAE impide realizar regresión sobre imágenes.

    > Correcta: a. Tres capas $3\times 3$ alcanzan un campo receptivo $7\times 7$ con $3(9C^2)=27C^2$ pesos frente a $49C^2$ en una sola $7\times 7$ (y más aún respecto a $81C^2$ en $9\times 9$), intercalando ReLUs; y la penalización lineal $|y - \hat{y}|$ sufre menos ante residuos extremos que $(y - \hat{y})^2$. Fuente: Quiz oficial 4.2.DL (Q44 y Q45).

82. ¿En qué consisten los learning rates discriminativos en fine-tuning y cómo ayuda el Learning Rate Finder antes de entrenar?

    - ( ) a) Las tasas discriminativas fijan un único learning rate constante en toda la red y el LR Finder calcula analíticamente el paso óptimo según el tamaño del dataset.
    - (x) b) Las tasas discriminativas aplican un learning rate menor en las primeras capas preentrenadas (rasgos generales) y mayor en las capas finales (adaptación de tarea), y el LR Finder ejecuta un recorrido corto aumentando progresivamente el LR para detectar el intervalo útil antes de la divergencia.
    - ( ) c) Las tasas discriminativas congelan para siempre toda la red y el LR Finder disminuye el LR hasta anular los gradientes.
    - ( ) d) Ambas técnicas sustituyen a la función de pérdida en clasificación multiclase.

    > Correcta: b. Las características tempranas (bordes, texturas) son reutilizables y deben perturbarse poco; observar la pérdida frente a un LR creciente de forma exponencial identifica la zona de descenso más rápido antes de que la optimización explote. Fuente: Quiz oficial 4.2.DL (Q50 y Q51).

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
