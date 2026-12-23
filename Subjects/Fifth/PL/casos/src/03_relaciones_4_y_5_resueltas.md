# Relaciones de Problemas Resueltas (Relaciones 4 y 5)

Este capítulo recoge la resolución completa y verificada de las Relaciones de Problemas 4 y 5 del cuadernillo oficial (*problemasPL.pdf*), correspondientes a Análisis Semántico (Tema 7), Lenguajes Intermedios (Tema 8) y Flujo de Datos en Optimización (Tema 12).

## Relación 4: Análisis semántico

### Ejercicio 4.1: Conteo de letras `a`

*Enunciado:* Para $L \to A L \mid A$, $A \to a$, obtener la gramática con atributos que calcule cuántas veces aparece `a`.

*Resolución:* Gramática S-atribuida con atributo entero `L.na` (no hace falta atributo en `A` porque cada `A -> a` aporta exactamente 1):

```text
L -> A L1   { L.na = 1 + L1.na; }
L -> A      { L.na = 1; }
A -> a
```

### Ejercicio 4.2: Conversión de binario con parte fraccionaria a decimal

*Enunciado:* Para $S \to L.L \mid L$, $L \to L B \mid B$, $B \to 0 \mid 1$, calcular el valor decimal en `S.val`.

*Resolución:* Cada subcadena `L` sintetiza su valor entero acumulado `L.val` (de izquierda a derecha, multiplicando por 2 y sumando el bit) y su longitud en bits `L.len`. En la parte fraccionaria $L_2$, el peso de sus $k = L_2.\text{len}$ bits queda desplazado $k$ posiciones binarias a la derecha, por lo que basta dividir $L_2.\text{val}$ entre $2^{L_2.\text{len}}$:

```text
S -> L1 . L2   { S.val = L1.val + L2.val / pow(2, L2.len); }
S -> L         { S.val = L.val; }
L -> L1 B      { L.val = L1.val * 2 + B.val; L.len = L1.len + 1; }
L -> B         { L.val = B.val; L.len = 1; }
B -> 0         { B.val = 0; }
B -> 1         { B.val = 1; }
```

*Comprobación con `101.01`:* `L1` da `val = ((1*2)+0)*2+1 = 5`, `L2` da `val = 0*2+1 = 1` y `len = 2`, y `S.val = 5 + 1/4 = 5.25`.

### Ejercicio 4.3: Sentencia `for` sin coerciones

*Enunciado:* $S \to \texttt{for}\;\texttt{id} = E\;\texttt{to}\;E\;\texttt{step}\;E\;\texttt{do}\;S \mid S;S \mid \lambda$; $E \to E\;\texttt{op\_aritmetico}\;E \mid E\;\texttt{op\_logico}\;E \mid \texttt{num.num} \mid \texttt{num} \mid \texttt{true} \mid \texttt{false} \mid \texttt{id}$. Indicar TS, funciones auxiliares y gramática con atributos sin coerciones.

*Resolución:*

- **Tabla de Símbolos:** almacena por cada identificador su `nombre` y su `tipo` (`entero`, `real`, `booleano`), insertados previamente en las declaraciones.
- **Funciones auxiliares:** `declarado(id)` (booleano), `tipo(id)` (devuelve el tipo almacenado) y `error_semantico()` (informa del error).
- **Reglas semánticas:** la variable índice `id` y las tres expresiones de rango (`E1`, `E2`, `E3`) deben ser `entero`; en operaciones aritméticas exigimos igualdad exacta entre `entero` o `real`, y en lógicas ambos `booleano`:

```text
S -> for id = E1 to E2 step E3 do S1
    { if (!declarado(id) || tipo(id) != entero) error_semantico();
      if (E1.t != entero || E2.t != entero || E3.t != entero) error_semantico();
      S.ok = S1.ok; }
S -> S1 ; S2               { S.ok = S1.ok && S2.ok; }
S -> lambda                { S.ok = true; }
E -> E1 op_aritmetico E2   { if (E1.t == E2.t && (E1.t == entero || E1.t == real)) E.t = E1.t;
                             else E.t = ERROR; }
E -> E1 op_logico E2       { if (E1.t == booleano && E2.t == booleano) E.t = booleano;
                             else E.t = ERROR; }
E -> num.num               { E.t = real; }
E -> num                   { E.t = entero; }
E -> true | false          { E.t = booleano; }
E -> id                    { if (!declarado(id)) { error_semantico(); E.t = ERROR; }
                             else E.t = tipo(id); }
```

### Ejercicio 4.4: Asignación aritmética sin y con coerción `entero -> real`

*Enunciado:* $S \to \texttt{id} := E$, $E \to E + T \mid T$, $T \to T * F \mid F$, $F \to (E) \mid \texttt{id} \mid \texttt{num.num} \mid \texttt{num}$.

*Apartado (a) Sin coerciones:* En `F -> id`, se comprueba `declarado(id)` y se toma `tipo(id)`. En `E -> E1 + T` y `T -> T1 * F`, si los operandos coinciden (y no son `ERROR`), se conserva su tipo; si difieren, se asigna `ERROR`. En `S -> id := E`, si `!declarado(id)` o `E.t == ERROR` o `tipo(id) != E.t`, se llama a `error_semantico()`.

*Apartado (b) Con coerción `entero -> real`:* Solo se permite promocionar de `entero` a `real`, nunca de `real` a `entero`:

