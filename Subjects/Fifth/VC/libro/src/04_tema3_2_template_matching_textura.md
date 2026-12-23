## Tema 3.2: Template Matching, Transformada de Hough y Textura

Este bloque aborda tres problemas clásicos basados en características diseñadas a mano (*handcrafted features*): localizar patrones conocidos mediante plantillas (*template matching*), detectar formas geométricas por votación en un espacio de parámetros (Transformada de Hough) y caracterizar estadísticamente las texturas (`3.2.TemplateMatching_Texture`, diapos. 1-3).

\vspace{0.4cm}

### 1. Template Matching

El emparejamiento de plantillas busca dentro de una imagen $F$ las posiciones donde aparece un patrón conocido o plantilla $H$ (`3.2`, diapos. 5-12). Existen cuatro medidas principales de comparación entre $H$ y cada parche local de $F$ (`3.2`, diapos. 14-39; Forsyth y Ponce, 2012, §§4.5-4.6; Szeliski, 2022, §9.1):

1. **Correlación cruzada simple ($H \otimes F$):**
   Mide el producto escalar entre la plantilla y el parche. Su valor crece si aumentan las intensidades de la imagen, por lo que no es invariante ni a desplazamientos aditivos ($F = H + \beta$) ni a factores multiplicativos ($F = \alpha H$). Un parche más brillante pero distinto puede superar en puntuación a la coincidencia exacta (`3.2`, diapos. 16-22).

2. **Correlación con plantilla de media cero:**
   Restamos al *template* su media: $t' = t - \mu_t$, de modo que $\sum t' = 0$. Si un parche sufre un desplazamiento constante de brillo $p' = p + \beta$:
   $$t' \otimes (p + \beta) = (t' \otimes p) + \beta \sum t' = t' \otimes p$$
   Esta normalización aporta invariancia a cambios aditivos de brillo $\beta$ y basta precalcularla una vez sobre el *template*, aunque sigue siendo sensible a cambios multiplicativos de escala $\alpha$ (`3.2`, diapos. 23-30). En pruebas sobre los $2^9 - 1 = 511$ parches binarios $3\times 3$ multiplicados por $5$, el 24,46 % sigue superando al parche correcto frente al 87,48 % de la correlación simple (`3.2`, diapo. 29).

3. **Suma de Diferencias al Cuadrado (SSD, Sum of Squared Differences):**
   Minimiza el error cuadrático entre la plantilla $H$ y el parche de imagen $F$:
   $$\text{SSD}(i, j) = \sum_{u=-k}^{k} \sum_{v=-k}^{k} \left(H(u, v) - F(i+u, j+v)\right)^2$$
   La coincidencia exacta da $\text{SSD} = 0$, pero tampoco es invariante a cambios aditivos ni multiplicativos de intensidad (`3.2`, diapos. 33-36). Desarrollando el cuadrado:
   $$\text{SSD}(i, j) = \underbrace{\sum H(u,v)^2}_{\text{cte}} - 2 \underbrace{(H \otimes F)(i, j)}_{\text{correlación}} + \underbrace{(F^2 \otimes \mathbf{1})(i, j)}_{\text{energía local}}$$
   Esta descomposición demuestra que **SSD puede implementarse con filtros lineales**: una constante menos dos veces la correlación de $H$ con $F$, más la correlación de $F^2$ con un kernel de unos (`3.2`, diapo. 37; `Examen 23-24`, P10; `Examen 25-26`, P15).

4. **Correlación Cruzada Normalizada (NCC):**
   Centra tanto la plantilla como el parche respecto a sus medias ($\bar{H}$ y $\bar{F}$) y divide por el producto de sus normas $L_2$:
   $$\text{NCC}(i, j) = \frac{\sum_{u,v} (H(u,v) - \bar{H})(F(i+u,j+v) - \bar{F})}{\sqrt{\sum_{u,v} (H(u,v) - \bar{H})^2 \sum_{u,v} (F(i+u,j+v) - \bar{F})^2}}$$
   Geométricamente equivale al coseno del ángulo entre ambos vectores centrados (coeficiente de correlación de Pearson), acotado en $[-1, 1]$ (`3.2`, diapo. 38). Para cualquier transformación afín de intensidad $F = \alpha H + \beta$, la NCC vale $\alpha / |\alpha|$: es $+1$ si $\alpha > 0$ y $-1$ si $\alpha < 0$ (inversión de contraste). Es, por tanto, **invariante a transformaciones afines de intensidad salvo por el signo de $\alpha$** (`3.2`, diapo. 38; `Examen 25-26`, P15). En OpenCV, esta variante corresponde a `cv2.TM_CCOEFF_NORMED` (`3.2`, diapo. 43).

El *template matching* directo falla ante cambios de escala, rotación, perspectiva, oclusiones o desenfoque (`3.2`, diapo. 41). Para abordar escalas desconocidas sin deformar la plantilla, se construye una **pirámide gaussiana** de la escena y se busca la plantilla de tamaño fijo en cada nivel; ante rotaciones, se evalúan copias rotadas del *template* (`3.2`, diapo. 42).

