# Generación de código objeto

El generador de código recibe el código intermedio y la tabla de símbolos y produce un programa equivalente en el lenguaje de la máquina objeto.

## Aspectos de diseño

- **Salida.** El *lenguaje máquina absoluto* usa posiciones fijas y puede ejecutarse de inmediato. El *relocalizable* permite compilar por separado y necesita un enlazador. El *ensamblador* facilita la generación y la lectura.
- **Administración de memoria.** Las direcciones simbólicas de la tabla se convierten en direcciones de memoria según el mapa elegido: estático, en pila o en montículo.
- **Selección de instrucciones.** Las que operan con registros son más eficientes que las que operan con memoria.
- **Asignación de registros.** Hay que decidir qué variables residen en registros y en cuáles. La asignación óptima es un problema NP completo.
- **Orden de evaluación.** Algunos órdenes necesitan menos registros que otros.

El requisito principal es que el código generado sea **correcto**. Después se considera la eficiencia.

### Coste de una instrucción

El coste se mide en palabras de memoria: una por la instrucción y una más por cada dirección o constante que contiene.

| Instrucción | Coste | Motivo |
|:-------------------|:----:|:---------------------------------|
| `MOV R0,R1` | 1 | Solo utiliza registros |
| `MOV R5,M` | 2 | Contiene la dirección `M` |
| `SUB 4(R0),*12(R1)` | 3 | Contiene las constantes 4 y 12 |

## Bloques básicos y grafo de flujo

Un **bloque básico** es una secuencia de proposiciones consecutivas en la que el control entra por la primera y sale por la última, sin saltos intermedios. Su primera proposición se denomina **líder**. Son líderes:

1. La primera proposición del programa.
2. Toda proposición destino de un salto.
3. Toda proposición situada inmediatamente después de un salto.

Cada bloque se extiende desde un líder hasta la proposición anterior al líder siguiente.

El **grafo de flujo** tiene un nodo por bloque y un arco de B1 a B2 si B2 puede ejecutarse inmediatamente después de B1. Ocurre cuando B1 termina con un salto al líder de B2, o cuando B2 sigue a B1 y este no termina con un salto incondicional.

### Transformaciones de un bloque

- **Eliminación de subexpresiones comunes.** En `a=b+c; b=a-d; c=b+c; d=a-d`, la última se sustituye por `d=b`. La tercera no puede sustituirse por `c=a`, porque `b` ha cambiado entre ambas.
- **Eliminación de código inactivo.** Se suprime `x=y+z` si `x` no se utiliza después.
- **Renombrado de temporales.** Un bloque en el que cada temporal se define una sola vez está en forma normal.
- **Intercambio de proposiciones independientes.**
- **Transformaciones algebraicas.** `x=x+0` se elimina y `y**2` se sustituye por `y*y`.

## Generador de código simple

La estrategia consiste en mantener los valores en registros mientras sea posible. Se guardan en memoria cuando el registro se necesita para otro cálculo y justo antes de un salto o de una llamada a un procedimiento. Se emplean dos estructuras:

- El **descriptor de registros** indica qué contiene cada registro.
- El **descriptor de direcciones** indica dónde se encuentra el valor actual de cada nombre: en un registro, en la pila o en memoria.

Para cada proposición `X = Y op Z`:

1. Se elige un registro `L` para el resultado. Se aprovecha el de `Y` si su valor no se utiliza después.
2. Si `Y` no está en `L`, se genera `MOV Y,L`.
3. Se genera `OP Z,L`, usando el registro de `Z` si lo tiene.
4. Se actualizan los descriptores y se liberan los registros cuyos valores no se usan más.

> **Ejemplo.** Traducción de `t=a-b; u=a-c; v=t+u; d=v+u` con dos registros, si solo `d` se usa después:

| Proposición | Código | Registros al terminar |
|:----------|:-------------------------|:----------------------|
| `t=a-b` | `MOV a,R0` / `SUB b,R0` | R0: `t` |
| `u=a-c` | `MOV a,R1` / `SUB c,R1` | R0: `t`, R1: `u` |
| `v=t+u` | `ADD R1,R0` | R0: `v`, R1: `u` |
| `d=v+u` | `ADD R1,R0` | R0: `d` |
| fin | `MOV R0,d` | `d` en R0 y en memoria |

El coste es 2+2+2+2+1+1+2 = 12.

## Asignación de registros

- **Pila de registros libres.** Se extrae un registro cuando se necesita y se devuelve al quedar libre.
- **Distribución global.** Los nombres más utilizados permanecen en registros. Se estima el ahorro a partir del número de referencias en cada bloque.
- **Coloración de grafos.** Se genera código con registros simbólicos ilimitados. Se construye el grafo de inferencia, con un nodo por registro simbólico y un arco entre dos registros cuando uno necesita del otro para su evaluación. Ambos valores coexisten y no pueden compartir registro físico. Se colorea con *k* colores, siendo *k* el número de registros disponibles: dos nodos unidos reciben colores distintos.