```text
S -> id := E
    { if (!declarado(id) || E.t == ERROR) error_semantico();
      else if (tipo(id) != E.t && !(tipo(id) == real && E.t == entero))
          error_semantico(); }
E -> E1 + T
    { if (E1.t == ERROR || T.t == ERROR) E.t = ERROR;
      else if (E1.t == T.t) E.t = E1.t;
      else E.t = real; }
E -> T         { E.t = T.t; }
T -> T1 * F
    { if (T1.t == ERROR || F.t == ERROR) T.t = ERROR;
      else if (T1.t == F.t) T.t = T1.t;
      else T.t = real; }
T -> F         { T.t = F.t; }
F -> ( E )     { F.t = E.t; }
F -> id        { F.t = declarado(id) ? tipo(id) : ERROR; }
F -> num       { F.t = entero; }
F -> num.num   { F.t = real; }
```

*(Aviso: en apuntes no oficiales suele verse un error lógico poniendo `|| (tipo(id) == real && E.t == entero)` como condición de error; eso rechazaría justo la coerción permitida. La negación correcta exige fallar cuando los tipos difieren y NO sea el caso `real := entero`.)*

### Ejercicio 4.5: Auditoría contable en YACC

*Enunciado:* Libro contable con cabecera (`Suma anterior:` + Haber + Debe), lista de asientos (num. asiento 5 díg., fecha `dd/mm/aa`, cuenta `d1 d2 d6`, descripción 45 letras, Haber, Debe) y pie (`Suma y sigue:` + Haber + Debe). Se pide gramática con recuperación selectiva de errores, tokens de máxima abstracción (para traducción y para solo sintáctico) y acciones YACC.

*Resolución:*

- **(a) Gramática y recuperación de errores:** Si falla `NUM_ASIENTO`, `FECHA` o `DESC`, se recupera en ese campo y continúa procesando el resto del asiento; si falla `CUENTA`, `HABER` o `DEBE`, la línea completa no puede cuadrarse y el error asciende a `asiento -> error` sincronizando hasta el comienzo de la siguiente línea (o `SUMA_SIGUE`):

```text
libro     -> CABECERA IMPORTE IMPORTE asientos PIE IMPORTE IMPORTE
asientos  -> asientos asiento | asiento
asiento   -> c_num c_fecha CUENTA c_desc IMPORTE IMPORTE
           | error                /* descarta linea si falla cuenta/haber/debe */
c_num     -> NUM_ASIENTO | error
c_fecha   -> FECHA | error
c_desc    -> DESC | error
```

- **(b) Tokens máxima abstracción (traducción):** `CABECERA` (`"Suma anterior:"`), `PIE` (`"Suma y sigue:"`), `IMPORTE` (atributo `double val` para 8 cifras + 2 decimales), `NUM_ASIENTO` (atributo `int num`), `FECHA` (atributo `long aaaammdd` para orden cronológico), `CUENTA` (atributo `int primaria` o cadena, separando el primer dígito para detectar cuentas `'6'`), `DESC` (sin atributo necesario). No se fusionan tokens con distinta posición sintáctica (por ejemplo `NUM_ASIENTO` y `IMPORTE` no comparten reglas).
- **(c) Tokens (solo análisis sintáctico):** los mismos tokens pero sin atributos (`val`, `num`, `aaaammdd`, `primaria`). Nótese que `CABECERA` y `PIE` siguen diferenciados porque `CABECERA` solo aparece al principio y `PIE` solo al final (o podrían fusionarse solo si se aceptara indistintamente en inicio y fin, lo cual alteraría el lenguaje).
- **(d) Acciones en YACC (extracto clave):** se declaran variables globales/de archivo `int num_esperado = 1, err_asientos = 0; long fecha_ant = 0; double sum_h = 0, sum_d = 0, h6 = 0, d6 = 0;`. Al reducir `asiento` correcto:

```yacc
asiento : c_num c_fecha CUENTA c_desc IMPORTE IMPORTE
          { if ($1 >= 0 && $1 != num_esperado++) printf("Error numeracion\n");
            if ($2 >= 0 && $2 < fecha_ant) printf("Error cronologico\n");
            if ($2 >= 0) fecha_ant = $2;
            sum_h += $5; sum_d += $6;
            if ($3 == 6) { h6 += $5; d6 += $6; } }
        | error { err_asientos++; yyerrok; }
        ;
```

En `c_num : error { err_asientos++; $$ = -1; yyerrok; }` (e igual en `c_fecha` y `c_desc`) se contabiliza el fallo de campo pero se sigue acumulando el asiento. Al reducir `libro`, se comprueba `fabs($2 + sum_h - $6) < 0.01` y `fabs($3 + sum_d - $7) < 0.01` (saldo inicial + suma movimientos = suma y sigue) y se imprimen `err_asientos`, `h6` y `d6`.

### Ejercicio 4.6: Archivo de registros de productos

*Enunciado:* Registros con `Codigo` (8 alfanum.), `Descripcion` (alfanum.), `Cantidad` (entero), `PrecioUnitario` (real), `PrecioTotal` (real). Descartar registro completo si falla `Codigo`, `Cantidad` o `PrecioUnitario`; continuar en el mismo registro si falla `Descripcion` o `PrecioTotal`.

*Resolución:*

