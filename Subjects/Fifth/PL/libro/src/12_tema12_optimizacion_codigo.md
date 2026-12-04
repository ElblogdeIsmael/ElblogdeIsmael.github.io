# Optimización de Código

## 1. Función del optimizador, requisitos y tipos

La optimización de código transforma una representación intermedia o código objeto en otra más eficiente (en tiempo de ejecución, tamaño de código o consumo de energía). *(En la planificación oficial de la asignatura figura como tema optativo, aunque su análisis de flujo de datos aparece en la Relación 5.)*

Toda transformación de optimización debe satisfacer tres requisitos básicos (Tema 12, diap. 2):

1. **Mejora medible:** la ganancia obtenida en el código generado debe poder cuantificarse.
2. **Coste compensado:** el tiempo extra de compilación empleado en analizar y transformar debe compensar frente al ahorro logrado en ejecución.
3. **Preservación semántica:** el código transformado debe mantener intacto el significado del programa original para toda entrada válida.

El optimizador actúa combinando el **análisis del flujo de control** (estructura de saltos y lazos entre bloques básicos) y el **análisis del flujo de datos** (propagación de definiciones y expresiones a lo largo del grafo). Según el alcance de la transformación, se distinguen tres tipos de optimizadores (diap. 3-5):

- **Optimizador de mirilla (*Peephole*):** examina una ventana deslizante pequeña de instrucciones contiguas de código objeto o intermedio y las sustituye por secuencias más cortas o rápidas (por ejemplo eliminar cargas redundantes consecutivas `MOV R0, a; MOV a, R0` o saltos encadenados).
- **Optimización independiente de la máquina:** actúa sobre el código intermedio aplicando cinco técnicas:
  1. *Reducción simple (plegado de constantes):* evaluar en compilación expresiones cuyos operandos son constantes conocidas (`4 * 4` pasa a `16`).
  2. *Reacondicionamiento de instrucciones:* reorganizar para reducir el número de temporales.
  3. *Eliminación de redundancias:* suprimir subexpresiones ya calculadas o código inactivo.
  4. *Reducción de potencia:* cambiar operaciones costosas por equivalentes baratas en hardware (potencias de 2 por desplazamientos de bits, o multiplicaciones de índices en bucles por sumas).
  5. *Reducción de ejecución iterativa:* sacar cálculos invariantes fuera de los lazos.
- **Optimización dependiente de la máquina:** aprovecha la arquitectura concreta para reasignar registros de forma óptima, usar instrucciones máquina especializadas (como `INC` en lugar de sumar 1) y explotar mejor los recursos y periféricos del procesador.

En el compilador (diap. 6), el optimizador se sitúa entre las etapas previas (*front-end* + generador intermedio) y el generador de código objeto, encadenando tres fases: análisis del flujo de control, análisis del flujo de datos y aplicación de transformaciones.

## 2. Fuentes de optimización locales y globales

Las transformaciones que preservan la función se dividen en **locales** (dentro de un único bloque básico: propagación de copias, eliminación de código inactivo, cálculo previo de constantes, subexpresiones comunes, simplificación algebraica y GDAs, estudiadas en el Tema 11) y **globales** (a través de varios bloques básicos conectados en el grafo de flujo, diap. 7-10).

Para formular las optimizaciones globales se manejan cuatro nociones básicas (diap. 10 y 28-29):

- **Punto:** posición entre dos sentencias adyacentes de un bloque básico, antes de la primera sentencia o después de la última.
- **Camino:** secuencia de puntos consecutivos siguiendo las instrucciones de los bloques y las aristas del grafo de flujo.
- **Alcance (disponibilidad):** una expresión $x \mathbin{\text{op}} y$ alcanza un punto $p$ (está disponible en $p$) si en **todo camino** desde el nodo inicial hasta $p$ se evalúa y ninguno de sus operandos recibe una nueva asignación después de esa evaluación.
- **Activación y desactivación:** una variable está activa desde que se evalúa o usa hasta que recibe una nueva asignación (momento en que esa definición previa se desactiva).

### 2.1 Transformaciones globales que mejoran el código

Las dos transformaciones globales clásicas fuera de lazos son (diap. 11-15):

