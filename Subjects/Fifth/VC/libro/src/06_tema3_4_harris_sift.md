## Tema 3.4: Detector de Harris, SIFT y Otros Descriptores Locales

Este capítulo analiza los dos algoritmos clásicos más preguntados del Tema 3: el detector de esquinas de Harris (1988) y el detector y descriptor multiescala SIFT (Scale-Invariant Feature Transform, transformada de características invariante a escala) (Lowe, 2004), junto con una panorámica de descriptores alternativos (`3.4.Harris_SIFT`, diapos. 1-75; `3.4_eigenvalues`, diapos. 1-26).

\vspace{0.4cm}

### 1. El Detector de Esquinas de Harris

Las esquinas permiten localizar puntos con precisión en dos dimensiones. Al desplazar una ventana pequeña sobre la imagen (`3.4`, diapos. 23-25):

- En una **región plana**, la intensidad no cambia al mover la ventana en ninguna dirección.
- En un **borde**, la intensidad cambia al mover la ventana perpendicularmente al borde, pero permanece constante al deslizarse a lo largo de él (ambigüedad conocida como *aperture problem*).
- En una **esquina**, cualquier pequeño desplazamiento en cualquier dirección produce un cambio notable de intensidad.

Es falso pensar que basta buscar píxeles donde $|I_x|$ e $|I_y|$ sean altos a la vez: un borde diagonal de $45^\circ$ produce derivadas grandes en $X$ y en $Y$ (por ejemplo, $\nabla I = (765, -765)$ con Sobel sobre salto 0-255), pero todos los gradientes de su vecindario apuntan en la misma dirección (`3.4`, diapos. 9-10, 39). Lo que distingue una esquina es la **variedad de orientaciones de gradiente dentro de una ventana local $W$**.

\vspace{0.3cm}

#### Formulación Matemática y Matriz de Segundos Momentos

Al desplazar una ventana $W$ una cantidad pequeña $(u, v)$, el error cuadrático medio (SSD (Sum of Squared Differences, suma de diferencias al cuadrado)) respecto al parche original es:

$$E(u, v) = \sum_{(x, y) \in W} w(x, y) \left[ I(x+u, y+v) - I(x, y) \right]^2$$

Aplicando la expansión de Taylor de primer orden para desplazamientos pequeños, $I(x+u, y+v) \approx I(x, y) + I_x u + I_y v$, se cancela $I(x, y)$ y queda una forma cuadrática (`3.4`, diapos. 28-31):

$$E(u, v) \approx \sum_{(x, y) \in W} w(x, y) (I_x u + I_y v)^2 = \begin{bmatrix} u & v \end{bmatrix} H \begin{bmatrix} u \\ v \end{bmatrix}$$

donde $H$ es la **matriz de segundos momentos** (*Second Moment Matrix*, SMM o tensor de estructura):

$$H = \sum_{(x, y) \in W} w(x, y) \begin{bmatrix} I_x^2 & I_x I_y \\ I_x I_y & I_y^2 \end{bmatrix} = \begin{bmatrix} A & B \\ B & C \end{bmatrix}$$

En la práctica (`3.4`, diapos. 37-38), conviene distinguir dos escalas gaussianas independientes: la **escala derivativa** $\sigma_D$ con la que se calculan las derivadas de primer orden $I_x, I_y$, y la **escala de integración** $\sigma_I$ del filtro gaussiano $g(\sigma_I)$ que pondera e integra los productos $I_x^2, I_y^2, I_x I_y$ sobre la ventana $W$ (habitualmente $\sigma_I \approx 1.2\text{--}1.5\,\sigma_D$).

\vspace{0.3cm}

#### Interpretación Geométrica mediante Autovalores

Dado que $H$ es real, simétrica y semidefinida positiva ($E(u,v) \ge 0$), admite descomposición espectral con autovalores reales no negativos $\lambda_{\max}, \lambda_{\min} \ge 0$ y autovectores ortogonales (`3.4`, diapos. 32-35; `3.4_eigenvalues`, diapos. 22-25).

Las curvas de nivel $E(u, v) = c$ forman elipses cuyos ejes coinciden con los autovectores de $H$:

- El autovector de $\lambda_{\max}$ marca la dirección de **máximo crecimiento** del error; su semieje mide $\sqrt{c/\lambda_{\max}}$ (**semieje corto**).
- El autovector de $\lambda_{\min}$ marca la dirección de **menor crecimiento** del error; su semieje mide $\sqrt{c/\lambda_{\min}}$ (**semieje largo**).

Nótese el contraste con PCA (Principal Component Analysis, análisis de componentes principales): en PCA el autovalor mayor corresponde al eje largo de la nube de datos porque la elipse es curva de nivel de $\mathbf{x}^T \Sigma^{-1} \mathbf{x}$, mientras que aquí es curva de nivel de $\mathbf{u}^T H \mathbf{u}$ (`3.4`, diapo. 33).

Según los autovalores $(\lambda_1, \lambda_2)$ se clasifica cada píxel:

- **Región plana:** $\lambda_1$ y $\lambda_2$ son ambos pequeños.
- **Borde:** un autovalor es grande y el otro pequeño ($\lambda_1 \gg \lambda_2$ o $\lambda_2 \gg \lambda_1$).
- **Esquina:** ambos autovalores son grandes ($\lambda_{\min}$ elevado).

\vspace{0.3cm}

#### Funciones de Respuesta y Propiedades de Harris

Para evitar resolver raíces cuadradas en cada píxel, Harris y Stephens (1988) propusieron la medida (*cornerness*) usando $\det(H) = \lambda_1 \lambda_2$ y $\operatorname{traza}(H) = \lambda_1 + \lambda_2$ (`3.4`, diapo. 36):

$$R = \det(H) - k \cdot \operatorname{traza}(H)^2 = \lambda_1 \lambda_2 - k (\lambda_1 + \lambda_2)^2, \qquad k \in [0.04, 0.06]$$

En esquinas $R > 0$ y alto; en bordes $R < 0$; en zonas planas $|R|$ es pequeño. Otras variantes son Shi-Tomasi (1994), $R = \min(\lambda_1, \lambda_2)$, Brown et al. (2005), $R = \det(H) / \operatorname{traza}(H)$, y Triggs (2004), $R = \lambda_{\min} - \alpha \lambda_{\max}$ con $\alpha = 0.05$. Finalmente, se aplica umbralización y **supresión de no máximos** en ventana deslizante para conservar un único máximo local por esquina (`3.4`, diapos. 15-16).

En cuanto a propiedades (`3.4`, diapo. 40; `Examen 23-24`, P20):

- Harris es **equivariante a traslación y a rotación** (la rotación gira $H$, pero no altera sus autovalores $\lambda_1, \lambda_2$).
- Harris **no es equivariante ni invariante a cambios de escala**, porque usa una ventana fija: al ampliar la imagen, una esquina puede verse localmente como un borde dentro de la ventana.
- Es un detector **fotométrico** (basado en gradientes de intensidad), no geométrico: detecta numerosas esquinas en texturas densas aunque no haya objetos poligonales definidos (`Examen 23-24`, P20).

\vspace{0.4cm}

### 2. SIFT (Scale-Invariant Feature Transform)

Propuesto por David Lowe (2004) y analizado en detalle por Rey-Otero y Delbracio (2014), SIFT es simultáneamente un **detector multiescala** y un **descriptor local** diseñado para ser invariante a traslación, escala y rotación, y tolerante a variaciones de iluminación y cambios moderados de punto de vista (`3.4`, diapos. 42-44, 69-72). SIFT utiliza primeras derivadas para el descriptor y **diferencias de gaussianas (DoG (Difference of Gaussian, diferencia de gaussianas))**, que aproximan segundas derivadas (LoG (Laplacian of Gaussian, laplaciana de la gaussiana)), únicamente en la fase de detección (`3.4`, diapo. 56; `Examen 24-25`, P2).

\vspace{0.3cm}

#### Etapa 1: Espacio de Escala Gaussiano y Detección DoG

Siguiendo la configuración estándar de Rey-Otero y Delbracio (2014) vista en clase (`3.4`, diapos. 45-54):