- **(a) Gramática y jerarquía de Chomsky:** $A \to R A \mid R$, $R \to \texttt{COD}\;\texttt{DESC}\;\texttt{CANT}\;\texttt{PU}\;\texttt{PT}$ (con `error` en `DESC` y `PT` como subproducciones recuperables, y `R -> error` para fallo fatal en `COD`, `CANT` o `PU`). Sin cláusulas de error, es **lineal por la derecha (Tipo 3 / regular)** porque equivale a $A \to w A \mid w$.
- **(b) Tokens (traducción):** `COD` (sin atributo), `DESC` (sin atributo), `CANT` (`int`), `PU` (`double`), `PT` (`double`). Aquí `PU` y `PT` son ambos reales, pero conviene mantenerlos o agruparlos como `REAL` si ambos tienen atributo `double` (la regla queda `CANT REAL REAL` y la posición distingue uno de otro; `DESC` y `COD` no pueden unirse porque un error en `COD` descarta el registro y en `DESC` no).
- **(c) Tokens (solo sintáctico):** los mismos sin atributos (pudiendo unificar `PU` y `PT` en `REAL`).
- **(d) Especificación YACC:**

```yacc
%union { int ival; double dval; }
%token COD DESC
%token <ival> CANT
%token <dval> REAL
%type <dval> pt_campo
%%
archivo  : archivo reg | reg ;
reg      : COD desc_ok CANT REAL pt_campo
           { if ($5 >= 0 && fabs($5 - $3 * $4) > 0.01)
                 printf("Error importe en registro\n");
             total_importe += $3 * $4;
             total_productos += $3; }
         | error { printf("Registro erroneo descartado\n"); yyerrok; }
         ;
desc_ok  : DESC | error { printf("Aviso en descripcion\n"); yyerrok; } ;
pt_campo : REAL { $$ = $1; }
         | error { printf("Aviso en precio total\n"); $$ = -1.0; yyerrok; }
         ;
```

### Ejercicio 4.7: Registro de llamadas telefónicas

*Enunciado:* Tabla con `No Telefono` (9 dígitos), `Tipo` (`R` o `E`), `Fecha`, `Hora` (`hh:mm`), `Duracion` (segundos), `Operador` (`M`/`V`/`A` si el origen es móvil, o vacío si es fijo). Calcular móviles distintos por operador, tiempo emitido a móviles frente a fijos y tiempo total recibido.

*Resolución:*

- **(a) Gramática:** $L \to L\;R \mid R$, $R \to \texttt{TEL}\;\texttt{TIPO}\;\texttt{FECHA}\;\texttt{HORA}\;\texttt{DUR}\;\texttt{OP}$, $\texttt{OP} \to \texttt{OPERADOR} \mid \lambda$. Es una gramática regular (Tipo 3, lineal por la izquierda) si se sustituye `OP` directamente en `R`.
- **(b) Tokens (traducción):** `TEL` (cadena 9 dígitos, para deduplicar móviles y distinguir si empieza por `6`/`7` móvil o `8`/`9` fijo cuando el campo `Tipo` es `E`), `TIPO` (`'E'` o `'R'`), `FECHA`, `HORA` (sin atributos necesarios), `DUR` (`int`), `OPERADOR` (`char`: `'M'`, `'V'`, `'A'`).
- **(c) Especificación YACC:** en la acción de `reg : TEL TIPO FECHA HORA DUR op_opt`:
  - Si `TIPO == 'R'`, se suma `DUR` a `total_recibidas`. Si además `op_opt != '\0'`, el teléfono origen `TEL` es un móvil del operador `op_opt` y se inserta en el conjunto de móviles distintos de ese operador (`inserta_movil(op_opt, TEL)`).
  - Si `TIPO == 'E'`, se clasifica el destino `TEL` por su prefijo (fijo si empieza por `8` o `9`, móvil si empieza por `6` o `7`), sin usar `op_opt`: si es móvil (`es_movil(TEL)`) se suma `DUR` a `t_emit_movil`, si no a `t_emit_fijo`.

### Ejercicio 4.8: Log de firewall Linux

*Enunciado:* `archivo_log : archivo_log datos_log | datos_log;`, `datos_log : IPSOURCE fechahora HOSTNAME MESSAGE ACCESS;`, `fechahora : MONTH DAY YEAR HOUR MIN;`.

*Resolución:*

- **(a) Recuperación en `fechahora`, `HOSTNAME` y `MESSAGE`:** convertimos cada campo recuperable en un no terminal con alternativa `error`:

```yacc
datos_log : IPSOURCE fechahora_ok host_ok msg_ok ACCESS ;
fechahora_ok : MONTH DAY YEAR HOUR MIN | error { linea_con_error = 1; yyerrok; } ;
host_ok      : HOSTNAME | error { linea_con_error = 1; yyerrok; } ;
msg_ok       : MESSAGE  | error { linea_con_error = 1; yyerrok; } ;
```

- **(b) Contar entradas erróneas:** introducimos un flag por línea `int linea_con_error = 0;` que las tres reglas `error` anteriores ponen a `1`; al reducir `datos_log`, si `linea_con_error` vale `1`, se incrementa `total_errores++` y se reinicia `linea_con_error = 0;` (así una línea con dos campos rotos cuenta como una sola entrada errónea).
- **(c) Lista de IPs distintas con accesos `DENY`:** en `datos_log`, si `ACCESS == DENY` (mediante atributo entero o cadena de `ACCESS`), se llama a `registrar_deny($1)` sobre la tabla de IPs (busca `IPSOURCE` en la estructura; si existe incrementa su contador de denegaciones, y si no existe la inserta con contador 1). Al finalizar `archivo_log`, se imprime la tabla.

### Ejercicio 4.9: Control de acceso IN / OUT de trabajadores

*Enunciado:* `system_log -> system_log line_log | line_log`, `line_log -> CODE PIN fecha access`, `fecha -> DAY MONTH YEAR HOUR MINUTE`, `access -> IN | OUT`. Calcular (a) tiempo de permanencia de cada trabajador y (b) número de accesos IN y OUT de cada uno.