- **Eliminación global de subexpresiones comunes:** si una expresión como `4 * i` o `4 * j` ya está disponible a la entrada de un bloque $B_5$, se sustituye por el temporal ya calculado en bloques precedentes. En el ejemplo *quicksort* de las diapositivas 12-14 (`B1..B6`), `B5` reduce sus 9 instrucciones iniciales a 4 al detectar localmente `t6 == t7` y `t8 == t10`, y luego reutilizar globalmente `t2` (desde `B2`), `t3` (`a[t2]`), `t4` (desde `B3`) y `t5` (`a[t4]`): `x = t3; a[t2] = t5; a[t4] = x; goto B2;`.
- **Propagación de copias:** tras eliminar subexpresiones comunes suelen quedar copias del tipo `X := Y` (por ejemplo `t9 = t5`). Se puede sustituir `X` por `Y` en un uso si se cumplen dos condiciones: (1) `X := Y` es la única definición de `X` que alcanza ese uso, y (2) en ningún camino entre `X := Y` y el uso se vuelve a asignar `Y`. Si ya no queda ningún uso de `X`, la propia copia `X := Y` se elimina como **código inactivo**.

### 2.2 Optimización de lazos y análisis estructural

Los programas pasan la mayor parte del tiempo en bucles, por lo que optimizar lazos ofrece el mayor rendimiento. Hay tres técnicas específicas (diap. 15-17):

1. **Traslado de código (movimiento de invariantes):** identificar expresiones dentro del lazo cuyos operandos no cambian en las iteraciones y moverlas fuera del lazo a un bloque **preencabezamiento** situado justo delante de la entrada al bucle.
2. **Eliminación de variables de inducción:** una variable $j$ es inducida por otra $i$ si su evolución está ligada linealmente ($j = c_1 \cdot i + c_2$). Cuando varias variables de inducción avanzan al unísono en cada iteración, a menudo basta conservar una sola.
3. **Reducción de intensidad:** sustituir multiplicaciones ligadas a una variable de inducción por sumas o restas. En el bloque $B_3$ de la diapositiva 17, `j = j - 1; t4 = 4 * j;` dentro del bucle se reemplaza inicializando `t4 = 4 * j` fuera del lazo y actualizando dentro simplemente `j = j - 1; t4 = t4 - 4;`.

Para localizar automáticamente los lazos de cualquier grafo de flujo (incluso los generados con `goto`), el compilador aplica tres conceptos estructurales (diap. 18-25):

- **Dominancia (`D dom N`):** un nodo $D$ domina a $N$ si todo camino desde el nodo inicial del grafo hasta $N$ pasa necesariamente por $D$. Todo nodo se domina a sí mismo, y la entrada de un lazo domina a todos sus nodos. Representando la dominancia inmediata se obtiene el **árbol de dominación** (diap. 20).
- **Arista de retroceso y lazo natural:** una arista $(N, D)$ es una **arista de retroceso** si su cabeza $D$ domina a su cola $N$ ($D \mathbin{\text{dom}} N$). Cada arista de retroceso $(N, D)$ define un **lazo natural** formado por $D$ (único punto de entrada o **encabezamiento**) más todos los nodos que pueden alcanzar $N$ sin pasar por $D$. Por ejemplo, en el grafo de la diapositiva 24, las cinco aristas de retroceso son $(7,4)$, $(4,3)$, $(10,7)$, $(8,3)$ y $(9,1)$.
- **Grafo de flujo reducible:** un grafo es reducible si sus aristas pueden partirse en dos conjuntos disjuntos: **aristas de avance**, que forman un grafo acíclico donde todo nodo es alcanzable desde el inicial, y **aristas de retroceso**, cuyas cabezas dominan a sus colas. El grafo clásico de un salto al medio de un ciclo de dos nodos (diap. 25: `1 -> 2`, `1 -> 3`, `2 -> 3`, `3 -> 2`) **no es reducible**, porque ni `2 dom 3` ni `3 dom 2`, de modo que una de las aristas del ciclo no tiene una cabeza que domine a su cola.

## 3. Análisis global del flujo de datos

El análisis global del flujo de datos plantea y resuelve un sistema de ecuaciones de conjuntos sobre los $n$ bloques básicos $B_1, \dots, B_n$ del grafo de flujo (diap. 26-27). Para cada bloque $B_i$ intervienen cuatro conjuntos:

- $\text{gen}[B_i]$: información generada dentro de $B_i$ y no anulada posteriormente en $B_i$.
- $\text{desact}[B_i]$: información anulada (matada) dentro de $B_i$.
- $\text{ent}[B_i]$: información válida justo a la entrada de $B_i$.
- $\text{sal}[B_i]$: información válida justo a la salida de $B_i$.

Cada problema de flujo queda definido por dos elecciones: la **dirección del análisis** (hacia adelante usando predecesores $\text{Pred}(B_i)$, o hacia atrás usando sucesores $\text{Sucesor}(B_i)$) y el **operador de confluencia** en las uniones de caminos ($\bigcup$ si basta que ocurra por **cualquier camino**, o $\bigcap$ si debe ocurrir por **todos los caminos**). Las ecuaciones se resuelven mediante un **algoritmo iterativo** de punto fijo hasta que no haya cambios, o mediante traducción dirigida por sintaxis sobre código estructurado.

