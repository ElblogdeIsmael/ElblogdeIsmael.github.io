# Problemas de acciones semánticas

Estos problemas piden completar una gramática con acciones que se ejecuten durante un análisis sintáctico **ascendente**. Las soluciones se han comprobado implementándolas con un generador de analizadores LR y ejecutándolas sobre las cadenas indicadas.

## Método

1. Anotar las restricciones: tipos de los atributos y posición de las acciones.
2. Definir cada atributo con una frase.
3. Si la información solo sube, usar atributos sintetizados y acciones finales.
4. Si un símbolo necesita un dato de su izquierda, usar un atributo heredado y una acción situada justo antes de ese símbolo.
5. Escribir una acción por producción, sin olvidar $\lambda$.
6. Comprobar con una cadena que la gramática genere.

En las soluciones, `X1` y `X2` distinguen las apariciones de `X` en la parte derecha.

## Problema 1. Contar letras a con el atributo léxico

> **Pregunta de examen.** Los tokens `may` (una mayúscula), `min` (una minúscula) y `dig` (un dígito) tienen un atributo `lex` con su lexema. Añada acciones semánticas para obtener en `S.na` el número de letras `a` o `A` de la entrada, con atributos enteros o lógicos en los no terminales.

```text
S -> may X | X | dig Y
X -> X min | lambda
Y -> dig Y | lambda
```

**Planteamiento.** `X.na` es el número de letras `a` generadas por `X`. La información solo sube, así que basta con atributos sintetizados. `may` representa cualquier mayúscula y `min`, cualquier minúscula: hay que consultar `lex`.

```text
S -> may X    { si may.lex == 'A' entonces S.na = X.na + 1
                si no S.na = X.na }
S -> X        { S.na = X.na }
S -> dig Y    { S.na = 0 }
X -> X1 min   { si min.lex == 'a' entonces X.na = X1.na + 1
                si no X.na = X1.na }
X -> lambda   { X.na = 0 }
Y -> dig Y1   { }
Y -> lambda   { }
```

**Comprobación con `Abaca`.** Se desplaza `A` y se reduce `X -> lambda`, con valor 0. A continuación se incorpora una minúscula en cada reducción:

| Reducción | Lexema | `X.na` |
|:------------|:-----:|:-----:|
| `X -> lambda` | | 0 |
| `X -> X1 min` | `b` | 0 |
| `X -> X1 min` | `a` | 1 |
| `X -> X1 min` | `c` | 1 |
| `X -> X1 min` | `a` | 2 |
| `S -> may X` | `A` | `S.na` = 3 |

> **Error habitual.** Sumar 1 en cada reducción de `min` o `may`. Se contarían todas las letras. Tampoco es válida una comprobación con `AbBa7`, porque la gramática solo admite una mayúscula al principio y no mezcla letras y dígitos.

## Problema 2. Delimitadores del mismo tipo con llamada a una función de error

> **Pregunta de examen.** Añada acciones para que se llame a `trata_error` si el delimitador de cierre es de distinto tipo que el de apertura. La llamada debe realizarse desde la producción `Mas -> Fin` y todos los atributos deben ser enteros.

```text
Lis -> Ini elem Mas
Mas -> sep elem Mas | Fin
Ini -> apar | acor | alla
Fin -> cpar | ccor | clla
```

**Planteamiento.** En `Mas -> Fin` se conoce el cierre y no la apertura, que está a la izquierda de `Mas`. Por eso `Mas` necesita un atributo heredado, `Mas.ap`, con el código de la apertura. Los tres tipos se codifican como 1, 2 y 3.

```text
Lis -> Ini elem { Mas.ap = Ini.t } Mas
Mas -> sep elem { Mas1.ap = Mas.ap } Mas1
Mas -> Fin      { si Mas.ap != Fin.t entonces trata_error() }
Ini -> apar     { Ini.t = 1 }
Ini -> acor     { Ini.t = 2 }
Ini -> alla     { Ini.t = 3 }
Fin -> cpar     { Fin.t = 1 }
Fin -> ccor     { Fin.t = 2 }
Fin -> clla     { Fin.t = 3 }
```

La gramática es L-atribuida: `Mas.ap` depende de un símbolo situado a su izquierda y `Mas1.ap`, del padre. Puede evaluarse, por tanto, en un análisis ascendente. En YACC el atributo heredado se consulta con `$0`:

```c
Lis : Ini ELEM { $<val>$ = $1; } Mas ;
Mas : SEP ELEM { $<val>$ = $<val>0; } Mas
    | Fin      { if ($<val>0 != $1) trata_error(); }
    ;
```

La acción intermedia deja en la pila, justo antes de `Mas`, el código de la apertura. Al reducir `Mas -> Fin`, `$0` accede a esa posición.

| Entrada | `Mas.ap` | `Fin.t` | Resultado |
|:-----------|:------:|:------:|:---------------|
| `( x )` | 1 | 1 | Correcto |
| `[ x , x , x ]` | 2 | 2 | Correcto |
| `{ x , x )` | 3 | 1 | `trata_error` |
| `( x ]` | 1 | 2 | `trata_error` |