*Resolución:* Definimos una tabla de trabajadores `trab[MAX]` con campos `{ char code[9]; int n_in; int n_out; long t_entrada; long t_acumulado; int dentro; }` y funciones auxiliares `long a_minutos(int d, int m, int a, int h, int min)` y `int busca_o_crea(char *code)`.

```yacc
fecha : DAY MONTH YEAR HOUR MINUTE
        { $$ = a_minutos($1, $2, $3, $4, $5); } ;
access : IN { $$ = 1; } | OUT { $$ = 0; } ;
line_log : CODE PIN fecha access
           { int idx = busca_o_crea($1);
             if ($4 == 1) {
                 trab[idx].n_in++;
                 trab[idx].t_entrada = $3;
                 trab[idx].dentro = 1;
             } else {
                 trab[idx].n_out++;
                 if (trab[idx].dentro) {
                     trab[idx].t_acumulado += ($3 - trab[idx].t_entrada);
                     trab[idx].dentro = 0;
                 }
             } } ;
```

Al terminar `system_log`, para cada trabajador `k` se imprime su `code`, `t_acumulado` (tiempo total de permanencia) y sus contadores `n_in` y `n_out`.

### Ejercicio 4.10: Caja de supermercado

*Enunciado:* $L \to L P \mid P$, $P \to V\;\texttt{importetotal}$, $V \to V D \mid D$, $D \to \texttt{cantidad}\;\texttt{preventa}\;\texttt{precompra}\;\texttt{importe}$. Comprobar importes por línea y ticket, calcular `METALICO` final y beneficio neto total.

*Resolución:*

```yacc
L : L P { $$ = $1 + $2; }
  | P   { $$ = $1; }
  ;
P : V importetotal
    { if (fabs($1.venta - $2) > 0.01) printf("Error en ticket\n");
      METALICO += $2;
      beneficio_neto += ($1.venta - $1.coste);
      $$ = $1.venta; }
  ;
V : V D { $$.venta = $1.venta + $2.venta; $$.coste = $1.coste + $2.coste; }
  | D   { $$ = $1; }
  ;
D : cantidad preventa precompra importe
    { double imp = $1 * $2;
      if (fabs(imp - $4) > 0.01) printf("Error en linea\n");
      $$.venta = imp;
      $$.coste = $1 * $3; }
  ;
```

### Ejercicio 4.11: Número de dimensiones en referencias de arrays

*Enunciado:* $L \to \texttt{id} \mid \texttt{id} [ E ]$, $E \to E, R \mid R$, $R \to \texttt{id}$.

*Resolución:*

- **(a) Reglas semánticas para `numDim`:**
  - `L -> id { L.numDim = 0; }`
  - `L -> id [ E ] { L.numDim = E.numDim; }`
  - `E -> E1 , R { E.numDim = E1.numDim + 1; }`
  - `E -> R { E.numDim = 1; }`
  - `R -> id` (no necesita atributo)
- **(b) Tipo del atributo:** entero no negativo ($\ge 0$).
- **(c) Árbol y evaluación para `A[i, j, k]` (`id [ id , id , id ]`):**
  - El primer `id` (`i`) reduce `R -> id`, `E -> R` con `E.numDim = 1`.
  - Con `, j` reduce `E -> E1, R` con `E.numDim = 1 + 1 = 2`.
  - Con `, k` reduce `E -> E1, R` con `E.numDim = 2 + 1 = 3`.
  - Finalmente `L -> A [ E ]` sintetiza `L.numDim = 3`.
- **(d) Utilidad semántica adicional:** comparar `L.numDim` con el número de dimensiones declarado en la Tabla de Símbolos para `id` (si `L.numDim != dims(id)`, emitir error semántico estático por acceso con dimensionalidad incorrecta).

## Relación 5: Lenguajes intermedios, código y optimización

### Ejercicio 5.1: Traducción de `A := 2*(Bee+Cee/Dee)`

- **(a) Gramática:** $S \to \texttt{id} := E$, $E \to E + T \mid T$, $T \to T * F \mid T / F \mid F$, $F \to (E) \mid \texttt{id} \mid \texttt{num}$.
- **(b) Árbol sintáctico y (c) AST:** El árbol sintáctico mantiene los niveles `S -> id := E -> T -> T * F -> num * ( E ) ...`, mientras que el AST colapsa las reglas unitarias dejando nodos internos `:=`, `*`, `+`, `/` con hojas `A`, `2`, `Bee`, `Cee`, `Dee`.
- **(d) Cuartetos:**

```text
(/, Cee, Dee, t1)
(+, Bee, t1, t2)
(*, 2, t2, t3)
(:=, t3, --, A)
```

- **(e) Tercetos:**

```text
[1] (/, Cee, Dee)
[2] (+, Bee, [1])
[3] (*, 2, [2])
[4] (:=, A, [3])
```

- **(f) Tercetos indirectos:** tabla de tercetos idéntica `[1]..[4]` acompañada de un vector de punteros de orden de ejecución `Orden = ([1], [2], [3], [4])`.

### Ejercicio 5.2: Traducción de `while (1<P) and (P<3) do P := P + Q`

- **(a)-(c) Gramática y árboles:** $S \to \texttt{while}\;B\;\texttt{do}\;S$, $S \to \texttt{id} := E$, $B \to B\;\texttt{and}\;B \mid (B) \mid E < E$. En el AST la raíz es `while` con hijo izquierdo `and` (hijos `<(1,P)` y `<(P,3)`) e hijo derecho `:=(P, +(P,Q))`.
- **(d) Cuartetos (evaluación con control de flujo):**

