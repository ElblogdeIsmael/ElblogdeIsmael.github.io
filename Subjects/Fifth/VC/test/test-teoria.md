# Visión por Computador · Test Completo de Teoría (Temas 1 a 4)

* **Autor:** Ismael Sallami Moreno
* **Descripción:** Banco de 139 preguntas tipo test de los Temas 1 a 4 de Visión por Computador (UGR), con la respuesta oficial y una explicación razonada de cada opción. Las preguntas 1 a 59 proceden de los exámenes oficiales de la convocatoria ordinaria (2023-24, 2024-25 y 2025-26) y su respuesta se ha contrastado con las soluciones publicadas por el profesor en PRADO. Las preguntas 60 a 129 proceden de los cuestionarios de práctica que el profesor resolvió en clase (Tema 3.1, Machine Learning; Tema 4.2, Deep Learning), publicados en PRADO con su solución; no son preguntas de examen. Las preguntas 130 a 139 se han elaborado a partir de las diapositivas de la asignatura y no proceden de exámenes. Del Tema 5 solo se incluye la segmentación con U-Net trabajada en la Práctica 3, que el profesor confirmó como materia de examen; el resto del tema no entra.
* **Titulación:** Doble Grado en Ingeniería Informática y ADE (UGR) · Visión por Computador · Criterios de calificación UGR (+1 acierto, -0,25 fallo, mín. 0)

---

<!-- Tema 2 · Representación, Filtrado, Pirámides y Fourier · Exámenes oficiales -->

1. Construimos una pirámide Gaussiana sin aplicar suavizado antes de submuestrear y, a partir de ella, obtenemos la pirámide Laplaciana. ¿Es posible reconstruir a la perfección (RMSE = 0.0 tras redondear al entero más próximo) la imagen original desde la pirámide Laplaciana?

    - ( ) a) No, el suavizado previo al submuestreo es imprescindible para que la pirámide Laplaciana sea invertible.
    - (x) b) Sí, se puede reconstruir la imagen original a la perfección igualmente.
    - ( ) c) No, solo sería reconstruible cambiando el esquema de interpolación al reducir.
    - ( ) d) No, solo sería posible usando interpolación bilineal tanto en el análisis como en la reconstrucción.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** La pirámide Gaussiana se obtiene suavizando y submuestreando sucesivamente ($G_{k+1} = \text{Reduce}(G_k)$), y la Laplaciana guarda en cada nivel el residuo $L_k = G_k - \text{Expand}(G_{k+1})$, más la cima $G_N$. La reconstrucción recorre la pirámide de arriba abajo con $\hat{G}_k = L_k + \text{Expand}(\hat{G}_{k+1})$.
    > <br><br>
    > **Por qué es correcta la opción b.** Partiendo de la cima exacta $\hat{G}_N = G_N$, en cada nivel se suma $L_k + \text{Expand}(G_{k+1}) = G_k - \text{Expand}(G_{k+1}) + \text{Expand}(G_{k+1}) = G_k$: el término expandido se cancela exactamente sea cual sea el filtro usado al reducir, porque el residuo almacena justo lo que falta; por inducción se llega a $\hat{G}_0 = G_0$, la imagen original, con error nulo (tal como indica el profesor, la reconstrucción puede ser perfecta igualmente). La ausencia de suavizado solo provoca aliasing en los niveles intermedios, no impide la inversión.
    > <br><br>
    > **Por qué no lo son las demás.** a) El suavizado previo mejora la calidad de los niveles (evita aliasing), pero no es condición para la invertibilidad, que proviene de la cancelación telescópica; c) el esquema de interpolación no influye, siempre que se use la misma operación Expand al construir y al reconstruir; d) por el mismo motivo, tampoco se exige interpolación bilineal: cualquier interpolador usado de forma coherente cancela su propio efecto.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P20) y variante del Examen oficial 2025-26, Tipo A (P5a).

2. ¿Cuál de las siguientes afirmaciones sobre pirámides Gaussianas y Laplacianas es correcta?

    - ( ) a) Sin suavizado en la pirámide Gaussiana es imposible reconstruir la imagen original desde la Laplaciana.
    - ( ) b) La reconstrucción exacta de la pirámide Laplaciana depende del $\sigma$ usado al generar la Gaussiana.
    - (x) c) En cada nivel (salvo la cima), la pirámide Laplaciana se obtiene restando a un nivel gaussiano una versión más suavizada del mismo nivel, conservando principalmente las altas frecuencias y detalles.
    - ( ) d) Todas las anteriores son incorrectas.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** En la pirámide Laplaciana cada nivel (salvo la cima) se define como $L_k = G_k - \text{Expand}(G_{k+1})$; como $G_{k+1}$ se obtuvo suavizando y submuestreando $G_k$, al expandirlo de nuevo al tamaño de $G_k$ se obtiene una aproximación más suave del mismo nivel, y la diferencia actúa como filtro paso-banda que retiene los detalles de alta frecuencia perdidos entre escalas.
    > <br><br>
    > **Por qué es correcta la opción c.** Describe exactamente esa construcción: a cada nivel gaussiano se le resta una versión más suavizada del mismo nivel (el siguiente nivel expandido a su tamaño), con lo que el resultado conserva principalmente bordes, texturas y detalles finos, es decir, las altas frecuencias de esa escala.
    > <br><br>
    > **Por qué no lo son las demás.** a) Sin suavizado la reconstrucción sigue siendo exacta, porque $L_k + \text{Expand}(G_{k+1}) = G_k$ por construcción; b) la reconstrucción tampoco depende del $\sigma$, ya que el mismo término expandido se suma y se resta y se cancela; d) es falsa porque la opción c es correcta.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P5).

3. Si trabajamos en el dominio de la frecuencia, ¿qué efecto ocurre tras aplicar un filtro paso-bajo de suavizado Gaussiano a una imagen?

    - ( ) a) Realza las altas frecuencias presentes en las regiones lejanas al centro de la imagen de Fourier.
    - ( ) b) Reduce el ruido y, como consecuencia, atenúa las frecuencias presentes en torno al centro de la imagen de Fourier.
    - (x) c) Reduce el ruido y, como consecuencia, atenúa frecuencias lejanas al centro de la imagen de Fourier.
    - ( ) d) Reduce el ruido y, como consecuencia, elimina por completo todas las altas frecuencias de la imagen.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** En la imagen de magnitud de Fourier centrada, las bajas frecuencias (variaciones suaves) se sitúan junto al centro y las altas (bordes finos y ruido) lejos de él. Por el teorema de la convolución, filtrar equivale a multiplicar el espectro por la respuesta del filtro, y la transformada de una Gaussiana es otra Gaussiana centrada en el origen, de valor máximo en el centro y que decae sin anularse nunca.
    > <br><br>
    > **Por qué es correcta la opción c.** Al multiplicar el espectro por una Gaussiana centrada, las frecuencias cercanas al centro se conservan casi intactas y las alejadas se multiplican por valores cada vez más pequeños; como el ruido se concentra en altas frecuencias, el resultado es una reducción del ruido obtenida precisamente atenuando las frecuencias lejanas al centro.
    > <br><br>
    > **Por qué no lo son las demás.** a) Realzar las frecuencias alejadas del centro es el comportamiento de un filtro paso-alto o de realce, lo contrario del suavizado; b) atenuar la zona central correspondería también a un filtro paso-alto, que eliminaría la información de baja frecuencia en lugar del ruido; d) la Gaussiana nunca vale cero, de modo que atenúa progresivamente las altas frecuencias pero no las elimina por completo, como haría un filtro ideal con corte brusco.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P12).

4. Consideremos la siguiente imagen de $5\times 5$ píxeles y el siguiente kernel $3\times 3$. ¿Cuál sería el resultado de convolucionar la imagen con el kernel en modo `valid` y con `stride=2`? <br><table style="border-collapse:collapse; margin:8px 0; font-size:0.92em;"><tr><td style="padding-right:18px; vertical-align:top;"><strong>Imagen 5x5:</strong><br><table border="1" cellpadding="4" style="border-collapse:collapse; text-align:center;"><tr><td>0</td><td>1</td><td>1</td><td>2</td><td>1</td></tr><tr><td>2</td><td>3</td><td>3</td><td>3</td><td>1</td></tr><tr><td>5</td><td>5</td><td>5</td><td>5</td><td>1</td></tr><tr><td>6</td><td>6</td><td>6</td><td>6</td><td>1</td></tr><tr><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr></table></td><td style="vertical-align:top;"><strong>Kernel 3x3:</strong><br><table border="1" cellpadding="4" style="border-collapse:collapse; text-align:center;"><tr><td>-1</td><td>-2</td><td>-1</td></tr><tr><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>2</td><td>1</td></tr></table></td></tr></table>

    - ( ) a) $\begin{bmatrix} 17 & 10 \\ 4 & 8 \end{bmatrix}$
    - (x) b) $\begin{bmatrix} -17 & -10 \\ -4 & -8 \end{bmatrix}$
    - ( ) c) $\begin{bmatrix} 7 & 12 & 5 \\ 11 & 12 & 3 \\ -18 & -24 & -8 \end{bmatrix}$
    - ( ) d) $\begin{bmatrix} -7 & -12 & -5 \\ -11 & -12 & -3 \\ 18 & 24 & 8 \end{bmatrix}$

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** La convolución discreta gira el kernel 180 grados antes de deslizarlo sobre la imagen, mientras que la correlación lo aplica sin girar; por ello ambas difieren en el signo cuando el kernel es antisimétrico. En modo `valid` el tamaño de salida por dimensión es $\lfloor (N-F)/S \rfloor + 1$, con $N$ el tamaño de la imagen, $F$ el del filtro y $S$ el stride.
    > <br><br>
    > **Por qué es correcta la opción b.** El tamaño de salida es $(5-3)/2 + 1 = 2$, es decir $2\times 2$, y las ventanas empiezan en las filas y columnas 0 y 2. Al girar 180 grados el kernel, la fila superior pasa a $[1, 2, 1]$, la central sigue nula y la inferior pasa a $[-1, -2, -1]$. Ventana superior izquierda: fila superior $[0,1,1]$ da $0+2+1 = 3$ y fila inferior $[5,5,5]$ da $5+10+5 = 20$, luego $3 - 20 = -17$. Superior derecha: $[1,2,1]$ da $1+4+1 = 6$ y $[5,5,1]$ da $5+10+1 = 16$, luego $6 - 16 = -10$. Inferior izquierda: $[5,5,5]$ da $20$ y $[6,6,6]$ da $6+12+6 = 24$, luego $20 - 24 = -4$. Inferior derecha: $[5,5,1]$ da $16$ y $[6,6,6]$ da $24$, luego $16 - 24 = -8$. El resultado es $\begin{bmatrix} -17 & -10 \\ -4 & -8 \end{bmatrix}$.
    > <br><br>
    > **Por qué no lo son las demás.** a) Es el resultado de la correlación (kernel sin girar), que en este kernel antisimétrico en vertical invierte todos los signos: por ejemplo, $-3 + 20 = 17$; c) una salida $3\times 3$ correspondería a stride 1, no a stride 2, y además sus valores no coinciden con los productos de las ventanas; d) por el mismo motivo tiene un tamaño incompatible con stride 2.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P14).

5. ¿Cuáles de los siguientes kernels 2D son directamente separables en dos únicos kernels 1D? <br> (I) $\frac{1}{8}\begin{bmatrix}-1 & 0 & 1 \\ -2 & 0 & 2 \\ -1 & 0 & 1\end{bmatrix}$, (II) $\frac{1}{16}\begin{bmatrix}1 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 1\end{bmatrix}$, (III) $\begin{bmatrix}0 & -1 & 0 \\ -1 & 4 & -1 \\ 0 & -1 & 0\end{bmatrix}$, (IV) $\frac{1}{9}\begin{bmatrix}1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1\end{bmatrix}$.

    - (x) a) (I), (II) y (IV) son directamente separables en dos kernels 1D.
    - ( ) b) Todos los kernels lo son.
    - ( ) c) (II) y (IV) son directamente separables en dos kernels 1D.
    - ( ) d) Solo los kernels (I) y (II) son directamente separables en dos kernels 1D.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** Un kernel 2D $K$ es directamente separable en dos kernels 1D cuando puede escribirse como producto exterior $K = u v^\top$ de un vector columna y uno fila, lo que ocurre si y solo si $\operatorname{rango}(K) = 1$ (todas las filas son múltiplos de una misma fila). En ese caso la convolución 2D se sustituye por dos convoluciones 1D, más baratas.
    > <br><br>
    > **Por qué es correcta la opción a.** (I) es el Sobel horizontal: sus filas $[-1,0,1]$, $[-2,0,2]$, $[-1,0,1]$ son múltiplos de $[-1,0,1]$, de modo que $K = \frac{1}{8}[1,2,1]^\top[-1,0,1]$. (II) es la Gaussiana binomial: $\frac{1}{16}[1,2,1]^\top[1,2,1]$. (IV) es el filtro de caja: $\frac{1}{9}[1,1,1]^\top[1,1,1]$. Los tres tienen rango 1. (III), la Laplaciana de 4 vecinos, tiene filas $[0,-1,0]$ y $[-1,4,-1]$ que no son proporcionales, por lo que su rango es 2 y solo puede expresarse como suma de dos productos separables.
    > <br><br>
    > **Por qué no lo son las demás.** b) No todos lo son: la Laplaciana (III) tiene rango 2; c) omite el Sobel (I), que también es de rango 1; d) omite el filtro de caja (IV), que es separable en dos vectores constantes.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P16).

6. En el contexto del algoritmo de detección de bordes de Canny, ¿cuál de las siguientes afirmaciones es correcta?

    - ( ) a) Si disminuimos el umbral bajo y aumentamos el $\sigma$ del filtro de derivadas de la Gaussiana, detectaremos más bordes finos.
    - ( ) b) El proceso de hysteresis por sí solo produce bordes de 1 píxel de ancho.
    - (x) c) La orientación del gradiente es perpendicular al borde, y esta información se emplea para realizar la supresión de no máximos.
    - ( ) d) Las tres respuestas anteriores son erróneas.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** El detector de Canny suaviza con una Gaussiana y calcula el gradiente (derivada de la Gaussiana), aplica supresión de no máximos a lo largo de la dirección del gradiente para adelgazar los bordes a un píxel, y finalmente realiza una umbralización con histéresis (umbral alto para iniciar bordes y umbral bajo para prolongarlos si están conectados a bordes fuertes).
    > <br><br>
    > **Por qué es correcta la opción c.** El vector gradiente $\nabla I = (I_x, I_y)$ apunta en la dirección de máximo cambio de intensidad, que es perpendicular al contorno; la supresión de no máximos compara la magnitud de cada píxel con la de sus vecinos precisamente a lo largo de esa dirección normal y solo conserva los máximos locales, usando así la orientación del gradiente.
    > <br><br>
    > **Por qué no lo son las demás.** a) Aunque bajar el umbral bajo añade bordes débiles, aumentar $\sigma$ suaviza más la imagen y elimina los detalles finos, por lo que no se detectan más bordes finos; b) el adelgazamiento a un píxel lo realiza la supresión de no máximos, mientras que la histéresis solo decide qué candidatos se conservan según su conectividad; d) es falsa porque la opción c es correcta.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P19).

7. Imaginemos que tenemos un kernel Gaussiano $5\times 5$ y queremos suavizar 10 veces una imagen con este kernel. Siguiendo las convenciones explicadas en clase (discretizar cubriendo al menos $3\sigma$ en cada semilado), ¿cuál sería el tamaño del kernel necesario para producir el suavizado equivalente en una única convolución?

    - ( ) a) $13\times 13$
    - (x) b) $15\times 15$
    - ( ) c) $17\times 17$
    - ( ) d) $41\times 41$

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Convolucionar una imagen varias veces con Gaussianas equivale a una única Gaussiana cuya varianza es la suma de las varianzas: $\sigma_{\text{eq}}^2 = \sum_i \sigma_i^2$. Según la convención de clase, un kernel Gaussiano discreto debe cubrir al menos $3\sigma$ a cada lado del centro, de modo que su radio es $r = \lceil 3\sigma \rceil$ y su tamaño $2r + 1$.
    > <br><br>
    > **Por qué es correcta la opción b.** El kernel $5\times 5$ tiene radio $r = (5-1)/2 = 2$, y con $r = 3\sigma$ resulta $\sigma = 2/3 \approx 0.667$. Tras 10 suavizados, $\sigma_{\text{eq}}^2 = 10\sigma^2$, así que $\sigma_{\text{eq}} = \frac{2}{3}\sqrt{10} \approx 0.667 \cdot 3.162 \approx 2.108$. Entonces $3\sigma_{\text{eq}} \approx 6.325$ y, para cubrirlo, $r_{\text{eq}} = \lceil 6.325 \rceil = 7$, lo que da un tamaño $2\cdot 7 + 1 = 15$, es decir $15\times 15$.
    > <br><br>
    > **Por qué no lo son las demás.** a) $13\times 13$ corresponde a radio 6, que no alcanza a cubrir $3\sigma_{\text{eq}} \approx 6.325$; c) $17\times 17$ corresponde a radio 8, mayor que el mínimo necesario según la convención; d) $41\times 41$ es el soporte total resultante de encadenar 10 kernels de radio 2 ($2\cdot 20 + 1$), pero ignora que las varianzas, y no los radios, son las que se suman.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P20).

8. Tenemos una imagen tricanal (RGB) y queremos escalarla al intervalo $[0, 1]$ conservando los colores, es decir, conservando la relación entre los valores de cada canal (rojo, verde, azul). ¿Cómo deberíamos operar?

    - ( ) a) Deberíamos escalar de modo independiente cada canal, restando la media de cada canal y dividiendo por su desviación típica.
    - ( ) b) Deberíamos escalar de modo independiente cada canal, restando el mínimo de cada canal y dividiendo por la diferencia entre el máximo y el mínimo de cada canal.
    - (x) c) Deberíamos escalar los 3 canales conjuntamente asumiendo que el máximo es 255 y el mínimo 0.
    - ( ) d) Deberíamos pasar la imagen a escala de grises, escalarla allí y luego volver a RGB.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** El color de un píxel RGB lo determinan las proporciones relativas $R:G:B$ entre sus tres canales. Cualquier transformación que aplique a los tres canales el mismo factor de escala (y el mismo desplazamiento nulo) conserva esas proporciones y, por tanto, el tono; en cambio, normalizar cada canal con estadísticas propias altera la relación entre ellos.
    > <br><br>
    > **Por qué es correcta la opción c.** En una imagen de 8 bits el rango teórico es $[0, 255]$ en los tres canales; dividir todos ellos por el mismo valor $255$ lleva cada canal a $[0, 1]$ y mantiene inalterados los cocientes entre canales (por ejemplo, $(200, 100, 50)$ pasa a $(0.784, 0.392, 0.196)$ con la misma relación $4:2:1$), de modo que los colores se conservan.
    > <br><br>
    > **Por qué no lo son las demás.** a) Estandarizar cada canal con su propia media y desviación típica desplaza y escala los canales de forma distinta, alterando las proporciones cromáticas (y además no garantiza el intervalo $[0,1]$); b) la normalización min-max independiente usa un mínimo y un máximo distintos por canal, lo que cambia el equilibrio entre R, G y B y produce una dominante de color; d) pasar a escala de grises descarta la información cromática de forma irreversible, por lo que no se pueden recuperar los colores al volver a RGB.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P3).

9. ¿Cuál de las siguientes afirmaciones sobre el dominio de Fourier es correcta?

    - ( ) a) Convolución en el dominio del espacio es equivalente a multiplicación en el dominio de la frecuencia.
    - ( ) b) Asumiendo que una imagen de Fourier centrada muestra la magnitud de las frecuencias entre $-k$ y $k$, las frecuencias más bajas se representan en torno al centro de la imagen.
    - ( ) c) La transformada de Fourier de una Gaussiana es otra Gaussiana con una anchura inversamente proporcional al $\sigma$ empleado en el espacio.
    - (x) d) Todas las anteriores son correctas.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** La transformada de Fourier expresa una imagen como suma de sinusoides de distintas frecuencias. Tres resultados básicos son el teorema de la convolución ($\mathcal{F}\{f * h\} = F \cdot H$), la representación centrada del espectro (con `fftshift`, la frecuencia nula en el centro) y la dualidad de la Gaussiana, cuya transformada es otra Gaussiana con anchura inversamente proporcional: $\sigma_f \propto 1/\sigma_x$.
    > <br><br>
    > **Por qué es correcta la opción d.** La afirmación a es el teorema de la convolución; la b es correcta porque en el espectro centrado, con frecuencias entre $-k$ y $k$, la frecuencia $(0,0)$ ocupa el centro y las bajas frecuencias lo rodean; y la c es correcta porque una Gaussiana ancha en el espacio (mayor $\sigma$) produce una Gaussiana estrecha en frecuencia, lo que explica que un suavizado más fuerte deje pasar menos frecuencias. Al ser ciertas las tres, la respuesta es d.
    > <br><br>
    > **Por qué no lo son las demás.** a) Es cierta, pero elegirla sola deja fuera las otras dos afirmaciones, también correctas; b) igualmente cierta, pero incompleta como respuesta; c) cierta también, pero incompleta frente a la opción que recoge las tres.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P4).

10. El rango de una matriz es el número máximo de filas (o columnas) linealmente independientes. ¿Cuál es el rango que debe tener un kernel 3x3 para ser directamente separable en dos kernels 1D?

    - ( ) a) 0.
    - (x) b) 1.
    - ( ) c) 2.
    - ( ) d) 3.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Un kernel 2D es separable en dos kernels 1D si puede expresarse como producto exterior $K = u v^\top$. Toda matriz de esa forma tiene todas sus filas proporcionales a $v^\top$, es decir, rango 1; recíprocamente, por la descomposición en valores singulares, una matriz de rango 1 tiene un único valor singular no nulo y se escribe como $K = \sigma_1 u_1 v_1^\top$.
    > <br><br>
    > **Por qué es correcta la opción b.** Un kernel $3\times 3$ es directamente separable si y solo si su rango es 1: en ese caso existe un vector columna y un vector fila cuyo producto exterior reproduce el kernel exactamente, lo que permite aplicar la convolución como dos pasadas 1D (por ejemplo, la Gaussiana $[1,2,1]^\top[1,2,1]/16$).
    > <br><br>
    > **Por qué no lo son las demás.** a) Rango 0 solo lo tiene la matriz nula, que no es un filtro útil; c) con rango 2 el kernel solo se puede escribir como suma de dos productos exteriores, no como uno solo (es el caso de la Laplaciana); d) con rango 3 (rango completo) harían falta tres productos exteriores, así que tampoco es separable directamente.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P5).

11. ¿Cuál de las siguientes afirmaciones sobre el procesado de imagen es cierta?

    - ( ) a) Las derivadas en $X$ detectan bordes horizontales, y las derivadas en $Y$ detectan bordes verticales.
    - ( ) b) La magnitud del gradiente puede tener valores negativos, dado que el gradiente puede referirse a pendientes positivas o negativas.
    - ( ) c) El gradiente en una imagen es máximo en las regiones planas y mínimo en las zonas con bordes.
    - (x) d) Ninguna de las anteriores es correcta.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** El gradiente de una imagen $\nabla I = (I_x, I_y)$ mide la variación de intensidad: $I_x$ responde a cambios a lo largo del eje horizontal e $I_y$ a cambios a lo largo del vertical. Su magnitud $\|\nabla I\| = \sqrt{I_x^2 + I_y^2}$ indica la intensidad del cambio y es grande en los bordes y casi nula en las regiones homogéneas.
    > <br><br>
    > **Por qué es correcta la opción d.** Las tres afirmaciones restantes son falsas, como se justifica a continuación, por lo que la única opción correcta es que ninguna lo es.
    > <br><br>
    > **Por qué no lo son las demás.** a) Está invertida: la derivada en $X$ detecta cambios de intensidad en horizontal, que corresponden a bordes verticales, y la derivada en $Y$ detecta bordes horizontales; b) aunque $I_x$ e $I_y$ pueden ser negativas, la magnitud es una raíz cuadrada de una suma de cuadrados y siempre es no negativa (el signo queda recogido en la orientación); c) es la situación contraria: en las regiones planas la intensidad apenas cambia y el gradiente es mínimo, mientras que en los bordes es máximo.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P8).

12. La siguiente figura representa el perfil de un kernel 1D evaluado entre $-7$ y $+7$ con valor máximo $1.0$ en el centro. ¿Qué tipo de filtro representa? <br>![Perfil de kernel 1D](media/perfil_kernel_24_25_p14.png)

    - ( ) a) Un kernel de suavizado Gaussiano.
    - ( ) b) Un kernel de primeras derivadas.
    - ( ) c) Un kernel de segundas derivadas.
    - (x) d) Ninguno de los anteriores.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** Un kernel de suavizado Gaussiano tiene forma de campana con todos sus pesos positivos y está normalizado para que sumen 1, de modo que conserva el brillo medio de la imagen. Los kernels de derivadas, en cambio, suman 0: el de primera derivada es antisimétrico (lóbulo positivo y negativo) y el de segunda derivada es simétrico con un centro de un signo y lóbulos laterales del signo contrario.
    > <br><br>
    > **Por qué es correcta la opción d.** El perfil tiene forma de campana, pero su valor central es $1.0$ y el resto de los valores son también positivos (aproximadamente $0.92, 0.73, 0.49, 0.28, 0.14, 0.06, 0.02$ a cada lado), de modo que la suma ronda $1 + 2\cdot(0.92+0.73+0.49+0.28+0.14+0.06+0.02) \approx 1 + 2\cdot 2.64 \approx 6.3$, muy lejos de 1. Al no estar normalizado no es un kernel de suavizado Gaussiano (amplificaría el brillo unas seis veces), y al no tener valores negativos ni suma nula tampoco es un kernel de derivadas.
    > <br><br>
    > **Por qué no lo son las demás.** a) Un kernel de suavizado Gaussiano debe sumar 1, y este suma aproximadamente 6.3; b) un kernel de primera derivada es antisimétrico, con valores positivos a un lado y negativos al otro, mientras que este es simétrico y positivo; c) un kernel de segunda derivada presenta lóbulos de signo opuesto al del centro y suma 0, mientras que aquí todos los valores son positivos.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P14).

13. ¿Cuál de las siguientes afirmaciones sobre los algoritmos de Canny y Otsu es correcta?

    - ( ) a) El detector de bordes de Canny se comporta como un filtro lineal dado que emplea filtrado Gaussiano para suavizar la imagen y, a continuación, emplea filtrado lineal para calcular el gradiente.
    - ( ) b) El umbral óptimo en el algoritmo de Otsu se obtiene minimizando la varianza inter-clase o maximizando la varianza intra-clase.
    - ( ) c) En el algoritmo de Canny obtendremos bordes más discontinuos y fragmentados si reducimos el umbral bajo.
    - (x) d) Las tres respuestas anteriores son erróneas.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** El detector de Canny combina etapas lineales (suavizado Gaussiano y cálculo del gradiente) con etapas no lineales (supresión de no máximos, umbralización e histéresis). El método de Otsu elige automáticamente el umbral que mejor separa dos clases del histograma, maximizando la varianza entre clases $\sigma_B^2$, lo que equivale a minimizar la varianza dentro de cada clase $\sigma_W^2$, puesto que su suma es la varianza total, constante.
    > <br><br>
    > **Por qué es correcta la opción d.** Las tres afirmaciones anteriores son falsas por los motivos que se detallan a continuación, de modo que la opción que las declara erróneas es la correcta.
    > <br><br>
    > **Por qué no lo son las demás.** a) Canny no es un filtro lineal, porque incorpora supresión de no máximos, umbralización e histéresis, operaciones no lineales; b) está invertida: Otsu maximiza la varianza inter-clase o, equivalentemente, minimiza la varianza intra-clase; c) reducir el umbral bajo permite que más píxeles débiles se conecten a bordes fuertes durante la histéresis, por lo que los bordes resultan más continuos, no más fragmentados.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P18).

14. ¿Cuál de las siguientes afirmaciones sobre los algoritmos de Canny y Otsu es correcta?

    - (x) a) El detector de bordes de Canny no se comporta como un filtro lineal dado que incorpora operaciones no lineales como thresholding, hysteresis y non-maxima suppression.
    - ( ) b) El umbral óptimo en el algoritmo de Otsu se obtiene minimizando la varianza inter-clase o maximizando la varianza intra-clase.
    - ( ) c) En el algoritmo de Canny obtendremos bordes más discontinuos/fragmentados si reducimos el umbral bajo.
    - ( ) d) Las tres respuestas anteriores son correctas.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** El detector de Canny encadena cuatro etapas: suavizado gaussiano, cálculo del gradiente (magnitud y orientación), supresión de no máximos para adelgazar los bordes a un píxel y umbralización con histéresis, que acepta los píxeles por encima del umbral alto y los que, estando entre ambos umbrales, se conectan con un borde fuerte. El método de Otsu elige el umbral global que maximiza la varianza entre clases, $\sigma_B^2(t) = \omega_0(t)\,\omega_1(t)\,[\mu_0(t) - \mu_1(t)]^2$, lo que equivale a minimizar la varianza dentro de cada clase.
    > <br><br>
    > **Por qué es correcta la opción a.** Aunque las dos primeras etapas de Canny son convoluciones (lineales), la supresión de no máximos, la umbralización y la histéresis son operaciones no lineales: no se cumple que la salida ante $\alpha I_1 + \beta I_2$ sea $\alpha\,\mathrm{Canny}(I_1) + \beta\,\mathrm{Canny}(I_2)$. Por tanto, el algoritmo completo no se comporta como un filtro lineal.
    > <br><br>
    > **Por qué no lo son las demás.** b) Invierte el criterio de Otsu: el umbral óptimo maximiza la varianza inter-clase (o minimiza la intra-clase); c) reducir el umbral bajo hace que más píxeles débiles se conecten a los bordes fuertes, de modo que los bordes resultan más continuos, no más fragmentados; d) como b) y c) son falsas, no pueden ser correctas las tres.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P16).

15. ¿Cuál diría que es el principal efecto que proporciona el siguiente filtro 2D aplicado en remuestreo o reconstrucción sobre una rejilla discreta? $K = \begin{bmatrix} 1/4 & 1/2 & 1/4 \\ 1/2 & 1 & 1/2 \\ 1/4 & 1/2 & 1/4 \end{bmatrix}$

    - ( ) a) Suavizado Gaussiano.
    - ( ) b) Detección de bordes.
    - (x) c) Interpolación bilineal.
    - ( ) d) Ninguna de las anteriores.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** Para aumentar la resolución de una imagen se puede insertar ceros entre las muestras originales y convolucionar con un kernel de interpolación. El kernel triangular 1D $[1/2, 1, 1/2]$ realiza interpolación lineal: conserva las muestras originales (peso 1) y asigna a cada posición intermedia la media de sus dos vecinas; su producto exterior consigo mismo da el kernel de interpolación bilineal en 2D.
    > <br><br>
    > **Por qué es correcta la opción c.** El kernel dado es separable: $K = [1/2, 1, 1/2]^\top [1/2, 1, 1/2]$, el triángulo de interpolación lineal en ambas direcciones. Aplicado a una rejilla con ceros intercalados, en una muestra original solo el centro (peso 1) coincide con un valor no nulo y la mantiene; en una posición intermedia entre dos muestras toma $\frac{1}{2}a + \frac{1}{2}b$; y en una posición central entre cuatro toma $\frac{1}{4}(a+b+c+d)$. Ese es exactamente el resultado de la interpolación bilineal. La suma de sus pesos es $1 + 4\cdot\frac{1}{2} + 4\cdot\frac{1}{4} = 4$, que compensa los tres de cada cuatro ceros insertados al duplicar la resolución.
    > <br><br>
    > **Por qué no lo son las demás.** a) Un kernel de suavizado Gaussiano normalizado suma 1, mientras que este suma 4 y su forma es triangular (lineal a trozos), no Gaussiana; b) un kernel de detección de bordes contiene pesos de signo opuesto y suma 0, y este solo tiene pesos positivos; d) es falsa porque el kernel corresponde exactamente a la interpolación bilineal.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P1).