### 3.1 Los cuatro análisis principales y sus ejemplos

1. **Alcance de una definición (hacia adelante, $\bigcup$, diap. 30-35):** una definición $d$ alcanza un punto $p$ si existe algún camino desde el punto posterior a $d$ hasta $p$ sin redefinir esa variable. Para `d: a := b op c`, $\text{gen}[s] = \{d\}$ y $\text{desact}[s] = D_a - \{d\}$ (donde $D_a$ son todas las definiciones de `a` en el programa). Se inicializa $\text{ent}[B_i] = \emptyset$ y $\text{sal}[B_i] = \text{gen}[B_i]$, y se itera con:
   $$\text{ent}[B_i] = \bigcup_{P \in \text{Pred}(B_i)} \text{sal}[P], \qquad \text{sal}[B_i] = (\text{ent}[B_i] - \text{desact}[B_i]) \cup \text{gen}[B_i]$$
   *(Nota: en el pseudocódigo de la diap. 32 aparece una errata tipográfica poniendo $\cup$ en lugar de $-$ antes de $\text{Desact}(B_i)$; la ecuación correcta es la resta de conjuntos de la diap. 30, usada en el ejemplo de 4 bloques de la diap. 33.)* Sirve para **detectar uso de variables antes de definirlas** (colocando un bloque ficticio $D$ al inicio con definiciones simbólicas y mirando si alguna llega a un uso) y para construir **cadenas de uso y definición**.

2. **Expresiones disponibles (hacia adelante, $\bigcap$, diap. 36-39):** una expresión $x \mathbin{\text{op}} y$ está disponible en $p$ si en todo camino hasta $p$ ha sido calculada y ni $x$ ni $y$ se han redefinido tras la última evaluación. Para `a := b op c`, $\text{gen}[s] = \{b \mathbin{\text{op}} c\}$ y $\text{desact}[s] = U_a$ (todas las expresiones que contienen a `a` en su parte derecha). Al usar intersección, **la inicialización cambia**: $\text{ent}[B_1] = \emptyset$, $\text{sal}[B_1] = \text{gen}[B_1]$, pero para $i = 2 \dots n$ se inicializa al mayor conjunto seguro $\text{sal}[B_i] = T - \text{desact}[B_i]$ (siendo $T$ el universo de expresiones) para que la intersección vaya estrechando desde arriba sin matar expresiones de bucles prematuramente (ejemplo de 3 bloques en diap. 39). Permite la eliminación global de subexpresiones comunes (diap. 40).

3. **Variables activas (hacia atrás, $\bigcup$, diap. 41-44):** una variable $x$ está activa en $p$ si existe algún camino desde $p$ hasta un uso de $x$ antes de que $x$ sea redefinida. Aquí $\text{gen}[B]$ son las variables usadas en $B$ antes de cualquier redefinición en $B$, y $\text{desact}[B]$ las variables definidas en $B$. Se inicializa $\text{ent}[B_i] = \text{gen}[B_i]$ y $\text{sal}[B_i] = \emptyset$, iterando **hacia atrás** (ejemplo de 4 bloques en diap. 44):
   $$\text{sal}[B_i] = \bigcup_{P \in \text{Sucesor}(B_i)} \text{ent}[P], \qquad \text{ent}[B_i] = (\text{sal}[B_i] - \text{desact}[B_i]) \cup \text{gen}[B_i]$$
   *(Nota: en la diap. 41 aparece un símbolo $\bigcap$ por errata, pero las diapositivas 43, 44 y la tabla resumen 45 confirman que la regla de confluencia de variables activas es $\bigcup$.)*

4. **Cadenas de definición y uso (hacia atrás, $\bigcup$, diap. 46-47):** generaliza variables activas guardando pares `(sentencia S, variable x)` donde `S` usa `x` antes de redefinirla. Sirve para saber todos los usos alcanzables desde cada definición.

5. **Copias disponibles y propagación de copias (hacia adelante, $\bigcap$, diap. 48-50):** una copia `x := y` está disponible en $p$ si en todo camino desde $B_1$ a $p$ aparece `x := y` y ni `x` ni `y` se han vuelto a definir. Para `a := b`, $\text{gen} = \{a := b\}$ y $\text{desact} = T_a - \{a := b\}$ ($T_x$ es el conjunto de copias con `x` en alguno de sus lados); para `a := b op c`, $\text{gen} = \emptyset$ y $\text{desact} = T_a$. Se combina con las cadenas def-uso para propagar y eliminar copias (diap. 50).

