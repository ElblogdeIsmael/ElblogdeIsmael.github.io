# Relación de Análisis Semántico (Tema 7)

Este capítulo resuelve paso a paso los nueve ejercicios de la relación oficial del Tema 7 (*Tema 7. Ejercicios analisis semantico.pdf*), contrastados con las resoluciones de clase y comprobando en cada uno el orden de evaluación en análisis sintáctico ascendente.

## Bloque 1: Propagación básica y correspondencia de delimitadores

### Ejercicio 1: Propagación de un literal único

*Enunciado:* Dada la gramática $S \to A\;\texttt{fin}\;\{\;\text{imprimir } S.\text{val}\;\}$, $A \to \texttt{abre}\;A\;\texttt{cierra} \mid \texttt{lit}$, donde `lit` tiene el atributo léxico `val` y toda cadena válida contiene exactamente un literal `lit`, añadir acciones semánticas para que en análisis ascendente `imprimir S.val` muestre el valor de ese literal.

*Resolución:* Como todos los atributos fluyen desde las hojas hasta la raíz, basta una gramática **S-atribuida** con acciones al final de cada regla:

```text
S -> A fin            { S.val = A.val; imprimir(S.val); }
A -> abre A1 cierra   { A.val = A1.val; }
A -> lit              { A.val = lit.val; }
```

Al reducir `A -> lit` se captura `lit.val`; cada reducción `A -> abre A1 cierra` lo copia hacia arriba sin alterarlo, y en la reducción final de `S` se asigna `S.val = A.val` antes de llamar a `imprimir(S.val)`.

### Ejercicio 2: Parejas de paréntesis y corchetes (acciones solo al final)

*Enunciado:* Para $Lis \to Ini\;\texttt{elem}\;Mas\;Fin$, $Mas \to \texttt{sep}\;\texttt{elem}\;Mas \mid \lambda$, $Ini \to \texttt{apar} \mid \texttt{acor}$, $Fin \to \texttt{cpar} \mid \texttt{ccor}$, calcular `Lis.ok` indicando si apertura y cierre coinciden, usando solo atributos enteros y acciones exclusivamente en el extremo derecho.

*Resolución:* Codificamos cada tipo de delimitador con un entero (`1` para paréntesis, `0` para corchete) y comparamos ambos extremos en la raíz `Lis`, que es el único punto donde ya conocemos `Ini.val` y `Fin.val`:

```text
Lis -> Ini elem Mas Fin   { if (Ini.val == Fin.val) Lis.ok = 1;
                            else Lis.ok = 0; }
Mas -> sep elem Mas1
Mas -> lambda
Ini -> apar               { Ini.val = 1; }
Ini -> acor               { Ini.val = 0; }
Fin -> cpar               { Fin.val = 1; }
Fin -> ccor               { Fin.val = 0; }
```

Todos los atributos son enteros (`1` verdadero, `0` falso) y todas las acciones están en el extremo derecho, de modo que funciona directamente en análisis ascendente LR.

### Ejercicio 3: Delimitadores con error en `Mas -> Fin` (Examen Ordinaria 2023/24)

*Enunciado:* Con $Lis \to Ini\;\texttt{elem}\;Mas$, $Mas \to \texttt{sep}\;\texttt{elem}\;Mas \mid Fin$, $Ini \to \texttt{apar} \mid \texttt{acor} \mid \texttt{alla}$, $Fin \to \texttt{cpar} \mid \texttt{ccor} \mid \texttt{clla}$, llamar a `trata_error()` desde la producción $Mas \to Fin$ cuando apertura y cierre no coincidan, usando solo atributos enteros.

*Resolución (método de clase con atributo heredado L-atribuido, Tema 7, diap. 35):* Como `Fin` está debajo de `Mas` y no puede leer directamente el hermano izquierdo `Ini` de `Lis`, propagamos el código entero de apertura hacia abajo mediante un atributo heredado `Mas.val`:

```text
Lis -> Ini elem { Mas.val = Ini.val; } Mas
Mas -> sep elem { Mas1.val = Mas.val; } Mas1
Mas -> Fin      { if (Mas.val != Fin.val) trata_error(); }
Ini -> apar     { Ini.val = 1; }
Ini -> acor     { Ini.val = 2; }
Ini -> alla     { Ini.val = 3; }
Fin -> cpar     { Fin.val = 1; }
Fin -> ccor     { Fin.val = 2; }
Fin -> clla     { Fin.val = 3; }
```

