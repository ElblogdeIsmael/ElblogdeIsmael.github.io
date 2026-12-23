# Optimización de código

La **optimización** transforma un código en otro equivalente y más eficiente. Toda transformación debe cumplir tres requisitos: conservar el significado del programa, producir una mejora medible y compensar el esfuerzo de aplicarla.

## Tipos

- **Peephole o de mirilla.** Examina secuencias cortas de instrucciones y las sustituye por otras con menos instrucciones.
- **Independiente de la máquina.** Evalúa expresiones constantes al compilar, reduce temporales, elimina redundancias, sustituye operaciones costosas y extrae cálculos de los bucles.
- **Dependiente de la máquina.** Reasigna registros y utiliza instrucciones especiales.

Por su alcance, son **locales** si se limitan a un bloque básico y **globales** si consideran varios.

## Transformaciones principales

| Transformación | Antes | Después |
|:-----------------------|:------------------|:------------------|
| Cálculo previo de constantes | `x = 2*3` | `x = 6` |
| Subexpresiones comunes | `a=b*c; d=b*c` | `a=b*c; d=a` |
| Propagación de copias | `x=y; z=x+1` | `x=y; z=y+1` |
| Código inactivo | `x=y` sin usos de `x` | Se elimina |
| Simplificación algebraica | `x = y*1` | `x = y` |

La propagación de una copia `x=y` en un uso de `x` exige que esa copia sea la única definición de `x` que alcanza el uso y que `y` no se modifique en ningún camino entre ambos. La copia suele quedar después como código inactivo.

### Optimización de lazos

- **Traslado de código.** Los cálculos **invariantes**, cuyo valor no cambia durante el lazo, se colocan en un bloque previo llamado *preencabezamiento*.
- **Reducción de intensidad.** Una operación costosa se sustituye por otra más barata. Si en cada iteración `j=j-1` y `t=4*j`, puede calcularse `t=4*j` una vez antes del lazo y sustituir el producto por `t=t-4`.
- **Eliminación de variables de inducción.** Si dos variables cambian de forma sincronizada, se conserva una sola.

## Lazos en el grafo de flujo

El nodo D **domina** a N si todo camino desde el nodo inicial hasta N pasa por D. Todo nodo se domina a sí mismo. Un arco N $\to$ D es de **retroceso** si D domina a N. Define un **lazo natural**, formado por D y los nodos que pueden alcanzar N sin pasar por D. El nodo D es el **encabezamiento** y constituye la única entrada.

El **árbol de dominación** representa esta relación: la raíz es el nodo inicial y cada nodo domina a los que cuelgan de él.

Un grafo es **reducible** si, al eliminar los arcos de retroceso, el resto es acíclico y todos los nodos son alcanzables desde el inicial. Un lazo con dos entradas produce un grafo no reducible.

## Análisis de flujo de datos

Para optimizar entre bloques se calcula qué información es válida a la entrada y a la salida de cada uno. Se resuelven ecuaciones con cuatro conjuntos: `ent`, `sal`, `gen` (lo que genera el bloque) y `desact` (lo que invalida).

| Problema | Dirección | Confluencia | Utilidad |
|:-------------------|:-----------|:-------------|:-------------------------|
| Alcance de definiciones | Adelante | Unión | Uso de variables sin inicializar, invariantes |
| Expresiones disponibles | Adelante | Intersección | Subexpresiones comunes |
| Copias disponibles | Adelante | Intersección | Propagación de copias |
| Variables activas | Atrás | Unión | Código inactivo, registros |

Las **cadenas de uso y definición** se obtienen a partir de los alcances: para cada uso de una variable, enumeran las definiciones que pueden llegar a él.

En los análisis hacia delante, `ent(B)` se obtiene de los predecesores y $sal(B) = (ent(B) - desact(B)) \cup gen(B)$. En los análisis hacia atrás, `sal(B)` se obtiene de los sucesores y $ent(B) = (sal(B) - desact(B)) \cup gen(B)$.

Se utiliza la **unión** cuando basta con que la propiedad se cumpla en algún camino, y la **intersección** cuando debe cumplirse en todos. Las ecuaciones se resuelven de forma iterativa hasta que los conjuntos dejan de cambiar.

## Preguntas de examen resueltas

> **Pregunta 1. ¿Qué requisitos debe cumplir una optimización?**

Debe conservar el significado del programa, producir una mejora que pueda medirse y compensar el esfuerzo de aplicarla. El primero es imprescindible: una transformación que cambia el resultado no es una optimización.

> **Pregunta 2. Explica las técnicas de optimización de lazos.**

El traslado de código saca del lazo los cálculos invariantes. La reducción de intensidad sustituye operaciones costosas por otras más baratas, como un producto por una suma. La eliminación de variables de inducción conserva una sola de las variables que cambian de forma sincronizada. Son importantes porque el cuerpo de un lazo se ejecuta muchas veces.

> **Pregunta 3. Diferencia entre expresiones disponibles y variables activas.**

Una expresión está disponible en un punto si se ha calculado en todos los caminos que llegan a él y sus operandos no han cambiado. Se analiza hacia delante, con intersección. Una variable está activa en un punto si su valor se utiliza en algún camino que parte de él antes de redefinirse. Se analiza hacia atrás, con unión. La primera permite eliminar subexpresiones comunes; la segunda, eliminar código inactivo.

> **Pregunta 4. ¿Qué es un lazo natural?**

Es el conjunto de nodos definido por un arco de retroceso N $\to$ D, en el que D domina a N. Contiene D y todos los nodos que alcanzan N sin pasar por D. Tiene una única entrada, el encabezamiento, y al menos una forma de repetirse.