6. **Expresiones muy ocupadas (hacia atrás, $\bigcap$, diap. 45 y Relación 5 Ej. 14):** una expresión $e$ está muy ocupada en $p$ si, **con independencia del camino** que se tome desde $p$, $e$ se evalúa antes de que se redefina ninguno de sus operandos. Es el caso dual simétrico de expresiones disponibles: requiere propagación hacia atrás y operador de confluencia $\bigcap$.

### 3.2 Matriz resumen de ecuaciones y reglas de confluencia

La tabla de la diapositiva 45 sintetiza todo el análisis global de flujo de datos en una sola vista:

| Dirección | Confluencia $\bigcup$ (**cualquier camino**) | Confluencia $\bigcap$ (**todos los caminos**) |
| :--- | :--- | :--- |
| **Hacia adelante** ($\text{Pred}(B_i)$) | **Alcance de una definición** (cadenas uso-def)<br>$\text{sal}[B_i] = (\text{ent}[B_i] - \text{desact}[B_i]) \cup \text{gen}[B_i]$<br>$\text{ent}[B_i] = \bigcup_{P \in \text{Pred}(B_i)} \text{sal}[P]$ | **Expresiones disponibles**, **Copias disponibles**<br>$\text{sal}[B_i] = (\text{ent}[B_i] - \text{desact}[B_i]) \cup \text{gen}[B_i]$<br>$\text{ent}[B_i] = \bigcap_{P \in \text{Pred}(B_i)} \text{sal}[P]$ |
| **Hacia atrás** ($\text{Sucesor}(B_i)$) | **Variables activas**, **Usos alcanzados**, **Cadenas def-uso**<br>$\text{ent}[B_i] = (\text{sal}[B_i] - \text{desact}[B_i]) \cup \text{gen}[B_i]$<br>$\text{sal}[B_i] = \bigcup_{P \in \text{Sucesor}(B_i)} \text{ent}[P]$ | **Expresiones muy ocupadas**<br>$\text{ent}[B_i] = (\text{sal}[B_i] - \text{desact}[B_i]) \cup \text{gen}[B_i]$<br>$\text{sal}[B_i] = \bigcap_{P \in \text{Sucesor}(B_i)} \text{ent}[P]$ |

Para bloques secuenciales estructurados $S \to S_1 ; S_2$ (diap. 31, 37, 42 y 51), la composición de funciones de transferencia cumple las identidades simétricas:

$$\text{gen}[S] = \text{gen}[S_2] \cup (\text{gen}[S_1] - \text{desact}[S_2]), \qquad \text{desact}[S] = \text{desact}[S_2] \cup (\text{desact}[S_1] - \text{gen}[S_2])$$

para el análisis hacia adelante (intercambiando los papeles de $S_1$ y $S_2$ cuando el análisis es hacia atrás).

## 4. Cuestiones de examen resueltas

### Cuestión 1: Requisitos de una optimización y diferencia entre local y global

*Cuestión T12.* Toda optimización debe producir una mejora medible, compensar su coste de compilación y preservar el significado del programa original. Las transformaciones locales operan dentro de un único bloque básico (subexpresiones comunes del bloque, código muerto local, simplificación algebraica, GDA); las globales propagan información entre bloques a través del grafo de flujo (alcance de definiciones, expresiones disponibles, variables activas y movimiento de invariantes de lazo).

### Cuestión 2: ¿Cómo se detecta un lazo natural y cuándo un grafo no es reducible?

*Cuestión T12.* Se calcula la relación de dominancia (`D dom N` si todo camino desde el inicio a `N` pasa por `D`) y se buscan aristas de retroceso `(N, D)` donde la cabeza `D` domina a la cola `N`. Cada arista de retroceso define un lazo natural con encabezamiento `D` y formado por `D` más los nodos que alcanzan `N` sin pasar por `D`. Un grafo es no reducible cuando contiene ciclos en los que existen entradas múltiples sin dominador único (ninguna arista del ciclo tiene cabeza que domine a su cola).

### Cuestión 3: Expresiones muy ocupadas (Relación 5, Ej. 14)

*Problema oficial de la relación.* Una expresión es muy ocupada en $p$ si se evalúa en todos los caminos que parten de $p$ antes de redefinir sus operandos. Como mira lo que ocurre después de $p$, la propagación es **hacia atrás**; como exige que ocurra por todos los caminos posibles que salen de $p$, el operador de confluencia es la **intersección ($\bigcap$)**.
