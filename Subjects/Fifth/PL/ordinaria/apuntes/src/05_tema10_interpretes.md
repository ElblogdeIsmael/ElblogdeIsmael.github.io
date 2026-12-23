# Intérpretes

Un **intérprete** toma un programa fuente y lo ejecuta de forma inmediata. A diferencia de un compilador, no existe una fase previa en la que se traduzca el programa completo a código objeto.

## Cuándo utilizar un intérprete

| Conviene interpretar | No conviene interpretar |
|:-------------------------------------|:-------------------------------------|
| Se trabaja de forma interactiva y se quiere ver el resultado de cada instrucción | El programa va a funcionar en producción y la velocidad es importante |
| El programa se ejecutará pocas veces | Las instrucciones se ejecutan con frecuencia |
| Las instrucciones tienen una estructura simple | Las instrucciones son complejas |
| Cada instrucción se ejecuta una sola vez | |

La causa es el coste del análisis. Un intérprete que analiza una instrucción cada vez que la ejecuta repite ese trabajo en cada iteración de un bucle. Un compilador lo realiza una sola vez.

## Intérpretes iterativos

Se utilizan cuando todas las instrucciones son **primitivas**, es decir, cuando ninguna contiene a otras. Su esquema es un bucle:

```text
comienzo
  repetir
    capturar la instruccion
    analizarla
    ejecutarla
  hasta la ultima instruccion
fin
```

Un ejemplo es el intérprete de un lenguaje de órdenes con instrucciones como `create f3 100`, `delete f1 f2` o `quit`:

```c
status = running;
do {
  fetchAndAnalyze(&com);
  if      (strcmp(com.name, "create") == 0) create(com.args[0], com.args[1]);
  else if (strcmp(com.name, "delete") == 0) delete(com.args);
  else if (strcmp(com.name, "listfiles") == 0) listFiles();
  else if (strcmp(com.name, "quit") == 0) status = halted;
  else run(com.name, com.args);
} while (status == running);
```

### Representación del programa en memoria

Un lenguaje de alto nivel sencillo exige diseñar primero su máquina abstracta: memoria para las instrucciones, contador de programa y memoria para los datos. Cada instrucción puede almacenarse de tres formas:

| Formato | Carga y edición | Trabajo al ejecutar |
|:-------------|:--------------------|:------------------------------|
| Texto | Fácil | Análisis léxico, sintáctico y semántico completos |
| Secuencia de símbolos | Relativamente fácil | Análisis sintáctico y semántico |
| Árbol sintáctico | Difícil | Ejecución inmediata |

Cuanto más elaborada es la representación, más rápida es la ejecución y más difícil es editar el programa.

## Intérpretes recursivos

Son necesarios cuando el lenguaje tiene instrucciones **compuestas**, como condicionales, bucles o bloques. Constan de dos fases:

1. Se captura y analiza el programa completo, y se obtiene una representación, por ejemplo un árbol sintáctico.
2. Se ejecuta esa representación. Si la instrucción es simple, se ejecuta. Si es compuesta, el intérprete se llama a sí mismo para cada una de sus partes.

```text
ejecutar(n)
  si n es asignacion   guardar(n.id, evaluar(n.expr))
  si n es secuencia    ejecutar(n.izq); ejecutar(n.der)
  si n es if           si evaluar(n.cond) entonces ejecutar(n.entonces)
                       si no ejecutar(n.sino)
  si n es while        mientras evaluar(n.cond) hacer ejecutar(n.cuerpo)
```

El análisis se realiza una sola vez, aunque un bucle ejecute su cuerpo muchas veces.

## Comparación

| | Iterativo | Recursivo |
|:--------------|:-------------------------|:-----------------------------|
| Instrucciones | Primitivas | Simples y compuestas |
| Análisis | Instrucción a instrucción | Programa completo, antes de ejecutar |
| Estructura | Bucle de captura, análisis y ejecución | Función que se llama a sí misma |
| Errores sintácticos | Se detectan al llegar a la instrucción | Se detectan antes de ejecutar |
| Uso habitual | Órdenes, lenguajes sencillos | Lenguajes estructurados |

## Preguntas de examen resueltas

> **Pregunta 1. Comenta qué tipos de intérpretes hay, sus similitudes y sus diferencias.**

Existen intérpretes iterativos y recursivos. Ambos ejecutan el programa fuente sin generar código objeto y ambos capturan, analizan y ejecutan instrucciones. El iterativo se utiliza cuando todas las instrucciones son primitivas: repite un bucle en el que captura una instrucción, la analiza y la ejecuta antes de pasar a la siguiente. Un ejemplo es el intérprete de un lenguaje de órdenes. El recursivo es necesario cuando hay instrucciones compuestas. Primero analiza el programa completo y construye una representación, como un árbol sintáctico. Después la recorre: ejecuta directamente las instrucciones simples y se llama a sí mismo para las partes de las compuestas. La diferencia principal es el momento del análisis. En el iterativo se alterna con la ejecución y en el recursivo la precede por completo, de modo que los errores sintácticos se conocen antes de ejecutar.

> **Pregunta 2. ¿Cuándo es útil un intérprete y cuándo es preferible un compilador?**

El intérprete es útil en un entorno interactivo, cuando el programa se ejecuta pocas veces, cuando las instrucciones son sencillas o cuando cada una se ejecuta una sola vez. El compilador es preferible para programas en producción, con instrucciones complejas o ejecutadas con frecuencia, porque el coste del análisis se paga una vez y el código objeto se ejecuta directamente.

> **Pregunta 3. ¿Cómo puede representarse un programa en la memoria de un intérprete?**

Como texto, como secuencia de componentes léxicos o como árbol sintáctico. El texto facilita la carga y la edición y obliga a repetir todo el análisis en cada ejecución. La secuencia de símbolos evita repetir el análisis léxico. El árbol permite ejecutar de inmediato, aunque resulta difícil de editar. La elección es un compromiso entre facilidad de edición y eficiencia.

> **Pregunta 4. ¿Por qué un intérprete iterativo no es adecuado para un lenguaje con bucles anidados?**

Porque un bucle es una instrucción compuesta: contiene otras instrucciones que deben ejecutarse varias veces. El esquema iterativo captura y ejecuta cada instrucción por separado, sin representar esa estructura. Un intérprete recursivo dispone del árbol completo y ejecuta el cuerpo tantas veces como sea necesario mediante llamadas a sí mismo.