16. ¿Qué propiedad relativa a la convolución es la que, principalmente, permite la creación y composición de filtros más complejos a partir de filtros más sencillos?

    - (x) a) Asociativa.
    - ( ) b) Conmutativa.
    - ( ) c) Distributiva.
    - ( ) d) Teorema de la Convolución.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** La convolución cumple las propiedades conmutativa ($f * h = h * f$), asociativa ($(f * h_1) * h_2 = f * (h_1 * h_2)$) y distributiva respecto a la suma ($f * (h_1 + h_2) = f * h_1 + f * h_2$); el teorema de la convolución relaciona además la convolución espacial con el producto en el dominio de la frecuencia.
    > <br><br>
    > **Por qué es correcta la opción a.** La asociatividad permite agrupar varios filtrados encadenados en uno solo: aplicar $H_1$ y después $H_2$ equivale a aplicar el filtro compuesto $H = H_1 * H_2$. Así se construyen filtros complejos a partir de otros sencillos, como la derivada de la Gaussiana (suavizado seguido de derivación) o un kernel 2D a partir de dos kernels 1D.
    > <br><br>
    > **Por qué no lo son las demás.** b) La conmutatividad solo permite cambiar el orden en que se aplican los filtros, pero no justifica fusionarlos en uno; c) la distributiva permite combinar filtros aplicados en paralelo cuyos resultados se suman, no componer filtros en cascada, que es la forma principal de construir filtros complejos; d) el teorema de la convolución sirve para calcular la convolución eficientemente como producto en frecuencia, no para componer filtros en el dominio espacial.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P3).

17. ¿Qué tipo de filtro representa la matriz $K = \begin{bmatrix} 0 & -1 & 0 \\ -1 & 5 & -1 \\ 0 & -1 & 0 \end{bmatrix}$?

    - ( ) a) Suavizado Gaussiano.
    - ( ) b) Laplaciana de la Gaussiana.
    - (x) c) Sharpening (realce de detalles).
    - ( ) d) Ninguna de las anteriores.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** El realce de detalles (sharpening) refuerza las altas frecuencias sumando a la imagen una versión amplificada de sus detalles. Con la Laplaciana discreta de 4 vecinos $\nabla^2 = [0,1,0;1,-4,1;0,1,0]$, el realce se expresa como $I_{\text{realzada}} = I - \nabla^2 I$, es decir, el kernel identidad menos la Laplaciana.
    > <br><br>
    > **Por qué es correcta la opción c.** Restando la Laplaciana al impulso unitario: $[0,0,0;0,1,0;0,0,0] - [0,1,0;1,-4,1;0,1,0] = [0,-1,0;-1,5,-1;0,-1,0]$, que es exactamente $K$. Sus pesos suman $5 - 4 = 1$, de modo que las zonas uniformes conservan su valor, mientras que en los bordes el centro pesa más que sus vecinos y se acentúan los cambios de intensidad.
    > <br><br>
    > **Por qué no lo son las demás.** a) Un suavizado Gaussiano tiene todos los pesos positivos y decrecientes desde el centro, mientras que $K$ tiene pesos negativos; b) un kernel de Laplaciana de la Gaussiana suma 0 (responde nulo en zonas uniformes), mientras que $K$ suma 1 y conserva la imagen; d) es falsa porque $K$ es el kernel clásico de sharpening.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P5).

18. A continuación se muestra lo que podría ser el pseudocódigo de una convolución separable. $I$ es la imagen a filtrar (con dimensiones $width \times height$), `*` la multiplicación, $w$ es la longitud (impar) del kernel, $\tilde{w} = \frac{w-1}{2}$, y $g_h$ y $g_v$ serían los filtros 1D horizontal y vertical, respectivamente. Asumiendo que $I$ ya contiene el padding necesario, es decir, que la convolución se realiza en modo *valid*, y que tanto `tmp` como `out` se han inicializado de modo adecuado, ¿es dicho pseudocódigo correcto?

    ```text
    ConvolveSeparable(I, gh, gv)
        for y ← 0 to height − 1 do
            for x ← w̃ to width − 1 − w̃ do
                val ← 0
                for i ← 0 to w − 1 do
                    val ← val + gh[i] * I(x + w̃ − i, y)
                tmp(x, y) ← val

        for y ← w̃ to height − 1 − w̃ do
            for x ← 0 to width − 1 do
                val ← 0
                for i ← 0 to w − 1 do
                    val ← val + gv[i] * tmp(x, y + w̃ − i)
                out(x, y) ← val
        return out
    ```

    - (x) a) El pseudocódigo es correcto y realiza, adecuadamente, la convolución separable.
    - ( ) b) El pseudocódigo es incorrecto porque, cuando pasamos el segundo filtro, no hemos guardado los resultados del primero.
    - ( ) c) El pseudocódigo es incorrecto porque no desplazamos adecuadamente los filtros por columnas y por filas.
    - ( ) d) El pseudocódigo es incorrecto, pero por motivos distintos a los listados más arriba.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** Un filtro 2D separable ($K = g_v\, g_h^\top$, de rango 1) puede aplicarse en dos pasadas 1D: primero se filtran todas las filas con $g_h$ y el resultado se guarda en un búfer intermedio, y después se filtran las columnas de ese búfer con $g_v$. El coste por píxel pasa de $w^2$ a $2w$ multiplicaciones. En modo *valid*, el filtro solo se aplica donde cabe entero, por lo que los índices se desplazan en $\tilde{w} = (w-1)/2$.
    > <br><br>
    > **Por qué es correcta la opción a.** El primer bucle calcula, para cada fila, `tmp(x, y)` como $\sum_i g_h[i]\, I(x + \tilde{w} - i, y)$: el índice de la imagen decrece cuando crece el del filtro, es decir, el kernel se recorre invertido, que es exactamente la definición de convolución, y $x$ solo recorre las posiciones en las que el filtro cabe entero. El resultado se almacena en `tmp`, y el segundo bucle aplica la misma operación por columnas sobre `tmp` con $g_v$, recorriendo en $y$ solo las posiciones válidas. Que el segundo bucle recorra todas las columnas no invalida el resultado, porque el enunciado indica que `tmp` está inicializado de modo adecuado. La composición de ambas pasadas reproduce la convolución 2D con $K = g_v g_h^\top$; la solución oficial es la a).
    > <br><br>
    > **Por qué no lo son las demás.** b) Los resultados de la primera pasada sí se guardan, en `tmp`, que es precisamente la entrada del segundo bucle; c) los desplazamientos $x + \tilde{w} - i$ e $y + \tilde{w} - i$ centran e invierten correctamente cada filtro 1D sobre la imagen con padding; d) no existe otro defecto: el algoritmo es correcto.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P6).

19. Imaginemos una pirámide Gaussiana en cuya base no se encuentra la imagen original (es decir, el nivel 0 no incluye la imagen original sino una versión suavizada o submuestreada). ¿Es posible reconstruir exactamente dicha imagen original a partir exclusivamente de la pirámide Gaussiana?

    - ( ) a) Sí, podemos ir haciendo upsampling de cada uno de los niveles hasta recuperar la imagen original.
    - (x) b) No, no es posible.
    - ( ) c) Sí, pero depende del $\sigma$ empleado para suavizar.
    - ( ) d) Sí, pero depende del tipo de interpolación utilizada al submuestrear.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Al construir una pirámide Gaussiana se suaviza y se submuestrea en cada nivel, lo que elimina las altas frecuencias de forma irreversible. La pirámide Gaussiana no guarda esos detalles perdidos; solo la pirámide Laplaciana, que almacena los residuos $L_k = G_k - \text{Expand}(G_{k+1})$, junto con la imagen original en la base, permite una reconstrucción exacta.
    > <br><br>
    > **Por qué es correcta la opción b.** Si el nivel 0 ya no es la imagen original sino una versión suavizada o submuestreada, la información de alta frecuencia de la original no está presente en ningún nivel de la pirámide; ninguna operación sobre esos niveles puede recuperar algo que no se ha almacenado, de modo que la reconstrucción exacta es imposible.
    > <br><br>
    > **Por qué no lo son las demás.** a) Sobremuestrear los niveles solo interpola valores a partir de información de baja frecuencia y produce una imagen borrosa, sin recuperar los detalles eliminados; c) ningún valor de $\sigma$ evita la pérdida, ya que cualquier suavizado seguido de submuestreo descarta información; d) el tipo de interpolación tampoco puede reconstruir frecuencias que no se guardaron en la pirámide.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P12).

20. Consideremos la siguiente imagen de magnitud de Fourier centrada (con frecuencias bajas en el centro y ejes horizontal $u$ / vertical $v$) y los 6 patrones sinusoidales 2D numerados del 1 al 6. ¿Cuáles son los emparejamientos correctos? <br>![Espectro 2D de Fourier y patrones](media/fourier_23_24_p15.png)

    - ( ) a) A-2, B-6, C-5, D-3, E-1, F-4
    - (x) b) A-5, B-1, C-2, D-4, E-6, F-3
    - ( ) c) A-1, B-5, C-6, D-4, E-2, F-3
    - ( ) d) A-6, B-2, C-1, D-3, E-5, F-4

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Una sinusoide 2D aparece en el espectro de magnitud centrado como un par de picos simétricos respecto al origen. La dirección del pico desde el centro indica la dirección de variación de la intensidad, perpendicular a las franjas, y su distancia al centro indica la frecuencia: cerca del centro, franjas anchas; lejos, franjas finas. Así, las franjas horizontales (variación vertical) dan picos sobre el eje vertical y las verticales, sobre el eje horizontal.
    > <br><br>
    > **Por qué es correcta la opción b.** A está sobre el eje vertical y lejos del centro: franjas horizontales finas, patrón 5. B está sobre el eje horizontal a distancia media-alta: franjas verticales finas, patrón 1. C está sobre el eje vertical muy cerca del centro: franjas horizontales anchas, patrón 2. D está en el cuadrante superior derecho, en diagonal y lejos: franjas diagonales finas orientadas de arriba-izquierda a abajo-derecha, patrón 4. E está sobre el eje horizontal pegado al centro: franjas verticales muy anchas, patrón 6. F está en el cuadrante inferior derecho a distancia intermedia: franjas diagonales en la otra orientación y de frecuencia menor, patrón 3.
    > <br><br>
    > **Por qué no lo son las demás.** a) Empareja A con el patrón 2, de franjas horizontales anchas, cuando A está lejos del centro y corresponde a alta frecuencia; c) empareja A con el patrón 1, de franjas verticales, cuyo pico estaría sobre el eje horizontal y no sobre el vertical; d) empareja A con el patrón 6, de franjas verticales muy anchas, cuyo pico estaría sobre el eje horizontal junto al centro.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P15).

21. Si suavizamos una imagen tres veces consecutivas con un filtro Gaussiano de desviación típica $\sigma$, ¿cuál sería la desviación típica equivalente que permite obtener el mismo resultado suavizando una única vez?

    - (x) a) $\sigma\sqrt{3}$
    - ( ) b) $\sqrt{3\sigma}$
    - ( ) c) $3\sqrt{\sigma}$
    - ( ) d) Ninguna de las anteriores.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** La convolución de dos Gaussianas de desviaciones $\sigma_1$ y $\sigma_2$ es otra Gaussiana cuya varianza es la suma de las varianzas: $\sigma_{\text{eq}}^2 = \sigma_1^2 + \sigma_2^2$. Gracias a la asociatividad de la convolución, varios suavizados consecutivos equivalen a uno solo con esa desviación equivalente.
    > <br><br>
    > **Por qué es correcta la opción a.** Con tres suavizados de desviación $\sigma$: $\sigma_{\text{eq}}^2 = \sigma^2 + \sigma^2 + \sigma^2 = 3\sigma^2$, y tomando la raíz, $\sigma_{\text{eq}} = \sqrt{3\sigma^2} = \sigma\sqrt{3}$.
    > <br><br>
    > **Por qué no lo son las demás.** b) $\sqrt{3\sigma}$ sumaría desviaciones en lugar de varianzas y no tiene unidades de longitud (escala como $\sqrt{\sigma}$); c) $3\sqrt{\sigma}$ tampoco procede de sumar varianzas y tampoco es dimensionalmente coherente; d) es falsa porque la opción a da el valor exacto.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P17).

<!-- Tema 3 · Extracción de Características, Machine Learning, BoW, Harris y SIFT · Exámenes oficiales -->

22. ¿Cuál sería la dimensionalidad del espacio de parámetros (acumulador) si quisiésemos detectar un objeto arbitrario mediante la Generalized Hough Transform incorporando también rotación y escalado NO uniforme?

    - ( ) a) 3
    - ( ) b) 4
    - (x) c) 5
    - ( ) d) 6

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** La Generalized Hough Transform (GHT) detecta una forma arbitraria descrita por una R-table: cada píxel de borde vota por las posiciones posibles de un punto de referencia del objeto. En su versión básica el acumulador solo tiene dos dimensiones, $A(x_c, y_c)$, porque supone que el objeto aparece con la misma orientación y escala que el modelo; cada transformación adicional que se quiera admitir añade una dimensión por cada parámetro libre que introduce.
    > <br><br>
    > **Por qué es correcta la opción c.** Se necesitan 2 parámetros para el centro de referencia $(x_c, y_c)$, 1 para la rotación $\theta$ y, al ser el escalado no uniforme, 2 factores de escala independientes $s_x$ y $s_y$, uno por eje; el acumulador resultante es $A(x_c, y_c, s_x, s_y, \theta)$, es decir, $2 + 1 + 2 = 5$ dimensiones.
    > <br><br>
    > **Por qué no lo son las demás.** a) 3 dimensiones solo bastarían para traslación más un único parámetro adicional (rotación o escala uniforme), no para ambos; b) 4 dimensiones corresponden al caso de rotación con escalado uniforme ($s_x = s_y = s$), no al no uniforme que plantea el enunciado; d) 6 dimensiones corresponderían a una transformación afín completa (cuatro coeficientes lineales más traslación, que incluye la cizalla), un parámetro más de los pedidos.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P19) y Examen oficial 2025-26, Tipo A (P1).

23. Señale cuál de las siguientes afirmaciones sobre transformaciones geométricas 2D y homografías es correcta:

    - ( ) a) Para calcular una homografía basta detectar 4 keypoints en total entre las dos imágenes.
    - (x) b) Una transformación afín tiene la última fila igual a $[0, 0, 1]$ y la traslación $(t_x, t_y)^\top$ en las dos primeras filas de la tercera columna.
    - ( ) c) Una homografía relaciona siempre dos vistas de cualquier escena 3D aunque la cámara se traslade libremente por la escena.
    - ( ) d) Todas las anteriores son incorrectas.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Las transformaciones 2D se expresan en coordenadas homogéneas mediante matrices $3\times 3$. La afín tiene 6 grados de libertad, forma $\begin{bmatrix} a & b & t_x \\ c & d & t_y \\ 0 & 0 & 1 \end{bmatrix}$ y conserva el paralelismo; la homografía (proyectiva) tiene 8 grados de libertad, pues está definida salvo un factor de escala. Cada pareja de puntos en correspondencia aporta 2 ecuaciones, y una homografía solo relaciona dos vistas exactas cuando la escena es plana o la cámara gira sobre su centro óptico.
    > <br><br>
    > **Por qué es correcta la opción b.** En la matriz afín la tercera fila es fija, $[0, 0, 1]$, de modo que la coordenada homogénea no cambia y no hay efecto proyectivo; la traslación ocupa las dos primeras filas de la tercera columna, $(t_x, t_y)^\top$, y la submatriz $2\times 2$ superior izquierda recoge rotación, escala y cizalla.
    > <br><br>
    > **Por qué no lo son las demás.** a) Hacen falta 4 parejas de puntos en correspondencia (8 detecciones en total, 4 en cada imagen) para obtener las 8 ecuaciones que fijan los 8 grados de libertad, no 4 keypoints en total; c) si la cámara se traslada ante una escena 3D con profundidades distintas aparece paralaje, que una única homografía no puede modelar; d) es falsa porque la opción b es correcta.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P2).

24. Partiendo en SIFT de una imagen con $\sigma_{\text{ini}} = 0.8$, duplicamos su resolución (upsampling $\times 2$), aplicamos después un suavizado gaussiano con $\sigma = 1.0$, a continuación otro con $\sigma = 1.5$, y finalmente reducimos filas y columnas a la mitad (downsampling $/2$). ¿Cuál es el $\sigma_{\text{equiv}}$ final en unidades de la escala espacial original?

    - (x) a) $\approx 1.21$
    - ( ) b) $\approx 3.69$
    - ( ) c) $\approx 1.97$
    - ( ) d) Ninguna de las anteriores.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** Al aplicar suavizados gaussianos sucesivos las varianzas se suman: $\sigma_{\text{total}} = \sqrt{\sigma_1^2 + \sigma_2^2 + \dots}$. Además, $\sigma$ se mide en píxeles, por lo que un cambio de resolución es un cambio de unidades: al duplicar la resolución el mismo desenfoque ocupa el doble de píxeles ($\sigma \times 2$) y al reducirla a la mitad ocupa la mitad ($\sigma / 2$). Para sumar varianzas todas deben estar expresadas en la misma resolución.
    > <br><br>
    > **Por qué es correcta la opción a.** Tras el upsampling $\times 2$, el $\sigma$ inicial pasa a $0.8 \cdot 2 = 1.6$ en píxeles de la imagen ampliada. En esa resolución se aplican los dos suavizados: $\sqrt{1.6^2 + 1.0^2 + 1.5^2} = \sqrt{2.56 + 1.00 + 2.25} = \sqrt{5.81} \approx 2.4104$. El downsampling $/2$ devuelve la imagen a las unidades originales: $2.4104 / 2 \approx 1.2052 \approx 1.21$.
    > <br><br>
    > **Por qué no lo son las demás.** b) $3.69 = \sqrt{0.8^2 + 2^2 + 3^2} = \sqrt{13.64}$ resulta de duplicar los suavizados en lugar del $\sigma$ inicial y no deshacer el cambio de unidades final; c) $1.97 = \sqrt{0.8^2 + 1^2 + 1.5^2} = \sqrt{3.89}$ ignora que los suavizados se aplican sobre la imagen ampliada y suma varianzas expresadas en unidades distintas; d) es falsa porque el valor correcto, $\approx 1.21$, figura en la opción a.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P4).

25. ¿Cuántos de los siguientes métodos NO emplean una representación basada en histogramas: Local Binary Patterns (LBP), Bag of Words (BoW), Histogram of Oriented Gradients (HOG), Haralick Texture Features, Harris Corner Detector y Scale-Invariant Feature Transform (SIFT)?

    - ( ) a) 0
    - ( ) b) 1
    - (x) c) 2
    - ( ) d) 3

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** Muchos descriptores clásicos resumen la información local mediante histogramas: LBP acumula los códigos binarios de vecindad, HOG y el descriptor SIFT acumulan orientaciones del gradiente ponderadas por su magnitud, y Bag of Words cuenta cuántas veces aparece cada palabra visual. Otros métodos no construyen histogramas: las características de Haralick son estadísticos escalares calculados sobre la matriz de coocurrencia de niveles de gris (GLCM), y Harris es un detector que evalúa la matriz de segundos momentos.
    > <br><br>
    > **Por qué es correcta la opción c.** Recorriendo la lista: LBP (histograma de códigos), BoW (histograma de palabras visuales), HOG (histogramas de orientación por celda) y SIFT (histogramas de orientación en una rejilla $4\times 4$ de 8 bins, 128 valores) sí usan histogramas. Haralick calcula contraste, energía, homogeneidad o correlación sobre la GLCM, y Harris calcula la respuesta $R = \det(M) - k\,\mathrm{tr}(M)^2$; ninguno forma histogramas, luego son 2 métodos.
    > <br><br>
    > **Por qué no lo son las demás.** a) 0 supondría que también Haralick y Harris usan histogramas, cuando producen estadísticos escalares y una respuesta de esquina respectivamente; b) 1 omite uno de los dos métodos que no los usan (por ejemplo, confundir la GLCM, que es una tabla de coocurrencias, con un histograma de los que forman el descriptor); d) 3 obligaría a excluir también un método que sí usa histogramas, como SIFT, cuyo detector es DoG pero cuyo descriptor es un conjunto de histogramas de orientación.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P13).

26. En el contexto de template matching, ¿cuál de las siguientes afirmaciones es correcta?

    - ( ) a) Restar al template su valor medio (zero-mean template) proporciona invarianza frente a desplazamientos aditivos de intensidad ($F = H + \beta$).
    - ( ) b) La Normalized Cross-Correlation (NCC) es invariante a transformaciones afines en la intensidad ($F = \alpha H + \beta$), salvo por el signo de $\alpha$.
    - ( ) c) La suma de diferencias al cuadrado (SSD) puede implementarse con filtros lineales.
    - (x) d) Todas las anteriores son correctas.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** El template matching busca en una imagen la posición donde un parche $F$ se parece más a una plantilla $H$. Las medidas habituales son la correlación cruzada, la correlación con plantilla de media cero, la suma de diferencias al cuadrado $\text{SSD} = \sum (H - F)^2$ y la correlación cruzada normalizada $\text{NCC} = \frac{\sum (H - \bar{H})(F - \bar{F})}{\|H - \bar{H}\|\,\|F - \bar{F}\|}$, que se diferencian en su invarianza frente a cambios de intensidad.
    > <br><br>
    > **Por qué es correcta la opción d.** Las tres afirmaciones son ciertas. En a), como $\sum (H - \bar{H}) = 0$, se cumple $\sum (H - \bar{H})(F + \beta) = \sum (H - \bar{H})F + \beta \cdot 0$, de modo que un desplazamiento aditivo $\beta$ no altera la respuesta. En b), centrar ambos parches elimina $\beta$ y dividir por las normas elimina $|\alpha|$, de modo que $\text{NCC}(\alpha H + \beta, H) = \text{sign}(\alpha)$. En c), $\sum (H - F)^2 = \sum H^2 - 2\sum HF + \sum F^2$, donde el primer término es constante y los otros dos son correlaciones lineales (de $H$ con la imagen y de un kernel de unos con la imagen al cuadrado).
    > <br><br>
    > **Por qué no lo son las demás.** a) Es verdadera, pero elegirla sola deja fuera las otras dos afirmaciones también ciertas; b) es verdadera, pero no es la única; c) es verdadera, pero tampoco es la única, por lo que la respuesta completa es d.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P15).

27. ¿Cuál de las siguientes afirmaciones sobre Bag of Words (BoW) y el esquema TF-IDF es correcta?

    - ( ) a) La ponderación $\text{TF-IDF}(w,I) = \frac{n_{wI}}{n_I}\log\left(\frac{N}{n_w}\right)$ asigna mayor peso a palabras frecuentes en una imagen pero raras en el corpus (cota superior $\log N$).
    - ( ) b) La extracción inicial de características puede hacerse tanto sobre puntos de interés dispersos como mediante muestreo denso en cuadrícula uniforme.
    - ( ) c) Tras extraer descriptores locales se construye el vocabulario visual (normalmente mediante clustering k-medias).
    - (x) d) Todas las anteriores son correctas.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** Bag of Words representa una imagen como un histograma de palabras visuales: se extraen descriptores locales, se agrupan (normalmente con k-medias) para formar un vocabulario y cada descriptor se asigna a su palabra más cercana. La ponderación TF-IDF, $\text{TF-IDF}(w, I) = \frac{n_{wI}}{n_I}\log\frac{N}{n_w}$, multiplica la frecuencia de la palabra en la imagen por un factor que penaliza las palabras presentes en muchas imágenes del corpus.
    > <br><br>
    > **Por qué es correcta la opción d.** Las tres afirmaciones son ciertas. En a), $n_{wI}/n_I \in [0, 1]$ y $\log(N/n_w)$ vale $0$ si la palabra aparece en todas las imágenes ($n_w = N$) y alcanza su máximo $\log N$ si aparece en una sola ($n_w = 1$), luego el peso es alto para palabras frecuentes en la imagen pero raras en el corpus. En b), los descriptores pueden extraerse en puntos de interés (muestreo disperso) o en una rejilla regular (muestreo denso). En c), el vocabulario visual se construye tras la extracción, típicamente con k-medias, cuyos centroides son las palabras.
    > <br><br>
    > **Por qué no lo son las demás.** a) Es verdadera, pero elegirla sola ignora que b y c también lo son; b) es verdadera, pero no es la única; c) es verdadera, pero tampoco es la única, por lo que la respuesta completa es d.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P17).

28. Imaginemos que, en el contexto de SIFT, partimos de una imagen con $\sigma_{\text{ini}} = 0.3$ y queremos llevarla a $\sigma_{\text{fin}} = 1.0$. ¿Con qué $\sigma_{\text{incr}}$ tenemos que suavizar la imagen inicial?

    - (x) a) $\sigma_{\text{incr}} = \sqrt{1.0^2 - 0.3^2} \approx 0.954$
    - ( ) b) $\sigma_{\text{incr}} = 1.0 - 0.3 = 0.700$
    - ( ) c) $\sigma_{\text{incr}} = \sqrt{1.0^2 + 0.3^2} \approx 1.044$
    - ( ) d) $\sigma_{\text{incr}} = 1.0 / 0.3 \approx 3.333$

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** La convolución de dos gaussianas es otra gaussiana cuya varianza es la suma de las varianzas: $\sigma_{\text{fin}}^2 = \sigma_{\text{ini}}^2 + \sigma_{\text{incr}}^2$. En SIFT esta propiedad se usa para construir el espacio de escalas de forma incremental: para llevar una imagen ya suavizada hasta un nivel de suavizado mayor solo se aplica la parte que falta.
    > <br><br>
    > **Por qué es correcta la opción a.** Despejando, $\sigma_{\text{incr}} = \sqrt{\sigma_{\text{fin}}^2 - \sigma_{\text{ini}}^2} = \sqrt{1.0^2 - 0.3^2} = \sqrt{1.00 - 0.09} = \sqrt{0.91} \approx 0.954$.
    > <br><br>
    > **Por qué no lo son las demás.** b) Resta las desviaciones típicas de forma lineal, cuando lo que se suma y resta son varianzas; c) suma las varianzas en lugar de restarlas, lo que daría el $\sigma$ final de aplicar $1.0$ sobre $0.3$, no el incremento necesario; d) es un cociente de escalas, útil para relacionar niveles en una progresión geométrica, pero no el $\sigma$ del filtro que debe aplicarse.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P1).

29. ¿Cuál de las siguientes afirmaciones relativas a SIFT y Harris es correcta?

    - ( ) a) Harris usa segundas derivadas en la second moment matrix (SMM) para detectar esquinas, mientras que SIFT usa diferencia de Gaussianas (DoG) para detectar regiones.
    - ( ) b) SIFT emplea una aproximación multiescala en un espacio de escalas Gaussiano, y propone un descriptor basado en gradientes invariante a cambios de perspectiva.
    - ( ) c) Harris asocia esquinas con regiones en donde los gradientes tanto en X como en Y son muy elevados.
    - (x) d) Todas las anteriores son erróneas.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** Harris detecta esquinas a partir de la matriz de segundos momentos $M = \sum w(x,y)\begin{bmatrix} I_x^2 & I_xI_y \\ I_xI_y & I_y^2 \end{bmatrix}$, construida con primeras derivadas; un punto es esquina cuando los dos autovalores de $M$ son grandes, es decir, cuando la intensidad varía en todas las direcciones. SIFT detecta extremos en un espacio de escalas de diferencias de gaussianas (DoG) y describe cada punto con histogramas de orientación del gradiente, lo que lo hace aproximadamente invariante a traslación, rotación y escala, y solo robusto a cambios de iluminación y de perspectiva moderados.
    > <br><br>
    > **Por qué es correcta la opción d.** Las tres afirmaciones contienen un error. La opción a atribuye a Harris segundas derivadas, cuando la matriz usa $I_x$ e $I_y$; la opción b califica el descriptor SIFT de invariante a perspectiva, cuando solo es robusto a cambios moderados de punto de vista; la opción c reduce la esquina a gradientes altos en X e Y, condición que también cumple un borde diagonal. Al ser todas erróneas, la correcta es d.
    > <br><br>
    > **Por qué no lo son las demás.** a) Harris usa primeras derivadas ($I_x^2$, $I_y^2$, $I_xI_y$), no segundas; b) el descriptor SIFT no es invariante a transformaciones de perspectiva completas, solo robusto ante cambios moderados; c) en un borde diagonal $I_x$ e $I_y$ son ambos grandes pero $M$ tiene un único autovalor grande, por lo que Harris exige dos autovalores grandes y no solo gradientes altos.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P2).

30. ¿Cuál de las siguientes afirmaciones sobre homografías es correcta?

    - ( ) a) Una homografía es una matriz $3\times 3$ con 9 grados de libertad.
    - (x) b) Una homografía es una matriz cuyo determinante es distinto de cero.
    - ( ) c) Una homografía preserva el paralelismo y las proporciones de la imagen original.
    - ( ) d) Todas las anteriores son erróneas.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Una homografía es una transformación proyectiva del plano representada por una matriz $H \in \mathbb{R}^{3\times 3}$ en coordenadas homogéneas. Como $H$ y $\lambda H$ (con $\lambda \neq 0$) producen la misma transformación, tiene $9 - 1 = 8$ grados de libertad, y debe ser invertible para que la transformación pueda deshacerse. Las transformaciones proyectivas conservan la colinealidad, pero no el paralelismo ni las razones de longitudes.
    > <br><br>
    > **Por qué es correcta la opción b.** Una homografía es una biyección del plano proyectivo, de modo que $H$ ha de ser no singular, $\det(H) \neq 0$; si el determinante fuera nulo, la transformación colapsaría el plano sobre una recta o un punto y no sería invertible.
    > <br><br>
    > **Por qué no lo son las demás.** a) La matriz tiene 9 coeficientes, pero al estar definida salvo escala posee 8 grados de libertad, no 9; c) conservar el paralelismo es propio de la transformación afín, mientras que la homografía puede hacer que rectas paralelas converjan en un punto de fuga; d) es falsa porque la opción b es correcta.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P6).

31. Teniendo en cuenta la Laplaciana de la Gaussiana sin normalizar $\nabla^2 g(x,y) = \frac{1}{\pi\sigma^4}\left(1 - \frac{x^2+y^2}{2\sigma^2}\right)e^{-\frac{x^2+y^2}{2\sigma^2}}$ y un círculo binario de radio $r$ centrado en el origen ($x^2+y^2=r^2$), ¿a qué escala $\sigma$ alcanza máxima respuesta la LoG normalizada por escala?

    - (x) a) $\sigma = r / \sqrt{2}$
    - ( ) b) $\sigma = r \cdot \sqrt{2}$
    - ( ) c) $\sigma = \sqrt{2} / r$
    - ( ) d) $\sigma = 2r$

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** La Laplaciana de la Gaussiana (LoG) responde de forma máxima a estructuras circulares (blobs) cuyo tamaño encaja con la escala del filtro. Como la respuesta de las derivadas decrece al crecer $\sigma$, se usa la versión normalizada $\sigma^2 \nabla^2 g$, que permite comparar respuestas entre escalas y elegir la escala característica del blob. El filtro tiene un lóbulo central de un signo rodeado de un anillo de signo contrario, separados por el cruce por cero donde $\nabla^2 g = 0$.
    > <br><br>
    > **Por qué es correcta la opción a.** El cruce por cero se produce cuando $1 - \frac{x^2 + y^2}{2\sigma^2} = 0$, es decir, en la circunferencia $x^2 + y^2 = 2\sigma^2$, de radio $\sqrt{2}\,\sigma$. La respuesta es máxima cuando ese cruce coincide con el borde del círculo binario: $r^2 = 2\sigma^2$, de donde $\sigma = r / \sqrt{2}$.
    > <br><br>
    > **Por qué no lo son las demás.** b) Con $\sigma = r\sqrt{2}$ el cruce por cero estaría en $\sqrt{2} \cdot r\sqrt{2} = 2r$, el doble del radio del círculo, y el lóbulo central desbordaría el disco; c) $\sqrt{2}/r$ es dimensionalmente incoherente, pues $\sigma$ y $r$ son longitudes y $\sigma$ no puede disminuir al crecer el círculo; d) con $\sigma = 2r$ el cruce por cero quedaría en $2\sqrt{2}\,r$, muy lejos del borde del disco.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P15).