> **Error habitual.** Comparar en la producción `Lis -> Ini elem Mas` con un atributo sintetizado de `Mas`. El cálculo es correcto, pero el enunciado exige que la llamada se produzca en `Mas -> Fin`.

## Problema 3. Propagar el valor de un literal

> **Enunciado.** Complete el esquema para que se muestre el valor del único literal de la entrada. El token `lit` tiene el atributo `val`.

```text
S -> A fin          { S.val = A.val; imprimir(S.val) }
A -> abre A1 cierra { A.val = A1.val }
A -> lit            { A.val = lit.val }
```

`val` es sintetizado. En `S -> A fin` la asignación precede a la impresión.

## Problema 4. Delimitadores con comprobación en la raíz

> **Enunciado.** Calcule `Lis.ok`, con valor 1 si apertura y cierre coinciden y 0 en caso contrario. Solo se admiten atributos enteros y acciones en el extremo derecho.

```text
Lis -> Ini elem Mas Fin  { si Ini.t == Fin.t entonces Lis.ok = 1
                           si no Lis.ok = 0 }
Mas -> sep elem Mas      { }
Mas -> lambda            { }
Ini -> apar              { Ini.t = 1 }
Ini -> acor              { Ini.t = 2 }
Fin -> cpar              { Fin.t = 1 }
Fin -> ccor              { Fin.t = 2 }
```

La diferencia con el problema 2 está en la gramática. Aquí `Ini` y `Fin` aparecen en la misma producción y pueden compararse sin atributos heredados.

## Problema 5. Contar letras según la estructura

> **Enunciado.** Obtenga en `S.na` el número de letras `a` de la entrada para cada gramática.

**Gramática A**

```text
S -> X        { S.na = X.na }
X -> a X1     { X.na = X1.na + 1 }
X -> lambda   { X.na = 0 }
```

**Gramática B**

```text
S -> a X b    { S.na = X.na + 1 }
X -> a X1 X2  { X.na = X1.na + X2.na + 1 }
X -> b a X1 a { X.na = X1.na + 2 }
X -> c Y      { X.na = Y.na }
Y -> c Y1     { Y.na = Y1.na }
Y -> a        { Y.na = 1 }
```

En cada producción se suman las letras `a` que aparecen de forma explícita y las que aportan los no terminales. Con `abacaab` se obtiene: `Y -> a` da 1, `X -> c Y` da 1, `X -> b a X1 a` da 3 y `S -> a X b` da 4.

## Problema 6. Profundidad de paréntesis

La profundidad de un punto es el número de paréntesis abiertos y no cerrados antes de él.

```text
S -> apar A cpar
A -> apar A A cpar | x
```

> **Apartado 1.** Calcule en `S.mnp` la profundidad máxima, solo con acciones finales.

`A.mnp` es la profundidad máxima **relativa** a `A`, sin contar los paréntesis que rodean a `A`.

```text
S -> apar A cpar      { S.mnp = A.mnp + 1 }
A -> apar A1 A2 cpar  { A.mnp = maximo(A1.mnp, A2.mnp) + 1 }
A -> x                { A.mnp = 0 }
```

> **Apartado 2.** Muestre la profundidad de cada `x` en el momento de analizarla.

La profundidad de `x` depende de los paréntesis situados a su izquierda. Se necesita un atributo heredado, `A.np`.

```text
S -> apar { A.np = 1 } A cpar
A -> apar { A1.np = A.np + 1 } A1 { A2.np = A.np + 1 } A2 cpar
A -> x    { imprimir(A.np) }
```

Con `(((xx)x))` el primer esquema calcula 3 y el segundo muestra 3, 3 y 2.

## Problema 7. Contar tokens a una profundidad concreta

> **Enunciado.** Calcule en `S.nxt` el número de tokens `x` situados a profundidad 3.

```text
S -> A
A -> apar apar A cpar A cpar | x A | y apar x A cpar | lambda
```

**Planteamiento.** Se combinan dos atributos: `A.np`, heredado, es la profundidad al comenzar `A`; `A.nxt`, sintetizado, es el número de `x` a profundidad 3 dentro de `A`.

```text
S -> { A.np = 0 } A { S.nxt = A.nxt }
A -> apar apar { A1.np = A.np + 2 } A1 cpar { A2.np = A.np + 1 } A2 cpar
               { A.nxt = A1.nxt + A2.nxt }
A -> x { A1.np = A.np } A1
               { si A.np == 3 entonces A.nxt = A1.nxt + 1
                 si no A.nxt = A1.nxt }
A -> y apar x { A1.np = A.np + 1 } A1 cpar
               { si A.np + 1 == 3 entonces A.nxt = A1.nxt + 1
                 si no A.nxt = A1.nxt }
A -> lambda    { A.nxt = 0 }
```

En la producción que empieza por dos `apar`, `A1` está dentro de dos paréntesis nuevos y `A2`, dentro de uno, porque el otro ya se ha cerrado. En la que empieza por `y`, `x` aparece después de `apar` y su profundidad es `A.np + 1`.

