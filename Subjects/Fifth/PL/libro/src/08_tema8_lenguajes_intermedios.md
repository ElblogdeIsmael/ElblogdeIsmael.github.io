# Lenguajes Intermedios y Código de Tres Direcciones

## 1. Papel del lenguaje intermedio en el compilador

Tras el análisis semántico, el compilador puede traducir el programa directamente a ensamblador de la máquina destino o pasar por una representación intermedia más abstracta y uniforme que el código máquina concreto. La misión técnica del lenguaje intermedio es doble (Tema 8, diap. 3): descomponer las expresiones aritméticas y lógicas complejas en operaciones binarias o unarias simples, y descomponer las sentencias de control compuestas en saltos y etiquetas elementales.

Usar un lenguaje intermedio aporta dos ventajas directas:

- Permite mantener la fase de análisis semántico y de generación inicial independiente de la máquina destino, facilitando portar el compilador a otras arquitecturas cambiando solo el *back-end*.
- Permite aplicar las complejas rutinas de optimización directamente sobre el código intermedio, de forma independiente del procesador concreto.

Su principal inconveniente es que introduce una etapa adicional de traducción (con el consiguiente coste de tiempo y memoria en compilación). Incluso si se dispusiera de una ALU capaz de evaluar expresiones aritméticas complejas en una instrucción hardware, el código intermedio seguiría teniendo sentido por estas ventajas de independencia de máquina, portabilidad y optimización global (cuestión habitual de examen).

## 2. Tipos de lenguajes intermedios

Las representaciones intermedias empleadas en compiladores se agrupan en seis categorías (diap. 4-5):

1. **Árbol sintáctico:** conserva toda la derivación gramatical con símbolos terminales y no terminales. Es demasiado voluminoso para optimizar.
2. **Árbol sintáctico abstracto (AST):** elimina la puntuación y las producciones auxiliares de encadenamiento; los nodos internos son operadores y las hojas son operandos (símbolos terminales).
3. **Grafo Dirigido Acíclico (GDA):** comparte los nodos de subexpresiones repetidas dentro de un bloque para evitar recalcularlas.
4. **Notación posfija (polaca inversa):** coloca cada operador inmediatamente después de sus operandos (`a b c * +`), muy cómoda para evaluación directa con una pila.
5. **Lenguajes de máquinas abstractas:** código pensado para una máquina virtual portátil, como el Código P de Pascal o el *bytecode* de Java.
6. **N-tuplas:** cada sentencia adopta la forma `(Operador, Operando1, Operando2, ..., OperandoN-1)`. Dentro de ellas, las más usadas son los **tercetos** (tripletas) y los **cuartetos** (cuádruplas), ambos conocidos como **código de tres direcciones** porque cada instrucción involucra como máximo tres referencias (dos operandos y un destino).

### Tercetos, tercetos indirectos y cuartetos

Un **terceto** tiene el formato `(operador, operando1, operando2)` y omite el campo de resultado: cuando una instrucción posterior usa el resultado de otra anterior, la referencia por su índice entre corchetes `[k]` (diap. 5). Para `d = a + b * c`:

```text
[1] (*, b, c)
[2] (+, a, [1])
[3] (=, d, [2])
```

Los tercetos ahorran memoria al no crear variables temporales, pero complican la optimización: si el optimizador mueve o elimina una instrucción, cambian los índices `[k]` y hay que reescribir todas las referencias. Una solución intermedia son los **tercetos indirectos**, que añaden una tabla aparte con el orden de ejecución de los índices `[1], [2], [3]` para poder reordenar sin renumerar las tuplas.

Un **cuarteto** tiene el formato `(operador, operando1, operando2, resultado)` y nombra explícitamente cada valor intermedio mediante variables temporales (diap. 5):

```text
(*, b, c, temp1)
(+, a, temp1, temp2)
(=, temp2, --, d)
```

Aunque exige alojar temporales en la tabla de símbolos, el cuarteto permite reordenar y eliminar instrucciones libremente durante la optimización porque el flujo de datos queda ligado a los nombres simbólicos y no a la posición en la lista.

## 3. El lenguaje intermedio de cuartetos