32. En la aproximación de Bag of Visual Words, las imágenes se representan como histogramas de frecuencias ponderados con TF-IDF (Term Frequency, Inverse Document Frequency) para reducir el peso de las palabras que aparecen muy a menudo. Hay cuatro componentes: $n_{wI}$, número de ocurrencias de la palabra visual $w$ en la imagen $I$; $n_I$, número de palabras visuales en la imagen $I$; $N$, número total de imágenes del conjunto (corpus); y $n_w$, número de imágenes que contienen la palabra visual $w$. Encuéntrense las correspondencias para completar la expresión $\text{TF-IDF}(w, I) = \frac{A}{B}\log\frac{C}{D}$:

    - (x) a) $A = n_{wI}$, $B = n_I$, $C = N$, $D = n_w$
    - ( ) b) $A = n_I$, $B = n_{wI}$, $C = n_w$, $D = N$
    - ( ) c) $A = N$, $B = n_w$, $C = n_{wI}$, $D = n_I$
    - ( ) d) $A = n_w$, $B = N$, $C = n_I$, $D = n_{wI}$

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** En Bag of Visual Words, el histograma de palabras de cada imagen se pondera con TF-IDF. El término TF (term frequency) mide la importancia relativa de la palabra dentro de la imagen y el término IDF (inverse document frequency) reduce el peso de las palabras que aparecen en muchas imágenes del corpus, porque discriminan poco entre ellas.
    > <br><br>
    > **Por qué es correcta la opción a.** La frecuencia de la palabra en la imagen es el número de apariciones de $w$ dividido por el total de palabras de la imagen: $\text{TF} = n_{wI}/n_I$, luego $A = n_{wI}$ y $B = n_I$. El factor IDF es $\log(N/n_w)$, que vale $0$ si la palabra aparece en todas las imágenes y crece cuanto más rara es, luego $C = N$ y $D = n_w$.
    > <br><br>
    > **Por qué no lo son las demás.** b) Invierte ambos cocientes: $n_I/n_{wI} \geq 1$ dejaría de ser una frecuencia y $\log(n_w/N) \leq 0$ daría pesos negativos; c) intercambia los papeles de TF e IDF, poniendo el cociente de corpus fuera del logaritmo y la frecuencia en la imagen dentro; d) mezcla magnitudes del corpus y de la imagen sin sentido, pues $n_w/N$ no mide la frecuencia de la palabra en $I$.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P18).

33. ¿Cuál sería la dimensionalidad del espacio de parámetros si quisiésemos detectar un objeto arbitrario con la Generalized Hough Transform incorporando también rotación y escalado uniforme?

    - ( ) a) 2
    - ( ) b) 3
    - (x) c) 4
    - ( ) d) 5

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** En la Generalized Hough Transform el acumulador tiene una dimensión por cada parámetro libre de la transformación que se admite entre el modelo y el objeto en la imagen. La versión básica solo considera la posición del punto de referencia, $A(x_c, y_c)$; para admitir rotación y escala se añaden sus parámetros, $A(x_c, y_c, s, \theta)$.
    > <br><br>
    > **Por qué es correcta la opción c.** Con escalado uniforme hay un único factor de escala $s$ común a ambos ejes. El recuento es: 2 parámetros de posición $(x_c, y_c)$, 1 de rotación $\theta$ y 1 de escala $s$, es decir, $2 + 1 + 1 = 4$ dimensiones.
    > <br><br>
    > **Por qué no lo son las demás.** a) 2 dimensiones corresponden solo a la traslación, sin rotación ni escala; b) 3 dimensiones permitirían añadir solo rotación o solo escala, no las dos; d) 5 dimensiones corresponden al escalado no uniforme, con factores $s_x$ y $s_y$ independientes.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P4).

34. ¿Cuál de las siguientes afirmaciones sobre homografías es correcta?

    - ( ) a) Una homografía es una matriz $3\times 3$ con 8 grados de libertad.
    - ( ) b) Una homografía es una matriz cuyo determinante es distinto de cero.
    - ( ) c) Una homografía relaciona dos imágenes de una misma superficie plana (o tomadas por rotación pura sobre el centro óptico).
    - (x) d) Todas las anteriores son correctas.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** Una homografía es una transformación proyectiva representada por una matriz $3\times 3$ en coordenadas homogéneas, definida salvo un factor de escala global. Relaciona exactamente dos imágenes cuando los puntos observados están en un mismo plano 3D o cuando la cámara gira sobre su centro óptico sin trasladarse, casos en los que no hay paralaje.
    > <br><br>
    > **Por qué es correcta la opción d.** Las tres afirmaciones son ciertas. En a), $H$ tiene 9 coeficientes, pero $H$ y $\lambda H$ representan la misma transformación, lo que deja $9 - 1 = 8$ grados de libertad. En b), la homografía debe ser invertible, luego $\det(H) \neq 0$. En c), son precisamente los dos casos (superficie plana o rotación pura) en que la relación entre vistas es exactamente una homografía.
    > <br><br>
    > **Por qué no lo son las demás.** a) Es verdadera, pero elegirla sola deja fuera b y c, también ciertas; b) es verdadera, pero no es la única; c) es verdadera, pero tampoco es la única, por lo que la respuesta completa es d.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P7).

35. Dentro del contexto de template matching, ¿puede la suma de diferencias al cuadrado (SSD) entre un template $H$ y un parche $F$ de una imagen implementarse con filtrado lineal?

    - ( ) a) No, porque la diferencia al cuadrado es no lineal en los píxeles de la imagen y nunca puede expresarse con correlaciones.
    - (x) b) Sí, calculándola como una constante ($\sum H^2$) menos 2 veces la correlación de $H$ con $F$, más la correlación de $F^2$ con un kernel de unos.
    - ( ) c) Sí, calculándola como una constante ($\sum H^2$) más 2 veces la correlación de $H$ con $F$, menos la correlación de $F^2$ con un kernel de unos.
    - ( ) d) Sí, basta minimizar directamente la correlación cruzada entre $H$ y $F$.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Una operación puede implementarse con filtrado lineal si se expresa como combinación de correlaciones (o convoluciones) de la imagen, o de una función fija de ella como $F^2$, con kernels fijos. La SSD entre una plantilla $H$ y un parche $F$ es $\sum (H - F)^2$, y al desarrollar el cuadrado se descompone en términos de este tipo.
    > <br><br>
    > **Por qué es correcta la opción b.** Desarrollando: $\sum (H - F)^2 = \sum H^2 - 2\sum HF + \sum F^2$. El primer término, $\sum H^2$, no depende de la posición y es constante; el segundo es $-2$ veces la correlación de $H$ con la imagen; el tercero es la correlación de la imagen al cuadrado $F^2$ con un kernel de unos del tamaño de la plantilla. Los tres se obtienen con filtrado lineal.
    > <br><br>
    > **Por qué no lo son las demás.** a) Aunque el cuadrado es no lineal, el desarrollo algebraico la reduce a correlaciones sobre $F$ y $F^2$, por lo que sí puede implementarse así; c) invierte los signos de los dos términos variables, lo que no corresponde al desarrollo de $(H - F)^2$; d) la correlación cruzada sola no equivale a la SSD porque ignora el término $\sum F^2$, que varía con la posición, y además lo que habría que maximizar, no minimizar, es la correlación.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P10).

36. ¿Cuál es, posiblemente, la principal limitación del modelo Bag of Words (BoW) en visión por computador?

    - ( ) a) Complejidad computacional cuadrática en el número de clases.
    - ( ) b) Dificultad para crear el vocabulario visual mediante aprendizaje supervisado con descenso por gradiente.
    - ( ) c) Imposibilidad de aplicarse con descriptores SIFT densos.
    - (x) d) Los histogramas de palabras visuales suprimen toda la información espacial de dónde apareció cada palabra en la imagen.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** Bag of Words representa cada imagen mediante un histograma que cuenta cuántas veces aparece cada palabra visual del vocabulario. Es una representación compacta, de tamaño fijo y robusta a cambios de posición, pero, al igual que su análogo textual, trata la imagen como un conjunto desordenado de elementos.
    > <br><br>
    > **Por qué es correcta la opción d.** Al acumular solo frecuencias, el histograma pierde dónde apareció cada palabra y cómo se relacionan espacialmente: dos imágenes con las mismas palabras en disposiciones muy distintas (por ejemplo, cielo arriba y arena abajo frente a la disposición inversa) tienen el mismo histograma. Esta pérdida de información espacial es su principal limitación, y por ello se propusieron extensiones como Spatial Pyramid Matching, que calcula histogramas por regiones.
    > <br><br>
    > **Por qué no lo son las demás.** a) El coste de BoW lo dominan la extracción de descriptores y la asignación al vocabulario, no una dependencia cuadrática con el número de clases; b) el vocabulario se construye de forma no supervisada, típicamente con k-medias, no con aprendizaje supervisado por descenso por gradiente; c) BoW se aplica habitualmente con descriptores SIFT densos extraídos en una rejilla regular.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P11).

37. ¿Cuál de las siguientes afirmaciones sobre las propiedades del descriptor SIFT es correcta?

    - ( ) a) Es invariante ante cambios arbitrarios del punto de vista 3D de la cámara.
    - (x) b) Es invariante a rotaciones en el plano y cambios de escala.
    - ( ) c) Es invariante ante cualquier oclusión fuerte y cambios arbitrarios de intensidad.
    - ( ) d) Todas las anteriores son correctas.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** El descriptor SIFT se calcula en una región cuya posición, escala y orientación vienen dadas por el detector: la escala procede del extremo detectado en el espacio de escalas DoG y la orientación de la dirección dominante del gradiente en el entorno. Esto proporciona invarianza a traslación, rotación en el plano y escala; frente a cambios de iluminación y de punto de vista moderados solo ofrece robustez, gracias a la normalización del vector y a la saturación de sus valores en $0.2$.
    > <br><br>
    > **Por qué es correcta la opción b.** La escala característica de cada keypoint fija el tamaño de la ventana del descriptor, lo que lo hace invariante al cambio de escala, y expresar los gradientes respecto a la orientación dominante lo hace invariante a rotaciones en el plano de la imagen.
    > <br><br>
    > **Por qué no lo son las demás.** a) Frente a cambios del punto de vista 3D SIFT solo es robusto hasta ángulos moderados, no invariante a cambios arbitrarios; c) es robusto a oclusiones parciales y a cambios de iluminación moderados, pero una oclusión fuerte elimina la región y cambios arbitrarios no lineales de intensidad alteran los gradientes; d) es falsa porque a y c lo son.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P16).

38. ¿Cuál de las siguientes afirmaciones comparando Harris y SIFT es correcta?

    - ( ) a) Harris usa primeras derivadas en la second moment matrix (SMM) para detectar esquinas, mientras que SIFT usa segundas derivadas (DoG) para detectar regiones.
    - ( ) b) SIFT emplea una aproximación multiescala en un espacio de escalas Gaussiano y construye un descriptor basado en histogramas locales de orientación del gradiente.
    - ( ) c) Harris propone un enfoque más fotométrico que geométrico, pudiendo detectar suficientes esquinas incluso sobre texturas con pocos objetos geométricos bien definidos.
    - (x) d) Todas las anteriores son correctas.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** Harris detecta esquinas con la matriz de segundos momentos, construida a partir de primeras derivadas ($I_x^2$, $I_y^2$, $I_xI_y$), y no es invariante a escala. SIFT busca extremos en un espacio de escalas de diferencias de gaussianas (DoG), que aproxima la Laplaciana de la Gaussiana, un operador de segundas derivadas, y describe cada keypoint con histogramas de orientación del gradiente. Las esquinas de Harris son un efecto fotométrico: dependen de la variación local de intensidad y no de la presencia de objetos geométricos.
    > <br><br>
    > **Por qué es correcta la opción d.** Las tres afirmaciones son ciertas. En a), Harris usa primeras derivadas y la DoG aproxima segundas derivadas. En b), SIFT trabaja sobre un espacio de escalas gaussiano y su descriptor son 16 histogramas de 8 orientaciones (128 valores). En c), una textura rica en variaciones de intensidad genera muchas esquinas aunque en la escena haya pocos objetos con formas definidas.
    > <br><br>
    > **Por qué no lo son las demás.** a) Es verdadera, pero elegirla sola deja fuera b y c, también ciertas; b) es verdadera, pero no es la única; c) es verdadera, pero tampoco es la única, por lo que la respuesta completa es d.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P20).

<!-- Tema 4 · Deep Learning y Redes Convolucionales (CNNs) · Exámenes oficiales -->

39. En AlexNet (Krizhevsky et al., 2012), dada una entrada estándar de $224\times 224\times 3$ convolucionada en el primer bloque con $96$ filtros $11\times 11$, `padding=0` y `stride=4`, ¿qué dimensiones tiene el volumen de salida?

    - ( ) a) $96\times 53\times 53$
    - (x) b) $96\times 54\times 54$
    - ( ) c) $96\times 55\times 55$
    - ( ) d) Ninguno de los anteriores.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** En una capa convolucional el número de canales de salida coincide con el número de filtros, y cada dimensión espacial se obtiene con la fórmula $\lfloor (N + 2P - F)/S \rfloor + 1$, donde $N$ es el tamaño de entrada, $P$ el padding, $F$ el tamaño del filtro y $S$ el stride. La parte entera aparece porque el filtro solo puede colocarse en posiciones en las que cabe completo dentro de la entrada rellenada.
    > <br><br>
    > **Por qué es correcta la opción b.** Con $N = 224$, $P = 0$, $F = 11$ y $S = 4$ se obtiene $(224 + 0 - 11)/4 = 213/4 = 53{,}25$; su parte entera es $53$ y al sumar 1 resulta $54$. Al haber 96 filtros, la salida es $96\times 54\times 54$. El artículo original indica $55\times 55$ porque en realidad la entrada efectiva era $227\times 227$, pero con los datos del enunciado el resultado es $54$.
    > <br><br>
    > **Por qué no lo son las demás.** a) $53$ se obtiene al tomar la parte entera de $213/4$ y olvidar sumar la unidad de la fórmula; c) $55\times 55$ es la cifra del artículo, que corresponde a una entrada de $227\times 227$ y no a la de $224\times 224$ del enunciado; d) no procede, porque la opción b coincide con el cálculo correcto.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P3).

40. En las curvas siguientes de pérdida por época (`train` desciende lentamente entre 3.85 y 3.70, mientras `valid` baja claramente por debajo entre 3.77 y 3.49 con cierta varianza), ¿cuál es la explicación más plausible? <br>![Curvas con data augmentation agresivo](media/curvas_aug_25_26_p6.png)

    - ( ) a) Sobreentrenamiento severo porque ambas curvas están separadas.
    - ( ) b) Learning rate demasiado elevado causando oscilaciones en validación.
    - ( ) c) Uso de medias móviles en Batch Normalization.
    - (x) d) Aplicación de un data augmentation excesivamente agresivo sobre el conjunto de entrenamiento.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** El data augmentation aplica transformaciones aleatorias (recortes, giros, cambios de color, deformaciones) solo a las imágenes de entrenamiento, mientras que la validación se evalúa con imágenes sin modificar. Si las transformaciones son muy agresivas, los ejemplos de entrenamiento resultan más difíciles que los de validación, y la pérdida de entrenamiento puede quedar por encima de la de validación aunque el modelo generalice bien.
    > <br><br>
    > **Por qué es correcta la opción d.** En las curvas ambas pérdidas descienden, pero la de entrenamiento lo hace despacio (de 3,85 a 3,70) y se mantiene por encima de la de validación (de 3,77 a 3,49). Que el modelo rinda mejor sobre datos limpios que sobre los suyos propios es lo esperable cuando el entrenamiento se realiza con ejemplos fuertemente alterados, por lo que un aumento de datos excesivo es la explicación más plausible.
    > <br><br>
    > **Por qué no lo son las demás.** a) No hay sobreentrenamiento, ya que ambas pérdidas disminuyen y la de validación no crece ni queda por encima de la de entrenamiento; b) un learning rate excesivo haría inestable también la pérdida de entrenamiento, que aquí desciende de forma regular; c) aunque Batch Normalization usa estadísticas distintas en entrenamiento y evaluación, eso por sí solo no explica una pérdida de validación sistemáticamente menor y las curvas no permiten atribuirle la causa.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P6).

41. ¿Cuál de las siguientes afirmaciones sobre el entrenamiento de modelos profundos y la política one-cycle es correcta?

    - (x) a) La combinación de learning rate elevado y momentum elevado puede resultar problemática y provocar que el entrenamiento diverja.
    - ( ) b) La one-cycle policy de Leslie N. Smith comienza bajando el learning rate y subiendo el momentum para invertir luego el proceso.
    - ( ) c) Por defecto, la one-cycle policy se repite varias veces completas a lo largo del entrenamiento.
    - ( ) d) Todas las anteriores son correctas.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** La política one-cycle de Leslie N. Smith programa el learning rate y el momentum a lo largo de un único ciclo durante todo el entrenamiento: en la primera fase el learning rate sube hasta un máximo mientras el momentum baja, y en la segunda el learning rate desciende hasta valores muy pequeños mientras el momentum vuelve a subir. Esta variación inversa se debe a que el momentum amplifica el tamaño efectivo del paso, de modo que combinar valores altos de ambos hiperparámetros desestabiliza la optimización.
    > <br><br>
    > **Por qué es correcta la opción a.** Con momentum alto, cada actualización acumula los pasos anteriores, y si además el learning rate es elevado el desplazamiento efectivo en el espacio de pesos se vuelve demasiado grande, lo que puede hacer que la pérdida oscile o diverja. Precisamente por ello la política one-cycle baja el momentum cuando sube el learning rate.
    > <br><br>
    > **Por qué no lo son las demás.** b) Describe el orden inverso, porque la política comienza subiendo el learning rate y bajando el momentum; c) por defecto se realiza un único ciclo a lo largo de todo el entrenamiento, no varios; d) no todas son correctas, ya que b y c son falsas.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P7) y Cuestionario oficial 4.2 DL (Q52).

42. A nivel teórico (sin utilizar inverted dropout), si una capa aplica dropout con probabilidad $p$ de apagar o eliminar cada unidad durante el entrenamiento, ¿cómo opera en tiempo de inferencia?

    - ( ) a) La unidad está siempre presente y los pesos se dividen por $p$.
    - ( ) b) La unidad está siempre presente y los pesos se dividen por $1-p$.
    - ( ) c) La unidad está siempre presente y los pesos se multiplican por $p$.
    - (x) d) La unidad está siempre presente y los pesos se multiplican por $1-p$.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** Dropout apaga aleatoriamente cada unidad con probabilidad $p$ durante el entrenamiento, de modo que cada unidad solo está activa con probabilidad $1-p$. En inferencia se usan todas las unidades, por lo que hay que reescalar para que la activación esperada coincida con la vista en entrenamiento; en la formulación original (sin inverted dropout) ese reescalado se aplica en inferencia multiplicando los pesos salientes por la probabilidad de mantener la unidad.
    > <br><br>
    > **Por qué es correcta la opción d.** Durante el entrenamiento la contribución esperada de una unidad es $(1-p)\cdot w\cdot a$, porque solo aparece en una fracción $1-p$ de las iteraciones. En inferencia la unidad está siempre presente y aportaría $w\cdot a$, de modo que para igualar el valor esperado hay que multiplicar sus pesos por $1-p$.
    > <br><br>
    > **Por qué no lo son las demás.** a) Dividir por $p$ no iguala el valor esperado y además usa la probabilidad de apagado en lugar de la de mantenimiento; b) dividir por $1-p$ es lo que hace el inverted dropout, pero en entrenamiento y sobre las activaciones, no en inferencia sobre los pesos; c) multiplicar por $p$ sería correcto solo si $p$ fuese la probabilidad de mantener la unidad, que no es la definición del enunciado.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P8) y variante del Cuestionario oficial 4.2 DL (Q22, donde $p$ denotaba probabilidad de mantener).

43. ¿Cuántos parámetros entrenables (incluyendo bias y BN) tiene la red convolucional siguiente? <br><table border="1" cellpadding="4" style="border-collapse:collapse; margin:8px 0; font-size:0.9em; text-align:center;"><tr><th>Layer Type</th><th>Kernel</th><th>Input | Output</th><th>In | Out Ch</th></tr><tr><td>Conv</td><td>3x3</td><td>224x224 | 224x224</td><td>3 | 128</td></tr><tr><td>ReLU + BN + MaxPool 2x2</td><td>-</td><td>224x224 | 112x112</td><td>-</td></tr><tr><td>Conv</td><td>3x3</td><td>112x112 | 112x112</td><td>128 | 64</td></tr><tr><td>ReLU + BN + MaxPool 2x2</td><td>-</td><td>112x112 | 56x56</td><td>-</td></tr><tr><td>Conv</td><td>3x3</td><td>56x56 | 56x56</td><td>64 | 32</td></tr><tr><td>ReLU + BN + MaxPool 2x2</td><td>-</td><td>56x56 | 28x28</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>??? | 256</td><td>-</td></tr><tr><td>ReLU + BN + Dropout</td><td>-</td><td>256 | 256</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>256 | 128</td><td>-</td></tr><tr><td>ReLU + BN</td><td>-</td><td>128 | 128</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>128 | 50</td><td>-</td></tr></table>

    - (x) a) $6.559.186$
    - ( ) b) $6.465.586$
    - ( ) c) $6.560.402$
    - ( ) d) Ninguno de los anteriores.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** Una capa convolucional con filtros $k\times k$, $C_{in}$ canales de entrada y $C_{out}$ filtros tiene $(k^2 C_{in} + 1)\cdot C_{out}$ parámetros, y una capa totalmente conectada con $n$ entradas y $m$ salidas tiene $(n+1)\cdot m$. Cada Batch Normalization aporta 2 parámetros entrenables ($\gamma$ y $\beta$) por canal o unidad, mientras que la media y la varianza móviles no se entrenan. ReLU, MaxPool y Dropout no tienen parámetros.
    > <br><br>
    > **Por qué es correcta la opción a.** La entrada de la primera FC es el aplanamiento $28\cdot 28\cdot 32 = 25.088$. Conv1: $(9\cdot 3+1)\cdot 128 = 3.584$; BN1: $2\cdot 128 = 256$; Conv2: $(9\cdot 128+1)\cdot 64 = 73.792$; BN2: $128$; Conv3: $(9\cdot 64+1)\cdot 32 = 18.464$; BN3: $64$; FC1: $(25.088+1)\cdot 256 = 6.422.784$; BN4: $512$; FC2: $(256+1)\cdot 128 = 32.896$; BN5: $256$; FC3: $(128+1)\cdot 50 = 6.450$. La suma es $3.584 + 256 + 73.792 + 128 + 18.464 + 64 + 6.422.784 + 512 + 32.896 + 256 + 6.450 = 6.559.186$.
    > <br><br>
    > **Por qué no lo son las demás.** b) Queda $93.600$ por debajo de la suma correcta, de modo que omite o calcula mal alguno de los términos; c) supera la cifra correcta en $1.216$, que es exactamente $256+128+64+512+256$, es decir, cuenta también la media y la varianza móviles de cada BN, que no son entrenables; d) no procede, porque la opción a coincide con el recuento correcto.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P9).

44. ¿Cuál de las siguientes afirmaciones sobre tamaño muestral, número de parámetros y Deep Double Descent es correcta?

    - ( ) a) A mayor número de ejemplos de entrenamiento, el error de entrenamiento tiende a subir y el de test a disminuir.
    - ( ) b) A mayor número de parámetros, el error de entrenamiento tiende a disminuir mientras el de test baja y luego sube en el régimen clásico (sobreajuste).
    - ( ) c) En modelos sobreparametrizados entrenados el tiempo suficiente, el rendimiento fuera de muestra primero mejora, luego empeora alrededor del umbral de interpolación y finalmente vuelve a mejorar.
    - (x) d) Todas las anteriores son correctas.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** En el régimen clásico, aumentar la capacidad de un modelo reduce el error de entrenamiento mientras el de test describe una U (primero baja y luego sube por sobreajuste). El fenómeno de Deep Double Descent muestra que, si se sigue aumentando el número de parámetros (o las épocas) más allá del umbral de interpolación, en el que el modelo apenas consigue ajustar todos los datos, el error de test vuelve a bajar. Por otro lado, el tamaño muestral influye en sentido contrario: más ejemplos dificultan memorizar y favorecen la generalización.
    > <br><br>
    > **Por qué es correcta la opción d.** La afirmación a es cierta porque con más ejemplos al modelo le cuesta más ajustarlos todos (sube el error de entrenamiento) pero generaliza mejor (baja el de test); la b describe la curva en U clásica del régimen subparametrizado; la c describe la doble bajada: mejora, empeoramiento cerca del umbral de interpolación y nueva mejora en el régimen sobreparametrizado. Al ser ciertas las tres, la respuesta es d.
    > <br><br>
    > **Por qué no lo son las demás.** a) Es cierta, pero no es la única afirmación correcta; b) es cierta, pero también lo son las otras dos; c) es cierta, pero elegirla sola deja fuera a y b, que también lo son.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P10) y Cuestionario oficial 4.2 DL (Q36).

45. Queremos pasar de un tensor $28\times 28\times 192$ a uno $28\times 28\times 32$. En el esquema (i) aplicamos directamente 32 filtros $5\times 5$ en modo `same`. En el esquema (ii) comprimimos primero con 16 filtros $1\times 1$ (a $28\times 28\times 16$) y luego aplicamos los 32 filtros $5\times 5$. ¿Qué relación hay entre el número de multiplicaciones de (i) y (ii)?

    - ( ) a) La versión sin convoluciones $1\times 1$ hace $\approx 11.68$ veces más multiplicaciones que la versión con $1\times 1$.
    - ( ) b) La versión con convoluciones $1\times 1$ hace $\approx 11.68$ veces más multiplicaciones que la versión sin $1\times 1$.
    - ( ) c) Ambas realizan el mismo número de multiplicaciones.
    - (x) d) Ninguna de las anteriores (el ratio real es $\approx 9.68$ veces).

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** El número de multiplicaciones de una convolución con salida $H\times W\times C_{out}$, filtros $k\times k$ y $C_{in}$ canales de entrada es $H\cdot W\cdot k^2\cdot C_{in}\cdot C_{out}$, ya que cada valor de salida requiere $k^2 C_{in}$ productos. Las convoluciones $1\times 1$ actúan como cuello de botella: reducen el número de canales antes de una convolución costosa y así disminuyen mucho el coste, como en los módulos Inception.
    > <br><br>
    > **Por qué es correcta la opción d.** Esquema (i): $28\cdot 28\cdot 5^2\cdot 192\cdot 32 = 784\cdot 153.600 = 120.422.400$. Esquema (ii): la $1\times 1$ cuesta $784\cdot 1\cdot 192\cdot 16 = 784\cdot 3.072$ y la $5\times 5$ cuesta $784\cdot 25\cdot 16\cdot 32 = 784\cdot 12.800$, en total $784\cdot 15.872 = 12.443.648$. El cociente es $120.422.400/12.443.648 \approx 9{,}68$, que no coincide con $11{,}68$.
    > <br><br>
    > **Por qué no lo son las demás.** a) Acierta en que la versión sin $1\times 1$ es la más costosa, pero el factor es $\approx 9{,}68$ y no $11{,}68$; b) invierte la relación, ya que la versión con $1\times 1$ es la más barata, y además el factor es erróneo; c) los recuentos son muy distintos ($120{,}4$ millones frente a $12{,}4$ millones).
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P11).

46. Partimos de un modelo preentrenado en el dataset A ($224\times 224$ px, 10 clases, preprocesado estandarizando cada imagen con la media y desviación típica del dataset A) y queremos hacer un breve fine-tuning sobre el dataset B ($128\times 128$ px, 5 clases). ¿Cuál es el procedimiento estándar?

    - ( ) a) Cambiar solo la capa de salida de 10 a 5 unidades sin modificar imágenes ni preprocesado.
    - ( ) b) Adaptar la capa final a 5 salidas y reescalar las imágenes de B a $224\times 224$, estandarizando con las estadísticas que vengan por defecto.
    - (x) c) Adaptar la capa final a 5 salidas, reescalar las imágenes de B al tamaño $224\times 224$ de A y estandarizarlas usando la media y desviación típica del dataset A.
    - ( ) d) Adaptar la capa final a 5 salidas, reescalar B a $224\times 224$ y estandarizar usando la media y desviación típica calculadas sobre B.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** En el fine-tuning se reutilizan los pesos de una red preentrenada en otra tarea, adaptando la cabeza de salida al nuevo número de clases. Los filtros aprendidos esperan entradas con la misma escala geométrica y la misma distribución de intensidades que vieron durante el preentrenamiento, por lo que las imágenes nuevas deben preprocesarse igual que las originales, incluida la normalización con la media y la desviación típica del conjunto de preentrenamiento.
    > <br><br>
    > **Por qué es correcta la opción c.** Se sustituye la capa final de 10 por 5 salidas, se reescalan las imágenes de B a $224\times 224$ para que los objetos tengan un tamaño en píxeles comparable al de A y se estandarizan con la media y la desviación típica de A. De este modo las activaciones de las primeras capas siguen en el rango para el que se aprendieron los pesos, lo que facilita un ajuste breve.
    > <br><br>
    > **Por qué no lo son las demás.** a) No basta con cambiar la salida, porque las imágenes tendrían otro tamaño y otro preprocesado que los esperados por los filtros preentrenados; b) usar unas estadísticas cualesquiera «por defecto» no garantiza que coincidan con las del preentrenamiento en A; d) estandarizar con las estadísticas de B desplaza la distribución de entrada respecto a la que la red aprendió y empeora un fine-tuning breve.
    > <br><br>
    > Fuente: Examen oficial 2025-26, Tipo A (P18).

47. ¿Cuál de las siguientes afirmaciones sobre el ajuste de batch size y learning rate es correcta?

    - ( ) a) Reducir el batch size está asociado siempre con entrenamientos más rápidos por época en GPU.
    - ( ) b) Los mínimos de pérdida hallados con grandes batch sizes tienden a ubicarse en flat minima mejorando la generalización.
    - (x) c) Reducir el learning rate se asocia con mayor riesgo de sobreajuste o estancamiento en mínimos agudos, e incrementarlo dentro de ciertos límites acelera la convergencia.
    - ( ) d) Todas las anteriores son correctas.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** El batch size y el learning rate determinan el tamaño y el ruido de cada actualización del descenso de gradiente. Los batches pequeños producen gradientes más ruidosos, que tienden a llevar a mínimos planos (flat minima) que generalizan mejor, pero aprovechan peor el paralelismo de la GPU; los batches grandes tienden a mínimos agudos (sharp minima). Un learning rate bajo avanza despacio y puede quedar atrapado en mínimos agudos que se ajustan al ruido, mientras que aumentarlo dentro de un rango estable acelera la convergencia.
    > <br><br>
    > **Por qué es correcta la opción c.** Con un learning rate pequeño la optimización se asienta en el primer mínimo cercano, a menudo agudo y ajustado a detalles del conjunto de entrenamiento, lo que se asocia a mayor tendencia al sobreajuste; incrementarlo, sin llegar a valores que hagan divergir el entrenamiento, permite dar pasos mayores y converger más rápido.
    > <br><br>
    > **Por qué no lo son las demás.** a) Reducir el batch size implica más actualizaciones secuenciales con menos paralelismo, por lo que cada época suele tardar más en GPU, no menos; b) los batches grandes tienden a mínimos agudos y peor generalización, justo lo contrario de lo afirmado; d) no todas son correctas, ya que a y b son falsas.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P7).