La gramática es **L-atribuida** (el heredado de `Mas` solo depende de `Ini`, situado a su izquierda, y el de `Mas1` depende del padre `Mas`), por lo que es evaluable en análisis ascendente accediendo a la pila (en YACC mediante marcador o `$0` / `$-1`).

*Alternativa con variable local (sin acciones intercaladas):* Como las listas de esta gramática no se anidan entre sí, puede guardarse el tipo de apertura en una variable global o local del analizador (`int tipo_ap;`) al reducir `Ini`, y consultarla directamente en `Mas -> Fin { if (tipo_ap != Fin.val) trata_error(); }`. Sin embargo, la solución L-atribuida con `Mas.val` es la enseñada explícitamente en clase y seguiría funcionando si el lenguaje admitiera listas anidadas.

## Bloque 2: Conteo y niveles de profundidad

### Ejercicio 4: Conteo de letras `a` o `A`

*Enunciado:* Añadir acciones semánticas evaluables en análisis ascendente (solo atributos `entero` y `lógico` en no terminales) para calcular `S.na` con el número de letras `a` o `A`.

#### Apartado A: $S \to X$, $X \to a X \mid \lambda$

```text
S -> X      { S.na = X.na; }
X -> a X1   { X.na = 1 + X1.na; }
X -> lambda { X.na = 0; }
```

#### Apartado B: $S \to a X b$, $X \to a X X \mid b a X a \mid c Y$, $Y \to c Y \mid a$

Contamos las apariciones explícitas de `a` en cada parte derecha y sumamos las de los no terminales hijos:

```text
S -> a X b        { S.na = 1 + X.na; }
X -> a X1 X2      { X.na = 1 + X1.na + X2.na; }
X -> b a X1 a     { X.na = 2 + X1.na; }
X -> c Y          { X.na = Y.na; }
Y -> c Y1         { Y.na = Y1.na; }
Y -> a            { Y.na = 1; }
```

*Observación:* Como toda derivación desde `Y` produce `c...ca` (exactamente una `a`), podría incluso abreviarse `X -> c Y { X.na = 1; }` prescindiendo de calcular `Y.na`, aunque propagar `Y.na` refleja fielmente la estructura del árbol.

#### Apartado C: Tokens `may`, `min`, `dig` con atributo `lex` (Examen Ordinaria 2023/24)

Aquí los tokens `may` y `min` representan *cualquier* letra mayúscula o minúscula, así que debemos inspeccionar su atributo léxico `lex`:

```text
S -> may X    { if (may.lex == 'A') S.na = 1 + X.na;
                else S.na = X.na; }
S -> X        { S.na = X.na; }
S -> dig Y    { S.na = Y.na; }
X -> X1 min   { if (min.lex == 'a') X.na = X1.na + 1;
                else X.na = X1.na; }
X -> lambda   { X.na = 0; }
Y -> dig Y1   { Y.na = Y1.na; }
Y -> lambda   { Y.na = 0; }
```

Comprobación con la cadena `Abaca`: primero se reduce `X -> lambda` con `X.na = 0`; después se añaden `b`, `a`, `c` y `a` de izquierda a derecha, y `X.na` pasa por 0, 1, 1 y 2. Al reducir `S -> may X` se cumple `may.lex == 'A'` y resulta `S.na = 1 + 2 = 3`. Una cadena como `AbBa7` no pertenece al lenguaje, porque la gramática admite como mucho una mayúscula, siempre al principio, y no permite mezclar letras y dígitos. La entrada `77` entra por `S -> dig Y` y da `S.na = 0`.

### Ejercicio 5: Nivel de profundidad en expresiones con paréntesis

*Enunciado:* Con $S \to \texttt{apar}\;A\;\texttt{cpar}$, $A \to \texttt{apar}\;A\;A\;\texttt{cpar} \mid x$:

#### Apartado A: Máximo nivel de profundidad `S.mnp` (solo acciones al final)

Cada par de paréntesis envuelve una subexpresión y eleva en 1 la profundidad máxima de su interior; un terminal `x` suelto aporta 0 paréntesis adicionales:

```text
S -> apar A cpar        { S.mnp = A.mnp + 1; }
A -> apar A1 A2 cpar    { A.mnp = max(A1.mnp, A2.mnp) + 1; }
A -> x                  { A.mnp = 0; }
```

Sobre `(((x x) x))` (`apar apar apar x x cpar x cpar cpar`): los nodos `A -> x` dan `0`, el `A` más interno da `max(0,0)+1 = 1`, el siguiente `max(1,0)+1 = 2`, y la raíz `S` da `2+1 = 3`.

#### Apartado B: Imprimir la profundidad de cada `x` al analizarlo

Necesitamos un atributo heredado `np` que registre cuántos paréntesis abiertos hay antes de entrar en cada subárbol `A`:

```text
S -> apar { A.np = 1; } A cpar
A -> apar { A1.np = A.np + 1; } A1 { A2.np = A.np + 1; } A2 cpar
A -> x    { imprimir(A.np); }
```

*Nota sobre posición en análisis ascendente:* Colocar `{ A.np = 1; }` y `{ A1.np = A.np + 1; }` justo **después** de `apar` (y no antes de `apar`) es más limpio para un analizador LR, ya que evita introducir una $\varepsilon$-reducción antes de ver el token de apertura `apar`. En ambos casos, cuando se reduce `A -> x`, el atributo heredado `A.np` ya está disponible en la pila justo debajo de `x`.

### Ejercicio 6: Conteo de tokens `x` exactamente a nivel de profundidad 3

*Enunciado:* Con $S \to A$, $A \to \texttt{apar}\;\texttt{apar}\;A\;\texttt{cpar}\;A\;\texttt{cpar} \mid x\;A \mid y\;\texttt{apar}\;x\;A\;\texttt{cpar} \mid \lambda$, calcular `S.nxt` con el número de tokens `x` situados a profundidad 3.

*Resolución:* Combinamos el atributo heredado `A.np` (profundidad actual) con el atributo sintetizado `A.nxt` (cantidad de `x` a nivel 3 en ese subárbol):

```text
S -> { A.np = 0; } A   { S.nxt = A.nxt; }

A -> apar apar { A1.np = A.np + 2; } A1 cpar { A2.np = A.np + 1; } A2 cpar
                       { A.nxt = A1.nxt + A2.nxt; }

A -> x { A1.np = A.np; } A1
                       { if (A.np == 3) A.nxt = 1 + A1.nxt;
                         else A.nxt = A1.nxt; }

A -> y apar x { A1.np = A.np + 1; } A1 cpar
                       { if (A.np + 1 == 3) A.nxt = 1 + A1.nxt;
                         else A.nxt = A1.nxt; }

A -> lambda            { A.nxt = 0; }
```

*Detalle clave:* En la regla `A -> x { A1.np = A.np; } A1`, es imprescindible asignar `A1.np = A.np` antes de entrar en `A1` para no perder el nivel actual; y en `A -> y apar x A1 cpar`, el token `x` está dentro de un paréntesis adicional (`apar`), por lo que su profundidad es `A.np + 1` (se cuenta si `A.np + 1 == 3`, es decir `A.np == 2`). Comprobación con `y ( x y ( x y ( x ) ) )`: el primer `x` está en `A.np = 0 -> 0+1 = 1`, el segundo en `A.np = 1 -> 1+1 = 2`, y el tercero en `A.np = 2 -> 2+1 = 3` (se suma 1, luego `S.nxt = 1`).

## Bloque 3: Validación léxico-sintáctica y comprobador de tipos

### Ejercicio 7: Rechazar tres o más letras `b` consecutivas

*Enunciado:* $C \to M M^* \mid \lambda$, $M \to \texttt{be} \mid \texttt{otra}$. Llamar a `trata_error()` en análisis ascendente si aparecen 3 o más `be` seguidas.

*Solución 1 (con variable local, tal como se resolvió en clase):* Se declara e inicializa `int cont_b = 0;` antes de analizar la cadena y se actualiza en cada reducción de `M`:

```text
/* Variable local inicializada al inicio: int cont_b = 0; */
C -> M M*
C -> lambda
M -> be     { cont_b = cont_b + 1;
              if (cont_b == 3) trata_error(); }
M -> otra   { cont_b = 0; }
```

*(Aviso: no debe ponerse `{ cont_b = 0; }` únicamente en `C -> lambda`, porque en cadenas no vacías `C -> M M*` nunca reduce `C -> lambda` y `cont_b` quedaría sin inicializar.)*