El repertorio estándar de proposiciones de tres direcciones empleado en la asignatura abarca siete familias de instrucciones (diap. 6):

| Tipo de proposición | Forma simbólica | Significado operativo |
| :--- | :--- | :--- |
| Asignación binaria / unaria | `x := y op z` / `x := op z` | Evalúa el operador aritmético o lógico y guarda en `x` |
| Copia | `x := y` | Copia el valor de `y` en `x` |
| Salto incondicional | `goto etiqueta` | Transfiere el control a `etiqueta` |
| Salto condicional | `if x op_rel y goto etiqueta` | Salta a `etiqueta` si `x op_rel y` es cierto |
| Asignación de índices | `x := y[i]` / `x[i] := y` | Acceso indexado en memoria a partir de base + desplazamiento |
| Direcciones y apuntadores | `x := &y` / `x := *y` / `*x := y` | Obtención de dirección y desreferenciación de punteros |
| Procedimientos | `param x`, `call p, N`, `return y` | Apila argumento, invoca a `p` con `N` parámetros y retorna |

### Plantillas de traducción de estructuras

Antes de escribir reglas con atributos conviene dominar los esquemas de código que debe emitir cada construcción (diap. 7-11):

- **Asignación (Ejemplo 8.1):** `a := 3*b + 15 - (e*20)/100` se descompone en operaciones binarias sucesivas reutilizando o encadenando temporales:
  `t1 := 3 * b`, `t1 := t1 + 15`, `t2 := e * 20`, `t2 := t2 / 100`, `t2 := t1 - t2`, `a := t2`.
- **Lazo `while E do S1`:** etiqueta `s_comienzo` antes de evaluar `E`, salto condicional `if E = 0 goto s_despues`, código de `S1`, salto incondicional `goto s_comienzo`, y etiqueta de salida `s_despues`.
- **Condicional `if E then S1 else S2`:** evaluación de `E`, salto a `s_then` si es cierta y `goto s_else` en caso contrario; bloque `S1` seguido de `goto s_despues` para no caer en la rama `else`; etiqueta `s_else` con `S2` y finalmente `s_despues`.
- **`switch E` (dos implantaciones, diap. 10-11):**
  - *Saltos encadenados:* tras evaluar `E` en `t`, se compara `if t != V1 goto L1`, código `S1`, `goto s_despues`, `L1: if t != V2 goto L2`, ..., y al final la rama `default`.
  - *Tabla de pruebas al final (`goto prueba`):* se emite primero el salto `goto prueba`, después los cuerpos `L1: codigo S1; goto s_despues`, ..., y al final `prueba: if t = V1 goto L1; if t = V2 goto L2; ...; goto Ln`. Esta segunda forma concentra todas las comparaciones juntas y facilita sustituirlas por una tabla de saltos indexada cuando las constantes son densas.

## 4. Generación de código en cuartetos dirigida por sintaxis

Para generar código sistemáticamente desde el árbol sintáctico se emplean dos atributos sintetizados y tres funciones auxiliares (diap. 12):

- `E.lugar`: nombre (de variable del fuente o de temporal) donde queda almacenado el valor calculado por `E`.
- `S.codigo` / `E.codigo`: secuencia de instrucciones de tres direcciones generada para el subárbol.
- `tempnuevo()`: devuelve un identificador temporal fresco `t1, t2, ...` en cada llamada.
- `etiqnueva()`: devuelve una etiqueta fresca `e1, e2, ...` en cada llamada.
- `gen(...)`: construye una instrucción de tres direcciones a partir de sus argumentos, concatenándose secuencias con `||`.

### 4.1 Expresiones aritméticas y asignación

Las reglas S-atribuidas de la diapositiva 13 generan el código en postorden:

```text
S -> id := E   { S.codigo = E.codigo || gen(id.lugar ':=' E.lugar); }
E -> E1 + E2   { E.lugar = tempnuevo();
                 E.codigo = E1.codigo || E2.codigo ||
                            gen(E.lugar ':=' E1.lugar '+' E2.lugar); }
E -> E1 * E2   { E.lugar = tempnuevo();
                 E.codigo = E1.codigo || E2.codigo ||
                            gen(E.lugar ':=' E1.lugar '*' E2.lugar); }
E -> - E1      { E.lugar = tempnuevo();
                 E.codigo = E1.codigo || gen(E.lugar ':=' '-' E1.lugar); }
E -> ( E1 )    { E.lugar = E1.lugar; E.codigo = E1.codigo; }
E -> id        { E.lugar = id.lugar; E.codigo = ''; }
```