48. Disponemos de un volumen de entrada de tamaño $14\times 14\times 64$ y aplicamos convolución con $128$ filtros $7\times 7$, `padding=2` y `stride=3`. ¿Cuáles serán las dimensiones del volumen de salida?

    - ( ) a) $5\times 5\times 128$
    - ( ) b) $4\times 4\times 64$
    - (x) c) $4\times 4\times 128$
    - ( ) d) $5\times 5\times 64$

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** El tamaño espacial de la salida de una convolución viene dado por $\lfloor (N + 2P - F)/S \rfloor + 1$, y la profundidad de la salida es igual al número de filtros aplicados, con independencia de los canales de entrada (cada filtro abarca todos ellos y produce un único mapa).
    > <br><br>
    > **Por qué es correcta la opción c.** Con $N = 14$, $P = 2$, $F = 7$ y $S = 3$: $(14 + 4 - 7)/3 = 11/3 \approx 3{,}67$, cuya parte entera es $3$, y sumando 1 se obtiene $4$. Como hay 128 filtros, la salida es $4\times 4\times 128$.
    > <br><br>
    > **Por qué no lo son las demás.** a) El valor $5$ resulta de redondear $11/3$ hacia arriba en lugar de tomar la parte entera; b) la profundidad no es 64, porque los canales de salida los fija el número de filtros (128), no los de entrada; d) combina ambos errores: tamaño espacial redondeado hacia arriba y profundidad igual a la de entrada.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P9) y Cuestionario oficial 4.2 DL (Q46).

49. Si partimos de una imagen de entrada de $224\times 224$, ¿cuántas capas convolucionales $3\times 3$ consecutivas (con `stride=1`) debemos encadenar para que el campo receptivo de una neurona ocupe al menos toda la imagen ($224\times 224$)?

    - ( ) a) 1
    - ( ) b) 56
    - (x) c) 112
    - ( ) d) Ninguna de las anteriores.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** El campo receptivo de una neurona es la región de la imagen de entrada que influye en su valor. Al apilar capas convolucionales $k\times k$ con stride 1, cada capa amplía el campo receptivo en $k-1$ píxeles por dimensión; para filtros $3\times 3$ el crecimiento es de 2 píxeles por capa, de modo que tras $L$ capas el campo receptivo es $R_L = 1 + 2L$.
    > <br><br>
    > **Por qué es correcta la opción c.** Se exige $1 + 2L \ge 224$, es decir, $2L \ge 223$ y $L \ge 111{,}5$. El menor entero que lo cumple es $L = 112$, con el que $R_{112} = 1 + 224 = 225 \ge 224$, mientras que con 111 capas solo se alcanza $R_{111} = 223$.
    > <br><br>
    > **Por qué no lo son las demás.** a) Una sola capa $3\times 3$ tiene un campo receptivo de $3\times 3$, muy lejos de $224\times 224$; b) con 56 capas solo se alcanza $1 + 2\cdot 56 = 113$ píxeles, y 56 correspondería a un crecimiento de 4 píxeles por capa (filtros $5\times 5$); d) no procede, porque 112 es exactamente el número requerido.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P10).

50. Observando las dos evoluciones de la métrica F1 durante el entrenamiento (izquierda: entrenamiento y validación muy juntos en torno a 65-70; derecha: entrenamiento sube cerca de 78 mientras validación se estanca en torno a 62), ¿qué afirmación sobre dropout tiene más sentido? <br>![Comparativa de curvas con y sin dropout](media/curvas_dropout_24_25_p11.png)

    - (x) a) La gráfica de la izquierda posiblemente emplea dropout y la de la derecha no.
    - ( ) b) La gráfica de la izquierda posiblemente no emplea dropout y la de la derecha sí.
    - ( ) c) Ambas emplean dropout porque las dos oscilan en sus métricas.
    - ( ) d) Ninguna emplea dropout porque alcanzan valores altos de F1 en pocas iteraciones.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** Dropout es una técnica de regularización que apaga unidades al azar durante el entrenamiento, impidiendo que la red dependa de combinaciones concretas de neuronas. Su efecto típico en las curvas de aprendizaje es una métrica de entrenamiento algo peor (se mide con la red «perturbada») y una brecha menor entre entrenamiento y validación, es decir, menos sobreajuste.
    > <br><br>
    > **Por qué es correcta la opción a.** En la gráfica izquierda las curvas de entrenamiento y validación permanecen muy próximas (F1 en torno a 65-70), lo que corresponde a un modelo regularizado. En la derecha el F1 de entrenamiento sube hasta cerca de 78 mientras el de validación se estanca en torno a 62, una brecha característica del sobreajuste que aparece cuando no se regulariza. Por tanto, lo más razonable es que la izquierda use dropout y la derecha no.
    > <br><br>
    > **Por qué no lo son las demás.** b) Invierte la interpretación, ya que la gráfica con mayor brecha entre entrenamiento y validación es la que muestra menos regularización; c) las oscilaciones de las métricas se deben al carácter estocástico del entrenamiento por mini-batches y no indican por sí solas el uso de dropout; d) el dropout no impide alcanzar valores altos de la métrica en pocas iteraciones, de modo que la rapidez no permite descartarlo.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P11).

51. ¿Cuántos pesos entrenables (incluyendo bias y BN) tiene esta CNN (calculando previamente el aplanamiento indicado con `???`)? <br><table border="1" cellpadding="4" style="border-collapse:collapse; margin:8px 0; font-size:0.9em; text-align:center;"><tr><th>Layer Type</th><th>Kernel</th><th>Input | Output</th><th>In | Out Ch</th></tr><tr><td>Conv</td><td>3x3</td><td>32x32 | 32x32</td><td>3 | 64</td></tr><tr><td>ReLU + BN</td><td>-</td><td>32x32 | 32x32</td><td>-</td></tr><tr><td>Conv</td><td>3x3</td><td>32x32 | 32x32</td><td>64 | 64</td></tr><tr><td>ReLU + BN + MaxPool 2x2</td><td>-</td><td>32x32 | 16x16</td><td>-</td></tr><tr><td>Conv</td><td>3x3</td><td>16x16 | 16x16</td><td>64 | 64</td></tr><tr><td>ReLU + BN</td><td>-</td><td>16x16 | 16x16</td><td>-</td></tr><tr><td>Conv</td><td>3x3</td><td>16x16 | 16x16</td><td>64 | 64</td></tr><tr><td>ReLU + BN + MaxPool 2x2</td><td>-</td><td>16x16 | 8x8</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>??? | 128</td><td>-</td></tr><tr><td>BN + Dropout + ReLU</td><td>-</td><td>128 | 128</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>128 | 25</td><td>-</td></tr></table>

    - (x) a) $640.985$
    - ( ) b) $648.921$
    - ( ) c) $640.576$
    - ( ) d) Ninguno de los anteriores.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** Una convolución $k\times k$ con $C_{in}$ canales de entrada y $C_{out}$ filtros tiene $(k^2 C_{in} + 1)\cdot C_{out}$ parámetros; una capa totalmente conectada de $n$ a $m$ unidades tiene $(n+1)\cdot m$; cada Batch Normalization tiene $2$ parámetros entrenables ($\gamma$, $\beta$) por canal o unidad. Para la primera FC hay que aplanar el último volumen convolucional, multiplicando alto, ancho y canales.
    > <br><br>
    > **Por qué es correcta la opción a.** El aplanamiento es $8\cdot 8\cdot 64 = 4.096$. Conv1: $(9\cdot 3+1)\cdot 64 = 1.792$; Conv2, Conv3 y Conv4: $3\cdot (9\cdot 64+1)\cdot 64 = 3\cdot 36.928 = 110.784$; las cuatro BN convolucionales: $4\cdot 2\cdot 64 = 512$; FC1: $(4.096+1)\cdot 128 = 524.416$; BN de la FC: $2\cdot 128 = 256$; FC2: $(128+1)\cdot 25 = 3.225$. Total: $1.792 + 110.784 + 512 + 524.416 + 256 + 3.225 = 640.985$.
    > <br><br>
    > **Por qué no lo son las demás.** b) Supera la cifra correcta en $7.936$, por lo que incluye parámetros que la red no tiene; c) es $409$ menor que la correcta, justo $256 + 128 + 25$, es decir, olvida la BN de la capa FC y los sesgos de las dos capas totalmente conectadas; d) no procede, porque la opción a coincide con el recuento correcto.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P12).

52. ¿Cuál de las siguientes afirmaciones relativas a la operación de convolución en CNNs es correcta?

    - ( ) a) La convolución es equivariante con la traslación.
    - ( ) b) La convolución no es equivariante con el escalado.
    - ( ) c) La convolución no es equivariante con la rotación.
    - (x) d) Todas las anteriores son correctas.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** Una operación es equivariante respecto a una transformación si transformar la entrada produce la misma transformación en la salida. La convolución aplica el mismo filtro en todas las posiciones (pesos compartidos), por lo que desplazar la entrada desplaza igual el mapa de salida; en cambio, un filtro fijo con un tamaño y una orientación concretos no responde igual a un patrón escalado o rotado.
    > <br><br>
    > **Por qué es correcta la opción d.** La afirmación a es cierta por el deslizamiento del mismo filtro sobre toda la imagen. La b es cierta porque un objeto el doble de grande no activa el filtro igual que el original, de modo que el mapa resultante no es una versión escalada del anterior. La c es cierta porque un filtro orientado (por ejemplo, de bordes verticales) deja de responder igual si el patrón se gira. Al ser ciertas las tres, la respuesta es d.
    > <br><br>
    > **Por qué no lo son las demás.** a) Es cierta, pero no es la única afirmación correcta; b) es cierta, pero también lo son a y c; c) es cierta, pero elegirla sola deja fuera a y b.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P13).

53. ¿Cuántas multiplicaciones (ignorando sesgos) intervienen en un módulo Inception aplicado sobre un volumen de entrada $64\times 64\times 256$ (todas las capas con `stride=1` y `padding='same'`) formado por 4 ramas paralelas: (1) `1x1 conv, 128`, (2) `1x1 conv, 64` $\to$ `3x3 conv, 192`, (3) `1x1 conv, 64` $\to$ `5x5 conv, 96`, y (4) `3x3 pool` $\to$ `1x1 conv, 64`?

    - (x) a) $\approx 1.417\text{M}$ ($1.417.674.752$)
    - ( ) b) $\approx 854\text{M}$
    - ( ) c) $\approx 271\text{M}$
    - ( ) d) Ninguno de los anteriores.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** Con padding «same» y stride 1, cada convolución conserva la resolución $H\times W$, y su número de multiplicaciones es $H\cdot W\cdot k^2\cdot C_{in}\cdot C_{out}$. En un módulo Inception el coste total es la suma del de todas las convoluciones de las ramas paralelas; el pooling no realiza multiplicaciones con pesos, y las convoluciones $1\times 1$ previas reducen los canales para abaratar las $3\times 3$ y $5\times 5$.
    > <br><br>
    > **Por qué es correcta la opción a.** Hay $64\cdot 64 = 4.096$ posiciones. Por posición: rama 1, $1\cdot 256\cdot 128 = 32.768$; rama 2, $1\cdot 256\cdot 64 + 9\cdot 64\cdot 192 = 16.384 + 110.592 = 126.976$; rama 3, $1\cdot 256\cdot 64 + 25\cdot 64\cdot 96 = 16.384 + 153.600 = 169.984$; rama 4, el pooling no multiplica y la $1\times 1$ aporta $256\cdot 64 = 16.384$. La suma es $346.112$ por posición y el total $346.112\cdot 4.096 = 1.417.674.752 \approx 1.417\text{M}$.
    > <br><br>
    > **Por qué no lo son las demás.** b) $854\text{M}$ no se obtiene sumando el coste de las cuatro ramas sobre las $4.096$ posiciones, por lo que omite o calcula mal algún término; c) $271\text{M}$ coincide con $346.112\cdot 784$, es decir, con usar una resolución de $28\times 28$ en lugar de $64\times 64$; d) no procede, porque la opción a coincide con el cálculo correcto.
    > <br><br>
    > Fuente: Examen oficial 2024-25, Tipo A (P17).

54. Tenemos una red convolucional preentrenada para clasificación de imágenes y queremos adaptarla para resolver un problema de regresión continua. ¿Cómo deberíamos proceder?

    - ( ) a) No es posible adaptar una CNN de clasificación a regresión; es obligatorio diseñar y entrenar una red desde cero.
    - ( ) b) Discretizar la variable continua en intervalos para seguir entrenando con cross-entropy loss.
    - ( ) c) Sustituir la última capa FC y reentrenar con cross-entropy loss y softmax a la salida.
    - (x) d) Sustituir la última capa FC adaptando las unidades de salida y reentrenar o hacer fine-tuning usando MSE (o MAE) y función de activación lineal en la salida.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** Las capas convolucionales de una red preentrenada actúan como extractor de características genérico que puede reutilizarse en otras tareas. Lo que distingue clasificación de regresión es la cabeza de salida y la función de pérdida: la clasificación usa softmax y entropía cruzada, mientras que la regresión necesita salidas reales no acotadas (activación lineal) y una pérdida sobre valores continuos como el error cuadrático medio $\text{MSE} = \frac{1}{n}\sum_i (y_i - \hat{y}_i)^2$ o el error absoluto medio (MAE).
    > <br><br>
    > **Por qué es correcta la opción d.** Se conserva el extractor preentrenado, se sustituye la última capa FC por otra con tantas unidades como variables continuas haya que predecir, se usa activación lineal en la salida y se reentrena o ajusta con MSE o MAE. Así se aprovecha el conocimiento previo y se adapta la salida a la naturaleza continua del problema.
    > <br><br>
    > **Por qué no lo son las demás.** a) Sí es posible adaptarla, y precisamente el transfer learning evita tener que entrenar desde cero; b) discretizar la variable pierde precisión y convierte el problema en otro distinto, en lugar de resolver la regresión pedida; c) softmax y entropía cruzada producen una distribución sobre clases, no un valor continuo.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P2) y Cuestionario oficial 4.2 DL (Q43).

55. ¿Cuántos parámetros entrenables (incluyendo bias y los parámetros $\gamma, \beta$ de cada Batch Normalization) tiene esta red neuronal? <br><table border="1" cellpadding="4" style="border-collapse:collapse; margin:8px 0; font-size:0.9em; text-align:center;"><tr><th>Layer Type</th><th>Kernel</th><th>Input | Output</th><th>In | Out Ch</th></tr><tr><td>Conv</td><td>11x11</td><td>224x224 | 214x214</td><td>3 | 68</td></tr><tr><td>BN + ReLU</td><td>-</td><td>214x214 | 214x214</td><td>-</td></tr><tr><td>MaxPool</td><td>2x2</td><td>214x214 | 107x107</td><td>-</td></tr><tr><td>Conv</td><td>7x7</td><td>107x107 | 101x101</td><td>68 | 10</td></tr><tr><td>BN + ReLU + Dropout</td><td>-</td><td>101x101 | 101x101</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>102010 | 50</td><td>-</td></tr><tr><td>ReLU</td><td>-</td><td>50 | 50</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>50 | 10</td><td>-</td></tr></table>

    - ( ) a) $6.977.686$
    - ( ) b) $5.159.160$
    - ( ) c) $5.159.454$
    - (x) d) Ninguno de los anteriores ($5.159.298$).

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** Una convolución $k\times k$ con $C_{in}$ canales de entrada y $C_{out}$ filtros tiene $(k^2 C_{in} + 1)\cdot C_{out}$ parámetros; una capa totalmente conectada de $n$ a $m$ unidades tiene $(n+1)\cdot m$; cada Batch Normalization aporta 2 parámetros entrenables ($\gamma$ y $\beta$) por canal. MaxPool, ReLU y Dropout no tienen parámetros, y la media y la varianza móviles de BN no se entrenan.
    > <br><br>
    > **Por qué es correcta la opción d.** Conv1: $(11^2\cdot 3 + 1)\cdot 68 = 364\cdot 68 = 24.752$; BN1: $2\cdot 68 = 136$; Conv2: $(7^2\cdot 68 + 1)\cdot 10 = 3.333\cdot 10 = 33.330$; BN2: $2\cdot 10 = 20$; FC1: $(102.010 + 1)\cdot 50 = 5.100.550$; FC2: $(50 + 1)\cdot 10 = 510$. Total: $24.752 + 136 + 33.330 + 20 + 5.100.550 + 510 = 5.159.298$, que no aparece entre las tres primeras opciones.
    > <br><br>
    > **Por qué no lo son las demás.** a) $6.977.686$ se aleja más de un millón de parámetros de la suma correcta y no corresponde al recuento de estas capas; b) es $138$ menor que la cifra correcta, justo $68 + 10 + 50 + 10$, es decir, omite todos los sesgos; c) supera la cifra correcta en $156 = 2\cdot (68 + 10)$, porque cuenta además la media y la varianza móviles de BN, que no son entrenables.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P9).

56. ¿Cuántas multiplicaciones (ignorando sesgos) se realizan en un bloque residual tipo bottleneck que recibe un tensor $28\times 28\times 256$ y encadena: `Conv 1x1, 64` $\to$ `Conv 3x3, 64` $\to$ `Conv 1x1, 256` (todas con `stride=1` y `padding='same'`) antes de la suma residual?

    - (x) a) $\approx 54\text{M}$ ($54.591.488$)
    - ( ) b) $\approx 231\text{M}$
    - ( ) c) $\approx 42\text{M}$
    - ( ) d) Ninguno de los anteriores.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** El bloque residual bottleneck de ResNet reduce primero los canales con una convolución $1\times 1$, aplica la convolución $3\times 3$ sobre ese número reducido y vuelve a expandirlos con otra $1\times 1$, lo que abarata mucho el coste. Cada convolución realiza $H\cdot W\cdot k^2\cdot C_{in}\cdot C_{out}$ multiplicaciones, y con padding «same» y stride 1 la resolución $H\times W$ se mantiene.
    > <br><br>
    > **Por qué es correcta la opción a.** Hay $28\cdot 28 = 784$ posiciones. Primera $1\times 1$: $784\cdot 256\cdot 64 = 12.845.056$; convolución $3\times 3$: $784\cdot 9\cdot 64\cdot 64 = 28.901.376$; segunda $1\times 1$: $784\cdot 64\cdot 256 = 12.845.056$. Total: $12.845.056 + 28.901.376 + 12.845.056 = 54.591.488 \approx 54\text{M}$.
    > <br><br>
    > **Por qué no lo son las demás.** b) $231\text{M}$ sobrestima mucho el coste y no se corresponde con la suma de las tres convoluciones, cuyo número de canales queda limitado por el cuello de botella de 64; c) $42\text{M}$ resulta de sumar solo dos de las tres convoluciones ($12{,}8\text{M} + 28{,}9\text{M} \approx 41{,}7\text{M}$), olvidando una de las $1\times 1$; d) no procede, porque la opción a coincide con el cálculo correcto.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P13).

57. Imaginemos que disponemos de un volumen de entrada de tamaño $28\times 28\times 128$ y aplicamos una convolución con $96$ filtros de tamaño $5\times 5$, `padding=1` y `stride=5`. ¿Cuáles serán las dimensiones del volumen de salida?

    - ( ) a) $96\times 5\times 5$ (o $5\times 5\times 96$)
    - (x) b) $96\times 6\times 6$ (o $6\times 6\times 96$)
    - ( ) c) $128\times 5\times 5$
    - ( ) d) $128\times 6\times 6$

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** El tamaño espacial de la salida de una convolución es $\lfloor (N + 2P - F)/S \rfloor + 1$, y su número de canales coincide con el número de filtros, ya que cada filtro abarca todos los canales de entrada y produce un único mapa de características.
    > <br><br>
    > **Por qué es correcta la opción b.** Con $N = 28$, $P = 1$, $F = 5$ y $S = 5$: $(28 + 2 - 5)/5 = 25/5 = 5$, y sumando 1 se obtiene $6$. Con 96 filtros, la salida tiene dimensiones $6\times 6\times 96$ (o $96\times 6\times 6$ en notación canales primero).
    > <br><br>
    > **Por qué no lo son las demás.** a) El valor $5$ se obtiene al olvidar el padding, pues $\lfloor (28 - 5)/5 \rfloor + 1 = 4 + 1 = 5$; c) toma como profundidad los 128 canales de entrada en lugar de los 96 filtros y además ignora el padding; d) el tamaño espacial es correcto, pero la profundidad no es 128, sino el número de filtros.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P14).

58. Imaginemos que obtenemos las curvas de pérdida mostradas a continuación (Validation loss consistentemente por debajo de Training loss, descendiendo ambas de forma suave). ¿Cuál es la interpretación más pertinente? <br>![Curvas de aprendizaje 2023-24](media/curva_23_24_p19.png)

    - ( ) a) Presenciamos un fenómeno claro de sobreentrenamiento al separarse las curvas.
    - (x) b) El conjunto de validación posiblemente es más "fácil" o menos diverso que el de entrenamiento.
    - ( ) c) El learning rate es demasiado bajo y no avanza la optimización.
    - ( ) d) El inicio del entrenamiento es excesivamente lento por mala inicialización.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Las curvas de aprendizaje comparan la pérdida en entrenamiento y validación a lo largo de las épocas. Lo habitual es que la pérdida de validación quede algo por encima de la de entrenamiento; cuando ocurre lo contrario de forma sostenida desde el inicio, suele deberse a que el conjunto de validación es más sencillo o menos variado, o a que en entrenamiento actúan regularizadores (dropout, data augmentation) que no se aplican al evaluar.
    > <br><br>
    > **Por qué es correcta la opción b.** Ambas curvas descienden de forma suave y estable, señal de que la optimización funciona, pero la de validación está siempre por debajo. Si el modelo acierta más en datos que no ha visto que en los propios de entrenamiento, la explicación más directa es que los ejemplos de validación resultan más fáciles o menos diversos que los de entrenamiento.
    > <br><br>
    > **Por qué no lo son las demás.** a) No hay sobreentrenamiento, porque la pérdida de validación no sube ni queda por encima de la de entrenamiento; c) con un learning rate demasiado bajo las curvas apenas bajarían, mientras que aquí descienden de forma clara; d) una mala inicialización se manifestaría en un estancamiento inicial de las curvas, que no se observa, y tampoco explica que la validación esté por debajo.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P19).

59. ¿Cuál es el principal objetivo de los *connecting paths* (conexiones de salto) empleados en las redes U-Net para segmentación de imágenes?

    - ( ) a) Combinar información espacial (presente en las últimas capas de la red) con información semántica (presente en las primeras capas de la red).
    - (x) b) Combinar información espacial (presente en las primeras capas de la red) con información semántica (presente en las últimas capas de la red).
    - ( ) c) Al igual que en ResNet, aprender el residual mapping, facilitando el aprendizaje de la identidad.
    - ( ) d) Aliviar el vanishing gradient problem.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** La U-Net es una arquitectura codificador-decodificador para segmentación semántica, es decir, para asignar una clase a cada píxel. El codificador (en la Práctica 3, una ResNet18 preentrenada) reduce progresivamente la resolución espacial y aumenta el número de canales, de modo que sus primeras capas conservan detalle espacial fino (bordes, posiciones exactas) y las últimas capturan información semántica (qué objeto hay), pero con poca resolución. El decodificador recupera la resolución mediante sobremuestreo, y las conexiones de salto (*connecting paths* o *skip connections*) concatenan en cada nivel del decodificador el mapa de características del nivel equivalente del codificador.
    > <br><br>
    > **Por qué es correcta la opción b.** Al sobremuestrear desde el cuello de botella, la información semántica de las capas profundas llega con muy poca resolución y los contornos de la máscara saldrían borrosos. Las conexiones de salto aportan al decodificador los mapas de alta resolución de las primeras capas, de forma que la red combina el «dónde» preciso (información espacial de las primeras capas) con el «qué» (información semántica de las últimas) y puede delimitar el objeto píxel a píxel.
    > <br><br>
    > **Por qué no lo son las demás.** a) Invierte la relación: la información espacial fina está en las primeras capas y la semántica en las últimas; c) en ResNet las conexiones residuales suman la entrada a la salida de un bloque para aprender $F(x) = H(x) - x$, mientras que en U-Net las conexiones de salto concatenan mapas del codificador en el decodificador, con otro propósito; d) aunque cualquier atajo puede facilitar el flujo del gradiente, ese no es el objetivo principal de las conexiones de la U-Net, sino recuperar el detalle espacial.
    > <br><br>
    > Fuente: Examen oficial 2023-24, Tipo A (P8). Entra en el examen porque corresponde a la segmentación con U-Net de la Práctica 3 (aviso del profesor del 5-dic-2026).

<!-- Tema 1 · Introducción a la Visión por Computador · Cuestionarios de clase del profesor (PRADO) -->

60. Un modelo predice para cada imagen una máscara de clase por píxel sin distinguir entre dos coches distintos que aparecen solapados en la escena. ¿De qué tarea se trata?

    - ( ) a) Detección de objetos.
    - ( ) b) Clasificación de imágenes.
    - (x) c) Segmentación semántica.
    - ( ) d) Segmentación de instancias.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** Las tareas de reconocimiento visual se ordenan por el detalle de su salida: la clasificación asigna una única etiqueta a toda la imagen; la detección localiza cada objeto con un rectángulo envolvente (bounding box) y su clase; la segmentación semántica asigna una clase a cada píxel; y la segmentación de instancias, además de la clase por píxel, separa cada objeto individual de esa clase.
    > <br><br>
    > **Por qué es correcta la opción c.** La salida descrita es una máscara de clase por píxel (luego es segmentación) que no diferencia entre los dos coches solapados, de modo que todos los píxeles de ambos reciben la misma etiqueta «coche»; asignar clase por píxel sin separar instancias es precisamente la definición de segmentación semántica.
    > <br><br>
    > **Por qué no lo son las demás.** a) La detección no produce una máscara por píxel, sino un rectángulo y una clase por cada objeto, y separaría los dos coches en dos cajas; b) la clasificación produce una sola etiqueta para la imagen completa, no una máscara; d) la segmentación de instancias sí distinguiría los dos coches asignando a cada uno una máscara diferente.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q11, adaptada).

<!-- Tema 3 · Extracción de Características, Machine Learning, BoW, Harris y SIFT · Cuestionarios de clase del profesor (PRADO) -->

61. ¿Cuál es la idea central del aprendizaje automático (Machine Learning)?

    - ( ) a) Redactar reglas explícitas y manuales para describir todos los casos posibles.
    - (x) b) Usar datos junto con algoritmos de aprendizaje para descubrir patrones subyacentes.
    - ( ) c) Construir sistemas basados únicamente en razonamiento simbólico lógico.
    - ( ) d) Evitar cualquier función de coste u optimización numérica.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** El aprendizaje automático aborda problemas en los que existe un patrón pero no es posible describirlo con reglas exactas: en lugar de programar la solución, se dispone de un conjunto de observaciones y de un algoritmo que, a partir de ellas, ajusta un modelo que aproxima el proceso subyacente. Así lo resume Abu-Mostafa (2012): aprender consiste en usar un conjunto de observaciones para descubrir un proceso subyacente.
    > <br><br>
    > **Por qué es correcta la opción b.** La opción recoge los dos ingredientes esenciales: datos, que contienen el patrón, y un algoritmo de aprendizaje, que lo extrae y lo codifica en los parámetros de un modelo capaz de generalizar a casos nuevos.
    > <br><br>
    > **Por qué no lo son las demás.** a) Redactar reglas explícitas a mano es la programación tradicional o los sistemas expertos, justo lo que el aprendizaje automático evita; c) el razonamiento simbólico lógico corresponde a la IA simbólica, no al aprendizaje a partir de datos; d) el aprendizaje automático se basa precisamente en optimizar numéricamente una función de coste.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q1).

62. ¿En qué situación NO se pueden aplicar algoritmos de Machine Learning?

    - ( ) a) Cuando sospechamos que hay un patrón pero no sabemos formularlo analíticamente.
    - ( ) b) Cuando conocemos el problema pero resulta demasiado costoso programarlo a mano.
    - (x) c) Cuando no disponemos de ningún dato ni observación en absoluto.
    - ( ) d) Cuando disponemos de datos aunque sepamos que están parcialmente ruidosos o mal anotados.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** Para que tenga sentido aplicar aprendizaje automático deben darse tres condiciones: que exista un patrón, que no pueda describirse matemáticamente de forma exacta (o que hacerlo resulte inviable) y que se disponga de datos. Los datos son imprescindibles, porque son la única fuente de la que el algoritmo extrae el patrón.
    > <br><br>
    > **Por qué es correcta la opción c.** Sin ningún dato ni observación no hay nada a partir de lo cual ajustar los parámetros del modelo, de modo que falla la tercera condición y el aprendizaje es imposible.
    > <br><br>
    > **Por qué no lo son las demás.** a) Sospechar un patrón sin saber formularlo es exactamente el caso típico de uso del aprendizaje automático; b) que programar el problema a mano sea demasiado costoso es otro motivo habitual para recurrir a él; d) los datos ruidosos o con anotaciones parcialmente erróneas empeoran el resultado, pero no impiden aprender.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q2).

63. ¿Qué enunciado describe mejor el paradigma de aprendizaje auto-supervisado (self-supervised learning)?

    - ( ) a) Utiliza etiquetas anotadas manualmente por humanos para cada ejemplo.
    - ( ) b) Aprende una política exclusivamente mediante recompensas devueltas por un entorno.
    - (x) c) Deriva señales de supervisión o etiquetas objetivo automáticamente a partir de los propios datos.
    - ( ) d) Requiere obligatoriamente un único ejemplo etiquetado por clase.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** Los paradigmas de aprendizaje se distinguen por el tipo de supervisión disponible: el supervisado usa etiquetas anotadas, el no supervisado no usa etiquetas, el aprendizaje por refuerzo usa recompensas de un entorno y el auto-supervisado genera sus propias etiquetas a partir de la estructura de los datos. Este último plantea tareas pretexto, como predecir parches ocultos, la rotación aplicada a una imagen o el siguiente fotograma, para aprender representaciones útiles sin anotación humana.
    > <br><br>
    > **Por qué es correcta la opción c.** En el aprendizaje auto-supervisado el objetivo de cada ejemplo se deriva automáticamente de los propios datos (por ejemplo, la parte de la imagen que se ha ocultado), de modo que se entrena como un problema supervisado sin necesidad de etiquetas manuales.
    > <br><br>
    > **Por qué no lo son las demás.** a) El uso de etiquetas anotadas manualmente define el aprendizaje supervisado; b) aprender una política mediante recompensas de un entorno define el aprendizaje por refuerzo; d) disponer de un único ejemplo etiquetado por clase corresponde al one-shot learning, no al auto-supervisado.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q3).

64. ¿Qué es lo que "aprenden" o actualizan los modelos de aprendizaje automático en la mayoría de los casos?

    - ( ) a) Las características.
    - ( ) b) Las etiquetas.
    - (x) c) Los pesos o parámetros.
    - ( ) d) Únicamente los hiperparámetros.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** Un modelo de aprendizaje automático es una familia de funciones parametrizada, por ejemplo $h(\mathbf{x}) = w_0 + w_1x_1 + w_2x_2$. El entrenamiento consiste en ajustar esos parámetros o pesos para minimizar una función de pérdida sobre los datos, mientras que los hiperparámetros (tasa de aprendizaje, número de capas, regularización) se fijan desde fuera y se eligen con validación.
    > <br><br>
    > **Por qué es correcta la opción c.** Lo que el algoritmo de aprendizaje modifica en cada iteración son los pesos $w_i$, que determinan qué función concreta de la familia representa el modelo; al terminar, el conocimiento aprendido queda almacenado en ellos.
    > <br><br>
    > **Por qué no lo son las demás.** a) Las características son la entrada del modelo; incluso cuando una red aprende representaciones, lo hace modificando sus pesos; b) las etiquetas forman parte de los datos de entrenamiento y son fijas; d) los hiperparámetros no se aprenden durante el entrenamiento, sino que se fijan antes y se seleccionan comparando modelos en validación.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q5).