```text
L1: (if<, 1, P, L2)
    (goto, --, --, L4)
L2: (if<, P, 3, L3)
    (goto, --, --, L4)
L3: (+, P, Q, t1)
    (:=, t1, --, P)
    (goto, --, --, L1)
L4: ...
```

- **(e) Tercetos (numerando posiciones `0..6`):**

```text
[0] (<, 1, P)        [4] (+, P, Q)
[1] (jf, [0], [7])   [5] (:=, P, [4])
[2] (<, P, 3)        [6] (goto, [0], --)
[3] (jf, [2], [7])   [7] ...
```

- **(f) Tercetos indirectos:** mismos tercetos `[0]..[6]` referenciados por la tabla de ejecución `Orden = ([0], [1], [2], [3], [4], [5], [6])`.

### Ejercicio 5.3: Cuartetos para expresiones y eliminación de sobrecarga

- **(a) Cuartetos genéricos:** `S -> id := E { S.codigo = E.codigo || gen(':=', E.lugar, '--', id.lugar); }`, `E -> E1 + T { E.lugar = tempnuevo(); E.codigo = E1.codigo || T.codigo || gen('+', E1.lugar, T.lugar, E.lugar); }` (análogo para `*`), `E -> T` y `T -> F` copian `lugar` y `codigo`, `F -> id | num | num.num` fijan `F.lugar = lexema; F.codigo = ''`, y `F -> ( E )` propaga `E`.
- **(b) Eliminación de sobrecarga (`sum_ent`/`sum_real`, `mul_ent`/`mul_real`):** cada símbolo transporta además un atributo `tipo` (`entero`, `real`, `ERROR`). En `E -> E1 + T`:
  - Si `E1.tipo == entero && T.tipo == entero`: `E.tipo = entero;` emite `gen('sum_ent', E1.lugar, T.lugar, E.lugar)`.
  - Si `E1.tipo == real && T.tipo == real`: `E.tipo = real;` emite `gen('sum_real', E1.lugar, T.lugar, E.lugar)`.
  - Si uno es `entero` y el otro `real`: se promociona el entero con `t = tempnuevo(); gen('intoreal', op_ent.lugar, '--', t);`, se fija `E.tipo = real` y se emite `sum_real` con `t`. Análogo para `*` con `mul_ent` / `mul_real`. En `S -> id := E`, si `tipo(id) == real && E.tipo == entero`, se emite `intoreal` antes de `:=`.

### Ejercicio 5.4: Salto único negado en comparaciones

*Enunciado:* Traducir $E \to \texttt{id}_1 < \texttt{id}_2$ a una sola instrucción `if id1 >= id2 goto E.falsa` cayendo directamente a `E.verdadera`.

*Resolución:*

```text
E -> id1 < id2  { E.codigo = gen('if' id1.lugar '>=' id2.lugar 'goto' E.falsa); }
```

Si la comparación `id1 < id2` es cierta, `id1 >= id2` resulta falsa y la ejecución continúa secuencialmente en la instrucción inmediata siguiente (que marca el inicio de `E.verdadera`), ahorrando un `goto` incondicional en el caso cierto.

### Ejercicio 5.5: Asignación y comprobación de tipos (equivalencia nominal vs. estructural)

Para la gramática completa $P \to D;S$, $D \to D;D \mid L;T \mid \texttt{type}\;\texttt{id}:T$, $L \to L,\texttt{id} \mid \texttt{id}$, $T \to \texttt{char} \mid \texttt{entero} \mid \texttt{real} \mid \texttt{booleano} \mid \texttt{array}[num]\;\texttt{of}\;T \mid \hat{}T \mid T\to T \mid \texttt{id}$:

- **Declaraciones:** `L` sintetiza una lista de identificadores (o hereda `T.tipo` si se reordena), `D -> L ; T` llama a `añadetipo(id, T.tipo)` para cada `id` de `L`, y `D -> type id : T` registra un nuevo nombre de tipo en la TS (`añadetipo_nombre(id, T.tipo)`).
- **Expresiones (`E`) y sentencias (`S`):** `E -> literal` (`char`), `num` (`entero`), `id` (`busca(id)`), `E1[E2]` (exige `E2.tipo == entero` y `E1.tipo = array(n, t)`, devuelve `t`), `E1^` (exige `pointer(t)`, devuelve `t`), `E1 op_log E2` (exige `booleano`, devuelve `booleano`), `E1 mod E2` (exige `entero`), `E1(E2)` (exige `E1.tipo = s -> r` y `equiv(E2.tipo, s)`), `E1 op_arit E2` (`entero`/`real`); `S -> id := E` exige `equiv(busca(id), E.tipo)`.
- **(a) Equivalencia nominal:** `T -> id` toma `T.tipo = id` (el identificador del tipo en la TS), y `equiv(t1, t2)` devuelve verdadero solo si `t1` y `t2` son exactamente el mismo tipo básico o el mismo nombre de tipo (o el mismo constructor anónimo).
- **(b) Equivalencia estructural:** `T -> id` sustituye el nombre por su definición real (`T.tipo = busca_definicion(id)`), y `equiv(t1, t2)` ejecuta el algoritmo recursivo `equivest(t1, t2)` comparando constructores y tipos básicos subyacentes.

### Ejercicio 5.6: Listas de literales con `nil` polimórfico

*Enunciado:* $P \to D;E$, $D \to D;D \mid \texttt{id}:T$, $T \to \texttt{lista de}\;T \mid \texttt{caracter} \mid \texttt{entero}$, $E \to (L) \mid \texttt{literal} \mid \texttt{num} \mid \texttt{id} \mid \texttt{nil}$, $L \to E, L \mid E$.

