# Intérpretes

## 1. Función del intérprete y cuándo utilizarlo

Un **intérprete** toma directamente un programa fuente y lo ejecuta de inmediato, sin que exista una etapa previa separada de traducción a código máquina (Tema 10, diap. 2). Esta ausencia de tiempo anterior de compilación explica tanto sus ventajas en desarrollo como su penalización en velocidad de ejecución.

Conviene elegir un **intérprete** cuando se dan estas condiciones (diap. 2):

- El programador trabaja en un entorno interactivo y necesita ver el resultado de una instrucción antes de escribir o ejecutar la siguiente.
- El programa se ejecuta pocas veces y el tiempo de ejecución no resulta crítico.
- Las instrucciones del lenguaje tienen estructura sencilla y se analizan con rapidez.
- Cada instrucción se ejecuta una sola vez (sin bucles largos que repitan el análisis de las mismas líneas).

Por el contrario, es preferible un **compilador** cuando (diap. 3):

- Las instrucciones del lenguaje son complejas (requieren análisis sintáctico y semántico costoso).
- Los programas van a correr en modo producción y prima el tiempo de ejecución.
- Los bloques de instrucciones o bucles se ejecutan con alta frecuencia (compilar paga el coste de análisis una sola vez).

## 2. Clasificación: intérpretes iterativos frente a recursivos

Según la estructura sintáctica del lenguaje fuente y el flujo de ejecución, existen dos grandes familias de intérpretes (diap. 4):

| Criterio | Intérprete iterativo | Intérprete recursivo |
| :--- | :--- | :--- |
| Tipo de lenguaje | Todas las instrucciones son **primitivas** (sin sentencias compuestas ni anidadas) | Lenguajes con **sentencias compuestas o estructuradas** (`if`, `while`, bloques anidados) |
| Esquema de control | Bucle principal `repeat/do-while` secuencial | Esquema recursivo guiado por la estructura del programa (AST) |
| Momento del análisis | Captura, análisis y ejecución de cada instrucción dentro de cada iteración del bucle | Captura y análisis completo previo del programa $P$ (léxico, sintáctico y semántico) antes de ejecutar sus componentes recursivamente |
| Similitud común | Ambos ejecutan directamente el programa fuente sin generar código objeto previo | Ambos ejecutan directamente el programa fuente sin generar código objeto previo |

### 2.1 Intérprete iterativo para un lenguaje de órdenes

Un intérprete de órdenes tipo *shell* lee comandos primitivos línea a línea, como `delete f1 f2`, `create f3 100`, `listfiles`, `edit f3`, `sort f3`, `quit` (diap. 6-8). En la implementación en C de las diapositivas 7 y 8, cada sentencia se representa como un registro `command` con el nombre de la orden (`token name`) y un vector de hasta 8 argumentos (`tokensequence args`), manteniendo un estado global `status` (`running`, `halted`, `failed`):

```c
status = running;
do {
    fetchAndAnalyze(com);
    if (strcmp(com.name, "create") == 0)
        create(com.args[1], com.args[2]);
    else if (strcmp(com.name, "delete") == 0)
        delete(com.args);
    else if (strcmp(com.name, "edit") == 0)
        edit(com.args[1]);
    else if (strcmp(com.name, "listfiles") == 0)
        listFiles();
    else
        run(com.name, com.args);
} while (status == running);
```

*(Nota: en la diapositiva 7 figura por errata `while (status != running)` al cierre del `do-while`, pero el comentario de la propia diapositiva aclara que el bucle continúa mientras `status` siga en ejecución hasta que finalice.)* Si el comando no es interno (`sort f3`), se delega en `run(...)` para lanzar el ejecutable externo correspondiente.

### 2.2 Intérprete iterativo para un lenguaje de alto nivel sencillo (Mini BASIC)

Para interpretar un lenguaje imperativo simple con saltos explícitos (sin anidamiento de bloques) como **Mini BASIC** (diap. 9-15), el primer paso consiste en diseñar su **máquina abstracta**.

#### Reparto del análisis: compromiso entre edición directa y eficiencia

Antes de ejecutar un programa en Mini BASIC, el intérprete puede realizar un **preanálisis** al cargar el fuente en memoria (diap. 9-10). La elección de qué formato guardar en memoria marca un compromiso directo entre facilidad de edición y velocidad de ejecución:

1. **Como texto:** la carga y la edición interactiva son inmediatas, pero cada vez que se captura una línea (incluso dentro de un bucle) hay que repetir el análisis léxico, sintáctico y semántico.
2. **Como secuencia de tokens:** se ejecuta el análisis léxico una sola vez al cargar en memoria; al capturar cada instrucción solo queda el análisis sintáctico y semántico. Mantiene un equilibrio razonable entre edición y rapidez.
3. **Como árbol sintáctico:** exige análisis completo previo y dificulta editar líneas sueltas en memoria, pero deja las instrucciones listas para ejecutarse de inmediato sin reanalizar en los bucles.

#### Gramática y máquina abstracta de Mini BASIC

La gramática BNF de Mini BASIC (diap. 11) permite seis formas de instrucción plana (`command*`), todas sin anidamiento estructural:

- Asignación: `variable = expression`
- Entrada / salida: `read variable` y `write variable`
- Salto incondicional: `go label`
- Salto condicional: `if expression relational_op expression go label`
- Fin de programa (usado en el ejemplo de ejecución): `stop`