65. ¿Qué modelo de aprendizaje automático carece de una fase de entrenamiento paramétrica tradicional y se limita esencialmente a memorizar el conjunto de entrenamiento?

    - ( ) a) Regresión logística.
    - (x) b) k-Vecinos Más Cercanos (k-NN).
    - ( ) c) Support Vector Machine (SVM).
    - ( ) d) Árbol de decisión.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Los métodos basados en instancias, también llamados perezosos (lazy), no construyen un modelo paramétrico durante el entrenamiento: almacenan los ejemplos y difieren todo el cálculo al momento de la predicción. El caso más conocido es k-NN, que clasifica una muestra nueva por votación entre sus $k$ vecinos más cercanos del conjunto de entrenamiento.
    > <br><br>
    > **Por qué es correcta la opción b.** En k-NN el entrenamiento se reduce a guardar las muestras y sus etiquetas; en inferencia se calculan las distancias a todas ellas, se eligen las $k$ más próximas y se vota la clase, de modo que no hay pesos que ajustar.
    > <br><br>
    > **Por qué no lo son las demás.** a) La regresión logística ajusta un vector de pesos minimizando la entropía cruzada; c) la SVM resuelve un problema de optimización para hallar el hiperplano de margen máximo; d) el árbol de decisión aprende durante el entrenamiento la estructura de divisiones y sus umbrales.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q6).

66. Con entradas $X$ y salidas $Y$, ¿qué emparejamiento distingue correctamente los modelos discriminativos de los generativos?

    - ( ) a) Discriminativo modela $p(X)$; generativo modela $p(Y|X)$.
    - (x) b) Discriminativo modela $p(Y|X)$; generativo modela $p(X)$ o $p(X,Y)$.
    - ( ) c) Discriminativo modela $p(X,Y)$; generativo modela $p(Y|X)$.
    - ( ) d) Ambos modelan exclusivamente la distribución marginal $p(X)$.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Un modelo discriminativo aprende directamente la relación entre entrada y salida, es decir, la probabilidad condicional $p(Y|X)$ o una frontera de decisión. Un modelo generativo aprende cómo se distribuyen los propios datos, $p(X)$ o la conjunta $p(X, Y)$, y por ello puede generar muestras nuevas; a partir de la conjunta puede además obtener $p(Y|X)$ mediante la regla de Bayes.
    > <br><br>
    > **Por qué es correcta la opción b.** Asigna a cada familia lo que modela: el discriminativo, $p(Y|X)$ (por ejemplo, regresión logística o una CNN clasificadora); el generativo, $p(X)$ o $p(X, Y)$ (por ejemplo, un modelo de difusión o un VAE).
    > <br><br>
    > **Por qué no lo son las demás.** a) Invierte los papeles: modelar $p(X)$ es propio de los generativos y $p(Y|X)$ de los discriminativos; c) también invierte los papeles, atribuyendo la conjunta al discriminativo; d) los discriminativos no modelan $p(X)$, sino la condicional de la salida dada la entrada.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q7).

67. En aprendizaje por refuerzo, ¿qué utiliza principalmente el sistema para aprender?

    - ( ) a) Etiquetas exactas para cada estado o situación.
    - (x) b) Una señal de recompensa o penalización para aprender una política.
    - ( ) c) Ninguna etiqueta ni realimentación.
    - ( ) d) Ninguna de las anteriores.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** En el aprendizaje por refuerzo un agente interactúa con un entorno: observa un estado, ejecuta una acción y recibe una recompensa (o penalización). Su objetivo es aprender una política, es decir, una regla que asigna acciones a estados, que maximice la recompensa acumulada, sin que nadie le indique cuál era la acción correcta en cada situación.
    > <br><br>
    > **Por qué es correcta la opción b.** La única realimentación que recibe el agente es la señal de recompensa o penalización, y a partir de ella ajusta su política.
    > <br><br>
    > **Por qué no lo son las demás.** a) Disponer de la etiqueta exacta para cada situación caracteriza el aprendizaje supervisado; c) el aprendizaje sin etiquetas ni realimentación es el no supervisado, mientras que el refuerzo sí recibe realimentación en forma de recompensas; d) es falsa porque la opción b es correcta.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q8).

68. ¿Cómo se plantea el entrenamiento de un modelo mediante descenso por gradiente?

    - ( ) a) Como un problema de enumeración combinatoria.
    - (x) b) Como un problema de optimización que minimiza una función de pérdida.
    - ( ) c) Como un problema de satisfacción de restricciones.
    - ( ) d) Como un problema de regresión simbólica.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Entrenar un modelo consiste en buscar los pesos que minimizan una función de pérdida $E_{in}(\mathbf{w})$ que mide el error sobre los datos de entrenamiento. El descenso por gradiente resuelve este problema de forma iterativa, desplazando los pesos en la dirección opuesta al gradiente: $\mathbf{w} \leftarrow \mathbf{w} - \eta\,\nabla E_{in}(\mathbf{w})$, donde $\eta$ es la tasa de aprendizaje.
    > <br><br>
    > **Por qué es correcta la opción b.** El gradiente indica la dirección de máximo crecimiento de la pérdida; avanzar en sentido contrario la reduce en cada paso, por lo que el entrenamiento es un problema de optimización continua cuyo objetivo es minimizar la pérdida.
    > <br><br>
    > **Por qué no lo son las demás.** a) La enumeración combinatoria recorre un conjunto discreto de soluciones, mientras que el descenso por gradiente se mueve de forma continua en el espacio de pesos; c) la satisfacción de restricciones busca valores que cumplan condiciones, no minimiza una función; d) la regresión simbólica busca la forma de la expresión matemática, mientras que aquí la forma del modelo está fijada y solo se ajustan sus pesos.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q9).

69. Con la señal $s = \sum_{i=0}^{d} w_i x_i$, se muestran tres unidades: (1) $h(\mathbf{x}) = \text{sign}(s)$, con salida en escalón; (2) $h(\mathbf{x}) = s$, con salida lineal; (3) $h(\mathbf{x}) = \theta(s)$, con salida sigmoidal. Asocie cada representación con el modelo: (A) clasificación lineal (perceptrón), (B) regresión lineal, (C) regresión logística.

    - (x) a) A-1, B-2, C-3.
    - ( ) b) A-2, B-1, C-3.
    - ( ) c) A-3, B-2, C-1.
    - ( ) d) A-1, B-3, C-2.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** Los tres modelos lineales básicos comparten la señal $s = \sum_{i=0}^{d} w_i x_i = \mathbf{w}^\top\mathbf{x}$ y solo difieren en la función que se aplica a la salida. Esa función determina el tipo de salida: una clase discreta, un valor real o una probabilidad.
    > <br><br>
    > **Por qué es correcta la opción a.** El perceptrón (clasificación lineal) devuelve una clase $\pm 1$ mediante $\text{sign}(s)$, que es la representación 1; la regresión lineal devuelve el valor real $s$ sin transformar, que es la 2; la regresión logística aplica la sigmoide $\theta(s) = \frac{1}{1 + e^{-s}} \in (0, 1)$ para obtener una probabilidad, que es la 3. Resulta A-1, B-2, C-3.
    > <br><br>
    > **Por qué no lo son las demás.** b) Intercambia perceptrón y regresión lineal: la regresión no puede usar el signo porque su salida es un valor real continuo; c) asigna la sigmoide al perceptrón y el escalón a la regresión logística, cuando el perceptrón da una clase dura y la logística una probabilidad; d) asigna la sigmoide a la regresión lineal y la identidad a la logística, invirtiendo ambos modelos.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q10).

70. ¿Cuál es la configuración más habitual de función de pérdida y activación de la capa de salida para regresión, clasificación binaria y clasificación multiclase, respectivamente?

    - ( ) a) Entropía cruzada binaria + sigmoide; MSE + identidad; entropía cruzada categórica + softmax.
    - (x) b) MSE + identidad (lineal); entropía cruzada binaria + sigmoide; entropía cruzada categórica + softmax.
    - ( ) c) MSE + softmax; entropía cruzada categórica + sigmoide; entropía cruzada binaria + identidad.
    - ( ) d) Entropía cruzada categórica + identidad; MSE + sigmoide; entropía cruzada binaria + softmax.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** La activación de la capa de salida y la función de pérdida deben ser coherentes con el tipo de salida. En regresión la salida es un número real sin restricciones; en clasificación binaria, una probabilidad en $(0, 1)$; en clasificación multiclase, una distribución de probabilidad sobre $K$ clases que suma 1. Las pérdidas habituales son el error cuadrático medio $\text{MSE} = \frac{1}{N}\sum (y - \hat{y})^2$ y la entropía cruzada, binaria o categórica.
    > <br><br>
    > **Por qué es correcta la opción b.** En regresión se usa la activación identidad, que no limita el rango, junto con el MSE. En clasificación binaria se usa la sigmoide, que produce una probabilidad, con la entropía cruzada binaria $-[y\log \hat{y} + (1 - y)\log(1 - \hat{y})]$. En clasificación multiclase se usa softmax, que produce una distribución sobre las clases, con la entropía cruzada categórica $-\sum_k y_k \log \hat{y}_k$.
    > <br><br>
    > **Por qué no lo son las demás.** a) Intercambia regresión y clasificación binaria, asignando entropía cruzada y sigmoide a una salida real; c) aplica softmax a la regresión y combina sigmoide con entropía cruzada categórica y la identidad con la binaria, emparejamientos incoherentes; d) usa la identidad para la clasificación multiclase y el MSE para la binaria, sin que la salida sea una probabilidad válida.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q11) y Cuestionario oficial 4.2 DL (Q34).

71. ¿Con qué se asocia más estrechamente el sobreajuste (overfitting)?

    - ( ) a) Con un modelo demasiado simple para una tarea compleja.
    - (x) b) Con un modelo que memoriza los datos de entrenamiento y funciona mal con datos nuevos.
    - ( ) c) Con una tasa de aprendizaje demasiado alta.
    - ( ) d) Con un tiempo de entrenamiento infinito.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** El sobreajuste (overfitting) se produce cuando un modelo se ajusta tanto a los datos de entrenamiento, incluido su ruido, que pierde capacidad de generalizar: el error de entrenamiento es muy bajo pero el de validación o test es alto. Suele deberse a un modelo demasiado complejo para la cantidad de datos disponible y se detecta comparando las curvas de entrenamiento y validación.
    > <br><br>
    > **Por qué es correcta la opción b.** Describe exactamente el fenómeno: el modelo memoriza los ejemplos de entrenamiento en lugar de aprender el patrón general, de modo que acierta en ellos y falla con datos nuevos.
    > <br><br>
    > **Por qué no lo son las demás.** a) Un modelo demasiado simple para una tarea compleja produce el fenómeno contrario, el subajuste (underfitting); c) una tasa de aprendizaje demasiado alta provoca oscilaciones o divergencia en la optimización, no memorización; d) entrenar durante mucho tiempo puede favorecer el sobreajuste, pero no lo define ni es condición necesaria.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q12).

72. ¿Qué función desempeña el término de sesgo (bias) en modelos lineales y redes neuronales?

    - ( ) a) Obliga a que todas las fronteras de decisión pasen por el origen de coordenadas.
    - (x) b) Desplaza las fronteras de decisión y aporta flexibilidad funcional al modelo.
    - ( ) c) Elimina por completo el sobreajuste durante el entrenamiento.
    - ( ) d) Normaliza automáticamente las variables de entrada al intervalo $[0, 1]$.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** El sesgo (bias) es el término independiente $w_0$ de un modelo lineal o de una neurona: $s = w_0 + \sum_{i=1}^{d} w_i x_i$. Sin él, la frontera de decisión $\mathbf{w}^\top\mathbf{x} = 0$ pasa obligatoriamente por el origen y la activación queda anclada en un valor fijo cuando la entrada es nula; con él, la frontera o la activación pueden desplazarse libremente.
    > <br><br>
    > **Por qué es correcta la opción b.** El sesgo traslada el hiperplano de decisión (o la curva de activación) sin cambiar su orientación, lo que amplía el conjunto de funciones representables y aporta al modelo una flexibilidad que no tendría con solo los pesos multiplicativos.
    > <br><br>
    > **Por qué no lo son las demás.** a) Es justo lo contrario: sin sesgo la frontera pasa por el origen, y el sesgo permite que no lo haga; c) el sesgo es un parámetro más del modelo y no tiene función regularizadora, por lo que no elimina el sobreajuste; d) la normalización de las entradas es una etapa de preprocesado (o una capa como batch normalization), no la función del sesgo.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q13).

73. Se muestran tres trayectorias del descenso por gradiente sobre una curva de error $E_{in}$ en función de los pesos: (1) pasos muy pequeños que bajan lentamente por la pared de la parábola; (2) pasos que saltan de un lado a otro del valle en zigzag; (3) pasos grandes al principio y cada vez más pequeños al acercarse al mínimo. Asocie: (A) $\eta$ demasiado pequeño, (B) $\eta$ demasiado grande, (C) $\eta$ adecuado.

    - ( ) a) A-2, B-1, C-3.
    - (x) b) A-1, B-2, C-3.
    - ( ) c) A-3, B-2, C-1.
    - ( ) d) A-1, B-3, C-2.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** En el descenso por gradiente, la tasa de aprendizaje $\eta$ determina el tamaño de cada paso, $\Delta\mathbf{w} = -\eta\,\nabla E_{in}$. Si es demasiado pequeña, la convergencia es muy lenta; si es demasiado grande, los pasos sobrepasan el mínimo, de modo que el algoritmo oscila o diverge; con un valor adecuado, los pasos son grandes al principio y se acortan al acercarse al mínimo porque el gradiente disminuye.
    > <br><br>
    > **Por qué es correcta la opción b.** La trayectoria 1, con pasos muy pequeños que bajan despacio por la pared, corresponde a $\eta$ demasiado pequeño (A); la 2, que salta en zigzag de un lado al otro del valle, a $\eta$ demasiado grande (B); y la 3, con pasos que decrecen hasta el mínimo, a $\eta$ adecuado (C). Resulta A-1, B-2, C-3.
    > <br><br>
    > **Por qué no lo son las demás.** a) Intercambia los casos de $\eta$ pequeño y grande, asociando el zigzag a pasos pequeños; c) asigna la convergencia correcta a un $\eta$ demasiado pequeño y la lentitud a un $\eta$ adecuado; d) atribuye la trayectoria de convergencia correcta a un $\eta$ demasiado grande, que en realidad produce oscilaciones.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q14).

74. ¿Qué esquema de validación es la forma más extrema de validación cruzada?

    - ( ) a) 5-fold CV.
    - (x) b) Leave-one-out (LOO).
    - ( ) c) Hold-out.
    - ( ) d) Solo bootstrap.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** La validación cruzada de $k$ particiones (k-fold) divide los $N$ datos en $k$ bloques; entrena $k$ veces, cada vez con $k - 1$ bloques, valida con el restante y promedia los $k$ resultados. Cuanto mayor es $k$, más datos se usan para entrenar en cada ronda y más entrenamientos se necesitan.
    > <br><br>
    > **Por qué es correcta la opción b.** Leave-one-out es el caso límite $k = N$: cada bloque contiene un único ejemplo, de modo que se entrena $N$ veces con $N - 1$ ejemplos y se valida cada vez con el ejemplo excluido. No se puede llevar la partición más lejos.
    > <br><br>
    > **Por qué no lo son las demás.** a) 5-fold usa solo $k = 5$, lejos del extremo $k = N$; c) hold-out hace una única partición fija y no rota los bloques, por lo que ni siquiera es validación cruzada; d) bootstrap es una técnica de remuestreo con reemplazo, no una validación cruzada por particiones.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q15).

75. Con conjuntos de datos muy pequeños y un entrenamiento barato, ¿qué estrategia de evaluación permite estimar con robustez el rendimiento y, a la vez, maximizar el número de ejemplos de entrenamiento?

    - ( ) a) 5-fold CV.
    - (x) b) Leave-one-out (LOO).
    - ( ) c) Hold-out.
    - ( ) d) Sin validación.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** La elección de la estrategia de evaluación es un compromiso entre fiabilidad de la estimación, cantidad de datos usados para entrenar y coste computacional. Con pocos datos interesa que cada entrenamiento use el máximo de ejemplos posible y promediar muchas evaluaciones; el inconveniente es el número de entrenamientos.
    > <br><br>
    > **Por qué es correcta la opción b.** Leave-one-out entrena con $N - 1$ ejemplos en cada ronda (el máximo posible) y promedia $N$ evaluaciones, lo que da una estimación con poco sesgo. Su coste, $N$ entrenamientos, es asumible precisamente porque el conjunto es pequeño y entrenar es barato.
    > <br><br>
    > **Por qué no lo son las demás.** a) 5-fold reserva un 20 % de los datos en cada ronda, por lo que no maximiza el número de ejemplos de entrenamiento; c) hold-out aparta una fracción de los datos de forma permanente y, con conjuntos pequeños, da una estimación muy dependiente de la partición concreta; d) sin validación no hay forma de estimar el rendimiento fuera de la muestra.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q16).

76. Al trabajar con modelos y conjuntos de datos muy grandes, ¿qué estrategia de evaluación es la más utilizada?

    - ( ) a) 5-fold CV.
    - ( ) b) Leave-one-out (LOO).
    - (x) c) Hold-out.
    - ( ) d) Sin validación.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** Con modelos y conjuntos de datos muy grandes, cada entrenamiento puede durar horas o días, por lo que repetirlo varias veces resulta prohibitivo. Al mismo tiempo, una partición de validación de tamaño modesto en proporción ya contiene suficientes ejemplos en términos absolutos para dar una estimación fiable.
    > <br><br>
    > **Por qué es correcta la opción c.** Hold-out separa una única vez los datos en entrenamiento, validación y test, y requiere un solo entrenamiento por configuración; con muchos datos la estimación obtenida es estable y el coste es el mínimo posible.
    > <br><br>
    > **Por qué no lo son las demás.** a) 5-fold multiplica por 5 el coste de entrenamiento, algo inasumible con modelos muy grandes y sin ganancia apreciable de fiabilidad; b) leave-one-out exigiría $N$ entrenamientos, completamente inviable con millones de ejemplos; d) prescindir de la validación impide seleccionar hiperparámetros y estimar la generalización.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q17).

77. ¿Qué se entiende por "data snooping" al evaluar o diseñar un modelo de Machine Learning?

    - ( ) a) Utilizar únicamente el subconjunto de entrenamiento para ajustar hiperparámetros.
    - (x) b) Cualquier filtración de información del conjunto de test hacia las decisiones de modelado o preprocesado.
    - ( ) c) Realizar validación cruzada de $k$ particiones sobre el bloque de entrenamiento.
    - ( ) d) Inicializar aleatoriamente los pesos antes de la primera época.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** El conjunto de test debe permanecer intacto hasta la evaluación final para que su error sea una estimación honesta de la generalización. El data snooping (fisgoneo de datos) se produce cuando información del test influye, directa o indirectamente, en alguna decisión del proceso: preprocesado, selección de características, elección de arquitectura o de hiperparámetros.
    > <br><br>
    > **Por qué es correcta la opción b.** Cualquier filtración del test hacia el modelado, como calcular la media y la desviación típica con todo el conjunto antes de separar el test o elegir el modelo según su resultado en test, hace que el modelo quede adaptado a esos datos y que la estimación final sea optimista.
    > <br><br>
    > **Por qué no lo son las demás.** a) Ajustar hiperparámetros solo con datos de entrenamiento (o validación) es la práctica correcta, no una filtración; c) aplicar validación cruzada dentro del bloque de entrenamiento es un procedimiento legítimo que no toca el test; d) la inicialización aleatoria de los pesos no usa información de ningún conjunto de datos.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q18 y Q19).

78. ¿Qué par diferencia correctamente una función de pérdida (loss function) frente a una métrica de evaluación?

    - ( ) a) La pérdida mide capacidad de generalización final y la métrica dirige los pasos de gradiente.
    - (x) b) La pérdida se optimiza directamente durante el entrenamiento (debe ser diferenciable) y la métrica evalúa el rendimiento en la tarea.
    - ( ) c) La pérdida se calcula solo en test y la métrica solo en entrenamiento.
    - ( ) d) Ambas funciones deben coincidir siempre de forma exacta.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** La función de pérdida es la que se minimiza durante el entrenamiento y, como se optimiza con descenso por gradiente, debe ser diferenciable (por ejemplo, la entropía cruzada o el MSE). La métrica es la medida con la que se juzga si el modelo resuelve bien la tarea (accuracy, F1, IoU, mAP) y suele ser más interpretable, aunque a menudo no sea diferenciable.
    > <br><br>
    > **Por qué es correcta la opción b.** Recoge esa división de papeles: la pérdida guía la actualización de los pesos y por eso ha de ser diferenciable; la métrica evalúa el rendimiento final en la tarea y no necesita serlo.
    > <br><br>
    > **Por qué no lo son las demás.** a) Invierte los papeles: es la pérdida la que dirige los pasos del gradiente y la métrica la que mide el rendimiento; c) ambas pueden calcularse en cualquier conjunto, y de hecho se monitorizan en entrenamiento y validación; d) no tienen por qué coincidir, pues una métrica como la accuracy no es diferenciable y se sustituye por la entropía cruzada para entrenar.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q20).

79. ¿Cuál es nuestro objetivo real en aprendizaje automático?

    - ( ) a) Minimizar la pérdida de entrenamiento.
    - ( ) b) Alcanzar gradiente cero.
    - (x) c) Generalizar a datos no vistos.
    - ( ) d) Maximizar el número de parámetros.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** El aprendizaje automático no persigue ajustar los datos disponibles, sino obtener un modelo que funcione bien con datos que nunca ha visto. Minimizar el error de entrenamiento $E_{in}$ es solo el medio: lo que importa es que el error fuera de la muestra $E_{out}$ sea bajo, lo que exige que $E_{in}$ sea pequeño y que $E_{out}$ se mantenga próximo a $E_{in}$.
    > <br><br>
    > **Por qué es correcta la opción c.** La generalización a datos no vistos es el objetivo real: un modelo útil debe acertar en los casos nuevos que encontrará en producción, no solo en los ejemplos con los que se entrenó.
    > <br><br>
    > **Por qué no lo son las demás.** a) Una pérdida de entrenamiento mínima puede ir acompañada de sobreajuste y mal rendimiento en datos nuevos; b) un gradiente nulo solo indica un punto crítico (mínimo local, punto de silla o el sobreajuste completo), no un buen modelo; d) aumentar el número de parámetros no es un fin y puede empeorar la generalización.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q21).

80. ¿Qué coeficientes deben emplearse para estandarizar o escalar las variables del conjunto de test y con qué objetivo principal se realiza el escalado de variables?

    - ( ) a) Los coeficientes calculados sobre el propio conjunto de test, para interpretar mejor el significado de cada rasgo.
    - (x) b) Los coeficientes calculados previamente sobre entrenamiento, con el fin de colocar las variables en rangos similares y acelerar la optimización.
    - ( ) c) Resulta indiferente usar estadísticas de entrenamiento o de test siempre que se conviertan a enteros.
    - ( ) d) Se calcula la media conjunta de entrenamiento y test para evitar sesgos de partición.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Escalar o estandarizar las variables ($x' = (x - \mu)/\sigma$) las coloca en rangos comparables, lo que evita que la superficie de error forme valles muy alargados y acelera la convergencia del descenso por gradiente. Los coeficientes $\mu$ y $\sigma$ forman parte del modelo: se estiman solo con los datos de entrenamiento y se aplican después, sin recalcularlos, a validación y test.
    > <br><br>
    > **Por qué es correcta la opción b.** El test simula datos nuevos que no estarían disponibles al entrenar, de modo que debe transformarse con $\mu_{\text{train}}$ y $\sigma_{\text{train}}$; y el objetivo del escalado es poner las variables en rangos similares para que la optimización sea más rápida y estable.
    > <br><br>
    > **Por qué no lo son las demás.** a) Calcular los coeficientes sobre el test usa información de ese conjunto y además aplica a test una transformación distinta de la que vio el modelo; el escalado tampoco busca mejorar la interpretación; c) no es indiferente, pues usar estadísticas del test es data snooping, y la conversión a enteros no guarda relación con ello; d) calcular la media conjunta de entrenamiento y test filtra información del test hacia el preprocesado, lo que también es data snooping.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q22 y Q23).

81. Suponiendo mini-batch gradient descent estándar recorriendo todo el conjunto una vez por época, si entrenamos con $10.000$ imágenes y tamaño de batch $8$, ¿cuántas iteraciones de actualización de pesos hay en una época?

    - ( ) a) 1
    - ( ) b) 10
    - ( ) c) 1000
    - (x) d) Ninguna de las anteriores (1250 iteraciones).

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** En el descenso por gradiente con mini-lotes (mini-batch), cada iteración calcula el gradiente sobre un lote de $B$ ejemplos y actualiza los pesos una vez. Una época es un recorrido completo del conjunto de entrenamiento, por lo que el número de iteraciones por época es $N/B$ (redondeado hacia arriba si la división no es exacta).
    > <br><br>
    > **Por qué es correcta la opción d.** Con $N = 10.000$ imágenes y $B = 8$: $10.000 / 8 = 1.250$, división exacta, luego hay 1250 actualizaciones de pesos por época, valor que no aparece en las opciones a, b ni c.
    > <br><br>
    > **Por qué no lo son las demás.** a) Una sola iteración por época corresponde al descenso por gradiente por lotes completo, con $B = N$; b) 10 iteraciones exigirían lotes de $10.000 / 10 = 1.000$ imágenes; c) 1000 iteraciones corresponderían a lotes de $10.000 / 1.000 = 10$ imágenes, no de 8.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q24).

82. ¿Qué afirmación sobre la elección del modelo según el tipo de datos es correcta?

    - ( ) a) El deep learning no es adecuado para datos secuenciales.
    - (x) b) Para datos tabulares, los modelos basados en árboles suelen tener el sesgo inductivo adecuado.
    - ( ) c) KNN está diseñado específicamente para explotar patrones espaciales en imágenes.
    - ( ) d) Un autoencoder suele ser la mejor opción para grafos.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** El sesgo inductivo de un modelo es el conjunto de suposiciones que incorpora sobre la estructura de los datos, y conviene que encaje con ella: las CNN explotan la localidad espacial de las imágenes, las redes recurrentes y los transformers la estructura secuencial, las redes de grafos las relaciones entre nodos, y los árboles de decisión las particiones por umbrales sobre variables heterogéneas.
    > <br><br>
    > **Por qué es correcta la opción b.** En datos tabulares, con columnas de naturaleza y escala distintas y sin estructura espacial, los métodos basados en árboles (random forest, gradient boosting) dividen el espacio con umbrales por variable, lo que se ajusta bien a este tipo de datos y suele dar muy buenos resultados.
    > <br><br>
    > **Por qué no lo son las demás.** a) El deep learning es muy adecuado para datos secuenciales mediante redes recurrentes o transformers; c) k-NN solo mide distancias entre vectores y no incorpora ningún sesgo hacia la estructura espacial de las imágenes; d) para grafos se usan redes neuronales de grafos (GNN), mientras que el autoencoder se emplea para aprender representaciones comprimidas o reconstruir datos.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q25).

83. En la imagen clásica de las curvas de aprendizaje se muestran dos pares de gráficas. Par (a): error frente a nº de ejemplos de entrenamiento, con el error de test bajando y el de entrenamiento subiendo hasta acercarse; y error frente a nº de parámetros, con el error de entrenamiento bajando siempre y el de test con forma de U. Par (b): las mismas curvas pero con los ejes intercambiados (la de forma convergente frente a nº de parámetros y la de U frente a nº de ejemplos). ¿Qué par es correcto?

    - (x) a) El par (a).
    - ( ) b) El par (b).
    - ( ) c) Los dos.
    - ( ) d) Ninguno.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** Las curvas de aprendizaje muestran cómo evolucionan los errores de entrenamiento y de test. Frente al número de ejemplos, el error de entrenamiento crece (cuesta más ajustar más datos) y el de test decrece (el modelo generaliza mejor), y ambos convergen. Frente al número de parámetros (capacidad), el error de entrenamiento decrece siempre, mientras que el de test dibuja una U: baja mientras se corrige el subajuste y sube cuando aparece el sobreajuste, reflejo del compromiso sesgo-varianza.
    > <br><br>
    > **Por qué es correcta la opción a.** El par (a) asigna las curvas convergentes al eje del número de ejemplos y la curva en U del test al eje del número de parámetros, lo que coincide con el comportamiento descrito.
    > <br><br>
    > **Por qué no lo son las demás.** b) El par (b) intercambia los ejes: al aumentar los parámetros el error de entrenamiento no sube hasta converger, sino que baja, y la U del test aparece con la capacidad, no con el número de ejemplos; c) no pueden ser correctos los dos, porque el par (b) contradice ese comportamiento; d) el par (a) sí es correcto.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q26) y Cuestionario oficial 4.2 DL (Q41).

84. Para una variable categórica no ordinal (por ejemplo, color = rojo, verde, azul), ¿qué codificación evita normalmente imponer un orden numérico arbitrario?

    - ( ) a) Asignar los enteros 0, 1 y 2 a las categorías.
    - (x) b) Usar one-hot encoding, con un indicador por categoría.
    - ( ) c) Asignar 10, 20 y 30 y estandarizar después los valores.
    - ( ) d) Aplicar una transformación seno/coseno.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Una variable categórica no ordinal toma valores sin orden natural, como los colores. Si se codifica con números, el modelo interpreta un orden y unas distancias entre categorías que no existen; la codificación one-hot lo evita creando una variable binaria por categoría, de modo que cada valor se representa con un único 1 y el resto 0.
    > <br><br>
    > **Por qué es correcta la opción b.** Con one-hot, rojo, verde y azul pasan a ser $(1,0,0)$, $(0,1,0)$ y $(0,0,1)$: todas las categorías quedan a la misma distancia entre sí ($\sqrt{2}$) y no se impone ningún orden.
    > <br><br>
    > **Por qué no lo son las demás.** a) Asignar 0, 1 y 2 sugiere que verde está entre rojo y azul y que la distancia de rojo a azul es el doble que a verde; c) asignar 10, 20 y 30 y estandarizar mantiene el mismo orden artificial, pues la estandarización solo cambia la escala; d) la transformación seno/coseno se usa para variables cíclicas (hora del día, ángulos), no para categorías sin orden.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q27).

85. Al usar early stopping para elegir la época de entrenamiento, ¿qué conjunto de datos se debe monitorizar normalmente?

    - ( ) a) El de test, para optimizar directamente la puntuación final que se va a reportar.
    - (x) b) El de validación, manteniendo intacto el de test.
    - ( ) c) Solo el de entrenamiento, porque la validación es innecesaria.
    - ( ) d) Todos los datos juntos tras cada época.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Early stopping es una técnica de regularización que detiene el entrenamiento cuando el error en un conjunto no usado para entrenar deja de mejorar, y conserva los pesos de la mejor época. Elegir esa época es una decisión de modelado, equivalente a elegir un hiperparámetro, por lo que debe tomarse sin consultar el conjunto de test.
    > <br><br>
    > **Por qué es correcta la opción b.** Se monitoriza el error de validación tras cada época y se detiene el entrenamiento cuando empieza a subir; el test se reserva intacto para una única evaluación final que estime la generalización sin sesgo.
    > <br><br>
    > **Por qué no lo son las demás.** a) Elegir la época mirando el test es data snooping y produce una estimación final optimista; c) el error de entrenamiento suele seguir bajando aunque el modelo sobreajuste, por lo que no sirve para detectar cuándo parar; d) mezclar todos los datos tras cada época incluye el test y el propio entrenamiento en la decisión, con los dos problemas anteriores.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q28).

86. ¿Qué afirmación distingue correctamente la regularización L1 frente a la L2?

    - (x) a) L1 tiende a producir pesos dispersos (anula pesos exactamente a cero), mientras que L2 reduce sus magnitudes de forma uniforme sin anularlos necesariamente.
    - ( ) b) L1 y L2 producen siempre exactamente los mismos parámetros óptimos.
    - ( ) c) L2 genera pesos exactamente nulos y L1 únicamente acota el sesgo $w_0$.
    - ( ) d) Ambas garantizan generalización perfecta en cualquier tamaño muestral.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** La regularización añade a la pérdida un término que penaliza el tamaño de los pesos: L1 suma sus valores absolutos, $\lambda\sum |w_i|$, y L2 sus cuadrados, $\lambda\sum w_i^2$. La región de pesos admisibles es un rombo en L1, con vértices sobre los ejes, y una esfera en L2, y esa geometría determina el tipo de solución.
    > <br><br>
    > **Por qué es correcta la opción a.** Las curvas de nivel del error suelen tocar el rombo de L1 en un vértice, donde varias coordenadas valen exactamente cero, por lo que L1 produce pesos dispersos y actúa como selección de variables. La esfera de L2 no tiene vértices: encoge todos los pesos hacia cero de forma proporcional, pero rara vez los anula del todo.
    > <br><br>
    > **Por qué no lo son las demás.** b) Las penalizaciones son distintas y, en general, conducen a óptimos distintos (dispersos con L1, pequeños pero no nulos con L2); c) invierte los papeles: es L1 la que anula pesos, y ninguna de las dos actúa únicamente sobre el sesgo $w_0$; d) la regularización reduce el sobreajuste, pero ninguna técnica garantiza una generalización perfecta.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q29).

