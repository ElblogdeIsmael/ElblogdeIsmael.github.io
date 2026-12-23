# Lenguajes intermedios

Un **lenguaje intermedio** es una representación del programa más abstracta y uniforme que un lenguaje máquina concreto. Descompone las expresiones complejas en binarias y las sentencias complejas en sentencias simples.

- **Ventajas.** El análisis queda separado de la máquina, de modo que las fases iniciales del compilador se reutilizan para distintas arquitecturas. Además, sobre él se aplican optimizaciones independientes de la máquina.
- **Desventaja.** Añade una etapa de traducción al compilador.

## Tipos de lenguajes intermedios

| Tipo | Características |
|:-----------------|:---------------------------------------------------|
| Árbol sintáctico abstracto | Los nodos internos son operadores y los hijos, operandos |
| Grafo dirigido acíclico | Comparte las subexpresiones comunes |
| Notación posfija | El operador se escribe detrás de sus operandos |
| Código de máquina abstracta | Instrucciones de una máquina ideal, como el código P |
| N-tuplas | Sentencias de N elementos: tercetos y cuartetos |

En los **tercetos** el resultado se referencia por el número de la instrucción. En los **cuartetos** existe un campo explícito para el resultado. Para `d = a + b * c`:

```text
Tercetos                 Cuartetos
[1] (*, b, c)            (*, b, c, temp1)
[2] (+, a, [1])          (+, a, temp1, temp2)
[3] (=, d, [2])          (=, temp2, --, d)
```

Los tercetos ocupan menos y no necesitan nombres temporales. En los cuartetos es más sencillo mover o eliminar instrucciones durante la optimización, porque ninguna depende de la numeración de las demás.

## Instrucciones de tres direcciones

| Instrucción | Forma |
|:--------------------|:----------------------------------------|
| Asignación | `x := y op z`, `x := op z` |
| Copia | `x := y` |
| Salto incondicional | `goto etiqueta` |
| Salto condicional | `if x oprel y goto etiqueta` |
| Índices | `x := y[i]`, `x[i] := y` |
| Direcciones y punteros | `x := &y` |
| Procedimientos | `param x`, `call p, N`, `return y` |

La llamada `call p, N` indica el número de parámetros, que se han enviado antes mediante instrucciones `param`.

## Generación para expresiones aritméticas

Se utilizan dos atributos sintetizados. `lugar` contiene el nombre que guarda el valor de la expresión y `codigo`, la secuencia de instrucciones que lo calcula. `tempnuevo` devuelve un nombre temporal distinto en cada llamada, `etiqnueva` devuelve una etiqueta distinta y `gen` construye una instrucción. El símbolo `||` indica concatenación.

```text
S -> id := E   { S.codigo = E.codigo || gen(id.lugar ':=' E.lugar) }
E -> E1 + E2   { E.lugar = tempnuevo;
                 E.codigo = E1.codigo || E2.codigo ||
                            gen(E.lugar ':=' E1.lugar '+' E2.lugar) }
E -> - E1      { E.lugar = tempnuevo;
                 E.codigo = E1.codigo || gen(E.lugar ':= -' E1.lugar) }
E -> ( E1 )    { E.lugar = E1.lugar;  E.codigo = E1.codigo }
E -> id        { E.lugar = id.lugar;  E.codigo = '' }
```

> **Ejemplo.** `a := 3*b + 15 - (e*20)/100` se traduce así, creando un temporal por operación:

```text
t1 := 3 * b
t2 := t1 + 15
t3 := e * 20
t4 := t3 / 100
t5 := t2 - t4
a  := t5
```

Los temporales que ya no se necesitan pueden reutilizarse. Con esa mejora bastan dos.

## Generación para expresiones lógicas

Existen dos métodos.

**Representación numérica.** Se asigna un valor numérico a verdadero y falso, y la expresión se evalúa como una aritmética. Una comparación necesita cuatro instrucciones, donde `sig` es el número de la instrucción que se está generando en cada llamada a `gen`:

```text
E -> id1 oprel id2  { E.lugar = tempnuevo;
                      gen('if' id1.lugar oprel.op id2.lugar 'goto' sig+3);
                      gen(E.lugar ':= 0');
                      gen('goto' sig+2);
                      gen(E.lugar ':= 1') }
```

Para `A > B`, con la primera instrucción en la posición 0, el resultado es:

```text
0:  if A > B goto 3
1:  t := 0
2:  goto 4
3:  t := 1
```

**Control de flujo.** El valor de la expresión se representa por la posición alcanzada en el programa. Cada expresión hereda dos etiquetas, `verdadera` y `falsa`:

```text
E -> E1 or E2   { E1.verdadera = E.verdadera;  E1.falsa = etiqnueva;
                  E2.verdadera = E.verdadera;  E2.falsa = E.falsa;
                  E.codigo = E1.codigo || gen(E1.falsa ':') || E2.codigo }
E -> E1 and E2  { E1.verdadera = etiqnueva;    E1.falsa = E.falsa;
                  E2.verdadera = E.verdadera;  E2.falsa = E.falsa;
                  E.codigo = E1.codigo || gen(E1.verdadera ':') || E2.codigo }
E -> not E1     { E1.verdadera = E.falsa;      E1.falsa = E.verdadera;
                  E.codigo = E1.codigo }
E -> id1 oprel id2 { E.codigo = gen('if' id1.lugar oprel.op id2.lugar
                                    'goto' E.verdadera) || gen('goto' E.falsa) }
```

El control de flujo permite la evaluación en cortocircuito: en `A or B`, si `A` es verdadera no se evalúa `B`. En la representación numérica se evalúan siempre los dos operandos.

## Generación para estructuras de control

```text
if E then S1 else S2           while E do S1

   codigo de E                 comienzo:
   if E.lugar = 0 goto falsa      codigo de E
   codigo de S1                   if E.lugar = 0 goto despues
   goto siguiente                 codigo de S1
falsa:                            goto comienzo
   codigo de S2                despues:
siguiente:
```

En el `if` se evita que la ejecución de `S1` continúe en `S2` mediante el salto `goto siguiente`. En el `while`, la etiqueta `comienzo` se sitúa antes del código de la condición, que debe volver a evaluarse en cada iteración.

> **Error habitual.** Colocar la etiqueta de comienzo del `while` después de calcular la condición. El bucle repetiría el salto con un valor antiguo y no terminaría.

La sentencia `case` admite dos esquemas. En el primero se intercalan las comparaciones y el código de cada rama. En el segundo se genera primero el código de todas las ramas y al final se agrupan las comparaciones, precedidas de la etiqueta `prueba`:

```text
        codigo de E en t
        goto prueba
L1:     codigo S1
        goto despues
L2:     codigo S2
        goto despues
Ln:     codigo Sn (default)
        goto despues
prueba: if t = V1 goto L1
        if t = V2 goto L2
        goto Ln
despues:
```

El segundo esquema agrupa las comparaciones. Eso facilita sustituirlas por una estructura más eficiente, como una tabla de saltos.

## Código P

El **código P** surgió en los años setenta y principios de los ochenta como código objeto estándar de varios compiladores de Pascal. Es el lenguaje de una máquina abstracta, la máquina P, para la que se escribieron intérpretes en distintas arquitecturas. Está más próximo al código máquina que al código de tres direcciones.

La máquina P consta de un conjunto de instrucciones, un conjunto de datos, una memoria organizada en pila y montículo, y registros de control de la memoria. Las operaciones toman sus operandos de la pila y dejan en ella el resultado, por lo que no se necesitan temporales.

> **Ejemplo.** Traducción de `2*a + (b-3)`. La columna derecha muestra la pila, con el tope a la derecha.

| Instrucción | Efecto | Pila |
|:--------|:-------------------------|:----------------|
| `ldc 2` | Carga la constante 2 | `2` |
| `lod a` | Carga el valor de `a` | `2, a` |
| `mpi` | Multiplica enteros | `2a` |
| `lod b` | Carga el valor de `b` | `2a, b` |
| `ldc 3` | Carga la constante 3 | `2a, b, 3` |
| `sbi` | Resta enteros | `2a, b-3` |
| `adi` | Suma enteros | `2a+b-3` |