Las variables son únicamente las 26 letras minúsculas `a..z`, los numerales son enteros sin signo (`digito+`), los operadores aritméticos son `+`, `-`, `*`, `/` y los relacionales `=`, `<`, `>`, `!=`, `<=`, `>=`.

La máquina abstracta consta de tres elementos (diap. 12-13):

1. Una **memoria de código** (`code : array [codeAddress] of StoredCommand`), dividida en celdas numeradas desde `0`, con una instrucción por celda.
2. Un **contador de programa (`CP`)**, inicializado a `0`, que apunta a la siguiente celda que se va a capturar.
3. Una **memoria de datos** (`data : array ['a'..'z'] of Real`), de 26 celdas reales una para cada variable.

En el ejemplo de traza de la diapositiva 13 (cálculo iterativo de raíz cuadrada aproximada para `a = 10.0`), el programa ocupa las celdas `0..9`. Al ejecutar `0: read a`, `CP` pasa a `1` y `data['a'] = 10.0`; tras `1: b = a/2`, `data['b'] = 5.0`; en `2: go 4`, `CP` salta directamente a `4` (`d = b*b - a`, que deja `d = 15.0`); al llegar a `5: if d >= 0 go 7`, como `15.0 >= 0` es cierto, modifica `CP` a `7` (`if d >= .01 go 3`), y así continúa iterando hasta converger.

#### Estructura de datos y bucle principal en Pascal

Las diapositivas 14 y 15 concretan la arquitectura con el modelo híbrido (almacenamiento como secuencia de tokens `StoredCommand = array [1..12] of Token`):

- `analyze(storedCom, com)` realiza el análisis sintáctico-semántico de la sentencia capturada y construye el registro variante `Command` con etiquetas `VeqE` (`lhs`, `rhs`), `readV` / `writeV` (`ioVar`), `goL` (`destination`), `ifEREgoL` (`relop`, `expr1`, `expr2`, `ifDestination`) y `stop`.
- `evaluate(expr)` devuelve un `Real` evaluando recursivamente la expresión aritmética.
- `compare(relop, num1, num2)` devuelve un `Boolean`.

El bucle principal avanza `CP` automáticamente antes de analizar y ejecutar (`storedCom := code[CP]; CP := CP + 1;`), de modo que los saltos (`goL` y `ifEREgoL`) solo tienen que sobrescribir `CP` con la dirección destino y `stop` cambia `status := halted` para salir del ciclo `repeat ... until status <> running`.

### 2.3 Intérpretes recursivos

Cuando el lenguaje admite sentencias compuestas (un `while` que contiene un `if` que a su vez contiene un bloque `begin ... end`), un bucle plano con contador de programa no basta sin traducir antes a saltos planos. En estos casos se recurre a un **intérprete recursivo** (diap. 16):

1. **Captura y análisis completo de $P$:** ejecuta el análisis léxico, sintáctico y semántico de todo el programa (y recursivamente de sus bloques internos) construyendo su representación estructurada (típicamente el árbol sintáctico abstracto).
2. **Ejecución recursiva sobre $P$:** una función `ejecutar(nodo)` recorre el árbol; si el nodo es una sentencia simple (asignación, lectura), la ejecuta directamente; si es una sentencia compuesta (`if`, `while`, secuencia), invoca recursivamente a `ejecutar(...)` sobre sus subárboles hijos según la semántica de control.

## 3. Cuestiones de examen resueltas

### Cuestión 1: Tipos de intérpretes, similitudes y diferencias

*Pregunta oficial ordinaria 2023/24.* Hay dos tipos: **iterativos** y **recursivos**. Similitudes: ambos toman el programa fuente y lo ejecutan directamente sin fase previa de compilación a código objeto, realizando análisis léxico, sintáctico y semántico. Diferencias: los iterativos se usan cuando todas las instrucciones son primitivas (sin sentencias compuestas), siguen un esquema de bucle y realizan la captura y análisis dentro de cada iteración; los recursivos son necesarios ante sentencias compuestas o anidadas, realizan la fase completa de análisis de $P$ antes de ejecutar y luego recorren recursivamente su estructura (AST).

### Cuestión 2: Cuándo elegir intérprete frente a compilador

*Pregunta del recopilatorio P2.* El intérprete es adecuado en entornos interactivos donde se quiere ver el resultado paso a paso, cuando el programa se ejecuta pocas veces sin exigencia de velocidad, cuando las instrucciones son simples y cuando cada instrucción se ejecuta una sola vez. El compilador es preferible en producción, cuando la velocidad de ejecución importa, cuando el lenguaje tiene construcciones complejas o cuando el código se ejecuta de forma repetitiva en bucles.

### Cuestión 3: Compromiso de formato en memoria en Mini BASIC

*Cuestión derivada de Tema 10, diap. 10.* Almacenar el programa como texto facilita la edición directa pero obliga a repetir análisis léxico, sintáctico y semántico en cada ejecución de sentencia; almacenarlo como árbol sintáctico evita todo reanálisis y maximiza la velocidad pero complica la edición interactiva; almacenarlo como secuencia de tokens ofrece el punto intermedio (léxico hecho una vez al cargar, sintáctico-semántico al capturar).