87. ¿Qué muestra el fenómeno de double descent sobre el tamaño del modelo y la generalización?

    - ( ) a) Que el error de test siempre aumenta cuando el modelo tiene más parámetros.
    - ( ) b) Que el modelo más pequeño es siempre el que mejor generaliza.
    - (x) c) Que el error de test puede subir y después volver a bajar al aumentar la capacidad del modelo.
    - ( ) d) Que el error de entrenamiento debe aumentar de forma monótona con el tamaño del modelo.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** La visión clásica del compromiso sesgo-varianza predice que el error de test, al aumentar la capacidad, dibuja una U: baja mientras disminuye el subajuste y sube al aparecer el sobreajuste. El fenómeno de double descent muestra que, en modelos muy sobreparametrizados como las redes profundas, tras superar el umbral de interpolación (el punto en que el modelo ajusta perfectamente los datos de entrenamiento) el error de test vuelve a bajar.
    > <br><br>
    > **Por qué es correcta la opción c.** Describe la curva completa: el error de test baja, sube en torno al umbral de interpolación y vuelve a descender en el régimen sobreparametrizado, dando lugar a dos descensos.
    > <br><br>
    > **Por qué no lo son las demás.** a) El error de test no aumenta siempre con los parámetros: precisamente vuelve a bajar en el régimen sobreparametrizado; b) el double descent muestra que modelos mucho más grandes pueden generalizar mejor que los pequeños; d) el error de entrenamiento disminuye, no aumenta, con el tamaño del modelo, y llega a cero en el umbral de interpolación.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q30).

88. ¿Cuál de los siguientes modelos es lineal respecto a sus pesos entrenables?

    - (x) a) $y = w_0 + w_1x_1 + w_2x_2^2$
    - ( ) b) $y = w_0 + w_1^2x_1 + w_2x_2$
    - ( ) c) $y = w_0 + w_1w_2x_1 + w_3x_2$
    - ( ) d) $y = w_0 + \sin(w_1x_1) + w_2x_2$

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** Un modelo es lineal respecto a sus pesos cuando la salida es una combinación lineal de ellos: $y = \sum_i w_i\,\phi_i(\mathbf{x})$, donde las $\phi_i$ son funciones fijas de la entrada, que pueden ser no lineales en $\mathbf{x}$. Lo determinante es cómo aparecen los pesos: cada uno debe intervenir con exponente 1, sin multiplicarse por otros pesos ni estar dentro de una función no lineal.
    > <br><br>
    > **Por qué es correcta la opción a.** En $y = w_0 + w_1x_1 + w_2x_2^2$ cada peso multiplica a una función fija de la entrada ($1$, $x_1$ y $x_2^2$); el cuadrado afecta a la variable, no al peso, de modo que el modelo es lineal en $(w_0, w_1, w_2)$ aunque sea no lineal en $x_2$.
    > <br><br>
    > **Por qué no lo son las demás.** b) El término $w_1^2x_1$ eleva un peso al cuadrado, lo que rompe la linealidad en $w_1$; c) el producto $w_1w_2$ de dos pesos no es lineal en ellos; d) el peso $w_1$ aparece dentro de $\sin(w_1x_1)$, una función no lineal.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q31).

89. Considere una red de dos capas con activaciones identidad y sin sesgos: $y = w_2(w_1 x)$. ¿Qué afirmación es correcta?

    - ( ) a) Es lineal en $x$ y lineal en $(w_1, w_2)$.
    - (x) b) Es lineal en $x$, pero no lineal en $(w_1, w_2)$.
    - ( ) c) Es no lineal en $x$, pero lineal en $(w_1, w_2)$.
    - ( ) d) Es no lineal tanto en $x$ como en $(w_1, w_2)$.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Una función es lineal en un conjunto de variables si cumple la superposición: $f(a\mathbf{u} + b\mathbf{v}) = a f(\mathbf{u}) + b f(\mathbf{v})$. La linealidad puede analizarse por separado respecto a la entrada $x$ y respecto a los pesos; apilar capas con activación identidad mantiene la linealidad en la entrada, pero introduce productos de pesos.
    > <br><br>
    > **Por qué es correcta la opción b.** Respecto a $x$, $y = w_2(w_1x) = (w_2w_1)x$ es una recta que pasa por el origen con pendiente $w_2w_1$, luego es lineal. Respecto a los pesos aparece el producto $w_1w_2$: si se multiplican ambos por 2, la salida se multiplica por $2 \cdot 2 = 4$ y no por 2, lo que incumple la homogeneidad, así que no es lineal en $(w_1, w_2)$.
    > <br><br>
    > **Por qué no lo son las demás.** a) La salida no es lineal en los pesos, pues contiene el producto $w_1w_2$; c) la salida sí es lineal en $x$, y no lo es en los pesos, justo al contrario de lo que afirma; d) con activaciones identidad la red es lineal en $x$, por lo que no es no lineal en ambos.
    > <br><br>
    > Fuente: Cuestionario oficial 3.1 Intro ML (Q32).

<!-- Tema 4 · Deep Learning y Redes Convolucionales (CNNs) · Cuestionarios de clase del profesor (PRADO) -->

90. Se muestra una red de 9 capas totalmente conectadas (cada unidad de una capa se conecta con todas las de la siguiente). Cada unidad es un perceptrón que calcula $w_0 + w_1x_1 + w_2x_2$ y aplica una activación, y la red incorpora además batch normalization y dropout. ¿Puede considerarse esta arquitectura una ConvNet?

    - ( ) a) Sí, porque usa batch normalization y dropout, que son propios de las ConvNets.
    - (x) b) No, porque es un perceptrón multicapa totalmente conectado: no tiene capas convolucionales con conectividad local y pesos compartidos.
    - ( ) c) Sí, porque toda red profunda con más de cinco capas es una ConvNet.
    - ( ) d) Solo si la activación de cada unidad es un escalón.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Una red convolucional (ConvNet) se caracteriza por sus capas convolucionales, en las que cada unidad se conecta solo a una región local de la entrada (conectividad local) y el mismo filtro se aplica en todas las posiciones (pesos compartidos). Un perceptrón multicapa, en cambio, conecta cada unidad con todas las de la capa anterior mediante pesos independientes.
    > <br><br>
    > **Por qué es correcta la opción b.** La red descrita tiene 9 capas totalmente conectadas formadas por perceptrones que calculan $w_0 + w_1x_1 + w_2x_2$ y aplican una activación. No hay filtros que se deslicen ni pesos compartidos, de modo que se trata de un perceptrón multicapa y no de una ConvNet, aunque incorpore batch normalization y dropout.
    > <br><br>
    > **Por qué no lo son las demás.** a) Batch normalization y dropout se emplean en cualquier tipo de red y no son exclusivos de las ConvNets; c) la profundidad no define el tipo de red, ya que existen perceptrones multicapa profundos sin ninguna convolución; d) la función de activación tampoco determina si una red es convolucional, que depende del tipo de conexión entre capas.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q1).

91. ¿Qué capa está diseñada tradicionalmente para reducir la resolución espacial en una ConvNet?

    - ( ) a) La capa convolucional.
    - (x) b) La capa de pooling.
    - ( ) c) La capa totalmente conectada.
    - ( ) d) La capa de batch normalization.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** El pooling resume cada vecindario del mapa de características mediante una operación fija, como el máximo (max pooling) o la media (average pooling). Con ventanas $2\times 2$ y stride 2 reduce a la mitad el alto y el ancho, lo que disminuye el coste de las capas siguientes, amplía el campo receptivo y aporta cierta tolerancia a pequeños desplazamientos, sin añadir parámetros.
    > <br><br>
    > **Por qué es correcta la opción b.** La capa de pooling es la que, en las arquitecturas clásicas (LeNet, AlexNet, VGG), se intercala entre bloques convolucionales con el propósito específico de reducir la resolución espacial.
    > <br><br>
    > **Por qué no lo son las demás.** a) La convolución puede reducir la resolución si se usa stride mayor que 1, pero su propósito principal es extraer características, no submuestrear; c) la capa totalmente conectada trabaja sobre vectores ya aplanados y no tiene estructura espacial que reducir; d) batch normalization normaliza las activaciones y mantiene intactas sus dimensiones.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q2).

92. En una ConvNet, ¿cuál es el propósito principal de la función de activación que suele colocarse tras las capas convolucionales y totalmente conectadas?

    - ( ) a) Entrenar más rápido.
    - (x) b) Introducir no linealidad.
    - ( ) c) Mejorar la regularización.
    - ( ) d) Normalizar los datos de entrada.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Una capa convolucional o totalmente conectada es una transformación lineal (más un sesgo), y la composición de transformaciones lineales es otra transformación lineal: $W_2(W_1x) = (W_2W_1)x$. Las funciones de activación no lineales, como ReLU, sigmoide o tangente hiperbólica, rompen esa linealidad y permiten que la red aproxime funciones complejas.
    > <br><br>
    > **Por qué es correcta la opción b.** Sin activaciones, una red de muchas capas equivaldría a una sola capa lineal y no podría modelar relaciones no lineales entre los píxeles y las clases. El propósito principal de colocar una activación tras cada capa es, por tanto, introducir no linealidad.
    > <br><br>
    > **Por qué no lo son las demás.** a) Algunas activaciones como ReLU facilitan el entrenamiento, pero eso es un efecto secundario y no su función principal; c) la regularización corresponde a técnicas como dropout, weight decay o data augmentation, no a la activación; d) la normalización de los datos se realiza en el preprocesado o con capas como batch normalization.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q3).

93. ¿Cuál es el propósito principal del kernel (filtro) en una capa convolucional?

    - ( ) a) Reducir la dimensionalidad.
    - (x) b) Extraer características.
    - ( ) c) Regularizar el modelo.
    - ( ) d) Calcular el gradiente.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Un kernel o filtro convolucional es un pequeño conjunto de pesos que se desliza sobre la entrada calculando en cada posición un producto escalar con el vecindario correspondiente. El resultado es un mapa de características que indica dónde aparece el patrón al que responde el filtro; en las primeras capas suelen ser bordes y texturas, y en las profundas, partes de objetos.
    > <br><br>
    > **Por qué es correcta la opción b.** Los pesos de cada filtro se aprenden durante el entrenamiento para responder a patrones útiles para la tarea, de modo que el propósito principal del kernel es extraer características de la entrada.
    > <br><br>
    > **Por qué no lo son las demás.** a) La reducción de dimensionalidad la realizan el pooling o el stride, no el filtro como tal; c) la regularización se consigue con técnicas como dropout o weight decay, no con el kernel; d) el gradiente se calcula mediante retropropagación durante el entrenamiento y no es la función del filtro.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q4).

94. ¿Cuál de las siguientes afirmaciones sobre el transfer learning en ConvNets es cierta?

    - ( ) a) Requiere reentrenar todo el modelo desde cero.
    - ( ) b) Necesita fijar manualmente algunos de los filtros.
    - (x) c) Implica usar modelos preentrenados.
    - ( ) d) Solo puede aplicarse a redes poco profundas.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** El transfer learning consiste en reutilizar el conocimiento aprendido en una tarea de origen, normalmente con un gran conjunto de datos como ImageNet, para resolver otra tarea. En las ConvNets se toman los pesos de un modelo preentrenado y se usan como extractor de características (congelándolos) o como punto de partida para un ajuste fino (fine-tuning), sustituyendo la cabeza de salida.
    > <br><br>
    > **Por qué es correcta la opción c.** Sin un modelo previamente entrenado no hay conocimiento que transferir; el transfer learning implica, por definición, partir de un modelo preentrenado.
    > <br><br>
    > **Por qué no lo son las demás.** a) Reentrenar todo desde cero es lo opuesto al transfer learning, cuyo objetivo es aprovechar los pesos ya aprendidos; b) los filtros se aprenden automáticamente y, como mucho, algunas capas se congelan, pero no se fijan a mano; d) se aplica habitualmente con redes muy profundas como VGG o ResNet.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q5).

95. ¿Para qué sirve el parámetro "stride" de una capa convolucional?

    - ( ) a) Controlar la tasa de aprendizaje.
    - ( ) b) Definir el tamaño del kernel.
    - ( ) c) Indicar el número de filtros.
    - (x) d) Fijar el tamaño del paso con el que se desliza el kernel.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** El stride $S$ es el número de píxeles que avanza el filtro entre dos posiciones consecutivas al recorrer la entrada. Interviene en el tamaño de salida $\lfloor (N + 2P - F)/S \rfloor + 1$, de modo que un stride mayor que 1 submuestrea la salida.
    > <br><br>
    > **Por qué es correcta la opción d.** El stride fija el tamaño del paso con el que se desliza el kernel: con $S = 1$ el filtro se evalúa en cada píxel y con $S = 2$ se salta uno de cada dos, lo que reduce aproximadamente a la mitad cada dimensión espacial.
    > <br><br>
    > **Por qué no lo son las demás.** a) La tasa de aprendizaje es un hiperparámetro del optimizador y no de la capa convolucional; b) el tamaño del kernel es un parámetro distinto ($F$ en la fórmula); c) el número de filtros determina los canales de salida y tampoco depende del stride.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q6).

96. ¿Qué papel desempeña el data augmentation en el entrenamiento de redes profundas?

    - ( ) a) Aumentar la complejidad del modelo.
    - (x) b) Mejorar la generalización.
    - ( ) c) Reducir el número de parámetros.
    - ( ) d) Acelerar el entrenamiento.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** El data augmentation genera, a partir de cada imagen de entrenamiento, variantes plausibles mediante transformaciones aleatorias (giros, recortes, volteos, cambios de brillo o color) que conservan la etiqueta. Con ello se amplía de forma efectiva la diversidad del conjunto de entrenamiento y el modelo aprende a ser robusto frente a esas variaciones, lo que actúa como regularización.
    > <br><br>
    > **Por qué es correcta la opción b.** Al ver el mismo objeto en condiciones distintas, la red no puede memorizar los ejemplos concretos y se ve obligada a aprender características más generales, lo que reduce el sobreajuste y mejora la generalización a datos no vistos.
    > <br><br>
    > **Por qué no lo son las demás.** a) El aumento de datos no modifica la arquitectura ni la complejidad del modelo; c) tampoco cambia el número de parámetros, que depende únicamente de las capas; d) no acelera el entrenamiento, sino que suele ralentizarlo por el coste de generar las transformaciones y porque la red tarda más en ajustarse.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q7).

97. ¿A qué se refiere el término "padding" en una capa convolucional?

    - ( ) a) A añadir capas extra al modelo.
    - ( ) b) A imputar datos ausentes.
    - (x) c) A añadir valores alrededor del volumen de entrada.
    - ( ) d) A normalizar los datos de entrada.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** El padding consiste en añadir un borde de valores, normalmente ceros, alrededor de la entrada antes de convolucionar. Sin él, cada convolución reduce el tamaño espacial en $F-1$ píxeles y los píxeles del borde intervienen en menos productos que los centrales; con padding $P = (F-1)/2$ y stride 1 se conserva el tamaño (modo «same»).
    > <br><br>
    > **Por qué es correcta la opción c.** El padding se define precisamente como la adición de valores alrededor del volumen de entrada, lo que permite controlar el tamaño de la salida y que la información de los bordes también se procese.
    > <br><br>
    > **Por qué no lo son las demás.** a) Añadir capas modifica la arquitectura y no tiene relación con el relleno de bordes; b) la imputación de datos ausentes es una técnica de preprocesado distinta; d) la normalización ajusta la escala de los valores de entrada, mientras que el padding modifica su tamaño espacial.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q8).

98. En una ConvNet, ¿cuál es el propósito de la activación softmax en la capa de salida?

    - ( ) a) Introducir no linealidad.
    - ( ) b) Normalizar la salida en probabilidades (no necesariamente calibradas) en un problema de regresión.
    - ( ) c) Acelerar la convergencia del entrenamiento.
    - ( ) d) Normalizar la salida en probabilidades (necesariamente calibradas) en un problema de clasificación.
    - (x) e) Ninguna de las anteriores.

    > **Correcta: e.**
    > <br><br>
    > **Fundamento teórico.** La función softmax transforma un vector de puntuaciones $z$ en $\text{softmax}(z)_i = e^{z_i}/\sum_j e^{z_j}$, valores positivos que suman 1 y pueden interpretarse como probabilidades de pertenencia a cada clase. Se usa en la salida de los problemas de clasificación, pero esas probabilidades no tienen por qué estar calibradas: una confianza de 0,9 no implica que la predicción acierte el 90 % de las veces, y las redes profundas suelen ser sobreconfiadas.
    > <br><br>
    > **Por qué es correcta la opción e.** El propósito de softmax es convertir las salidas en una distribución de probabilidad (no necesariamente calibrada) en un problema de clasificación. Ninguna de las opciones a-d recoge esa descripción completa y correcta, de modo que la respuesta es e.
    > <br><br>
    > **Por qué no lo son las demás.** a) Aunque softmax es una función no lineal, su papel en la capa de salida no es aportar no linealidad, sino normalizar las puntuaciones en probabilidades; b) habla de regresión, donde la salida es un valor continuo y no se emplea softmax; c) acelerar la convergencia no es la función de softmax; d) exige que las probabilidades estén necesariamente calibradas, lo que softmax no garantiza.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q9).

99. Una operación transforma el mapa $4\times 4$ con filas $[12, 20, 30, 0]$, $[8, 12, 2, 0]$, $[34, 70, 37, 4]$ y $[112, 100, 25, 12]$ en el mapa $2\times 2$ con filas $[13, 8]$ y $[79, 20]$ (el valor 20 es 19,5 redondeado), trabajando sobre bloques $2\times 2$ sin solapamiento. ¿Qué operación es y cuántos parámetros (pesos) adicionales añade al entrenamiento?

    - ( ) a) Max pooling $2\times 2$; 0 parámetros.
    - (x) b) Average pooling $2\times 2$; 0 parámetros.
    - ( ) c) Convolución $2\times 2$ con stride 2; 4 parámetros.
    - ( ) d) Average pooling $2\times 2$; 4 parámetros.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** El pooling resume cada bloque del mapa de características mediante una operación fija: el máximo (max pooling) o la media aritmética (average pooling). Con bloques $2\times 2$ sin solapamiento (stride 2) un mapa $4\times 4$ se reduce a $2\times 2$. Al ser una operación fija, el pooling no tiene pesos que aprender.
    > <br><br>
    > **Por qué es correcta la opción b.** Cada salida coincide con la media de su bloque: $(12+20+8+12)/4 = 52/4 = 13$; $(30+0+2+0)/4 = 32/4 = 8$; $(34+70+112+100)/4 = 316/4 = 79$; $(37+4+25+12)/4 = 78/4 = 19{,}5 \approx 20$. Se trata, por tanto, de un average pooling $2\times 2$, que no añade ningún parámetro.
    > <br><br>
    > **Por qué no lo son las demás.** a) El max pooling daría $[20, 30]$ y $[112, 37]$, no los valores del enunciado; c) aunque una convolución con los cuatro pesos iguales a $1/4$ produciría el mismo resultado, esa operación tendría pesos aprendibles, mientras que la descrita es una media fija; d) identifica bien la operación, pero el average pooling no tiene parámetros entrenables.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q10).

100. ¿Cuál de las siguientes afirmaciones sobre Dropout es incorrecta?

    - ( ) a) Dropout es principalmente una técnica de regularización.
    - ( ) b) No introduce ningún parámetro (peso) adicional.
    - ( ) c) No tiene mucho sentido usar $p = 1$.
    - ( ) d) En los frameworks habituales, entrenar con dropout suele ser más lento que sin él.
    - (x) e) Solo puede usarse con capas totalmente conectadas.

    > **Correcta: e.**
    > <br><br>
    > **Fundamento teórico.** Dropout es una técnica de regularización que, en cada iteración de entrenamiento, anula aleatoriamente cada unidad con probabilidad $p$, de modo que la red no puede depender de neuronas concretas. Su único hiperparámetro es $p$ y no añade pesos; puede aplicarse sobre la salida de cualquier tipo de capa, incluidas las convolucionales (en ese caso, a menudo, anulando canales completos).
    > <br><br>
    > **Por qué es correcta la opción e.** Se pide la afirmación incorrecta, y lo es decir que dropout solo puede usarse con capas totalmente conectadas: también se aplica a mapas de características convolucionales, por ejemplo mediante variantes como el spatial dropout.
    > <br><br>
    > **Por qué no lo son las demás.** a) Es cierta, porque el objetivo principal de dropout es reducir el sobreajuste; b) es cierta, ya que solo aplica una máscara aleatoria y no tiene pesos propios; c) es cierta, porque con $p = 1$ se anularían todas las unidades y no llegaría ninguna información a la capa siguiente; d) es cierta, porque generar y aplicar las máscaras aleatorias añade coste y la red suele necesitar más iteraciones para converger.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q12).

101. Unas curvas de pérdida durante 100 épocas muestran que la de entrenamiento baja de 1,05 a unos 0,40 y se estabiliza, mientras que la de validación está desde el principio en torno a 0,2, siempre bastante por debajo de la de entrenamiento. ¿Cuál sería su diagnóstico?

    - ( ) a) Sobreajuste al conjunto de entrenamiento; hace falta regularización.
    - ( ) b) Arranque lento por una mala inicialización de los pesos.
    - ( ) c) Subajuste: el modelo es demasiado simple y no aprende casi nada del entrenamiento.
    - (x) d) Conjunto de validación inadecuado o poco representativo (parece mucho más fácil que el de entrenamiento).

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** En condiciones normales la pérdida de validación es igual o algo superior a la de entrenamiento, porque el modelo se ajusta a los datos con los que aprende. Si la validación resulta mucho mejor desde la primera época y lo sigue siendo durante todo el entrenamiento, el problema suele estar en los datos de validación: son más fáciles, menos variados o no representan bien el problema.
    > <br><br>
    > **Por qué es correcta la opción d.** La pérdida de entrenamiento baja de 1,05 a 0,40, de modo que el modelo aprende, mientras que la de validación está en torno a 0,2 desde el principio, antes de que el modelo haya podido aprender gran cosa. Ese comportamiento solo se explica si el conjunto de validación es mucho más sencillo o poco representativo respecto al de entrenamiento.
    > <br><br>
    > **Por qué no lo son las demás.** a) En el sobreajuste la pérdida de validación queda por encima de la de entrenamiento y tiende a subir, lo contrario de lo observado; b) una mala inicialización causaría un arranque lento de ambas curvas, pero no una validación mejor que el entrenamiento desde el inicio; c) en el subajuste las pérdidas se mantendrían altas, mientras que aquí la de entrenamiento baja claramente hasta 0,40.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q13).

102. En unas curvas de pérdida frente a iteraciones (hasta unas 1700), entrenamiento y validación bajan juntas desde 4,6 hasta algo más de 3 y casi se solapan; al final la de entrenamiento sigue bajando lentamente y la de validación se aplana un poco por encima. ¿Cuál sería su diagnóstico?

    - ( ) a) Sobreajuste: modelo demasiado grande o conjunto de datos demasiado pequeño.
    - (x) b) Subajuste: el modelo quizá necesita más entrenamiento o más capacidad.
    - ( ) c) Tasa de aprendizaje quizá demasiado grande.
    - ( ) d) Las curvas muestran un buen ajuste y no hace falta entrenar más.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Las curvas de aprendizaje permiten distinguir tres situaciones típicas: subajuste, con ambas pérdidas altas y juntas porque el modelo aún no ha captado los patrones; sobreajuste, cuando la pérdida de entrenamiento sigue bajando y la de validación se separa y sube; y buen ajuste, cuando ambas son bajas y se estabilizan. Un learning rate excesivo se manifiesta, en cambio, en curvas inestables u oscilantes.
    > <br><br>
    > **Por qué es correcta la opción b.** Las pérdidas bajan juntas de 4,6 a algo más de 3, un valor todavía alto, y casi se solapan; al final la de entrenamiento sigue bajando lentamente y la de validación apenas se aplana un poco por encima, sin subir. El modelo todavía no ha aprendido lo suficiente, por lo que se trata de subajuste y conviene entrenar más tiempo o aumentar la capacidad.
    > <br><br>
    > **Por qué no lo son las demás.** a) No hay sobreajuste, porque la pérdida de validación no sube ni se separa claramente de la de entrenamiento; c) un learning rate demasiado grande produciría curvas inestables o crecientes, mientras que aquí descienden de forma suave; d) una pérdida superior a 3 que sigue bajando indica que el modelo puede mejorar todavía, así que no es un buen ajuste.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q14).

103. Una curva de pérdida de entrenamiento en escala logarítmica, a lo largo de unas 1100 épocas, baja en conjunto pero presenta picos bruscos que se repiten de forma periódica. ¿Cuál sería su diagnóstico?

    - ( ) a) Los gradientes no se aplican a los pesos.
    - ( ) b) Se aplica el negativo de los gradientes.
    - ( ) c) La tasa de aprendizaje quizá es demasiado pequeña.
    - (x) d) No se barajan los datos tras cada época (patrones periódicos en la pérdida) o la tasa de aprendizaje es quizá demasiado grande.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** La curva de pérdida de entrenamiento es una herramienta de diagnóstico: su forma refleja cómo se están actualizando los pesos. Con descenso por gradiente estocástico por minilotes, cada iteración usa un subconjunto distinto de datos, de modo que la curva presenta ruido; sin embargo, ese ruido debería ser aleatorio y no repetirse con un patrón fijo. Si los datos no se barajan al comienzo de cada época, los minilotes son idénticos en todas las épocas y aparecen en el mismo orden, por lo que los lotes especialmente difíciles provocan picos en los mismos puntos de cada época; por su parte, una tasa de aprendizaje $\eta$ demasiado grande produce pasos $w \leftarrow w - \eta \nabla L$ que sobrepasan el mínimo y generan saltos bruscos en la pérdida.
    > <br><br>
    > **Por qué es correcta la opción d.** La curva desciende en conjunto, lo que indica que el gradiente se aplica correctamente y en la dirección adecuada, pero muestra picos que se repiten con periodicidad; esa periodicidad delata que la secuencia de minilotes se repite en cada época (falta de barajado), y la brusquedad de los picos es compatible además con una tasa de aprendizaje excesiva, que amplifica el efecto de los lotes difíciles.
    > <br><br>
    > **Por qué no lo son las demás.** a) Si los gradientes no se aplicaran a los pesos, la pérdida permanecería aproximadamente constante y no descendería en conjunto; b) aplicar el negativo del gradiente equivale a ascender por la función de pérdida, por lo que esta aumentaría o divergiría en lugar de bajar; c) una tasa de aprendizaje demasiado pequeña produce un descenso lento y suave, sin picos bruscos ni patrones periódicos.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q15).

104. En unas curvas de pérdida durante 100 épocas, la de entrenamiento baja rápido de 1,1 a unos 0,4 y se queda estable, mientras que la de validación oscila de forma muy irregular entre 0,35 y 0,6 sin ninguna tendencia, sin relación aparente con la de entrenamiento. ¿Cuál sería su diagnóstico?

    - ( ) a) Sobreajuste: hay una gran brecha de generalización entre entrenamiento y validación.
    - (x) b) Conjunto de validación inadecuado o poco representativo.
    - ( ) c) Subajuste: el modelo es demasiado simple y no aprende el conjunto de entrenamiento.
    - ( ) d) Tasa de aprendizaje quizá demasiado grande.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** El conjunto de validación sirve para estimar el rendimiento del modelo sobre datos no vistos, por lo que debe ser representativo de la distribución real y lo bastante grande. Cuando contiene pocos ejemplos, la estimación del error tiene una varianza elevada (pequeños cambios en el modelo alteran mucho la métrica) y aumenta la probabilidad de que algunas clases, en especial las minoritarias, estén mal representadas o ausentes. En ese caso la curva de validación deja de reflejar lo que ocurre en el entrenamiento.
    > <br><br>
    > **Por qué es correcta la opción b.** La pérdida de entrenamiento baja de 1,1 a 0,4 y se estabiliza, señal de que el modelo aprende; sin embargo, la de validación oscila entre 0,35 y 0,6 sin tendencia alguna y sin correlación con la de entrenamiento, llegando incluso a quedar por debajo de ella en algunos tramos. Ese comportamiento errático y descorrelacionado es característico de un conjunto de validación pequeño o poco representativo, cuya métrica tiene tanta varianza que no informa sobre la capacidad de generalización.
    > <br><br>
    > **Por qué no lo son las demás.** a) El sobreajuste se manifiesta como una brecha sistemática y creciente, con la validación por encima del entrenamiento y normalmente subiendo, no como oscilaciones sin tendencia que a veces quedan por debajo; c) en el subajuste la pérdida de entrenamiento se mantiene alta, mientras que aquí baja con claridad hasta 0,4; d) una tasa de aprendizaje excesiva haría inestable también la curva de entrenamiento, que en este caso es suave y estable.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q16).

105. Se entrena dos veces la misma arquitectura con la misma estrategia; solo cambia el batch size, que es 2 en un caso y 128 en el otro. En el entrenamiento (a) el eje de la gráfica llega a unas 27000 iteraciones en 5 épocas, la pérdida es muy ruidosa y cada época tarda unos 3:40 minutos; en el (b) el eje llega a unas 440 iteraciones, la curva es suave y cada época tarda unos 22 segundos. ¿Qué batch size corresponde a cada uno?

    - (x) a) (a) con $bs = 2$ y (b) con $bs = 128$.
    - ( ) b) (a) con $bs = 128$ y (b) con $bs = 2$.
    - ( ) c) Los dos con el mismo batch size.
    - ( ) d) No puede deducirse de las gráficas.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** El tamaño de lote (batch size, $bs$) determina cuántas imágenes se usan para estimar el gradiente en cada iteración. El número de iteraciones por época es $\lceil N/bs \rceil$, de modo que un lote pequeño implica muchas más actualizaciones por época. Además, el gradiente estimado con pocos ejemplos tiene más varianza, lo que hace la curva de pérdida más ruidosa, y aprovecha peor el paralelismo de la GPU, por lo que cada época tarda más; un lote grande promedia el gradiente sobre más ejemplos y suaviza la curva.
    > <br><br>
    > **Por qué es correcta la opción a.** En (a) hay unas $27000/5 = 5400$ iteraciones por época; con $bs = 2$ eso corresponde a $N \approx 5400 \cdot 2 = 10800$ imágenes, y con ese mismo conjunto y $bs = 128$ resultarían $\lceil 10800/128 \rceil = \lceil 84{,}4 \rceil = 85$ iteraciones por época, unas $425$ en 5 épocas, del mismo orden que las aproximadamente 440 de (b). A ello se suma que (a) es muy ruidosa y tarda unos 220 s por época frente a los 22 s de (b), lo que encaja con lotes pequeños en (a) y grandes en (b).
    > <br><br>
    > **Por qué no lo son las demás.** b) Asignar $bs = 128$ a (a) exigiría un conjunto de unas $5400 \cdot 128 \approx 691000$ imágenes, incompatible con las pocas iteraciones de (b) usando $bs = 2$, y contradice que la curva de lote grande sea la suave; c) con el mismo batch size ambos entrenamientos tendrían el mismo número de iteraciones por época y un tiempo similar, no una diferencia de un factor 60 en iteraciones; d) el número de iteraciones, el ruido de la curva y el tiempo por época permiten deducirlo sin ambigüedad.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q17).

