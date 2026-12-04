# Generación de Código Objeto

## 1. Aspectos de diseño y máquina objeto

El generador de código objeto constituye la etapa final de síntesis del compilador. Recibe como entrada el **código intermedio** (normalmente ya optimizado) junto con la **Tabla de Símbolos (TS)** completa y produce el programa equivalente en el lenguaje de la máquina destino (Tema 11, diap. 2-4).

El programa objeto generado puede adoptar tres formas (diap. 4):

- **Lenguaje objeto absoluto:** binario con direcciones de memoria ya fijadas; permite carga y ejecución inmediata en memoria, útil para programas pequeños o compilación en memoria.
- **Lenguaje máquina relocalizable:** código objeto con direcciones relativas a cero y tabla de reubicación, pensado para compilar módulos por separado y unirlos con un enlazador-cargador (*linker/loader*).
- **Lenguaje ensamblador:** texto simbólico para un ensamblador posterior; facilita la depuración, la legibilidad y permite aprovechar macroinstrucciones.

Diseñar esta fase obliga a resolver tres problemas ligados entre sí (diap. 3-6):

1. **Administración de la memoria:** traducir los nombres simbólicos de la TS (variables, constantes, temporales, etiquetas) a direcciones concretas según el mapa de memoria elegido (estático, pila o montículo).
2. **Selección de instrucciones y asignación de registros:** las instrucciones que operan sobre registros del procesador son mucho más rápidas y cortas que las que acceden a memoria. Decidir qué variables residen en registros y en cuál exactamente es un problema **NP-completo** en general.
3. **Orden de evaluación:** elegir el orden en que se calculan las subexpresiones dentro de un bloque influye directamente en el número mínimo de registros necesarios y en el coste total del código generado.

### Costo de las instrucciones en la máquina objeto

Para comparar alternativas de traducción se usa una máquina abstracta de dos direcciones (`OP fuente, destino`) con registros $R_0, R_1, \dots$ y modos de direccionamiento absoluto (`M`), registro (`Ri`), indexado (`c(Ri)`) e indirecto (`*Ri`, `*c(Ri)`). El **costo de una instrucción** mide el número de palabras de memoria que ocupa la instrucción más sus operandos adicionales en memoria (diap. 7):

- `MOV R0, R1`: **costo 1** (ocupa solo 1 palabra porque ambos operandos están en registros).
- `MOV R5, M`: **costo 2** (1 palabra de instrucción + 1 palabra para la dirección de memoria `M`).
- `SUB 4(R0), *12(R1)`: **costo 3** (1 palabra de instrucción + constante `4` + constante `12`).

Minimizar la suma de costos de un bloque equivale a minimizar el tráfico a memoria y aprovechar al máximo los registros disponibles.

## 2. Bloques básicos y grafo de flujo

Antes de generar código objeto o analizar optimizaciones globales, el código intermedio lineal se divide en fragmentos sin saltos internos llamados bloques básicos (diap. 8-9).

Un **bloque básico** es una secuencia de proposiciones consecutivas en la que el flujo de control entra únicamente por la primera proposición y sale únicamente por la última, sin saltos ni bifurcaciones intermedias. La primera proposición de un bloque básico se denomina **proposición líder**.

### Algoritmo de partición en bloques básicos

Dada una lista de proposiciones de tres direcciones (diap. 8):

1. Localizar todas las **proposiciones líderes** aplicando tres reglas:
   - La primera proposición del programa es líder.
   - Toda proposición que sea destino de un salto condicional o incondicional es líder.
   - Toda proposición situada inmediatamente después de un salto condicional o incondicional es líder.
2. Cada bloque básico comprende desde una proposición líder hasta la proposición inmediatamente anterior a la siguiente líder (o hasta el final del programa).