## Preguntas de examen resueltas

> **Pregunta 1. Comenta qué es el código P y para qué se puede usar.**

El código P es el lenguaje de una máquina abstracta de pila, la máquina P. Se creó como código objeto estándar para los compiladores de Pascal en los años setenta. La máquina se compone de instrucciones, datos, memoria dividida en pila y montículo, y registros de control. Sus instrucciones operan sobre el tope de la pila: `2*a` se escribe `ldc 2`, `lod a`, `mpi`. Se utiliza como lenguaje intermedio. El compilador genera código P una sola vez y, para ejecutar los programas en una arquitectura nueva, basta con escribir en ella un intérprete de la máquina P. De este modo se transporta el compilador con facilidad. También puede traducirse a código máquina. Está más cerca del código máquina que el código de tres direcciones y no necesita temporales.

> **Pregunta 2. ¿Qué finalidad tiene usar un lenguaje intermedio?**

Separa la parte del compilador que depende del lenguaje fuente de la que depende de la máquina. Para cambiar de arquitectura solo se modifica la generación de código objeto. Permite además realizar optimizaciones independientes de la máquina y simplifica la traducción, porque las expresiones ya están descompuestas en operaciones binarias y las sentencias, en instrucciones simples. Su coste es una etapa más de traducción.

> **Pregunta 3. Comenta dos tipos de lenguajes intermedios y pon un ejemplo de cada uno.**

Los *cuartetos* tienen la forma (operador, operando 1, operando 2, resultado). `d = a + b*c` se traduce como `(*, b, c, t1)`, `(+, a, t1, t2)`, `(=, t2, --, d)`. Los *tercetos* omiten el resultado, que se referencia por la posición de la instrucción: `[1] (*, b, c)`, `[2] (+, a, [1])`, `[3] (=, d, [2])`. Los tercetos ocupan menos espacio y evitan los temporales. Los cuartetos facilitan la optimización, porque mover una instrucción no obliga a modificar las referencias de las demás.

> **Pregunta 4. Métodos para evaluar expresiones lógicas en código intermedio.**

En la *representación numérica* se asigna un valor a verdadero y falso, se calculan todos los operandos y el resultado se guarda en un temporal. En el *control de flujo* el valor se representa por el punto del programa al que se llega: cada expresión tiene una etiqueta de destino verdadera y otra falsa. Para `A > B or C = D`, si la primera comparación se cumple se salta a la etiqueta verdadera sin evaluar la segunda. El control de flujo evita operaciones; la representación numérica es más uniforme y resulta adecuada cuando el valor lógico debe almacenarse en una variable.

> **Pregunta 5. Escribe el esquema de traducción de un `while`.**

Se necesitan dos etiquetas nuevas. La de comienzo precede al código de la condición y la de salida se coloca al final: `S.codigo = gen(comienzo ':') || E.codigo || gen('if' E.lugar '= 0 goto' despues) || S1.codigo || gen('goto' comienzo) || gen(despues ':')`. La condición se evalúa en cada iteración y, si es falsa la primera vez, el cuerpo no se ejecuta.

> **Pregunta 6. Diferencia entre árbol sintáctico abstracto y grafo dirigido acíclico.**

En ambos los nodos internos son operadores y las hojas, operandos. En el árbol cada aparición de una subexpresión genera sus propios nodos. En el grafo las subexpresiones comunes se representan una sola vez y tienen varios padres. En `(a+b)*(a+b)`, el árbol contiene dos nodos suma y el grafo, uno. El grafo ocupa menos y permite detectar cálculos repetidos.

> **Pregunta 7. Ventajas y desventajas de los lenguajes intermedios.**

Ventajas: independencia respecto a la máquina en las fases de análisis, posibilidad de optimizar antes de generar código objeto y reutilización para distintas arquitecturas. Desventaja: el compilador incorpora una etapa adicional, con su coste de tiempo y desarrollo.