- Se supone un desenfoque inicial de adquisición en la imagen de entrada ($\delta = 1$) de $\sigma_{\text{in}} = 0.5$ píxeles.
- La imagen se amplía $\times 2$ mediante interpolación bilineal (distancia entre píxeles $\delta = 0.5$), de modo que ese desenfoque equivale ahora a $2 \times 0.5 = 1.0$ píxeles de la imagen ampliada.
- Para alcanzar el nivel base $\sigma_0 = 1.6$ en las coordenadas de la primera octava (que equivale a $0.8$ en la imagen original), se aplica un suavizado incremental $\sigma_{\text{incr}}$ dado por la suma de varianzas:
  $$\sigma_{\text{incr}} = \sqrt{1{,}6^2 - 1{,}0^2} = \sqrt{1{,}56} \approx 1{,}249$$
- Con $n_{\text{spo}} = 3$ escalas principales por octava (valor elegido experimentalmente por Lowe por maximizar repetibilidad; `3.4`, diapo. 55), cada nivel multiplica su escala por $2^{1/3} \approx 1.26$:
  $$\sigma_k = \sigma_0 \cdot 2^{k / n_{\text{spo}}}$$
- Cada octava contiene $n_{\text{spo}} + 3 = 6$ imágenes gaussianas (con sigmas incrementales entre niveles de $\approx 1.23, 1.55, 1.95$), lo que produce **5 imágenes DoG** al restar pares consecutivos. De esas 5 DoG, se inspeccionan las **3 centrales** comparando cada píxel con sus **26 vecinos** en el cubo $3\times 3\times 3$ (8 en su nivel, 9 en el nivel inferior y 9 en el superior) para hallar extremos locales (`3.4`, diapos. 47, 54).
- Al pasar de una octava a la siguiente, el nivel de sigma $2\sigma_0 = 3.2$ se submuestrea a la mitad ($\delta$ se duplica), por lo que en coordenadas de la nueva octava el suavizado vuelve a valer $3.2 / 2 = 1.6$. Así todas las octavas reutilizan exactamente los mismos filtros incrementales (`3.4`, diapos. 51-53).

**Cálculo de sigma equivalente tras reescalado y suavizados sucesivos (`Examen 24-25`, P1; `Examen 25-26`, P4):**

1. Un cambio de resolución multiplica $\sigma$ linealmente por el factor espacial (upsampling $\times 2 \implies \sigma' = 2\sigma$; downsampling $/2 \implies \sigma' = \sigma / 2$).
2. Suavizados gaussianos consecutivos sobre la misma resolución suman sus varianzas: $\sigma_{\text{fin}}^2 = \sigma_{\text{ini}}^2 + \sigma_{\text{incr}}^2$.

Ejemplo (`Examen 25-26`, P4): partiendo de $\sigma_{\text{ini}} = 0.8$, si duplicamos resolución ($\times 2 \to 1.6$), suavizamos con $\sigma = 1.0$ y luego con $\sigma = 1.5$, y submuestreamos a la mitad ($/2$):

$$\sigma_{\text{fin}} = \frac{\sqrt{(0.8 \cdot 2)^2 + 1^2 + 1.5^2}}{2} = \frac{\sqrt{2.56 + 1 + 2.25}}{2} = \frac{\sqrt{5.81}}{2} \approx 1.205 \approx 1.21$$

Tras hallar los candidatos DoG, se refina su posición subpíxel por interpolación y se descartan los de bajo contraste o situados sobre bordes (donde un autovalor de la Hessiana domina sobre el otro; `3.4`, diapo. 45).

\vspace{0.3cm}

#### Etapa 2: Asignación de Orientación

Para lograr invariancia a rotación, se toma una ventana cuadrada alrededor del *keypoint* en la imagen gaussiana de su escala $\sigma_k$ (no en la DoG) y se construye un histograma de orientaciones de gradiente de **36 intervalos** ($10^\circ$ por *bin*, cubriendo $360^\circ$; `3.4`, diapos. 57-58). Cada píxel vota ponderado por su magnitud de gradiente y por una ventana gaussiana de $\sigma_w = 1.5 \sigma_k$.

El pico máximo fija la orientación dominante. Cualquier otro pico local que alcance al menos el **80 %** de la altura del pico máximo genera un *keypoint* adicional con la misma $(x, y, \sigma_k)$ y distinta orientación. Así cada punto queda definido por 4 valores: $(x, y, \sigma_k, \theta)$.

\vspace{0.3cm}

#### Etapa 3: Construcción del Descriptor SIFT (128D)