## Grafos dirigidos acíclicos

El **GDA** de un bloque representa cómo se calculan sus valores. Las hojas son valores iniciales y los nodos interiores, operaciones. Para cada proposición `X = Y op Z`:

1. Si `Y` o `Z` no tienen nodo, se crea una hoja.
2. Se busca un nodo `op` con hijos `Y` y `Z`, en ese orden. Si no existe, se crea.
3. Se elimina `X` de la lista de identificadores de su nodo anterior y se añade a la del nodo del paso 2.

El GDA detecta las subexpresiones comunes, muestra qué valores proceden de fuera del bloque, señala cuáles pueden usarse después y simplifica las copias. El código puede generarse en cualquier orden topológico, por lo que se puede elegir el que necesita menos registros.

### Etiquetado de nodos

El algoritmo calcula el número mínimo de registros para evaluar un árbol sin guardar resultados intermedios:

- Una hoja que es hijo izquierdo recibe 1 y una hoja que es hijo derecho, 0.
- En un nodo interior con hijos etiquetados $l_1$ y $l_2$, la etiqueta es $\max(l_1, l_2)$ si son distintas y $l_1 + 1$ si son iguales.

Después se genera primero el código del hijo con mayor etiqueta.

> **Ejemplo.** En `t1=a+b; t2=c+d; t3=e-t2; t4=t1-t3`, los nodos `t1` y `t2` reciben 1 porque sus hijos tienen 1 y 0. En `t3`, la hoja `e` tiene 1 y `t2` tiene 1, por lo que la etiqueta es 2. En `t4` los hijos tienen 1 y 2, y la etiqueta es 2. Bastan dos registros si se evalúa antes `t3` que `t1`.

## Generadores de generadores de código

Un generador de generadores de código recibe la especificación formal de una máquina y produce un generador para ella. Se basa en reglas de reescritura con la forma *sustitución, plantilla y acción*: la plantilla es un patrón que se busca en el árbol, la sustitución es el nodo que lo reemplaza y la acción emite las instrucciones. Si los árboles se escriben en notación prefija, las reglas forman una gramática con atributos y la búsqueda de patrones se realiza mediante análisis sintáctico.

## Preguntas de examen resueltas

> **Pregunta 1. ¿Qué aspectos hay que considerar al diseñar un generador de código objeto?**

La entrada, formada por el código intermedio y la tabla de símbolos; el tipo de salida, que puede ser máquina absoluto, relocalizable o ensamblador; la administración de memoria, que asigna direcciones a los nombres; la selección de instrucciones según su coste; la asignación de registros, cuya solución óptima es un problema NP completo; y el orden de evaluación, que influye en los registros necesarios. El código debe ser correcto y aprovechar los recursos de la máquina.

> **Pregunta 2. Define bloque básico y explica cómo se obtienen.**

Es una secuencia de proposiciones consecutivas en la que el control entra por la primera y sale por la última, sin saltos intermedios. Se determinan los líderes: la primera proposición, las que son destino de un salto y las que siguen a un salto. Cada bloque comprende desde un líder hasta la proposición anterior al siguiente.

> **Pregunta 3. ¿Para qué sirven los descriptores de registros y de direcciones?**

El de registros indica qué valor contiene cada registro y se consulta cuando se necesita uno. El de direcciones indica dónde está el valor actual de cada nombre. Con ambos se evita cargar un valor que ya está en un registro y se sabe qué debe guardarse en memoria antes de reutilizarlo.

> **Pregunta 4. ¿Qué ventajas aporta representar un bloque mediante un GDA?**

Detecta las subexpresiones comunes, determina los identificadores que se usan en el bloque y se calculan fuera, señala los valores que pueden utilizarse después y simplifica las asignaciones de copia. Además permite cambiar el orden de evaluación para reducir registros.

> **Pregunta 5. Explica la asignación de registros por coloración de grafos.**

Se genera código con registros simbólicos sin límite. Se construye un grafo en el que se unen los registros simbólicos que deben conservar su valor al mismo tiempo. Se intenta colorear con *k* colores, uno por registro físico, de manera que dos nodos unidos no compartan color. Si no es posible, algún valor debe guardarse en memoria.

> **Pregunta 6. ¿Qué es un generador de generadores de código?**

Es una herramienta que, a partir de la descripción formal de una máquina, produce un generador de código para ella. La descripción se expresa con reglas de reescritura que asocian un patrón del árbol con las instrucciones que lo implementan. Su función es comparable a la de YACC en el análisis sintáctico.