En el Ejemplo 11.2 (diap. 15), con instrucciones:
`1: read x`, `2: t1 = x > 0`, `3: if false t1 goto L1`, `4: fact = 1`, `5: L2: t2 = fact * x`, ..., `10: if false t4 goto L2`, `11: write fact`, `12: L1: halt`.
Las líderes son la `1` (inicio), la `4` (tras salto `3`), la `5` (`L2`, destino de `10`), la `11` (tras salto `10`) y la `12` (`L1`, destino de `3`), originando los cinco bloques básicos $B_1(1..3)$, $B_2(4)$, $B_3(5..10)$, $B_4(11)$ y $B_5(12)$.

### Transformaciones locales que conservan la estructura

Dos bloques básicos son **equivalentes** si evalúan las mismas expresiones sobre los nombres activos a la salida del bloque (diap. 10-13). Sobre un bloque básico pueden aplicarse cinco transformaciones locales seguras:

1. **Eliminación de subexpresiones comunes:** si un cálculo ya está disponible sin haberse modificado sus operandos, se reutiliza (`d = a - d` pasa a `d = b` si `b = a - d` sigue vigente).
2. **Eliminación de código inactivo:** si una asignación `x = y + z` no se lee después ni en el propio bloque ni en bloques sucesores, se elimina.
3. **Renombrado de temporales (forma normal):** sustituir una temporal repetida `t` por una fresca `u` en su definición y usos relacionados deja un bloque en **forma normal** donde no hay dependencias falsas por reutilización de nombre.
4. **Intercambio de proposiciones:** en un bloque en forma normal, dos instrucciones independientes (`t1 = b + c` y `t2 = x + y`) pueden intercambiarse libremente para reducir la presión de registros.
5. **Transformaciones algebraicas:** sustituir identidades y potencias costosas (`x = x + 0` o `x = x * 1` se suprimen; `x = y ** 2` pasa a `x = y * y`).

Un **grafo de flujo** es un grafo dirigido cuyos nodos son los bloques básicos y cuyas aristas representan posibles saltos o continuación secuencial de control (diap. 13). Un bloque $B_1$ es **predecesor** de $B_2$ ($B_2$ es **sucesor** de $B_1$) si la última proposición de $B_1$ salta a la líder de $B_2$ o si $B_2$ sigue físicamente a $B_1$ sin salto incondicional en medio.

### Estudio del uso a posteriori

Decimos que una proposición $j$ **usa a posteriori** el valor de $x$ calculado en $i$ si existe un camino en el flujo de control desde $i$ hasta $j$ donde $x$ se lee sin haberse redefinido en medio (diap. 14). Recorriendo un bloque básico **hacia atrás** desde el final al principio, sabemos en cada instrucción qué variables o temporales siguen vivos (*activos*) y cuáles mueren tras usarse. Esto permite liberar el registro de un temporal muerto en cuanto deja de tener uso posterior.

## 3. Generador de código simple

La estrategia del generador de código simple consiste en mantener los valores en registros tanto tiempo como sea posible y volcarlos a memoria solo en dos situaciones (diap. 16): cuando hace falta ese registro para otro cálculo, o al llegar al final del bloque antes de un salto o llamada a procedimiento.

Para seguir dónde reside cada valor en cada instante, el generador mantiene dos tablas dinámicas (actualizadas junto a la TS):

- **Descriptor de Registros:** indica qué variable o temporal contiene cada registro $R_i$ en el punto actual (al inicio del bloque todos están vacíos).
- **Descriptor de Direcciones:** indica dónde se encuentra actualmente el valor válido de cada nombre $x$ (en qué registro, posición de pila o dirección de memoria).

### Algoritmo paso a paso para `X = Y op Z`

Para cada proposición de tres direcciones `X = Y op Z` dentro de un bloque básico (diap. 17):