Se rota el sistema de coordenadas del parche según $-\theta$ y se escalan las distancias respecto a $\sigma_k$ (`3.4`, diapos. 65-68):

1. La región de soporte normalizada se divide en una cuadrícula de **$4\times 4$ celdas espaciales** (ilustrada habitualmente con $16\times 16$ muestras de gradiente).
2. En cada una de las 16 celdas se calcula un histograma de **8 orientaciones** ponderado por magnitud, ventana gaussiana e **interpolación trilineal** (cada muestra reparte peso entre hasta 4 celdas espaciales vecinas y 2 *bins* angulares, es decir, hasta 8 componentes, evitando saltos bruscos ante pequeñas desviaciones).
3. Concatenando los histogramas resulta un vector de $4 \times 4 \times 8 = \mathbf{128}$ dimensiones.
4. Para reducir sensibilidad a cambios afines de iluminación: se normaliza a norma $L_2 = 1$ (invariancia a cambios multiplicativos de contraste), se aplica *clipping* saturando a **0.2** cualquier componente superior (frena reflejos o gradientes extremos no lineales) y se vuelve a normalizar a longitud unitaria (`3.4`, diapo. 67).

En cuanto a sus límites (`3.4`, diapos. 69-72; `Examen 23-24`, P16): SIFT es aproximadamente invariante a traslación, escala y rotación, y **robusto** (no estrictamente invariante) a oclusiones parciales, cambios de iluminación y cambios moderados de punto de vista (hasta $\sim 30^\circ\text{--}60^\circ$; con perspectivas extremas falla).

\vspace{0.4cm}

### 3. Otros Detectores y Descriptores

La diapositiva 75 de `3.4` recoge alternativas relevantes en la práctica (`3.4`, diapo. 75):

| Método | Tipo | Rasgo distintivo |
|---|---|---|
| **SURF** (Bay et al., 2006) | Detector + Descriptor | Aproxima filtros con *box filters* e imágenes integrales para acelerar SIFT |
| **HOG** (Dalal y Triggs, 2005) | Descriptor denso | Histogramas locales de gradientes orientados; clásico en detección de peatones |
| **FAST** (Rosten y Drummond, 2006) | Detector | Detección de esquinas en tiempo real por contraste en anillo |
| **BRIEF** (Calonder et al., 2012) | Descriptor binario | Comparaciones binarias de pares de píxeles; distancia de Hamming muy rápida |
| **ORB** (Rublee et al., 2011) | Detector + Descriptor | Combina detector FAST con descriptor BRIEF orientado; alternativa libre y rápida a SIFT |
| **BRISK / FREAK** | Detector+Desc. / Desc. | Descriptores binarios con muestreo radial o inspirado en la retina |
| **KAZE / AKAZE** | Detector + Descriptor | Espacio de escalas no lineal mediante difusión no lineal (preserva mejor bordes) |
| **LIFT** (Yi et al., 2016) | Detector + Descriptor | Alternativa aprendida extremo a extremo mediante Deep Learning |

Para pruebas tipo test (`Examen 25-26`, P13): **LBP (Local Binary Patterns, patrones binarios locales), BoW (Bag of Visual Words, bolsa de palabras visuales), HOG (Histogram of Oriented Gradients, histograma de gradientes orientados) y SIFT** construyen representaciones basadas en histogramas; **Haralick** (estadísticos GLCM (Gray Level Co-occurrence Matrix, matriz de coocurrencia de niveles de gris)) y **Harris** (detector basado en SMM) no lo hacen.

\vspace{0.4cm}

### 4. Errores Frecuentes de Examen

- Decir que Harris usa segundas derivadas o asocia esquinas a $I_x$ e $I_y$ grandes por separado: Harris usa **primeras derivadas** en la SMM $H$ y analiza sus **autovalores** para descartar bordes diagonales (`Examen 24-25`, P2).
- Confundir invariancia estricta con robustez en SIFT: ante cambios de perspectiva o iluminación, SIFT es robusto dentro de márgenes moderados, no invariante absoluto (`Examen 23-24`, P16; `Examen 24-25`, P2).
- Olvidar multiplicar $\sigma$ por $2$ en *upsampling* o dividir por $2$ en *downsampling* al encadenar suavizados (`Examen 25-26`, P4).