*Solución 2 (solo con atributos, desplegando la iteración en `C -> M C1 | lambda`):* Como la recursión `C -> M C1` es **por la derecha**, al reducir `C -> M C1` en análisis ascendente ya hemos procesado el sufijo derecho `C1` y tenemos justo antes el carácter `M`. Por tanto, el atributo sintetizado `C.nb` debe representar el número de `be` consecutivas **al comienzo** de `C`:

```text
C -> M C1   { if (M.nb == 1) {
                  C.nb = 1 + C1.nb;
                  if (C.nb == 3) trata_error();
              } else {
                  C.nb = 0;
              } }
C -> lambda { C.nb = 0; }
M -> be     { M.nb = 1; }
M -> otra   { M.nb = 0; }
```

Con `abbbba`, al reducir el último `b` con $\lambda$ sale `nb = 1`, al combinarlo con el penúltimo `b` sale `nb = 2`, y al combinarlo con el primero de los tres `b` consecutivos alcanza `nb = 3` y dispara `trata_error()`.

### Ejercicio 8: Comprobación de conteo con literal entero

*Enunciado:* Con `S -> L N`, `L -> a a a L | be a a L | ce a`, `N -> apar lit cpar`, obtener `S.ok` lógico verificando si `lit.Valor` coincide con el total de letras `a`/`A`.

*Resolución:*

```text
S -> L N          { S.ok = (L.na == N.valor); }
L -> a a a L1     { L.na = 3 + L1.na; }
L -> be a a L1    { L.na = 2 + L1.na; }
L -> ce a         { L.na = 1; }
N -> apar lit cpar{ N.valor = lit.Valor; }
```

Para `BaaBaaCA(5)`: `ce a` da `1`, `be a a L` suma `2 + 1 = 3`, el primer `be a a L` suma `2 + 3 = 5`, `N.valor = 5`, y `S.ok = (5 == 5) = verdadero`. Para `ca(007)`: `L.na = 1`, `N.valor = 7`, luego `S.ok = falso`.

### Ejercicio 9: Comprobador de tipos con operadores asociativos a la derecha

*Enunciado:* Para $E \to X M$, $X \to \texttt{litV} \mid \texttt{litW} \mid \texttt{apar}\;E\;\texttt{cpar}$, $M \to O E \mid \lambda$, $O \to \texttt{opA} \mid \texttt{opB}$, calcular `E.t` en `{V, W, ERROR}` con acciones solo al final de las producciones. `opA` exige operandos iguales (si no, `ERROR`); `opB` devuelve `W` salvo si algún operando es `ERROR`.

*Resolución:* Como la gramática ya factoriza por la izquierda asociando a la derecha ($E \to X M$ y $M \to O E$), `M` sintetiza tanto su tipo derecho `M.t` como el operador `M.op` (o `M.vacia = true` cuando $M \to \lambda$). La combinación de `X.t` y `M.t` se resuelve al reducir `E -> X M`:

```text
E -> X M         { if (M.vacia)
                       E.t = X.t;
                   else if (X.t == ERROR || M.t == ERROR)
                       E.t = ERROR;
                   else if (M.op == A)
                       E.t = (X.t == M.t) ? X.t : ERROR;
                   else /* M.op == B */
                       E.t = W; }

X -> litV        { X.t = V; }
X -> litW        { X.t = W; }
X -> apar E cpar { X.t = E.t; }
M -> O E         { M.vacia = false; M.op = O.op; M.t = E.t; }
M -> lambda      { M.vacia = true; }
O -> opA         { O.op = A; }
O -> opB         { O.op = B; }
```

Comprobación sobre los tres casos del enunciado:

1. `litV opA litV`: `X.t = V`, `M = (false, A, V)` $\Rightarrow$ `E.t = V`.
2. `litW opA litV opB litV`: al asociar a la derecha evalúa primero `litV opB litV` dando `M.t = W` y `M.op = A`; luego `X.t = W` coincide con `M.t = W` bajo `opA`, dando `E.t = W`.
3. `( litW opA litV ) opB litV`: el paréntesis fuerza `X.t = ERROR` en el operando izquierdo de `opB`, por lo que la condición `X.t == ERROR || M.t == ERROR` propaga `E.t = ERROR`.