1. Consultar el **Descriptor de Registros** para elegir un registro $L$ donde alojar el resultado `X` (reutilizando un registro de `Y` si `Y` no tiene uso a posteriori, o buscando un registro libre, o volcando a memoria un registro ocupado).
2. Consultar el **Descriptor de Direcciones** para obtener la ubicación actual de `Y` y de `Z` (dando prioridad a un registro si el valor ya está allí).
3. Emitir las instrucciones máquina (`MOV Y', L` si `Y` no estaba en $L$, seguida de `OP Z', L`) y actualizar ambos descriptores (`L` contiene ahora solo `X`, y `X` está en `L`).
4. Si `Y` o `Z` no tienen uso a posteriori dentro del bloque y no son activos al salir, borrarlos del descriptor de registros para dejar sus registros libres. Al final del bloque, volcar a memoria los nombres activos que solo estuvieran en registro.

En el Ejemplo 11.3 (diap. 18), para `t = a - b; u = a - c; v = t + u; d = v + u;` (suponiendo `d` activo al salir):

```text
MOV a, R0    ; t en R0
SUB b, R0
MOV a, R1    ; u en R1
SUB c, R1
ADD R1, R0   ; t muere tras usarse -> v reutiliza R0
ADD R1, R0   ; v y u mueren tras usarse -> d queda en R0
MOV R0, d    ; d se guarda en memoria al ser activo al final (d en R0 y memoria)
```

## 4. Estrategias de asignación de registros

Cuando no basta con la asignación local instrucción a instrucción, se emplean técnicas globales o por bloque completo (diap. 19-20):

- **Pila de registros libres:** mantiene una pila con los registros disponibles; cuando hace falta uno se extrae de la cima y cuando una variable muere se reintegra. Los punteros base y puntero de pila (`FP`, `SP`) suelen fijarse de forma permanente en registros dedicados.
- **Distribución global por frecuencia de uso:** mantiene fijos en registros dentro de un bloque o lazo los nombres más referenciados. Se calcula el ahorro estimado por cada variable contando sus referencias en el bloque y ponderando accesos a registro frente a memoria; al salir del bloque se vuelcan a memoria los registros modificados.
- **Coloración de grafos (*Graph Coloring*):** distingue entre **registros simbólicos** (infinitos, uno por cada temporal/variable viva) y los $k$ **registros físicos** reales del procesador. Se construye un **grafo de inferencia (o interferencia)** cuyos nodos son registros simbólicos y donde una arista une dos nodos cuyos intervalos de vida se solapan (necesitan estar vivos a la vez). Asignar registros físicos equivale a **colorear el grafo con $k$ colores** sin que dos nodos adyacentes compartan color. Si el grafo no es $k$-coloreable, algún nodo se expulsa a memoria (*spilling*).

## 5. Representación de bloques básicos mediante GDA

Un **Grafo Dirigido Acíclico (GDA)** de un bloque básico muestra las dependencias de datos entre las expresiones del bloque (diap. 21). Las hojas representan los valores iniciales de entrada al bloque (marcados como $a_0, b_0, \dots$ o constantes) y los nodos interiores representan operadores calculados dentro del bloque, etiquetados con los nombres que reciben ese valor.

### Algoritmo de construcción del GDA

Con la función `nodo(ident)` que enlaza cada identificador con el nodo actual que contiene su valor (diap. 22):

- Para una instrucción `X = Y op Z` (caso i), `X = op Y` (caso ii) o `X = Y` (caso iii):
  1. Si `nodo(Y)` (y `nodo(Z)` en el caso i) aún no existe, crear una hoja nueva etiquetada con el valor inicial $Y_0$ (o $Z_0$).
  2. En el caso (i), buscar si ya existe un nodo con operador `op` cuyo hijo izquierdo sea `nodo(Y)` y el derecho `nodo(Z)`. Si existe, reutilizar ese nodo $n$ (detección automática de subexpresión común); si no, crearlo. Análogamente en (ii) con un hijo, y en (iii) tomar $n = \text{nodo}(Y)$.
  3. Borrar `X` de la lista de identificadores de su antiguo `nodo(X)` (si tenía), añadir `X` a la lista de identificadores de $n$, y actualizar `nodo(X) = n`.

En el Ejemplo 11.5 (bloque $B_2$ del producto escalar, diap. 23), `t1 = 4*i` y `t3 = 4*i` comparten automáticamente el mismo nodo `*`, y las copias `prod = t6` o `i = t7` solo añaden el nombre a la lista del nodo existente sin crear nodos nuevos (eliminación automática de copias innecesarias).