| Entrada | `S.nxt` |
|:-----------------|:-----:|
| `y(xy(xy(x)))` | 1 |
| `((xx)((xxx)x))` | 3 |
| `((y(xx))x)` | 2 |
| `xx` | 0 |

## Problema 8. Rechazar tres letras b seguidas

> **Enunciado.** Con `C -> M M* | lambda` y `M -> be | otra`, llame a `trata_error` si hay tres o más `be` consecutivas. Se permiten atributos y variables locales.

```text
C -> { n = 0 } M { n = actualizar(n, M.b) } ( M { n = actualizar(n, M.b) } )*
C -> lambda
M -> be      { M.b = 1 }
M -> otra    { M.b = 0 }
```

donde `n` es una variable local y `actualizar(n, b)` equivale a:

```text
si b == 1 entonces n = n + 1 si no n = 0
si n == 3 entonces trata_error()
```

La variable se inicializa **antes** del primer `M`. Con `abbbba`, `n` toma los valores 0, 1, 2 y 3, y en ese momento se llama a la función, que detiene el análisis.

> **Error habitual.** Inicializar el contador solo en `C -> lambda`. Esa producción no se aplica en cadenas no vacías.

## Problema 9. Comparar un recuento con un literal

> **Enunciado.** Obtenga en `S.ok` un valor lógico que indique si el literal coincide con el número de letras `a` de la entrada.

```text
S -> L N           { S.ok = (L.na == N.val) }
L -> a a a L1      { L.na = L1.na + 3 }
L -> be a a L1     { L.na = L1.na + 2 }
L -> ce a          { L.na = 1 }
N -> apar lit cpar { N.val = lit.Valor }
```

Con `BaaBaaCA(5)`: `ce a` aporta 1, cada `be a a` suma 2 y `L.na` = 5, por lo que `S.ok` es verdadero. Con `ca(007)`, `L.na` es 1, `N.val` es 7 y `S.ok` es falso.

## Problema 10. Comprobador de tipos con asociatividad por la derecha

> **Enunciado.** Los tipos son `V`, `W` y `ERROR`. El operador `opA` exige operandos del mismo tipo y conserva ese tipo. `opB` produce `W` salvo que algún operando sea erróneo. Ambos asocian por la derecha. Calcule `E.t` con acciones finales.

```text
E -> X M         { si M.vacia entonces E.t = X.t
                   si no si X.t == ERROR o M.t == ERROR entonces E.t = ERROR
                   si no si M.op == B entonces E.t = W
                   si no si X.t == M.t entonces E.t = X.t
                   si no E.t = ERROR }
X -> litV        { X.t = V }
X -> litW        { X.t = W }
X -> apar E cpar { X.t = E.t }
M -> O E         { M.vacia = falso;  M.op = O.op;  M.t = E.t }
M -> lambda      { M.vacia = verdadero }
O -> opA         { O.op = A }
O -> opB         { O.op = B }
```

`M` no puede calcular el tipo por sí solo, porque el operando izquierdo está en `X`. Por eso transmite hacia arriba el operador y el tipo del operando derecho.

| Expresión | Evaluación | Tipo |
|:----------------------|:-----------------------------|:------|
| `litV opA litV` | Tipos iguales | `V` |
| `litW opA litV opB litV` | `litV opB litV` es `W`; `W opA W` es `W` | `W` |
| `(litW opA litV) opB litV` | El paréntesis es `ERROR` | `ERROR` |

## Problema 11. Transmitir el tipo de una declaración

> **Enunciado.** Para `D -> T L`, `T -> entero | real`, `L -> L , id | id`, inserte cada identificador en la tabla de símbolos con su tipo.

El tipo se conoce en `T` y los identificadores están en `L`, a su derecha. `L.t` es heredado.

```text
D -> T { L.t = T.t } L
L -> { L1.t = L.t } L1 , id { insertar(id.lex, L.t) }
L -> id                     { insertar(id.lex, L.t) }
T -> entero                 { T.t = ENTERO }
T -> real                   { T.t = REAL }
```

En YACC no hace falta ninguna acción intermedia. Como `L` es recursiva por la izquierda, `T` siempre está en la pila inmediatamente debajo de `L`, y `$0` es su atributo tanto en `L : ID` como en `L : L ',' ID`:

```c
D : T L ;
L : L ',' ID { insertar($3, $<tipo>0); }
  | ID       { insertar($1, $<tipo>0); }
  ;
```

## Problema 12. Valor de un número binario

> **Enunciado.** Para `N -> N B | B` y `B -> 0 | 1`, calcule en `N.val` el valor decimal.

```text
N -> N1 B   { N.val = 2 * N1.val + B.val }
N -> B      { N.val = B.val }
B -> 0      { B.val = 0 }
B -> 1      { B.val = 1 }
```

Cada dígito nuevo desplaza los anteriores una posición, lo que equivale a multiplicar por 2. Con `1101`, `N.val` toma los valores 1, 3, 6 y 13.