106. En unas curvas de pérdida a lo largo de 50 épocas, la de validación está siempre ligeramente por debajo de la de entrenamiento (las dos bajan de 1,07 a unos 0,87). ¿Cuáles son algunas de las razones principales? (A) La tasa de aprendizaje es quizá demasiado alta. (B) Es lo habitual con Adam y convendría cambiar a AdamW. (C) Quizá se entrena con dropout, que sacrifica precisión en entrenamiento a cambio de robustez en validación. (D) Quizá el data augmentation hace el entrenamiento más difícil que la validación.

    - ( ) a) Solo A y B.
    - ( ) b) Solo C.
    - (x) c) C y D.
    - ( ) d) A, C y D.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** Algunas técnicas de regularización solo actúan durante el entrenamiento. El dropout desactiva aleatoriamente unidades en cada iteración de entrenamiento, pero en inferencia se usan todas, de modo que la red evaluada en validación es más capaz que la que se evalúa al calcular la pérdida de entrenamiento. El aumento de datos (data augmentation) aplica transformaciones (giros, recortes, cambios de color) solo a las imágenes de entrenamiento, que resultan así más difíciles que las de validación, que se presentan sin alterar. Ambas causas pueden hacer que la pérdida de validación quede por debajo de la de entrenamiento.
    > <br><br>
    > **Por qué es correcta la opción c.** Las afirmaciones C y D describen precisamente esos dos mecanismos: el dropout sacrifica rendimiento en entrenamiento a cambio de robustez en validación, y el aumento de datos hace la tarea de entrenamiento más difícil que la de validación. Ambos explican que la curva de validación quede de forma sistemática ligeramente por debajo de la de entrenamiento mientras las dos descienden juntas.
    > <br><br>
    > **Por qué no lo son las demás.** a) Incluye A y B, que son falsas: una tasa de aprendizaje alta provoca inestabilidad u oscilaciones, no una validación sistemáticamente mejor, y la diferencia entre Adam y AdamW (el modo de aplicar el decaimiento de pesos) no produce este fenómeno; b) se queda solo con C y omite D, que es igualmente una causa válida; d) añade A, que como se ha indicado no explica que la validación esté por debajo del entrenamiento.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q18).

107. Con un conjunto de 60.000 imágenes y minibatches de 64 imágenes, ¿cuántas iteraciones hacen falta para completar una época (con la opción por defecto de PyTorch, que no descarta el último lote incompleto)?

    - ( ) a) 937
    - (x) b) 938
    - ( ) c) 64
    - ( ) d) 60.000

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Una época es una pasada completa por todo el conjunto de entrenamiento, y una iteración es una actualización de pesos realizada con un minilote. El número de iteraciones por época es $\lceil N / bs \rceil$ si se conserva el último lote incompleto (opción por defecto de PyTorch, `drop_last=False`) y $\lfloor N / bs \rfloor$ si se descarta (`drop_last=True`).
    > <br><br>
    > **Por qué es correcta la opción b.** $60000 / 64 = 937{,}5$, es decir, $937$ lotes completos de 64 imágenes ($937 \cdot 64 = 59968$) y un último lote con $60000 - 59968 = 32$ imágenes. Como por defecto no se descarta, hay $937 + 1 = 938$ iteraciones por época.
    > <br><br>
    > **Por qué no lo son las demás.** a) 937 sería el resultado con `drop_last=True`, descartando el último lote incompleto, lo que contradice el enunciado; c) 64 es el tamaño del minilote, no el número de iteraciones; d) 60.000 es el número de imágenes y solo coincidiría con las iteraciones si el lote fuera de una única imagen.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q19).

108. Con un volumen de entrada de $224\times 224\times 3$ y 68 filtros de $3\times 3$ con stride 2 y sin padding, ¿cuál es el volumen de salida?

    - ( ) a) $112\times 112\times 68$
    - (x) b) $111\times 111\times 68$
    - ( ) c) $222\times 222\times 68$
    - ( ) d) $111\times 111\times 3$

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** El tamaño espacial de la salida de una capa convolucional viene dado por $O = \lfloor (N + 2P - F)/S \rfloor + 1$, donde $N$ es el tamaño de la entrada, $P$ el padding, $F$ el tamaño del filtro y $S$ el stride. La profundidad de la salida coincide con el número de filtros, ya que cada filtro recorre todos los canales de entrada y produce un único mapa de activación.
    > <br><br>
    > **Por qué es correcta la opción b.** Con $N = 224$, $P = 0$, $F = 3$ y $S = 2$: $O = \lfloor (224 + 0 - 3)/2 \rfloor + 1 = \lfloor 221/2 \rfloor + 1 = \lfloor 110{,}5 \rfloor + 1 = 110 + 1 = 111$. Con 68 filtros, la salida es $111 \times 111 \times 68$.
    > <br><br>
    > **Por qué no lo son las demás.** a) $112$ se obtendría con padding 1, pues $\lfloor (224 + 2 - 3)/2 \rfloor + 1 = 111 + 1 = 112$, pero el enunciado indica que no hay padding; c) $222$ corresponde a stride 1, ya que $(224 - 3)/1 + 1 = 222$; d) conserva los 3 canales de la entrada, cuando el número de canales de salida lo fija el número de filtros, que es 68.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q20).

109. ¿Cuántos parámetros entrenables (incluyendo bias y Batch Normalization) tiene la siguiente red neuronal? <br><table border="1" cellpadding="4" style="border-collapse:collapse; margin:8px 0; font-size:0.9em; text-align:center;"><tr><th>Layer Type</th><th>Kernel Size</th><th>Input | Output dim</th><th>In | Out channels</th></tr><tr><td>Conv</td><td>3x3</td><td>32x32 | 30x30</td><td>3 | 15</td></tr><tr><td>BN + ReLU</td><td>-</td><td>30x30 | 30x30</td><td>15 | 15</td></tr><tr><td>MaxPooling</td><td>2x2</td><td>30x30 | 15x15</td><td>15 | 15</td></tr><tr><td>Conv</td><td>3x3</td><td>15x15 | 13x13</td><td>15 | 10</td></tr><tr><td>BN + ReLU + Dropout</td><td>-</td><td>13x13 | 13x13</td><td>10 | 10</td></tr><tr><td>FC</td><td>-</td><td>1690 | 50</td><td>-</td></tr><tr><td>BN + ReLU</td><td>-</td><td>50 | 50</td><td>-</td></tr><tr><td>FC</td><td>-</td><td>50 | 25</td><td>-</td></tr></table>

    - ( ) a) $85.755$
    - (x) b) $87.755$
    - ( ) c) $87.655$
    - ( ) d) $86.420$

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** En una capa convolucional con filtros $k \times k$, $C_{in}$ canales de entrada y $C_{out}$ filtros, el número de parámetros es $(k \cdot k \cdot C_{in} + 1) \cdot C_{out}$, donde el $+1$ es el bias de cada filtro. Una capa totalmente conectada de $n_{in}$ a $n_{out}$ tiene $(n_{in} + 1) \cdot n_{out}$ parámetros. Batch Normalization aprende dos parámetros por canal o neurona ($\gamma$ y $\beta$); la media y la varianza acumuladas no son entrenables. ReLU, MaxPooling y Dropout no tienen parámetros.
    > <br><br>
    > **Por qué es correcta la opción b.** Conv1: $(3 \cdot 3 \cdot 3 + 1) \cdot 15 = 28 \cdot 15 = 420$; BN1: $2 \cdot 15 = 30$; MaxPooling: $0$; Conv2: $(3 \cdot 3 \cdot 15 + 1) \cdot 10 = 136 \cdot 10 = 1.360$; BN2: $2 \cdot 10 = 20$; FC1: $(1.690 + 1) \cdot 50 = 84.550$, con $1.690 = 13 \cdot 13 \cdot 10$; BN3: $2 \cdot 50 = 100$; FC2: $(50 + 1) \cdot 25 = 1.275$. Total: $420 + 30 + 1.360 + 20 + 84.550 + 100 + 1.275 = 87.755$.
    > <br><br>
    > **Por qué no lo son las demás.** a) $85.755$ queda 2.000 por debajo de la suma correcta y no corresponde a ningún recuento válido de las capas; c) $87.655$ resulta de omitir los 100 parámetros de la Batch Normalization situada tras la primera capa densa; d) $86.420$ tampoco coincide con la suma de los parámetros de las capas, por lo que procede de un recuento erróneo.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q21).

110. Si eliminamos todas las funciones de activación no lineales de una red convolucional profunda, ¿cómo podemos recuperar o aumentar su capacidad para aproximar funciones no lineales?

    - ( ) a) Aumentando el número de filtros por bloque convolucional.
    - ( ) b) Añadiendo muchas más capas convolucionales sucesivas.
    - ( ) c) Aumentando el tamaño espacial de los kernels y entrenando más épocas.
    - (x) d) Ninguna de las anteriores; toda composición de operadores puramente lineales colapsa en una única transformación lineal equivalente.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** Las funciones de activación no lineales (ReLU, sigmoide, tanh) son las que permiten a una red neuronal aproximar funciones no lineales. Una convolución es una operación lineal, y la composición de operaciones lineales es otra operación lineal: $W_L \cdots W_2 W_1 x = W_{eq} x$. Por ello, como señala Bishop (2006), si todas las unidades ocultas son lineales siempre existe una red equivalente sin capas ocultas.
    > <br><br>
    > **Por qué es correcta la opción d.** Sin no linealidades, por muchas capas, filtros o épocas que se añadan, toda la red colapsa en una única transformación lineal equivalente, de modo que su capacidad para representar funciones no lineales no aumenta; ninguna de las tres modificaciones propuestas lo resuelve.
    > <br><br>
    > **Por qué no lo son las demás.** a) Más filtros por bloque amplían la dimensión de la transformación, pero esta sigue siendo lineal; b) apilar más capas lineales solo produce el producto de más matrices, que sigue siendo una matriz; c) kernels más grandes y más épocas modifican el tamaño de la transformación lineal y el grado de ajuste a los datos, pero no introducen ninguna no linealidad.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q23).

111. ¿Qué problema característico afecta a funciones de activación saturantes como la sigmoide en redes profundas y qué efecto principal provocan las "dead ReLU units"?

    - ( ) a) La sigmoide provoca explosión de gradientes; las dead ReLU aceleran el cómputo sin reducir capacidad.
    - (x) b) La sigmoide sufre desvanecimiento de gradientes (vanishing gradients) en sus zonas planas saturadas; las dead ReLU quedan permanentemente inactivas reduciendo el número de unidades que contribuyen al aprendizaje.
    - ( ) c) La sigmoide produce valores no acotados; las dead ReLU solo aparecen durante validación.
    - ( ) d) Ambas causan necesariamente sobreajuste extremo sin pérdida de señal hacia atrás.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Durante la retropropagación, el gradiente que llega a una capa temprana es el producto de las derivadas de todas las capas posteriores. La sigmoide $\sigma(z) = 1/(1+e^{-z})$ tiene derivada $\sigma'(z) = \sigma(z)(1-\sigma(z)) \le 0{,}25$, que tiende a 0 cuando $|z|$ es grande (zonas saturadas); al multiplicar muchos factores pequeños, el gradiente se desvanece (vanishing gradients) y las primeras capas apenas aprenden. En ReLU, $\text{ReLU}(z) = \max(0, z)$, la derivada es 0 para $z < 0$; si una neurona queda con preactivación negativa para todos los ejemplos (por ejemplo, tras un paso de actualización grande), su gradiente es siempre nulo y deja de actualizarse para siempre (dead ReLU).
    > <br><br>
    > **Por qué es correcta la opción b.** Recoge los dos fenómenos con exactitud: la sigmoide sufre desvanecimiento del gradiente en sus zonas planas saturadas, y las neuronas ReLU muertas quedan inactivas de forma permanente, con lo que se reduce el número de unidades que contribuyen al aprendizaje (Karpathy llega a observar hasta un 40 % de neuronas siempre a cero).
    > <br><br>
    > **Por qué no lo son las demás.** a) La sigmoide no provoca explosión sino desvanecimiento del gradiente, porque su derivada está acotada por 0,25, y las neuronas muertas sí reducen la capacidad efectiva de la red; c) la sigmoide está acotada en $(0, 1)$, y las neuronas muertas aparecen como consecuencia del entrenamiento, no solo en validación; d) ninguno de los dos fenómenos causa necesariamente sobreajuste, y ambos implican precisamente pérdida de señal en la retropropagación.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q24 y Q25).

112. Indique qué afirmaciones son verdaderas: (A) En la unidad de salida de un problema de clasificación multiclase se suele usar una activación lineal. (B) En un problema de regresión se suele usar la pérdida de entropía cruzada. (C) Una capa convolucional es aproximadamente equivariante a traslaciones. (D) El pooling ayuda a que la representación sea aproximadamente invariante a traslaciones muy pequeñas de la entrada.

    - ( ) a) Solo A y B.
    - ( ) b) Solo C.
    - (x) c) Solo C y D.
    - ( ) d) Todas.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** La activación de salida y la pérdida dependen del tipo de problema: en clasificación multiclase se usa softmax con entropía cruzada categórica, y en regresión una salida lineal con MSE o MAE. Una capa convolucional es equivariante a traslaciones: si la entrada se desplaza, el mapa de activación se desplaza del mismo modo (de forma aproximada, por los efectos de borde y del stride). El pooling resume una vecindad en un único valor, por lo que pequeños desplazamientos de la entrada apenas alteran su salida, lo que aporta una invariancia aproximada a traslaciones pequeñas.
    > <br><br>
    > **Por qué es correcta la opción c.** A es falsa, porque en clasificación multiclase la salida usa softmax para obtener una distribución de probabilidad sobre las clases; B es falsa, porque la entropía cruzada es una pérdida de clasificación y en regresión se usa MSE o MAE; C es verdadera por la equivarianza de la convolución, y D es verdadera por el efecto de resumen local del pooling. Solo C y D son ciertas.
    > <br><br>
    > **Por qué no lo son las demás.** a) A y B son precisamente las dos afirmaciones falsas; b) omite D, que también es verdadera; d) incluye A y B, que son falsas.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q26).

113. Encontramos una red muy buena en un trabajo relacionado, pero la entrada no tiene la misma dimensionalidad que la de nuestro problema. ¿Qué se puede hacer? (A) Nada, hay que olvidarse de ella. (B) Basta con hacer fine-tuning, sin adaptar ni modificar nada más. (C) Adaptar la arquitectura, por ejemplo modificando la primera capa convolucional, añadiendo bloques o cambiando tamaños de kernel o strides. (D) Preprocesar la entrada, por ejemplo redimensionando las imágenes o adaptando el número de canales.

    - ( ) a) Solo A.
    - ( ) b) Solo B.
    - (x) c) C y D.
    - ( ) d) B, C y D.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** El aprendizaje por transferencia reutiliza una red entrenada en una tarea relacionada, pero la red espera entradas con un tamaño y un número de canales concretos. Cuando la entrada del nuevo problema no coincide, existen dos vías complementarias: adaptar la entrada a la red (redimensionar las imágenes, convertir o replicar canales) o adaptar la red a la entrada (modificar la primera capa convolucional, añadir bloques, cambiar tamaños de kernel o strides).
    > <br><br>
    > **Por qué es correcta la opción c.** C describe la adaptación de la arquitectura y D el preprocesado de la entrada; ambas son estrategias válidas y habituales para aprovechar la red preentrenada cuando las dimensiones no coinciden.
    > <br><br>
    > **Por qué no lo son las demás.** a) A es falsa, porque sí es posible reutilizar la red mediante las adaptaciones descritas; b) B es falsa, porque el fine-tuning ajusta los pesos pero no resuelve por sí solo una incompatibilidad de dimensiones (por ejemplo, un número distinto de canales en la primera capa); d) incluye B, que como se ha indicado es falsa.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q27).

114. Decidimos incorporar un nuevo tipo de capa a nuestro modelo neuronal. ¿Qué parece más razonable?

    - ( ) a) Incluirla directamente y entrenar el modelo.
    - (x) b) Comprobar antes si se pueden propagar gradientes a través de ella; si no, el backpropagation estándar de extremo a extremo puede no funcionar.
    - ( ) c) No introducir nunca capas que añadan más parámetros entrenables.
    - ( ) d) No tiene sentido: la teoría dice que con capas convolucionales, de pooling y totalmente conectadas basta para aproximar cualquier función.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Las redes neuronales se entrenan de extremo a extremo con descenso por gradiente, que necesita el gradiente de la pérdida respecto a todos los parámetros; ese gradiente se calcula mediante retropropagación aplicando la regla de la cadena capa a capa. Para ello, cada capa debe ser diferenciable (o al menos proporcionar un gradiente útil) respecto a su entrada y a sus parámetros; una operación no diferenciable o con gradiente nulo en casi todo punto corta el flujo de gradiente hacia las capas anteriores.
    > <br><br>
    > **Por qué es correcta la opción b.** Antes de incorporar una capa nueva, lo razonable es comprobar que el gradiente puede propagarse a través de ella; de lo contrario, la retropropagación estándar no podrá actualizar los parámetros de esa capa ni los de las capas previas, y el entrenamiento de extremo a extremo fallará.
    > <br><br>
    > **Por qué no lo son las demás.** a) Incluirla sin comprobar nada ignora que, si no es diferenciable, el entrenamiento puede no funcionar; c) no existe tal prohibición: muchas capas útiles añaden parámetros entrenables (por ejemplo, Batch Normalization con $\gamma$ y $\beta$); d) el teorema de aproximación universal garantiza la existencia de una red capaz de aproximar una función, pero no que sea eficiente ni fácil de entrenar, y nuevas capas como la normalización o la atención han aportado mejoras sustanciales.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q28).

115. ¿Cuántas multiplicaciones se realizan al pasar de un volumen $32\times 32\times 128$ a uno $28\times 28\times 32$ aplicando primero 16 filtros $1\times 1$ (salida $32\times 32\times 16$) y después 32 filtros $5\times 5$ en modo `valid`?

    - ( ) a) $2.097.152$
    - ( ) b) $10.035.200$
    - (x) c) $12.132.352$
    - ( ) d) $80.281.600$

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** El número de multiplicaciones de una capa convolucional es el producto de las multiplicaciones por posición de salida ($k \cdot k \cdot C_{in}$) por el número de posiciones de salida ($H_{out} \cdot W_{out}$) y por el número de filtros ($C_{out}$). Una convolución $1 \times 1$ previa que reduce el número de canales (cuello de botella, como en Inception) disminuye mucho el coste de la convolución grande posterior.
    > <br><br>
    > **Por qué es correcta la opción c.** Capa $1 \times 1$: $1 \cdot 1 \cdot 128 \cdot 32 \cdot 32 \cdot 16 = 128 \cdot 1024 \cdot 16 = 2.097.152$. Capa $5 \times 5$ en modo `valid` (salida $32 - 5 + 1 = 28$): $5 \cdot 5 \cdot 16 \cdot 28 \cdot 28 \cdot 32 = 400 \cdot 784 \cdot 32 = 10.035.200$. Total: $2.097.152 + 10.035.200 = 12.132.352$, unos 12,1 millones.
    > <br><br>
    > **Por qué no lo son las demás.** a) $2.097.152$ cuenta solo la capa $1 \times 1$; b) $10.035.200$ cuenta solo la capa $5 \times 5$; d) $80.281.600 = 5 \cdot 5 \cdot 128 \cdot 28 \cdot 28 \cdot 32$ es el coste de aplicar los 32 filtros $5 \times 5$ directamente sobre los 128 canales, sin la reducción $1 \times 1$.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q29).

116. Si una ConvNet tiene una precisión de entrenamiento y de validación más baja de lo esperado, ¿qué estrategia sería en general adecuada?

    - ( ) a) Reducir el número de filtros por bloque convolucional.
    - ( ) b) Aumentar la regularización.
    - ( ) c) Reducir la profundidad de la red.
    - (x) d) Ninguna de las anteriores.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** Cuando la precisión es baja tanto en entrenamiento como en validación, el modelo no es capaz siquiera de ajustar los datos de entrenamiento: se trata de subajuste (alto sesgo). La solución consiste en aumentar la capacidad del modelo (más filtros, más capas), entrenar durante más tiempo, mejorar la optimización o reducir la regularización, y no en limitar aún más el modelo.
    > <br><br>
    > **Por qué es correcta la opción d.** Las tres estrategias propuestas reducen la capacidad del modelo o restringen su ajuste, lo que agravaría el subajuste; por tanto, ninguna es adecuada en general.
    > <br><br>
    > **Por qué no lo son las demás.** a) Reducir el número de filtros disminuye la capacidad de representación, justo lo contrario de lo necesario; b) aumentar la regularización es útil frente al sobreajuste, pero en subajuste restringe todavía más el aprendizaje; c) reducir la profundidad también disminuye la capacidad y empeoraría el ajuste.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q30).

117. Si queremos reducir la dimensionalidad espacial en una ConvNet, ¿qué podemos hacer?

    - ( ) a) Usar un stride mayor.
    - ( ) b) Usar filtros más grandes (sin padding).
    - ( ) c) Usar pooling.
    - (x) d) Todas son correctas.

    > **Correcta: d.**
    > <br><br>
    > **Fundamento teórico.** El tamaño espacial de salida de una convolución es $O = \lfloor (N + 2P - F)/S \rfloor + 1$. A partir de esta expresión, la salida se reduce al aumentar el stride $S$ o el tamaño del filtro $F$ sin compensarlo con padding. El pooling, por su parte, resume cada ventana en un solo valor y reduce la resolución (por ejemplo, a la mitad con ventanas $2 \times 2$ y stride 2).
    > <br><br>
    > **Por qué es correcta la opción d.** Para una entrada de $32 \times 32$: con un filtro $3 \times 3$, padding 1 y stride 2, $\lfloor (32 + 2 - 3)/2 \rfloor + 1 = 16$; con un filtro $5 \times 5$ sin padding y stride 1, $(32 - 5)/1 + 1 = 28$; con max pooling $2 \times 2$ y stride 2, $32/2 = 16$. Las tres técnicas reducen la dimensión espacial, por lo que todas son correctas.
    > <br><br>
    > **Por qué no lo son las demás.** a) Un stride mayor reduce la dimensión, pero no es la única opción válida; b) los filtros más grandes sin padding también la reducen, pero no son la única opción; c) el pooling la reduce igualmente, pero tampoco es la única técnica posible.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q31).

118. Indique qué afirmaciones son verdaderas: (A) En el entrenamiento estándar, el descenso por gradiente usa backpropagation. (B) En el entrenamiento estándar, backpropagation usa descenso por gradiente. (C) Las capas profundas de una red suelen calcular características más complejas que las primeras. (D) Las primeras capas de una red suelen calcular características más complejas que las profundas.

    - (x) a) A y C.
    - ( ) b) B y C.
    - ( ) c) A y D.
    - ( ) d) B y D.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** Retropropagación (backpropagation) y descenso por gradiente son conceptos distintos: la retropropagación es el método que calcula las derivadas parciales de la pérdida respecto a los pesos aplicando la regla de la cadena, y el descenso por gradiente es el método de optimización que usa ese gradiente para actualizar los pesos, $w \leftarrow w - \eta \nabla L$. Por otra parte, las redes profundas aprenden una jerarquía de características: las primeras capas detectan rasgos simples (bordes, colores) y las profundas los combinan en rasgos cada vez más complejos (partes de objetos, objetos).
    > <br><br>
    > **Por qué es correcta la opción a.** A es verdadera, porque el descenso por gradiente utiliza la retropropagación para obtener el gradiente; C es verdadera, porque las capas profundas calculan características más complejas que las primeras.
    > <br><br>
    > **Por qué no lo son las demás.** b) Incluye B, que invierte la relación: la retropropagación no optimiza nada, solo calcula el gradiente; c) incluye D, que invierte la jerarquía de características; d) combina las dos afirmaciones falsas, B y D.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q32).

119. Dada la transformación de Batch Normalization $y_{i,j} = \gamma \frac{x_{i,j} - \mu}{\sqrt{\sigma^2 + \varepsilon}} + \beta$, suponiendo $\varepsilon = 0$, ¿qué valores deben aprender $\gamma$ y $\beta$ para recuperar exactamente la función identidad $y_{i,j} = x_{i,j}$?

    - ( ) a) $\gamma = 0, \beta = 1$
    - ( ) b) $\gamma = 1, \beta = 0$
    - (x) c) $\gamma = \sigma, \beta = \mu$
    - ( ) d) $\gamma = \mu, \beta = \sigma$

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** Batch Normalization normaliza cada activación con la media $\mu$ y la varianza $\sigma^2$ del minilote, $\hat{x} = (x - \mu)/\sqrt{\sigma^2 + \varepsilon}$, y después aplica una transformación afín aprendible, $y = \gamma \hat{x} + \beta$. Los parámetros $\gamma$ (escala) y $\beta$ (desplazamiento) permiten a la red recuperar la distribución original si la normalización no resulta beneficiosa, de modo que la capa no reduce la capacidad de representación.
    > <br><br>
    > **Por qué es correcta la opción c.** Con $\varepsilon = 0$, el denominador es $\sqrt{\sigma^2} = \sigma$. Sustituyendo $\gamma = \sigma$ y $\beta = \mu$: $y = \sigma \cdot (x - \mu)/\sigma + \mu = (x - \mu) + \mu = x$, que es exactamente la identidad.
    > <br><br>
    > **Por qué no lo son las demás.** a) Con $\gamma = 0$ y $\beta = 1$ se obtiene $y = 1$ constante, que elimina toda la información de la entrada; b) con $\gamma = 1$ y $\beta = 0$ se obtiene $y = (x - \mu)/\sigma$, es decir, la activación normalizada y no la original; d) con $\gamma = \mu$ y $\beta = \sigma$ se obtiene $y = \mu (x - \mu)/\sigma + \sigma$, que en general no coincide con $x$.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q33).

120. ¿Cuáles de las siguientes son formas razonables de regularizar una red neuronal? (A) Añadir penalizaciones a la pérdida. (B) Reducir la tasa de aprendizaje. (C) Usar early stopping. (D) Usar data augmentation. (E) Quitar el dropout. (F) Reducir el batch size.

    - ( ) a) A, C y D.
    - (x) b) A, C, D y F.
    - ( ) c) A, B, C y D.
    - ( ) d) Todas.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Regularizar consiste en limitar la capacidad efectiva del modelo o añadir ruido o restricciones para reducir el sobreajuste y mejorar la generalización. Son técnicas típicas las penalizaciones en la pérdida (L1, L2), la parada temprana (early stopping), el aumento de datos y el dropout. El uso de minilotes pequeños introduce más ruido en la estimación del gradiente, lo que dificulta el ajuste fino a los datos de entrenamiento y tiene también un efecto regularizador.
    > <br><br>
    > **Por qué es correcta la opción b.** A (penalizaciones) restringe la magnitud de los pesos; C (early stopping) detiene el entrenamiento antes de que el modelo memorice los datos; D (data augmentation) aumenta la diversidad de los datos de entrenamiento; F (reducir el batch size) añade ruido al gradiente con un efecto regularizador. Las cuatro son formas razonables de regularizar.
    > <br><br>
    > **Por qué no lo son las demás.** a) Omite F, que también tiene efecto regularizador; c) incluye B, que no se considera una técnica de regularización, ya que reducir la tasa de aprendizaje afecta sobre todo a la velocidad y estabilidad de la optimización; d) incluye además E, quitar el dropout, que elimina un regularizador y produce el efecto contrario.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q35).

121. ¿Qué ventaja aporta sustituir una cabeza `Flatten + Fully Connected` por `Global Average Pooling (GAP)` y cuál es la finalidad de usar convoluciones dilatadas (atrous)?

    - ( ) a) GAP aumenta los parámetros entrenables y las convoluciones dilatadas reducen la profundidad de canales a 1.
    - (x) b) GAP reduce drásticamente el número de parámetros entrenables y elimina pesos específicos por posición espacial, mientras que las convoluciones dilatadas amplían el campo receptivo sin aumentar parámetros.
    - ( ) c) GAP solo funciona en clasificación binaria y las convoluciones dilatadas realizan pooling sin gradientes.
    - ( ) d) GAP equivale siempre a un perceptrón multicapa y las convoluciones dilatadas obligan a usar padding cero de radio 5.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Global Average Pooling (GAP) sustituye cada mapa de características completo por su media, de modo que un volumen $H \times W \times C$ se convierte en un vector de $C$ valores sin ningún parámetro; frente a `Flatten + Fully Connected`, que asigna un peso a cada posición espacial de cada canal, reduce drásticamente los parámetros y aporta cierta invariancia espacial global. Las convoluciones dilatadas (atrous) insertan huecos entre los elementos del kernel con una tasa de dilatación $d$, de modo que un kernel $k \times k$ abarca una región de tamaño $k + (k-1)(d-1)$ manteniendo solo $k \times k$ pesos.
    > <br><br>
    > **Por qué es correcta la opción b.** Afirma correctamente que GAP reduce el número de parámetros entrenables y elimina los pesos específicos de cada posición espacial, y que las convoluciones dilatadas amplían el campo receptivo sin aumentar los parámetros; por ejemplo, un kernel $3 \times 3$ con $d = 2$ cubre una región de $3 + 2 \cdot 1 = 5$, es decir, $5 \times 5$, con solo 9 pesos.
    > <br><br>
    > **Por qué no lo son las demás.** a) GAP no tiene parámetros, por lo que no los aumenta, y la dilatación no altera el número de canales de salida; c) GAP se usa en clasificación multiclase (por ejemplo, en ResNet), y la convolución dilatada es una convolución diferenciable, no un pooling sin gradientes; d) GAP no equivale a un perceptrón multicapa, puesto que es un promedio sin pesos, y la dilatación no obliga a usar ningún padding concreto.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q37, Q42 y Q48).

122. Al aplicar transfer learning en visión por computador, ¿qué capas se ajustan (fine-tuning) con más frecuencia?

    - ( ) a) Las capas de entrada.
    - (x) b) Las capas cercanas a la salida.
    - ( ) c) Las primeras capas convolucionales.
    - ( ) d) Las capas de pooling.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** En el aprendizaje por transferencia se parte de una red preentrenada en un conjunto grande (por ejemplo, ImageNet). Las primeras capas aprenden características genéricas (bordes, texturas, colores) útiles en casi cualquier tarea visual, mientras que las capas cercanas a la salida aprenden características específicas de la tarea original. Por ello, lo habitual es reutilizar las primeras capas casi sin cambios y ajustar (fine-tuning) las últimas, además de sustituir la cabeza de clasificación.
    > <br><br>
    > **Por qué es correcta la opción b.** Las capas próximas a la salida codifican conceptos ligados a las clases de la tarea original, de modo que son las que deben adaptarse a la nueva tarea; por eso son las que se ajustan con más frecuencia.
    > <br><br>
    > **Por qué no lo son las demás.** a) Las capas de entrada extraen rasgos genéricos reutilizables y suelen mantenerse congeladas o con cambios mínimos; c) las primeras capas convolucionales son esas mismas capas de rasgos genéricos, que conviene alterar poco; d) las capas de pooling no tienen parámetros entrenables, así que no hay nada que ajustar en ellas.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q38).

123. ¿Qué métricas son más adecuadas para evaluar modelos de regresión sobre imágenes?

    - ( ) a) Accuracy y F1-score.
    - (x) b) $R^2$ y el error absoluto medio (MAE).
    - ( ) c) Solo F1-score.
    - ( ) d) Accuracy y $R^2$.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** En regresión la salida es un valor continuo, de modo que la evaluación mide la magnitud del error. El error absoluto medio es $\text{MAE} = \frac{1}{n}\sum_i |y_i - \hat{y}_i|$, y el coeficiente de determinación $R^2 = 1 - \sum_i (y_i - \hat{y}_i)^2 / \sum_i (y_i - \bar{y})^2$ indica la proporción de varianza explicada por el modelo. Accuracy y F1-score, en cambio, comparan etiquetas discretas y son métricas de clasificación.
    > <br><br>
    > **Por qué es correcta la opción b.** $R^2$ y MAE son métricas propias de regresión: el MAE cuantifica el error medio en las unidades de la variable objetivo y $R^2$ compara el modelo con el predictor trivial que siempre devuelve la media.
    > <br><br>
    > **Por qué no lo son las demás.** a) Accuracy y F1 requieren clases discretas y no tienen sentido con predicciones continuas, que casi nunca coinciden exactamente con el valor real; c) el F1-score es una métrica de clasificación que combina precisión y exhaustividad; d) incluye accuracy, que es una métrica de clasificación, aunque $R^2$ sí sea adecuada.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q39).