El GDA aporta cuatro ventajas directas (diap. 24): detecta subexpresiones comunes, identifica qué variables se leen sin definirse antes en el bloque (las hojas), indica qué valores calculados podrían salir del bloque, y elimina copias superfluas. Además, cualquier **ordenación topológica** válida del GDA produce código equivalente, lo que permite reordenar las instrucciones para gastar menos registros.

### Ordenación óptima mediante etiquetado de nodos (Ershov / Sethi-Ullman)

El Ejemplo 11.6 (diap. 24) demuestra que cambiar el orden de evaluación del mismo GDA (`t1=a+b; t2=c+d; t3=e-t2; t4=t1-t3;` frente a evaluar primero el subárbol derecho `t2`, `t3`, luego `t1` y finalmente `t4`) reduce el código generado de **10 instrucciones** (con volcado intermedio `MOV R0, t1` a memoria) a **8 instrucciones** sin ningún acceso temporal a memoria.

El algoritmo óptimo en dos fases (diap. 25-26) funciona así:

- **Fase 1 (etiquetado ascendente):** recorre el árbol de abajo arriba calculando en `etiqueta(n)` el número mínimo de registros necesarios para evaluar el subárbol de $n$ sin guardar temporales en memoria:
  - Si $n$ es hoja: $\text{etiqueta}(n) = 1$ si es hijo más a la izquierda de su padre; $\text{etiqueta}(n) = 0$ si es hijo derecho (en máquina de 2 direcciones puede operarse directamente desde memoria sin gastar registro extra).
  - Si $n$ es nodo binario con hijos de etiquetas $l_1$ y $l_2$:
    $$\text{etiqueta}(n) = \begin{cases} \max(l_1, l_2) & \text{si } l_1 \neq l_2 \\ l_1 + 1 & \text{si } l_1 = l_2 \end{cases}$$
    (Y de forma general para $k$ hijos ordenados decrecientemente $l_1 \ge l_2 \ge \dots \ge l_k$: $\text{etiqueta}(n) = \max_{1 \le i \le k}(\text{etiqueta}(n_i) + i - 1)$.)
- **Fase 2 (generación en orden decreciente):** se evalúa primero el subárbol hijo con **mayor etiqueta** (el que más registros necesita), porque tras calcularlo su resultado queda en un solo registro y deja el resto libres para el subárbol menor.

En el Ejemplo 11.7 (diap. 26), sobre `t4 = (a+b) - (e - (c+d))`: `a` tiene `1`, `b` tiene `0` $\Rightarrow$ `t1` tiene `1`; `c` tiene `1`, `d` tiene `0` $\Rightarrow$ `t2` tiene `1`; `e` tiene `1` (hoja izquierda de `t3`) y `t2` tiene `1` $\Rightarrow$ como son iguales, `t3` tiene `1 + 1 = 2`; finalmente `t1` tiene `1` y `t3` tiene `2` $\Rightarrow$ `t4` tiene $\max(1, 2) = 2$ registros. Al generar primero `t3` (etiqueta 2) antes que `t1` (etiqueta 1), bastan 2 registros sin volcar a memoria.

## 6. Generadores de generadores de código (GGC)

Un **Generador de Generadores de Código (GGC)** automatiza la selección de instrucciones a partir de la especificación formal de la máquina objeto mediante **reglas de reescritura de árboles** aplicadas sobre el GDA (diap. 27-28). Cada regla tiene el formato:

$$\mbox{Sustitución} \leftarrow \mbox{Plantilla} \quad \{ \mbox{Acción} \}$$

Cuando un subárbol del GDA encaja con el patrón `Plantilla`, se reduce al nodo `Sustitución` (por ejemplo un registro `regi` o memoria `mem`) y se emite el código ensamblador indicado en `Acción`.