*Resolución:* Introducimos el tipo comodín `cualquier` para `nil`, de modo que `lista(cualquier)` sea compatible con `lista(t)` para todo tipo `t`:

```text
T -> lista de T1 { T.tipo = lista(T1.tipo); }
T -> caracter    { T.tipo = caracter; }
T -> entero      { T.tipo = entero; }
D -> id : T      { añadetipo(id.entrada, T.tipo); }

E -> literal     { E.tipo = caracter; }
E -> num         { E.tipo = entero; }
E -> id          { E.tipo = busca(id.entrada); }
E -> nil         { E.tipo = lista(cualquier); }
E -> ( L )       { E.tipo = lista(L.tipo); }

L -> E           { L.tipo = E.tipo; }
L -> E , L1      { if (E.tipo == L1.tipo) L.tipo = E.tipo;
                   else if (E.tipo == lista(cualquier) && es_lista(L1.tipo))
                       L.tipo = L1.tipo;
                   else if (L1.tipo == lista(cualquier) && es_lista(E.tipo))
                       L.tipo = E.tipo;
                   else L.tipo = ERROR; }
```

*(Nota: si `nil` representa la lista vacía como elemento dentro de una lista de listas `(nil, (1, 2))`, `E.tipo = lista(cualquier)` casa con `L1.tipo = lista(entero)` y preserva `lista(entero)`, dando `E -> (L)` de tipo `lista(lista(entero))`.)*

### Ejercicio 5.7: Sentencia `for` de Pascal con `inc`/`decr` opcional

*Enunciado:* $S \to \texttt{for}\;\texttt{id} := \texttt{exp}_1\;\texttt{to}\;\texttt{exp}_2\;I\;\texttt{do}\;S_1 \mid \texttt{sent}$, $I \to \texttt{inc}\;\texttt{exp} \mid \texttt{decr}\;\texttt{exp} \mid \varepsilon$.

- **(a) Comprobación de tipos:** `id` debe estar declarado con tipo `entero`, y `exp1.t`, `exp2.t` y (si está presente) `I.t` deben ser `entero`. Si falla alguno, `S.tipo = ERROR`; si todo coincide y `S1.tipo == ok`, entonces `S.tipo = ok`.
- **(b) Generación de código en cuartetos:** `I` sintetiza el operador `I.op` (`'+'` por defecto si $\varepsilon$ o `inc`, `'-'` si `decr`) y el paso `I.paso` (`'1'` si $\varepsilon$, o `exp.lugar` junto con `I.codigo = exp.codigo`). En la regla de `S`:

```text
S -> for id := exp1 to exp2 I do S1
  { Lini = etiqnueva(); Lfin = etiqnueva(); t = tempnuevo();
    oprel = (I.op == '+') ? '>' : '<';
    S.codigo = exp1.codigo || exp2.codigo || I.codigo ||
               gen(id.lugar ':=' exp1.lugar) ||
               gen(Lini ':') ||
               gen('if' id.lugar oprel exp2.lugar 'goto' Lfin) ||
               S1.codigo ||
               gen(t ':=' id.lugar I.op I.paso) ||
               gen(id.lugar ':=' t) ||
               gen('goto' Lini) ||
               gen(Lfin ':'); }
```

### Ejercicio 5.8: Bucle `for (e1; e2; e3) S1;` de C

*Enunciado:* Traducir mediante DDS siguiendo el esquema `e1; while (e2) { S1; e3; }`.

*Resolución:*

```text
S -> for ( E1 ; E2 ; E3 ) S1 ;
  { Lini = etiqnueva(); Lfin = etiqnueva();
    S.codigo = E1.codigo ||
               gen(Lini ':') ||
               E2.codigo ||
               gen('if' E2.lugar '==' 0 'goto' Lfin) ||
               S1.codigo ||
               E3.codigo ||
               gen('goto' Lini) ||
               gen(Lfin ':'); }
```

*(Si `E2` se evalúa mediante control de flujo en lugar de valor numérico `E2.lugar`, basta fijar `E2.verdadera = Lcuerpo`, `E2.falsa = Lfin` y colocar `Lcuerpo:` antes de `S1.codigo`.)*

### Ejercicio 5.9: Llamada a procedimiento `id ( Lista )`

*Enunciado:* $S \to \texttt{id} ( Lista )$, $Lista \to Expresion\;Lista \mid \varepsilon$, $Expresion \to \texttt{id} \mid \texttt{num} \mid \texttt{num.num} \mid \texttt{expresion\_compleja}$.

- **(a) Comprobación de tipos:** `Lista` sintetiza una lista enlazada o tupla de tipos `Lista.tipos` y un contador entero `Lista.n` (`Lista -> epsilon` da `Lista.tipos = vacio`, `Lista.n = 0`; `Lista -> Expresion Lista1` antepone `Expresion.tipo` y suma `1 + Lista1.n`). Al reducir `S -> id ( Lista )`, se consulta en la TS que `id` sea un procedimiento con firma `Lista.tipos -> void` (mismo número de parámetros y tipos equivalentes).
- **(b) Generación de código en cuartetos:** en `Lista -> Expresion Lista1`, además de concatenar el código de evaluación de argumentos, se apila cada parámetro con `gen('param' Expresion.lugar)` (o se acumula en una cola para emitirlos en orden):