### 4.2 Expresiones lógicas: representación numérica vs. control de flujo

Existen dos métodos para traducir expresiones booleanas a código de tres direcciones (diap. 14-19):

1. **Representación numérica:** asocia `1` a `true` y `0` a `false` (como hace C) y trata las expresiones lógicas como aritméticas almacenando cada resultado intermedio en un temporal. Para `A > B or C = D` (Ejemplo 8.1, diap. 15-16):

```text
0: if A > B goto 3
1: temp1 := 0
2: goto 4
3: temp1 := 1
4: if C = D goto 7
5: temp2 := 0
6: goto 8
7: temp2 := 1
8: temp3 := temp1 or temp2
```

Las reglas usan `sigt_prop` (índice de la siguiente instrucción) para los desplazamientos `+3` y `+2` en `E -> id1 oprel id2`, y emiten `temp := E1.lugar op E2.lugar` para `and`, `or` y `not`. Este método evalúa siempre los dos operandos (no hace cortocircuito).

2. **Representación mediante control de flujo:** el valor lógico no se guarda en ninguna variable; se codifica mediante la **posición alcanzada en el programa**. Cada expresión `E` recibe dos etiquetas heredadas, `E.verdadera` y `E.falsa`, hacia donde debe saltar cuando `E` sea cierta o falsa (diap. 17-19).

Para `E := A > B or C = D` (Ejemplo 8.2): si `A > B` es cierta, salta directamente a `E.verdadera` sin evaluar `C = D` (evaluación en cortocircuito); si es falsa, cae a `L1: if C = D goto E.verdadera`, y si también falla, `goto E.falsa`.

Las reglas L-atribuidas de control de flujo son (diap. 18-19):

```text
E -> E1 or E2  { E1.verdadera = E.verdadera;  E1.falsa = etiqnueva();
                 E2.verdadera = E.verdadera;  E2.falsa = E.falsa;
                 E.codigo = E1.codigo || gen(E1.falsa ':') || E2.codigo; }

E -> E1 and E2 { E1.verdadera = etiqnueva();  E1.falsa = E.falsa;
                 E2.verdadera = E.verdadera;  E2.falsa = E.falsa;
                 E.codigo = E1.codigo || gen(E1.verdadera ':') || E2.codigo; }

E -> not E1    { E1.verdadera = E.falsa;      E1.falsa = E.verdadera;
                 E.codigo = E1.codigo; }

E -> ( E1 )    { E1.verdadera = E.verdadera;  E1.falsa = E.falsa;
                 E.codigo = E1.codigo; }

E -> id1 oprel id2
               { E.codigo = gen('if' id1.lugar oprel.op id2.lugar 'goto' E.verdadera)
                            || gen('goto' E.falsa); }

E -> true      { E.codigo = gen('goto' E.verdadera); }
E -> false     { E.codigo = gen('goto' E.falsa); }
```

Observa cómo `not E1` no genera ninguna instrucción máquina: le basta con **intercambiar** las etiquetas heredadas `verdadera` y `falsa` de `E1`. Y cuando hace falta evaluar estas expresiones en **una sola pasada ascendente** sin atributos heredados (como piden los Ejercicios 12 y 13 de la Relación 5), en lugar de pasar etiquetas por adelantado se sintetizan dos listas de índices de instrucciones con destino pendiente (`E.listaverdad` y `E.listafalso`) y se rellenan posteriormente con la operación `completa(lista, etiqueta)` (*backpatching*, Aho et al. 2006).

### 4.3 Estructuras de control en la TDS

Combinando los atributos heredados de control de flujo con `S.siguiente` (etiqueta de la instrucción que sigue a la sentencia `S`), las tres sentencias básicas quedan definidas en las diapositivas 20-22:

- **`if E then S1`:** crea `E.verdadera = etiqnueva()`, fija `E.falsa = S.siguiente` y `S1.siguiente = S.siguiente`, y emite `E.codigo || gen(E.verdadera ':') || S1.codigo` (las diapositivas muestran la variante equivalente con `E.lugar` cuando `E` devuelve valor booleano explícito: `if !E.lugar goto E.falsa`).
- **`if E then S1 else S2`:** crea dos etiquetas nuevas (`E.verdadera`, `E.falsa`), propaga `S.siguiente` a `S1` y `S2`, y emite `E.codigo`, salto si falsa a `E.falsa`, etiqueta `E.verdadera`, `S1.codigo`, `goto S.siguiente`, etiqueta `E.falsa` y `S2.codigo`.
- **`while E do S1`:** crea `S.comienzo = etiqnueva()` y `S.despues = etiqnueva()`, sitúa `S.comienzo:` antes de `E.codigo`, salta a `S.despues` cuando `E` es falsa (`if E.lugar = 0 goto S.despues`, o bien usando `E.verdadera` y `E.falsa = S.despues`), emite `S1.codigo`, vuelve con `goto S.comienzo` y cierra con `S.despues:`.

## 5. Código intermedio de máquina abstracta: Código P

El **Código P (*P-Code*)** nació en los años setenta y ochenta como lenguaje ensamblador estándar producido por los compiladores portables de Pascal (diap. 23). Su objetivo era que un mismo compilador *front-end* de Pascal pudiera transportarse con facilidad a distintas máquinas: bastaba escribir en cada arquitectura un intérprete ligero para la **máquina abstracta P**. Es un código más cercano al lenguaje máquina que el de tres direcciones, basado en una arquitectura de pila.

La máquina P consta de cuatro elementos (diap. 24): un conjunto de instrucciones orientadas a pila, un conjunto de tipos de datos, memoria dividida en **pila** y **montículo (*heap*)**, y registros de control para gestionar marcos y cima de pila.

El Ejemplo 8.3 (diap. 24) traduce la expresión aritmética `2*a + (b-3)` a Código P:

```text
ldc 2    ; apila la constante entera 2
lod a    ; apila el valor de la variable a
mpi      ; desapila 2 y a, apila 2*a (multiplicación entera)
lod b    ; apila el valor de la variable b
ldc 3    ; apila la constante entera 3
sbi      ; desapila b y 3, apila b-3 (resta entera)
adi      ; desapila (2*a) y (b-3), apila el resultado final
```

## 6. Cuestiones de examen resueltas

### Cuestión 1: Finalidad, ventajas y desventajas del lenguaje intermedio

*Pregunta repetida en los recopilatorios UGR.* Su misión es descomponer expresiones complejas en binarias y sentencias complejas en simples. Ventajas: permite mantener la fase de análisis independiente de la máquina destino y aplicar optimizaciones portables sobre el código intermedio. Desventaja: introduce una nueva etapa de traducción en el compilador. Aun teniendo una ALU que resuelva expresiones complejas, sigue siendo útil por las optimizaciones y la portabilidad del *front-end*.

### Cuestión 2: Tercetos frente a cuartetos en `d = a + b * c`

*Pregunta del recopilatorio P2.* Un terceto consta de 3 campos `(op, op1, op2)` y referencia resultados previos por su posición (`[1] (*, b, c)`, `[2] (+, a, [1])`, `[3] (=, d, [2])`). Un cuarteto consta de 4 campos `(op, op1, op2, res)` y guarda explícitamente el resultado en una variable temporal (`(*, b, c, temp1)`, `(+, a, temp1, temp2)`, `(=, temp2, --, d)`). El cuarteto facilita la reordenación de instrucciones al optimizar porque no depende de los índices de línea.

### Cuestión 3: Métodos de evaluación de expresiones lógicas

*Pregunta del recopilatorio P2.* Los dos métodos principales son: **representación numérica** (asocia valores numéricos como `1` y `0` a `true` y `false` y almacena resultados intermedios en temporales) y **control de flujo** (representa el valor booleano mediante la posición alcanzada en el código usando etiquetas `E.verdadera` y `E.falsa`, evitando temporales y logrando evaluación en cortocircuito).