El Ejemplo 11.8 (diap. 29) define una máquina de 8 reglas donde `ind` indica indirección de puntero:

| Regla | Sustitución | Plantilla | Acción emitida |
| :---: | :---: | :--- | :--- |
| 1 | $\text{reg}_i$ | $\text{const}_c$ | `MOV #c, Ri` |
| 2 | $\text{reg}_i$ | $\text{mem}_a$ | `MOV a, Ri` |
| 3 | $\text{mem}$ | $\texttt{:=}(\text{mem}_a, \text{reg}_i)$ | `MOV Ri, a` |
| 4 | $\text{mem}$ | $\texttt{:=}(\text{ind}(\text{reg}_i), \text{reg}_j)$ | `MOV Rj, *Ri` |
| 5 | $\text{reg}_i$ | $\text{ind}(\texttt{+}(\text{const}_c, \text{reg}_j))$ | `MOV c(Rj), Ri` |
| 6 | $\text{reg}_i$ | $\texttt{+}(\text{reg}_i, \text{ind}(\texttt{+}(c, \text{reg}_j)))$ | `ADD c(Rj), Ri` |
| 7 | $\text{reg}_i$ | $\texttt{+}(\text{reg}_i, \text{reg}_j)$ | `ADD Rj, Ri` |
| 8 | $\text{reg}_i$ | $\texttt{+}(\text{reg}_i, \text{const}_1)$ | `INC Ri` |

En el Ejemplo 11.9 (diap. 30-32), esta máquina reduce paso a paso el GDA de una asignación indirecta a array en pila (`*(a + SP + *(i + SP)) := b + 1`): primero `const_a -> reg0` (`MOV #a, R0`, regla 1), luego `reg0 + reg_sp -> reg0` (`ADD SP, R0`, regla 7), luego `+ reg0 ind(+ const_i reg_sp) -> reg0` (`ADD i(SP), R0`, regla 6), en la derecha `mem_b -> reg1` (`MOV b, R1`, regla 2) y `reg1 + const_1 -> reg1` (`INC R1`, regla 8), y al final `:= (ind(reg0), reg1) -> mem` (`MOV R1, *R0`, regla 4).

Si además se linealiza el GDA en **notación prefija** (`:= ind + + const_a reg_sp ind + const_i reg_sp + mem_b const_1`), las reglas de reescritura se convierten directamente en producciones de una gramática libre de contexto con acciones semánticas (Ejemplo 11.10, diap. 33), permitiendo que un analizador sintáctico estándar actúe como selector de instrucciones dirigido por sintaxis.

## 7. Cuestiones de examen resueltas

### Cuestión 1: ¿Qué es un bloque básico y cómo se identifican las proposiciones líderes?

*Cuestión de teoría T11.* Un bloque básico es una secuencia máxima de proposiciones consecutivas de código intermedio cuyo control entra únicamente por la primera instrucción (proposición líder) y sale por la última sin bifurcaciones intermedias. Las líderes son: (1) la primera proposición del código, (2) cualquier proposición destino de un salto, y (3) cualquier proposición inmediatamente posterior a un salto.

### Cuestión 2: Diferencia entre Descriptor de Registros y Descriptor de Direcciones

*Cuestión de teoría T11.* El Descriptor de Registros registra qué variables o temporales están contenidos actualmente en cada registro físico; el Descriptor de Direcciones registra en qué ubicación o ubicaciones (registro, pila o memoria estática) reside en ese momento el valor válido de cada nombre del programa.

### Cuestión 3: ¿Por qué el orden de evaluación del GDA reduce el número de registros?

*Cuestión de práctica T11.* Según el algoritmo de etiquetado en dos fases (diap. 25-26), evaluar primero el subárbol hijo con mayor demanda de registros permite aprovechar todos los registros libres para ese subárbol difícil y dejar su resultado final en un único registro, liberando los demás para el segundo subárbol. Si se evalúa primero el subárbol ligero, su resultado ocupa un registro mientras se evalúa el subárbol pesado, obligando a volcar temporales a memoria (*spilling*).