```text
Lista -> epsilon            { Lista.n = 0; Lista.cod_eval = ''; Lista.cod_params = ''; }
Lista -> Expresion Lista1   { Lista.n = 1 + Lista1.n;
                              Lista.cod_eval = Expresion.codigo || Lista1.cod_eval;
                              Lista.cod_params = gen('param' Expresion.lugar) || Lista1.cod_params; }
S -> id ( Lista )           { S.codigo = Lista.cod_eval || Lista.cod_params ||
                                         gen('call' id.nombre ',' Lista.n); }
```

### Ejercicio 5.10: Traducción de `break` dentro de bucles `while`

*Enunciado:* $S \to \texttt{while}\;\texttt{exp}\;\texttt{do}\;\texttt{begin}\;S\;\texttt{end} \mid S ; S \mid \texttt{break} \mid \texttt{otras}$.

*Resolución:* Necesitamos un atributo heredado `S.salida` que transporte la etiqueta de fin del `while` más interno que envuelve a `S`:

```text
S -> while exp do begin S1 end
    { Lini = etiqnueva(); Lfin = etiqnueva();
      S1.salida = Lfin;
      S.codigo = gen(Lini ':') || exp.codigo ||
                 gen('if' exp.lugar '==' 0 'goto' Lfin) ||
                 S1.codigo ||
                 gen('goto' Lini) ||
                 gen(Lfin ':'); }

S -> S1 ; S2   { S1.salida = S.salida; S2.salida = S.salida;
                 S.codigo = S1.codigo || S2.codigo; }

S -> break     { if (S.salida == NULL) error_semantico("break fuera de while");
                 S.codigo = gen('goto' S.salida); }

S -> otras     { S.codigo = otras.codigo; }
```

Las asignaciones a `S1.salida` son atributos heredados: deben fijarse antes de analizar `S1`. En YACC se consigue con un marcador vacío que cree `Lfin` y la apile antes del cuerpo del bucle.

### Ejercicio 5.11: Acceso a matriz almacenada por columnas (`id[E]`)

*Enunciado:* $L \to \texttt{id} \mid \texttt{id}[E]$, $E \to E, R \mid R$, $R \to \texttt{id} \mid \texttt{exp}$ *(corrigiendo la errata de impresión `E -> E | E, R` del cuadernillo por `E -> E, R | R`, idéntica a 4.11)*. Almacenamiento por **columnas** (*column-major*).

*Resolución:* En una matriz $A$ de dimensiones $d_1 \times d_2 \times \dots \times d_k$ almacenada por columnas (como en Fortran), los elementos contiguos varían primero por el primer índice (`i1`). Así, el desplazamiento relativo (en elementos, suponiendo índices desde 0; o restando la cota inferior si empiezan en 1) de $A[i_1, i_2, \dots, i_k]$ es:

$$\text{desp} = i_1 + d_1 \cdot \bigl(i_2 + d_2 \cdot (\dots + d_{k-1} \cdot i_k)\bigr) = i_1 + \sum_{m=2}^{k} i_m \prod_{r=1}^{m-1} d_r$$

Usamos `E.ndim` (número de índices leídos hasta el momento), `E.base` (producto acumulado $\prod_{r=1}^{m-1} d_r$ consultado con `dim(id, m)` de la TS mediante un atributo heredado `E.array`), `E.lugar` (temporal con el desplazamiento lineal parcial) y `E.codigo`:

```text
L -> id          { L.lugar = id.lugar; L.codigo = ''; L.es_array = false; }
L -> id [ E ]    { /* E hereda E.array = id.entrada antes de analizar indices */
                   t = tempnuevo();
                   L.codigo = E.codigo || gen(t ':=' E.lugar '*' tam_elem(id));
                   L.base = id.lugar; L.desp = t; L.es_array = true; }
E -> R           { E.ndim = 1; E.stride = 1;
                   E.lugar = R.lugar; E.codigo = R.codigo; }
E -> E1 , R      { E.ndim = E1.ndim + 1;
                   E.stride = E1.stride * dim(E.array, E1.ndim);
                   t1 = tempnuevo(); t2 = tempnuevo();
                   E.lugar = t2;
                   E.codigo = E1.codigo || R.codigo ||
                              gen(t1 ':=' R.lugar '*' E.stride) ||
                              gen(t2 ':=' E1.lugar '+' t1); }
R -> id          { R.lugar = id.lugar; R.codigo = ''; }
R -> exp         { R.lugar = exp.lugar; R.codigo = exp.codigo; }
```

Al usarse `L` como valor derecho se emite `res := id2[desp]`, y en asignación izquierda `id2[desp] := valor`.

### Ejercicio 5.12: Expresiones lógicas en una sola pasada (*backpatching*)

*Enunciado:* $E \to E\;\texttt{or}\;E \mid E\;\texttt{and}\;E \mid \texttt{not}\;E \mid (E) \mid \texttt{id}\;\texttt{op\_rel}\;\texttt{id} \mid \texttt{true} \mid \texttt{false}$. Usar `listaverdad` y `listafalso` para emitir cuartetos en una sola pasada.

*Resolución:* Introducimos el marcador vacío $M \to \varepsilon \;\{\; M.\text{quad} = \text{sig\_inst}; \;\}$, junto con las funciones estándar `crealista(i)`, `fusiona(l1, l2)` y `completa(lista, quad)` (Aho et al. 2006):