124. ¿Cuál es el propósito principal de batch normalization?

    - ( ) a) Reducir el sobreajuste.
    - (x) b) Acelerar el entrenamiento.
    - ( ) c) Mejorar la interpretabilidad de las características.
    - ( ) d) Mejorar la inicialización del modelo.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Batch Normalization normaliza las activaciones de cada capa con la media y la varianza del minilote y después aplica una escala y un desplazamiento aprendibles. Al mantener las activaciones en un rango estable, mejora el condicionamiento de la optimización, reduce la sensibilidad a la inicialización y permite usar tasas de aprendizaje más altas, con lo que la red converge en menos iteraciones. Como efecto secundario, el ruido de las estadísticas por minilote aporta cierta regularización.
    > <br><br>
    > **Por qué es correcta la opción b.** El objetivo con el que se propuso y su principal beneficio es acelerar y estabilizar el entrenamiento, al permitir tasas de aprendizaje mayores y una convergencia más rápida.
    > <br><br>
    > **Por qué no lo son las demás.** a) La reducción del sobreajuste es un efecto secundario, derivado del ruido de las estadísticas del minilote, y no su propósito principal; c) normalizar no hace más interpretables las características aprendidas; d) aunque reduce la dependencia de la inicialización, no es un método de inicialización ni ese es su fin principal.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q40).

125. ¿Por qué en redes modernas (como VGG) se prefiere apilar varias capas $3\times 3$ en lugar de una capa con kernel grande $7\times 7$, y por qué conviene usar MAE frente a MSE cuando existen valores atípicos (outliers)?

    - (x) a) Apilar bloques $3\times 3$ es computacionalmente más eficiente en parámetros/FLOPs e introduce más no linealidades aumentando la capacidad expresiva; además, MAE crece linealmente con el error reduciendo la influencia de outliers frente al crecimiento cuadrático de MSE.
    - ( ) b) Los kernels $3\times 3$ evitan tener que usar descenso por gradiente y MSE es completamente insensible a outliers.
    - ( ) c) Los kernels $7\times 7$ no son diferenciables en frameworks modernos y MAE siempre converge más rápido al ser cuadrática.
    - ( ) d) Apilar capas $3\times 3$ reduce la profundidad de la red y MAE impide realizar regresión sobre imágenes.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** Apilar $n$ convoluciones $3 \times 3$ con stride 1 produce un campo receptivo de $1 + 2n$ píxeles: dos capas equivalen a $5 \times 5$ y tres a $7 \times 7$. Con $C$ canales de entrada y salida, tres capas $3 \times 3$ tienen $3 \cdot 9C^2 = 27C^2$ pesos frente a los $49C^2$ de una sola capa $7 \times 7$, y además intercalan tres no linealidades en lugar de una, lo que aumenta la capacidad expresiva. En cuanto a las pérdidas de regresión, MSE penaliza el residuo de forma cuadrática, $(y - \hat{y})^2$, mientras que MAE lo hace de forma lineal, $|y - \hat{y}|$.
    > <br><br>
    > **Por qué es correcta la opción a.** Las capas $3 \times 3$ apiladas logran el mismo campo receptivo con menos parámetros y operaciones ($27C^2$ frente a $49C^2$, un 45 % menos) y con más no linealidades. En cuanto a las pérdidas, un residuo de 10 aporta 10 a MAE pero 100 a MSE, de modo que un valor atípico domina el gradiente con MSE y su influencia queda contenida con MAE.
    > <br><br>
    > **Por qué no lo son las demás.** b) El tamaño del kernel no tiene relación con el uso del descenso por gradiente, y MSE es precisamente la pérdida más sensible a los valores atípicos; c) los kernels $7 \times 7$ son tan diferenciables como cualquier otro, y MAE es lineal, no cuadrática; d) apilar capas $3 \times 3$ aumenta la profundidad en lugar de reducirla, y MAE es una pérdida de regresión de uso habitual.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q44 y Q45).

126. Con un volumen de entrada de $1743\times 1743$ y 1 filtro de $5\times 5$ con stride 2 y padding 3, ¿cuál es el volumen de salida?

    - ( ) a) $872\times 872\times 1$
    - (x) b) $873\times 873\times 1$
    - ( ) c) $874\times 874\times 1$
    - ( ) d) No puede calcularse porque la división no es exacta.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** El tamaño espacial de salida de una convolución es $O = \lfloor (N + 2P - F)/S \rfloor + 1$, donde $N$ es el tamaño de la entrada, $P$ el padding, $F$ el tamaño del filtro y $S$ el stride. Cuando la división no es exacta se toma la parte entera por defecto, de modo que el resultado siempre puede calcularse. Con un solo filtro, la salida tiene un único canal.
    > <br><br>
    > **Por qué es correcta la opción b.** Con $N = 1743$, $P = 3$, $F = 5$ y $S = 2$: $1743 + 2 \cdot 3 = 1749$; $1749 - 5 = 1744$; $1744/2 = 872$; $872 + 1 = 873$. Con un único filtro, la salida es $873 \times 873 \times 1$.
    > <br><br>
    > **Por qué no lo son las demás.** a) $872$ resulta de olvidar el $+1$ final de la fórmula; c) $874$ no se obtiene con ningún paso correcto de la fórmula, ya que el cociente es exactamente 872; d) en este caso la división es exacta ($1744/2 = 872$), y aunque no lo fuera se aplicaría la parte entera por defecto.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q47).

127. En muchas arquitecturas ConvNet convencionales, ¿cómo cambia el número de canales a medida que se avanza hacia bloques más profundos, y por qué?

    - ( ) a) Disminuye, porque los rasgos de bajo nivel siempre necesitan más canales que los de alto nivel.
    - (x) b) Aumenta, lo que permite representar combinaciones más ricas de características mientras la resolución espacial se reduce progresivamente.
    - ( ) c) Se mantiene constante, porque las capas convolucionales no pueden cambiar el número de canales.
    - ( ) d) Siempre debe ser igual a la resolución de la imagen de entrada.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** En las ConvNets convencionales, a medida que se avanza en profundidad, la resolución espacial se reduce (mediante pooling o stride) y el número de canales aumenta. Las primeras capas detectan pocos patrones simples (bordes, colores) a alta resolución, mientras que las profundas necesitan muchos más canales para representar combinaciones complejas de esos patrones. Este diseño mantiene equilibrado el coste computacional por bloque, pues lo que se pierde en resolución se compensa en profundidad de canales.
    > <br><br>
    > **Por qué es correcta la opción b.** El número de canales aumenta con la profundidad para representar combinaciones más ricas de características, mientras la resolución espacial disminuye; en VGG16, por ejemplo, se pasa de 64 a 128, 256 y 512 canales mientras el tamaño espacial se divide por dos en cada bloque, de $224$ a $112$, $56$, $28$, $14$ y $7$.
    > <br><br>
    > **Por qué no lo son las demás.** a) Ocurre lo contrario: los rasgos de bajo nivel son pocos y simples, y los de alto nivel, más numerosos y variados, requieren más canales; c) una capa convolucional fija su número de canales de salida mediante el número de filtros, por lo que puede cambiarlo libremente; d) el número de canales es un hiperparámetro de diseño sin relación con la resolución de la imagen de entrada.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q49).

128. ¿En qué consisten los learning rates discriminativos en fine-tuning y cómo ayuda el Learning Rate Finder antes de entrenar?

    - ( ) a) Las tasas discriminativas fijan un único learning rate constante en toda la red y el LR Finder calcula analíticamente el paso óptimo según el tamaño del dataset.
    - (x) b) Las tasas discriminativas aplican un learning rate menor en las primeras capas preentrenadas (rasgos generales) y mayor en las capas finales (adaptación de tarea), y el LR Finder ejecuta un recorrido corto aumentando progresivamente el LR para detectar el intervalo útil antes de la divergencia.
    - ( ) c) Las tasas discriminativas congelan para siempre toda la red y el LR Finder disminuye el LR hasta anular los gradientes.
    - ( ) d) Ambas técnicas sustituyen a la función de pérdida en clasificación multiclase.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** En el ajuste fino de una red preentrenada, las tasas de aprendizaje discriminativas asignan una tasa distinta a cada grupo de capas: menor en las primeras, que contienen rasgos genéricos ya útiles, y mayor en las últimas, que deben adaptarse a la nueva tarea. El Learning Rate Finder es un procedimiento previo al entrenamiento que realiza una pasada corta aumentando la tasa de aprendizaje de forma exponencial en cada minilote y registra la pérdida; se elige un valor en la zona de descenso más pronunciado, antes de que la pérdida empiece a divergir.
    > <br><br>
    > **Por qué es correcta la opción b.** Describe correctamente ambas técnicas: tasas menores en las capas iniciales para preservar las representaciones preentrenadas y mayores en las finales para adaptar la red, y un LR Finder que, con un recorrido corto de tasa creciente, identifica el intervalo útil antes de que la optimización se vuelva inestable.
    > <br><br>
    > **Por qué no lo son las demás.** a) Usar la misma tasa en toda la red es justo lo contrario de las tasas discriminativas, y el LR Finder es empírico, no analítico a partir del tamaño del conjunto de datos; c) congelar toda la red para siempre no es aplicar tasas discriminativas, y el LR Finder aumenta la tasa en lugar de disminuirla; d) ninguna de las dos técnicas tiene relación con la función de pérdida: ambas se refieren a la tasa de aprendizaje.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q50 y Q51).

129. En optimización de redes neuronales, ¿qué afirmación sobre los mínimos agudos (sharp) y planos (flat) es correcta en general?

    - ( ) a) Los mínimos agudos generalizan siempre mejor porque tienen menor pérdida de entrenamiento.
    - ( ) b) Los mínimos planos son necesariamente globales y los agudos siempre locales.
    - (x) c) Los mínimos planos son regiones donde pequeñas perturbaciones de los parámetros cambian poco la pérdida, y algunos estudios los asocian con mejor generalización.
    - ( ) d) Se distinguen solo por el número de parámetros de la red.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** Un mínimo de la función de pérdida se considera agudo (sharp) si la pérdida aumenta mucho ante pequeñas perturbaciones de los parámetros, es decir, si tiene gran curvatura, y plano (flat) si la pérdida apenas cambia en un entorno amplio. Diversos trabajos (Hochreiter y Schmidhuber, 1997; Keskar et al., 2016) asocian los mínimos planos con una mejor generalización: como la superficie de pérdida en test está ligeramente desplazada respecto a la de entrenamiento, en un mínimo plano ese desplazamiento apenas aumenta la pérdida. Esta relación sigue siendo, no obstante, objeto de debate.
    > <br><br>
    > **Por qué es correcta la opción c.** Define correctamente un mínimo plano como una región donde pequeñas perturbaciones de los parámetros alteran poco la pérdida, y presenta con la cautela adecuada su asociación con una mejor generalización, que algunos estudios han observado.
    > <br><br>
    > **Por qué no lo son las demás.** a) Un mínimo agudo no tiene necesariamente menor pérdida de entrenamiento, y su sensibilidad a perturbaciones tiende a perjudicar la generalización; b) la planitud describe la curvatura local y no implica que el mínimo sea global ni local; d) la distinción depende de la geometría de la superficie de pérdida alrededor del mínimo, no del número de parámetros de la red.
    > <br><br>
    > Fuente: Cuestionario oficial 4.2 DL (Q53).

<!-- Preguntas elaboradas a partir de las diapositivas (no proceden de exámenes) -->

130. En el planteamiento general de la Visión por Computador, ¿cuáles son los dos grandes propósitos complementarios que se distinguen al extraer información de imágenes y vídeo?

    - ( ) a) Compresión sin pérdidas de vídeo y generación sintética de texturas.
    - (x) b) Visión para la medida (reconstrucción geométrica 3D) y visión para la percepción e interpretación (reconocimiento semántico).
    - ( ) c) Binarización de escala de grises y transmisión eficiente por red.
    - ( ) d) Eliminación de ruido gaussiano y calibración exclusiva de color.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** La Visión por Computador persigue extraer información útil de imágenes y vídeo, y tradicionalmente se distinguen dos grandes propósitos con pocas técnicas en común: la visión para la medida, que recupera propiedades geométricas del mundo 3D (profundidad, forma, posición, movimiento), y la visión para la percepción o interpretación, que asigna significado al contenido (objetos, escenas, acciones).
    > <br><br>
    > **Por qué es correcta la opción b.** Recoge exactamente esos dos propósitos: la reconstrucción geométrica 3D (visión estéreo, estructura a partir del movimiento, mosaicos) como medida, y el reconocimiento semántico (clasificación, detección, segmentación) como interpretación, que son complementarios porque uno responde a «dónde y cómo es» y el otro a «qué es».
    > <br><br>
    > **Por qué no lo son las demás.** a) La compresión de vídeo y la síntesis de texturas son tareas de codificación y de gráficos, no los objetivos de extracción de información de la Visión por Computador; c) la binarización es una operación de procesado de bajo nivel y la transmisión por red pertenece a las comunicaciones, no a los propósitos de la disciplina; d) la eliminación de ruido y la calibración de color son etapas de preprocesado, no fines en sí mismos.
    > <br><br>
    > Fuente: diapositivas Tema 1 (1.Introduction_comentada y Tema-1).

131. ¿Por qué reconstruir la geometría y la identidad de los objetos de una escena 3D a partir de una única fotografía 2D resulta un problema inverso ambiguo?

    - ( ) a) Porque los sensores RGB actuales cuantizan cada píxel únicamente en 4 bits.
    - ( ) b) Porque la perspectiva lineal conserva las longitudes reales pero invierte los ángulos.
    - (x) c) Porque la proyección perspectiva colapsa la dimensión de profundidad sobre un plano 2D y una misma imagen es compatible con infinitas escenas 3D.
    - ( ) d) Porque los ordenadores carecen de aritmética en coma flotante para matrices 3x3.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** La formación de la imagen es una proyección perspectiva que lleva cada punto 3D $(X, Y, Z)$ a un punto 2D $(fX/Z, fY/Z)$: la coordenada de profundidad $Z$ desaparece. La visión es, por tanto, un problema inverso: a partir del efecto (la imagen) se intenta recuperar la causa (la escena), y al haberse perdido una dimensión la solución no es única.
    > <br><br>
    > **Por qué es correcta la opción c.** Todos los puntos de un mismo rayo óptico se proyectan sobre el mismo píxel, de modo que un objeto pequeño y cercano y otro grande y lejano (por ejemplo, multiplicando $X$, $Y$ y $Z$ por el mismo factor) producen idéntica imagen; una sola fotografía es compatible con infinitas escenas 3D, y por eso hace falta información adicional (varias vistas, conocimiento previo, pistas como sombras o texturas) para resolver la ambigüedad.
    > <br><br>
    > **Por qué no lo son las demás.** a) Los sensores actuales cuantizan normalmente con 8 o más bits por canal, y aunque la cuantización limita la precisión no es la causa de la ambigüedad geométrica; b) la perspectiva no conserva las longitudes reales (los objetos lejanos se ven más pequeños) ni invierte los ángulos; d) los ordenadores operan sin dificultad con coma flotante y matrices $3\times 3$, de modo que la ambigüedad no es computacional sino de información.
    > <br><br>
    > Fuente: diapositivas Tema 1 y Szeliski (2022), §1.1.

132. ¿Qué relación recoge el esquema estadístico general $y = f(g(I))$ empleado para interpretar una imagen $I$?

    - ( ) a) $g(I)$ comprime la imagen en JPEG y $f$ aplica un filtro gaussiano invariante.
    - (x) b) $g(I)$ representa la extracción de un vector o mapa de características de la imagen y $f$ es la función de predicción estimada sobre datos de entrenamiento.
    - ( ) c) $g(I)$ mide exclusivamente el histograma de color y $f$ calcula la matriz homográfica respecto al origen.
    - ( ) d) $g(I)$ genera imágenes sintéticas y $f$ ajusta los píxeles originales por mínimos cuadrados.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** En el enfoque estadístico de la interpretación de imágenes, el proceso se descompone en dos etapas: una función $g$ que transforma la imagen $I$ en una representación $x = g(I)$ (vector o mapa de características) y una función $f$ que, a partir de esa representación, produce la predicción $y = f(x)$. La función $f$ se estima a partir de ejemplos etiquetados de entrenamiento.
    > <br><br>
    > **Por qué es correcta la opción b.** Describe exactamente ese esquema: $g(I)$ es la extracción de características (manual, como un histograma de gradientes, o aprendida, como en una red convolucional) y $f$ es el predictor ajustado sobre los datos de entrenamiento, de modo que $y = f(g(I))$ es la etiqueta, la clase o la magnitud de salida.
    > <br><br>
    > **Por qué no lo son las demás.** a) La compresión JPEG y un filtro Gaussiano fijo no extraen características para predecir ni se estiman a partir de datos; c) el histograma de color es solo uno de muchos posibles descriptores, y una homografía relaciona dos planos en geometría, no realiza una predicción; d) generar imágenes sintéticas y ajustar píxeles por mínimos cuadrados no corresponde a extraer una representación y predecir una salida.
    > <br><br>
    > Fuente: Tema-1 (Presentación e Introducción).

133. ¿Cuál es la diferencia esencial entre los enfoques de Visión por Computador anteriores a 2010 y el paradigma dominante con Deep Learning?

    - ( ) a) Antes de 2010 se usaban redes de atención global y después se pasó a histogramas locales SIFT.
    - ( ) b) Antes de 2010 no se utilizaban modelos matemáticos ni lineales ni estadísticos.
    - (x) c) En el enfoque clásico las características se diseñaban manualmente para entrenar un modelo lineal o clasificador simple, mientras que el aprendizaje profundo aprende la jerarquía de características directamente desde los píxeles.
    - ( ) d) El enfoque clásico trabajaba siempre con vídeo temporal y el aprendizaje profundo solo admite imágenes binarias.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** Antes de 2010 el reconocimiento visual se basaba en características diseñadas a mano por expertos (SIFT, HOG, Bag of Words) a las que se aplicaba un clasificador relativamente sencillo, como una SVM lineal. Con el aprendizaje profundo, a partir del éxito de AlexNet en 2012, la red aprende directamente desde los píxeles una jerarquía de representaciones (bordes, texturas, partes, objetos) y el clasificador final, todo ello de forma conjunta.
    > <br><br>
    > **Por qué es correcta la opción c.** Expresa la diferencia esencial entre ambos paradigmas: en el clásico, el diseño de la representación $g$ es manual y solo se aprende $f$; en el profundo, tanto la representación como el clasificador se aprenden de extremo a extremo a partir de los datos, lo que elimina el diseño manual de características.
    > <br><br>
    > **Por qué no lo son las demás.** a) Invierte la cronología: SIFT y los histogramas locales son anteriores, y las redes con atención global (Transformers) son posteriores; b) los métodos clásicos sí empleaban modelos matemáticos, lineales y estadísticos (por ejemplo, SVM o modelos probabilísticos); d) ni el enfoque clásico trabajaba solo con vídeo ni el aprendizaje profundo se limita a imágenes binarias, ya que procesa imágenes en color, vídeo y otros datos.
    > <br><br>
    > Fuente: Tema-1 y Tema 4.1.

134. ¿Cuál de las siguientes fuentes de variabilidad NO constituye por sí sola un obstáculo clásico en el reconocimiento visual descrito en el Tema 1, sino una pista o señal auxiliar utilizada para inferir estructura 3D?

    - ( ) a) Oclusiones parciales entre objetos en la escena.
    - ( ) b) Cambios drásticos de iluminación y punto de vista.
    - (x) c) El gradiente de textura y el sombreado coherente sobre una superficie continua.
    - ( ) d) Variabilidad intra-clase de objetos dentro de una misma categoría.

    > **Correcta: c.**
    > <br><br>
    > **Fundamento teórico.** El reconocimiento visual es difícil por factores que hacen que un mismo objeto produzca imágenes muy diferentes: cambios de punto de vista, iluminación y escala, oclusiones, fondos complejos y variabilidad intra-clase. Por otro lado, existen pistas monoculares de profundidad y forma (perspectiva, gradiente de textura, sombreado) que permiten inferir la estructura 3D a partir de una sola imagen.
    > <br><br>
    > **Por qué es correcta la opción c.** El gradiente de textura (los elementos de textura se ven más pequeños y comprimidos al alejarse o inclinarse la superficie) y el sombreado coherente (la intensidad varía según la orientación de la superficie respecto a la luz) no son obstáculos, sino señales físicas que el sistema visual y los algoritmos de «forma a partir de X» utilizan para estimar profundidad, orientación y forma.
    > <br><br>
    > **Por qué no lo son las demás.** a) Las oclusiones ocultan partes del objeto y son un obstáculo clásico del reconocimiento; b) los cambios de iluminación y punto de vista alteran por completo los valores de los píxeles del mismo objeto, otra dificultad típica; d) la variabilidad intra-clase (sillas o perros muy distintos entre sí) obliga a generalizar a partir de ejemplos muy diferentes y es también un obstáculo.
    > <br><br>
    > Fuente: Tema-1 (1.Introduction_comentada).

135. ¿Cuál de estas operaciones corresponde a la visión geométrica más que a la visión semántica?

    - ( ) a) Clasificar una fotografía en playa, montaña o ciudad mediante Bag of Words.
    - (x) b) Reconstruir la profundidad de una escena mediante triangulación entre dos cámaras calibradas (visión estérea).
    - ( ) c) Etiquetar todos los píxeles de una calle que pertenecen a peatones.
    - ( ) d) Detectar expresiones faciales en un retrato.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** La visión geométrica (o de medida) calcula relaciones métricas entre la escena y las cámaras: profundidad, posición, forma, transformaciones entre vistas. La visión semántica (o de interpretación) asigna significado al contenido: clases de escenas, categorías de objetos, expresiones o acciones.
    > <br><br>
    > **Por qué es correcta la opción b.** La visión estéreo localiza un mismo punto en dos imágenes tomadas por cámaras calibradas y, mediante triangulación con la disparidad entre ambas ($Z = fB/d$, con $f$ la focal, $B$ la línea base y $d$ la disparidad), obtiene su profundidad; es una medida geométrica que no requiere reconocer qué objeto es.
    > <br><br>
    > **Por qué no lo son las demás.** a) Clasificar una escena como playa, montaña o ciudad es una tarea de interpretación semántica; c) etiquetar los píxeles que pertenecen a peatones es segmentación semántica; d) detectar expresiones faciales asigna un significado (alegría, enfado, etc.) al contenido, de modo que también es semántica.
    > <br><br>
    > Fuente: Tema-1.

136. Considere una máscara 2D extraída de la discretización de $\partial G(x,y)/\partial x$. Si se aplica dicha máscara a una misma imagen una vez por correlación y otra por convolución, ¿qué tienen en común y en qué se diferencian ambas salidas?

    - (x) a) Comparten la magnitud de la derivada, y se diferencian en el signo al invertirse horizontalmente una máscara impar antisimétrica.
    - ( ) b) Comparten el signo en cada píxel, pero difieren en un factor de escala $2\pi$.
    - ( ) c) Ambas operaciones producen exactamente la misma matriz porque todas las derivadas gaussianas son simétricas.
    - ( ) d) La correlación obtiene la primera derivada y la convolución la segunda derivada.

    > **Correcta: a.**
    > <br><br>
    > **Fundamento teórico.** La correlación aplica la máscara tal cual y la convolución la aplica girada 180 grados, es decir, invertida tanto en $x$ como en $y$. La derivada $\partial G/\partial x = -\frac{x}{\sigma^2} G(x,y)$ es una función impar en $x$ ($h(-x,y) = -h(x,y)$) y par en $y$ ($h(x,-y) = h(x,y)$).
    > <br><br>
    > **Por qué es correcta la opción a.** Al girar la máscara 180 grados se tiene $h(-x,-y)$; la inversión en $y$ no la modifica por ser par en $y$, y la inversión en $x$ le cambia el signo por ser impar en $x$, luego la máscara girada es $-h$. En consecuencia, la convolución produce en cada píxel exactamente el valor opuesto al de la correlación: ambas salidas comparten la magnitud de la derivada y difieren solo en el signo.
    > <br><br>
    > **Por qué no lo son las demás.** b) Las salidas no comparten el signo, sino que lo tienen opuesto, y no aparece ningún factor de escala $2\pi$, pues ambas usan los mismos pesos; c) no todas las derivadas Gaussianas son simétricas: la primera derivada en $x$ es antisimétrica, por lo que correlación y convolución no coinciden; d) el orden de la derivada lo fija la máscara, no la operación, de modo que ambas calculan la primera derivada.
    > <br><br>
    > Fuente: Elaborada a partir de las diapositivas del Tema 2 (inspirada en una pregunta de desarrollo del Cuestionario 1, P4).

137. En el análisis clásico de texturas con bancos de filtros (como el banco de 48 filtros de Leung y Malik, 2001), ¿cómo se construye la representación discreta de cada textura en una imagen?

    - ( ) a) Aplicando una homografía por cada píxel y descartando el canal de luminancia.
    - (x) b) Filtrando la imagen con las 48 máscaras (derivadas orientadas, LoG y gaussianas) para obtener un vector de respuesta por píxel y agrupando esos vectores mediante k-medias en prototipos llamados textones.
    - ( ) c) Calculando exclusivamente la media global de intensidad de la imagen y un solo valor de Fourier en $(0,0)$.
    - ( ) d) Sustituyendo el k-medias por supresión de no máximos sobre cada bloque 2x2.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Una textura se caracteriza por la repetición de patrones locales, que pueden describirse por cómo responde cada píxel a filtros de distintas escalas y orientaciones. El conjunto de 48 filtros de Leung y Malik combina 36 derivadas Gaussianas orientadas (primera y segunda derivada, 6 orientaciones y 3 escalas), 8 Laplacianas de Gaussiana y 4 Gaussianas.
    > <br><br>
    > **Por qué es correcta la opción b.** Al filtrar la imagen con las 48 máscaras, cada píxel queda descrito por un vector de 48 respuestas; esos vectores se agrupan con k-medias en $K$ prototipos representativos llamados textones, cada píxel se asigna al textón más cercano y cada textura se representa finalmente por el histograma de frecuencias de textones en su región, que es una representación discreta y comparable entre imágenes.
    > <br><br>
    > **Por qué no lo son las demás.** a) Una homografía es una transformación geométrica entre planos y no describe la textura, y descartar la luminancia eliminaría la información en la que se basan los filtros; c) la media global de intensidad y el coeficiente de Fourier en $(0,0)$ (que es esa misma media) solo miden el brillo medio y no distinguen patrones locales; d) la supresión de no máximos selecciona máximos locales para adelgazar bordes o detectar puntos, y no sirve para agrupar vectores de respuesta en prototipos como hace k-medias.
    > <br><br>
    > Fuente: Elaborada a partir de las diapositivas 3.2 (inspirada en una pregunta de desarrollo del examen extraordinario, P7).

138. Considere una cámara estática que gira sobre su centro óptico para capturar $10$ imágenes solapadas consecutivas y construir un mosaico. ¿Cuántas parejas de puntos en correspondencia se necesitan como mínimo en proyección planar frente a proyección esférica o cilíndrica?

    - ( ) a) $40$ parejas en planar y $10$ en esférica.
    - (x) b) $36$ parejas en planar ($9$ homografías $\times 4$ parejas) y $9$ parejas en esférica o cilíndrica ($9$ traslaciones $\times 1$ pareja).
    - ( ) c) $18$ parejas en planar y $18$ en esférica.
    - ( ) d) $4$ parejas en total en ambos casos independientemente del número de imágenes.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** Para construir un mosaico hay que estimar la transformación entre cada par de imágenes consecutivas. En proyección planar, la relación entre dos vistas de una cámara que gira sobre su centro óptico es una homografía, con 8 grados de libertad, que exige al menos 4 parejas de puntos no colineales (cada pareja aporta 2 ecuaciones). Si las imágenes se reproyectan antes a coordenadas cilíndricas o esféricas con focal conocida, la rotación pura se convierte en una traslación 2D, con 2 grados de libertad, que se determina con una sola pareja.
    > <br><br>
    > **Por qué es correcta la opción b.** Con 10 imágenes consecutivas hay $10 - 1 = 9$ transiciones entre vecinas. En proyección planar: $9$ homografías $\times 4$ parejas $= 36$ parejas. En proyección esférica o cilíndrica: $9$ traslaciones $\times 1$ pareja $= 9$ parejas.
    > <br><br>
    > **Por qué no lo son las demás.** a) Cuenta 10 transformaciones en lugar de 9 (10 imágenes solo tienen 9 uniones consecutivas), lo que daría 40 y 10; c) 18 parejas no corresponde a ninguno de los dos modelos, ya que el planar necesita 4 parejas por transición y el esférico 1; d) 4 parejas solo bastan para relacionar dos imágenes mediante una homografía, no para encadenar 10 imágenes, y además el caso esférico necesita menos parejas por transición.
    > <br><br>
    > Fuente: Elaborada a partir de las diapositivas del Tema 3 (inspirada en una pregunta de desarrollo del Cuestionario 2, P5).

139. ¿Por qué suele emplearse el determinante de la matriz Hessiana normalizada por escala (DoH) en lugar de la Laplaciana de la Gaussiana (LoG) en detectores de regiones como SURF?

    - ( ) a) Porque el determinante de la Hessiana no requiere calcular segundas derivadas.
    - (x) b) Porque el producto de autovalores $\lambda_1\lambda_2$ elimina las respuestas intensas sobre bordes rectos donde solo hay curvatura en una dirección ($\lambda_2 \approx 0$).
    - ( ) c) Porque DoH proporciona por sí mismo un vector descriptor de 128 dimensiones invariante a la iluminación.
    - ( ) d) Porque la LoG no puede calcularse mediante filtros gaussianos separables ni pirámides.

    > **Correcta: b.**
    > <br><br>
    > **Fundamento teórico.** La matriz Hessiana $H = \begin{bmatrix} I_{xx} & I_{xy} \\ I_{xy} & I_{yy} \end{bmatrix}$ recoge las segundas derivadas, y sus autovalores $\lambda_1, \lambda_2$ miden la curvatura en las dos direcciones principales. La Laplaciana es su traza, $\nabla^2 I = I_{xx} + I_{yy} = \lambda_1 + \lambda_2$, y el determinante es $\det H = I_{xx} I_{yy} - I_{xy}^2 = \lambda_1 \lambda_2$; ambas, normalizadas por escala, se usan para detectar regiones (blobs).
    > <br><br>
    > **Por qué es correcta la opción b.** En un borde recto la intensidad solo cambia en una dirección, de modo que $\lambda_1$ es grande y $\lambda_2 \approx 0$; la LoG da entonces una respuesta alta ($\lambda_1 + 0$) y genera detecciones inestables a lo largo del borde, mientras que el determinante vale $\lambda_1 \cdot 0 \approx 0$ y descarta esas respuestas. El determinante solo es grande cuando hay curvatura fuerte en las dos direcciones, que es lo que caracteriza a un blob, y por eso SURF lo emplea (aproximado con filtros de caja e imagen integral).
    > <br><br>
    > **Por qué no lo son las demás.** a) El determinante de la Hessiana se construye precisamente con segundas derivadas ($I_{xx}$, $I_{yy}$, $I_{xy}$); c) el determinante es un detector que devuelve un valor escalar por punto y escala, no un descriptor, y el descriptor de 128 dimensiones es el de SIFT (el de SURF tiene 64); d) la LoG sí puede calcularse con pirámides y filtros Gaussianos, por ejemplo aproximándola mediante la diferencia de Gaussianas (DoG), como hace SIFT.
    > <br><br>
    > Fuente: Elaborada a partir de las diapositivas 3.3 (inspirada en una pregunta de desarrollo del Cuestionario 2, P2).