\vspace{0.4cm}

### 2. Transformada de Hough

La Transformada de Hough detecta formas geométricas a partir de puntos de borde (por ejemplo, de Canny) mediante un esquema de **votación en un espacio de parámetros** (`3.2`, diapos. 45-46; Forsyth y Ponce, 2012, §10.1; Szeliski, 2022, §7.4.2).

\vspace{0.3cm}

#### Detección de Rectas

Si parametrizamos una recta como $y = mx + c$, cada punto $(x_i, y_i)$ del espacio imagen vota por la recta $c = -m x_i + y_i$ en el espacio de parámetros $(m, c)$. Los puntos colineales en la imagen generan rectas en $(m, c)$ que intersecan en una misma celda del acumulador discretizado $A(m, c)$ (`3.2`, diapos. 47-58).

Sin embargo, $(m, c)$ tiene un defecto grave: la pendiente $m \in (-\infty, +\infty)$ no está acotada y las rectas verticales tienen pendiente infinita (`3.2`, diapo. 59). La solución es la **forma normal de Hesse**:

$$x \sin\theta - y \cos\theta + \rho = 0 \quad (\text{o } x\cos\theta + y\sin\theta = \rho)$$

donde $|\rho|$ es la distancia perpendicular del origen a la recta (acotada por la diagonal de la imagen) y $\theta \in [0, \pi)$ es su orientación. Restringir $\theta$ a $[0, \pi)$ y permitir $\rho$ con signo evita la duplicidad entre $(\theta, \rho)$ y $(\theta + \pi, -\rho)$ (`3.2`, diapos. 59-60). En este espacio, cada punto de borde vota a lo largo de una **sinusoide**, y los picos del acumulador corresponden a rectas reales.

La elección del tamaño de celda del acumulador exige equilibrio (`3.2`, diapo. 61): celdas muy grandes confunden rectas distintas; celdas muy pequeñas dispersan votos si los bordes tienen ruido. Para ganar tolerancia al ruido se puede votar en un pequeño vecindario del acumulador.

\vspace{0.3cm}

#### Detección de Circunferencias

Una circunferencia de centro $(a, b)$ y radio $r$ cumple $(a - x_i)^2 + (b - y_i)^2 = r^2$ (`3.2`, diapos. 63-66):

- **Radio $r$ conocido:** el espacio de parámetros es 2D, $A(a, b)$. Cada punto de borde $(x_i, y_i)$ vota sobre una circunferencia de radio $r$ centrada en $(x_i, y_i)$.
- **Radio $r$ desconocido:** el espacio de parámetros es 3D, $A(a, b, r)$. Al variar $r$, los posibles centros forman un **cono circular recto** con vértice en $(x_i, y_i, 0)$ y eje paralelo a $r$. Esto eleva notablemente el coste en memoria y cómputo.

\vspace{0.3cm}

#### Transformada de Hough Generalizada (GHT)

Para formas arbitrarias sin ecuación cerrada, Dana Ballard (1981) propuso la GHT (Generalized Hough Transform, transformada de Hough generalizada) (`3.2`, diapos. 67-71):

1. Se elige un punto de referencia $(x_c, y_c)$ del objeto modelo (puede estar dentro o fuera de su contorno).
2. Para cada punto de borde del modelo con orientación de gradiente $\phi_k$, se almacena el vector $(r, \alpha)$ desde el borde hasta $(x_c, y_c)$ en una tabla indexada por orientación llamada **$\phi$-table** (o *R-table*).
3. En una nueva imagen, cada punto de borde $(x_i, y_i)$ con orientación $\phi_i$ consulta la $\phi$-table y vota por las posiciones candidatas del punto de referencia:
   $$x_c = x_i + r \cos\alpha, \qquad y_c = y_i + r \sin\alpha$$
4. Los máximos locales en el acumulador indican las instancias del objeto.

La dimensionalidad del acumulador depende de las transformaciones permitidas (`3.2`, diapo. 68; `Examen 23-24`, P4; `Examen 24-25`, P19; `Examen 25-26`, P1):

- Solo traslación $(x_c, y_c)$: **2 dimensiones**.
- Traslación, rotación y escalado uniforme $(x_c, y_c, \theta, s)$: **4 dimensiones**.
- Traslación, rotación y escalado no uniforme $(x_c, y_c, \theta, s_x, s_y)$: **5 dimensiones**.

La principal ventaja de Hough es trabajar sobre bordes desconectados siendo tolerante al ruido y a **oclusiones parciales**; su principal debilidad es la explosión combinatoria en memoria y cómputo al añadir parámetros (`3.2`, diapo. 72).

\vspace{0.4cm}

### 3. Representación de Texturas