```text
E -> E1 or M E2   { completa(E1.listafalso, M.quad);
                    E.listaverdad = fusiona(E1.listaverdad, E2.listaverdad);
                    E.listafalso  = E2.listafalso; }

E -> E1 and M E2  { completa(E1.listaverdad, M.quad);
                    E.listaverdad = E2.listaverdad;
                    E.listafalso  = fusiona(E1.listafalso, E2.listafalso); }

E -> not E1       { E.listaverdad = E1.listafalso;
                    E.listafalso  = E1.listaverdad; }

E -> ( E1 )       { E.listaverdad = E1.listaverdad;
                    E.listafalso  = E1.listafalso; }

E -> id1 oprel id2
                  { E.listaverdad = crealista(sig_inst);
                    E.listafalso  = crealista(sig_inst + 1);
                    emite('if', id1.lugar, oprel.op, id2.lugar, 'goto _');
                    emite('goto _'); }

E -> true         { E.listaverdad = crealista(sig_inst);
                    E.listafalso  = NULL;
                    emite('goto _'); }

E -> false        { E.listaverdad = NULL;
                    E.listafalso  = crealista(sig_inst);
                    emite('goto _'); }

M -> epsilon      { M.quad = sig_inst; }
```

### Ejercicio 5.13: Sentencias de control en una sola pasada (*backpatching*)

*Enunciado:* Ampliar el ejercicio anterior con $S \to \texttt{if}\;E\;\texttt{then}\;S \mid \texttt{if}\;E\;\texttt{then}\;S\;\texttt{else}\;S \mid \texttt{while}\;E\;\texttt{do}\;S \mid \texttt{begin}\;L\;\texttt{end} \mid \texttt{otras}$, $L \to L;S \mid S$.

*Resolución:* Cada `S` y `L` sintetiza `siguiente` (lista de saltos incondicionales pendientes hacia la instrucción posterior a `S`). Añadimos un segundo marcador $N \to \varepsilon \;\{\; N.\text{siguiente} = \text{crealista}(\text{sig\_inst}); \;\text{emite}(\text{'goto \_'}); \;\}$, necesario al final de la rama `then` en `if-then-else` para saltar sobre el bloque `else`:

```text
S -> if E then M S1
    { completa(E.listaverdad, M.quad);
      S.siguiente = fusiona(E.listafalso, S1.siguiente); }

S -> if E then M1 S1 N else M2 S2
    { completa(E.listaverdad, M1.quad);
      completa(E.listafalso, M2.quad);
      temp = fusiona(S1.siguiente, N.siguiente);
      S.siguiente = fusiona(temp, S2.siguiente); }

S -> while M1 E do M2 S1
    { completa(S1.siguiente, M1.quad);
      completa(E.listaverdad, M2.quad);
      S.siguiente = E.listafalso;
      emite('goto', M1.quad); }

S -> begin L end   { S.siguiente = L.siguiente; }
S -> otras         { /* emite codigo de otras */ S.siguiente = NULL; }

L -> L1 ; M S      { completa(L1.siguiente, M.quad);
                     L.siguiente = S.siguiente; }
L -> S             { L.siguiente = S.siguiente; }
```

Al terminar el programa raíz `P -> S`, se invoca `completa(S.siguiente, sig_inst)` para cerrar los saltos pendientes con la etiqueta final de parada.

### Ejercicio 5.14: Expresiones muy ocupadas (flujo de datos)

*Enunciado:* Una expresión está **muy ocupada** en un punto $p$ si, con independencia del camino que se tome desde $p$, se evalúa antes de que se definan cualquiera de sus operandos. (a) Dar el algoritmo de flujo de datos; (b) operador de confluencia; (c) dirección de propagación.

*Resolución:*

- **(b) Operador de confluencia:** **Intersección ($\bigcap$)**, porque el enunciado exige que la expresión se evalúe en *todos* los caminos posibles que parten de $p$.
- **(c) Dirección de propagación:** **Hacia atrás**, porque la propiedad depende de las evaluaciones que aparecen en el futuro del flujo de control (en los bloques sucesores desde $p$ hacia la salida).
- **(a) Algoritmo iterativo:**
  - Definimos para cada bloque básico $B_i$:
    - $\text{gen}[B_i]$: expresiones $x \mathbin{\text{op}} y$ evaluadas dentro de $B_i$ antes de ninguna redefinición de $x$ ni de $y$ en $B_i$.
    - $\text{desact}[B_i]$: expresiones $x \mathbin{\text{op}} y$ tales que alguno de sus operandos ($x$ o $y$) se define en algún punto de $B_i$. Si la expresión se evalúa antes de esa definición, $\text{gen}[B_i]$ la vuelve a añadir.
  - Ecuaciones de transferencia y confluencia:
    $$\text{sal}[B_i] = \bigcap_{S \in \text{Sucesor}(B_i)} \text{ent}[S] \quad (\text{con } \text{sal}[B_{\text{salida}}] = \emptyset), \qquad \text{ent}[B_i] = (\text{sal}[B_i] - \text{desact}[B_i]) \cup \text{gen}[B_i]$$
  - **Inicialización:** $\text{ent}[B_i] = U$ (todas las expresiones del programa) salvo para los bloques sin sucesores o salida, donde $\text{sal} = \emptyset$ (o bien $\text{ent}[B_i] = \text{gen}[B_i] \cup (U - \text{desact}[B_i])$ inicialmente y luego se estrecha iterando hasta punto fijo, exactamente dual al algoritmo de expresiones disponibles).
  - **Bucle:** repetir hasta que no cambie ningún $\text{ent}[B_i]$ ni $\text{sal}[B_i]$: para cada bloque $B_i$, recalcular $\text{sal}[B_i]$ como intersección de $\text{ent}[S]$ de sus sucesores y actualizar $\text{ent}[B_i] = (\text{sal}[B_i] - \text{desact}[B_i]) \cup \text{gen}[B_i]$.
