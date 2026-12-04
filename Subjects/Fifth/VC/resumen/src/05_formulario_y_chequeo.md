# Formulario y Chequeo Rápido de Cálculos

Esta hoja reúne las operaciones numéricas que caen de forma directa en el test de teoría.

## 1. Filtros, Discretización y SIFT

1. **Tamaño de kernel tras componer dos filtros** $M_1$ ($a\times a$) y $M_2$ ($b\times b$):
   $$T_{\text{comp}} = (a + b - 1) \times (a + b - 1)$$
2. **Suma de varianzas de $N$ gaussianas consecutivas** de parámetro $\sigma_1, \dots, \sigma_N$:
   $$\sigma_{\text{eq}} = \sqrt{\sigma_1^2 + \sigma_2^2 + \dots + \sigma_N^2} \qquad (\text{si todas iguales: }\sigma_{\text{eq}} = \sigma\sqrt{N})$$
3. **Discretización a $\ge 3\sigma$:**
   - Dado $\sigma$: radio $k = \lceil 3\sigma \rceil$, tamaño de matriz $T = 2k + 1$.
   - Dado un tamaño impar $T = 2k + 1$: si cubre $3\sigma$, entonces $\sigma = k/3$. Para $N$ pasadas iguales: $k_{\text{nuevo}} = \lceil 3\sigma\sqrt{N} \rceil$ y $T_{\text{nuevo}} = 2 k_{\text{nuevo}} + 1$.
4. **Rango para separabilidad directa:** un kernel 2D es directamente separable en un par $u v^T$ si y solo si $\operatorname{rango}(K) = 1$.
5. **Escala característica de un blob circular de radio $r$ con LoG (Laplacian of Gaussian, laplaciana de la gaussiana):** $\sigma = r / \sqrt{2}$.
6. **Álgebra de escala $\sigma$ en SIFT (Scale-Invariant Feature Transform, transformada de características invariante a escala):**
   - *Upsampling* $\times 2$: $\sigma \leftarrow 2\sigma$.
   - *Downsampling* $/ 2$: $\sigma \leftarrow \sigma / 2$.
   - Suavizado incremental $\sigma_{\text{incr}}$ sobre $\sigma_{\text{act}}$: $\sigma_{\text{nuevo}} = \sqrt{\sigma_{\text{act}}^2 + \sigma_{\text{incr}}^2}$. Despejando, $\sigma_{\text{incr}} = \sqrt{\sigma_{\text{fin}}^2 - \sigma_{\text{act}}^2}$: de $0{,}3$ a $1{,}0$ hace falta $\sqrt{1 - 0{,}09} \approx 0{,}95$ (`Examen 24-25`, P1).
   - Progresión SIFT: $\sigma_k = \sigma_0 \cdot 2^{k / n_{\text{spo}}}$ ($\sigma_0 = 1.6$, $n_{\text{spo}} = 3$).
7. **TF-IDF (Term Frequency-Inverse Document Frequency, frecuencia de término por frecuencia inversa de documento) en BoW (Bag of Visual Words, bolsa de palabras visuales):** $\text{TF-IDF}(w, I) = \frac{n_{wI}}{n_I} \log\left(\frac{N}{n_w}\right) \in [0, \log N]$.
8. **Spatial Pyramid Matching (niveles 0, 1, 2):** $(1 + 4 + 16)\cdot K = 21K$ componentes.

\vspace{0.4cm}

## 2. Convoluciones, Parámetros y Multiplicaciones en CNN

1. **Dimensión de salida** (entrada $N$, filtro $F$, *padding* $P$, *stride* $S$):
   $$O = \left\lfloor \frac{N + 2P - F}{S} \right\rfloor + 1$$
   *(Recuerda: en convolución hay que **rotar el kernel $180^\circ$** respecto a la correlación; en modo `valid` $P=0$; en `same` con $S=1$ y $F$ impar, $P=(F-1)/2$ y $O=N$).*
2. **Parámetros entrenables:**
   - Conv2D: $(F_h \cdot F_w \cdot C_{\text{in}} + 1)\cdot C_{\text{out}}$
   - BatchNorm: $2 \cdot C$
   - FC (Fully Connected, totalmente conectada): $(N_{\text{in}} + 1) \cdot N_{\text{out}}$ (tras *flatten*, $N_{\text{in}} = H \cdot W \cdot C$)
   - ReLU (Rectified Linear Unit, unidad lineal rectificada), Pooling, Dropout, Flatten: $0$
3. **Multiplicaciones en Conv2D:**
   $$\text{Mults} = O_h \cdot O_w \cdot C_{\text{out}} \cdot F_h \cdot F_w \cdot C_{\text{in}}$$
4. **Campo receptivo de $L$ capas $3\times 3$ con *stride* 1:** $RF = 2L + 1 \implies L = \lceil (RF - 1)/2 \rceil$.
5. **Iteraciones por época:** $\lceil N_{\text{train}} / B \rceil$ (`drop_last=False`).
6. **Pérdida inicial aleatoria con $C$ clases (entropía cruzada):** $\mathcal{L}_{\text{azar}} = -\ln(1/C) = \ln C$ (p. ej. $\ln 10 \approx 2.30$).
7. **Dropout clásico en inferencia:** multiplicar pesos/activaciones por $1 - p_{\text{apagar}}$ (o por $p_{\text{mantener}}$).

\vspace{0.4cm}

## 3. Reglas del Examen Tipo Test

- 20 preguntas, 4 opciones (a-d), solo 1 válida.
- Puntuación: $+1$ acierto, $-0.333$ fallo (3 fallos quitan 1 acierto), $0$ en blanco. Nota mínima $0$. Es la de las convocatorias 23-24 y 25-26; en otros años mira el enunciado (algún examen antiguo penalizaba $-0{,}5$).
- Valor esperado al contestar al azar entre 4 opciones: $\frac{1}{4}(1) + \frac{3}{4}(-0.333) = 0$. Si descartas 1 opción con seguridad, el valor esperado al elegir entre las 3 restantes es $\frac{1}{3}(1) + \frac{2}{3}(-0.333) = +0.111 > 0$.