Las texturas se componen de elementos locales repetidos llamados **textones** (regulares, casi regulares o estocásticos) y requieren una región de imagen para definirse: un píxel aislado carece de textura (`3.2`, diapos. 74-76; Forsyth y Ponce, 2012, §§6.1-6.2). Distinguimos tres enfoques clásicos de análisis:

\vspace{0.3cm}

#### Bancos de Filtros

Se convoluciona la imagen con un conjunto de $d$ filtros sensibles a bordes, barras y manchas en varias escalas y orientaciones, y se resumen sus respuestas en una ventana local (media, máximo, media cuadrática o valor absoluto medio), obteniendo un vector $d$-dimensional por región (`3.2`, diapos. 77-92):

- **Banco de Leung y Malik (2001):** 48 filtros compuestos por 18 primeras derivadas de Gaussiana (6 orientaciones $\times$ 3 escalas), 18 segundas derivadas de Gaussiana (6 orientaciones $\times$ 3 escalas), filtros LoG (Laplacian of Gaussian, laplaciana de la gaussiana) isotrópicos a varias escalas y filtros gaussianos puros (`3.2`, diapos. 78-83).
- **Bancos de Gabor:** filtros senoidales modulados por gaussiana para capturar frecuencias espaciales y orientaciones concretas (por ejemplo, 3 escalas $\times$ 8 orientaciones $= 24$ filtros; diapo. 85).

La elección del tamaño de ventana busca el menor soporte a partir del cual las estadísticas de textura se estabilizan sin invadir regiones vecinas (`3.2`, diapo. 91).

\vspace{0.3cm}

#### Características de Haralick (GLCM)

Robert Haralick (1973) propuso extraer **14 medidas estadísticas** a partir de la Matriz de Coocurrencia de Niveles de Gris (**GLCM**; `3.2`, diapos. 94-98; Sonka et al., 2015, §15.1). Cada entrada $p(i, j)$ de la GLCM normalizada estima la probabilidad de que un píxel de nivel de gris $i$ aparezca adyacente a uno de nivel $j$ a una distancia y dirección dadas.

Por ejemplo, en una imagen $4\times 4$ con adyacencia horizontal inmediata hay $4 \times 3 = 12$ pares posibles; al dividir los conteos entre 12 la matriz suma 1 (`3.2`, diapo. 95). Para reducir la sensibilidad a la rotación, se calculan las 14 medidas en cuatro direcciones ($0^\circ, 45^\circ, 90^\circ, 135^\circ$, matriz $4\times 14$) y se promedian en un vector de 14 elementos (no es invariancia total, sino mayor robustez). En Python, `mahotas.features.haralick` devuelve por defecto 13 medidas porque la 14.ª es numéricamente inestable (`3.2`, diapo. 98). Haralick **no** genera un histograma como descriptor final, sino un vector de estadísticos (`Examen 25-26`, P13).

\vspace{0.3cm}

#### Patrones Binarios Locales (LBP)

Propuestos por Ojala et al. (2002), los LBP comparan cada píxel central $I_c$ con sus $P$ vecinos (en una ventana $3\times 3$, $P=8$) asignando un bit según el signo de la comparación. En la formulación original el bit vale $1$ si $I_{\text{vecino}} \ge I_c$; en las diapositivas se usa la convención inversa, con $1$ si $I_c \ge I_{\text{vecino}}$ (`3.2`, diapos. 99-105). Ambas son válidas si se aplica siempre la misma. Recorriendo los 8 vecinos en un orden fijo se forma un código binario de 8 bits en $[0, 255]$ ($2^8 = 256$ valores posibles).

La agregación de estos códigos sobre una región produce un **histograma de 256 dimensiones**. Su ventaja es la sencillez computacional (tiempo real) y la **invariancia frente a transformaciones monótonas crecientes de los niveles de gris** (cambios globales de iluminación que preservan el orden entre intensidades), aunque es sensible a ruido local que invierta la desigualdad respecto a un vecino (`3.2`, diapos. 103-104). Existen extensiones circulares con distinto radio $R$ y número de vecinos interpolados bilinealmente (`3.2`, diapo. 105).

\vspace{0.4cm}

### 4. Errores Frecuentes de Examen

- Olvidar que NCC vale $-1$ cuando la escala de intensidad es negativa ($\alpha < 0$): no es invariante al signo del contraste (`3.2`, diapo. 38; `Examen 25-26`, P15).
- Confundir la dimensionalidad de GHT con escalado uniforme ($4$: $x_c, y_c, \theta, s$) frente a escalado no uniforme ($5$: $x_c, y_c, \theta, s_x, s_y$) (`Examen 23-24`, P4 vs `Examen 25-26`, P1).
- Incluir las características de Haralick entre los descriptores basados en histogramas: Haralick calcula estadísticos sobre la GLCM, mientras que LBP, BoW (Bag of Visual Words, bolsa de palabras visuales), HOG (Histogram of Oriented Gradients, histograma de gradientes orientados) y SIFT (Scale-Invariant Feature Transform, transformada de características invariante a escala) sí agregan histogramas (`Examen 25-26`, P13).
