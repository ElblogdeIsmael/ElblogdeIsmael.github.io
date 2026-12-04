# Exámenes y Cuestiones de la Segunda Parte (Temas 7 a 12)

Este capítulo reúne la resolución completa del examen real de la segunda parte de la convocatoria ordinaria 2023/2024 en la UGR, el recopilatorio deduplicado de cuestiones cortas de teoría de los bancos de Wuolah (Temas 7 a 12) y tres problemas tipo examen sobre memoria en ejecución, código objeto con GDAs y optimización de flujo de datos.

## 1. Examen real: Ordinaria Segunda Parte 2023/2024 (UGR)

### Bloque de Teoría (5 cuestiones)

1. **Comenta los campos que suele tener la estructura de la Tabla de Símbolos.**
   - *Campo para el nombre del símbolo:* en **formato fijo** (array de tamaño acotado en cada fila si el lenguaje limita la longitud de identificadores) o en **formato variable** (puntero de inicio y entero de longitud apuntando a un área auxiliar donde se concatenan los lexemas).
   - *Campo Dirección:* consecutivo por orden de declaración en lenguajes sin bloques; en lenguajes con estructura de bloques se desdobla en par `(num. bloque, dirección en el bloque)`.
   - *Campo Tipo:* se anota al procesar la declaración (explícita o implícita) para reservar memoria y validar tipos.
   - *Campo Número de dimensiones o de parámetros:* dimensiona arrays o registra número y tipo de argumentos de subprogramas.
   - *Lista cruzada de referencias* (números de línea donde aparece el símbolo) y *puntero de orden* (mantiene el orden de inserción).

2. **Comenta qué es el denominado Código P y para qué se puede usar.**
   Es un lenguaje ensamblador intermedio de bajo nivel diseñado originalmente como salida estándar de los compiladores de Pascal en los años setenta y ochenta, pensado para ejecutarse sobre la máquina virtual abstracta **máquina P** (basada en pila, montículo y registros de control). Sirve para lograr portabilidad entre arquitecturas: basta escribir un intérprete de la máquina P en cada procesador destino para ejecutar el mismo programa compilado. Es más cercano al código máquina que el código de tres direcciones.

3. **Comenta las características y las limitaciones de la gestión estática de la memoria durante la ejecución de un programa.**
   - *Características:* todas las direcciones y nombres se asignan en tiempo de compilación, no necesita soporte de ejecución (*runtime*), los datos permanecen fijos durante toda la ejecución y su coste administrativo es mínimo.
   - *Limitaciones:* el tamaño y la posición de todos los datos deben conocerse en compilación, **no permite llamadas recursivas** (un único RA por subprograma se sobrescribiría) y **no permite creación ni liberación dinámica de datos** en ejecución.

4. **Comenta qué es el Registro de Activación usado en la asignación de memoria durante la ejecución de un programa. Describe su estructura.**
   Es un bloque contiguo de memoria que guarda toda la información necesaria para una ejecución concreta de un procedimiento o función. Según el esquema general de Aho et al. (2006), se compone de siete campos: **valor devuelto**, **parámetros actuales**, **enlace de control** (opcional, apunta al RA del llamador), **enlace de acceso** (opcional, apunta al RA léxico padre para acceder a datos no locales), **estado de la máquina guardado** (registros y dirección de retorno), **datos locales** y **temporales locales**.

5. **Comenta qué tipos de intérpretes hay, así como sus similitudes y diferencias.**
   Hay dos tipos: **iterativos** y **recursivos**.
   - *Similitudes:* ambos ejecutan directamente el programa fuente sin etapa previa de traducción a código máquina, aplicando análisis léxico, sintáctico y semántico.
   - *Diferencias:* los **iterativos** solo sirven cuando todas las instrucciones son primitivas (sin sentencias compuestas), trabajan mediante un bucle secuencial y realizan la captura y análisis dentro de cada ciclo; los **recursivos** son necesarios cuando hay sentencias compuestas o anidadas, realizan una fase previa completa de análisis del programa $P$ (construyendo normalmente su AST) y luego ejecutan recursivamente sus componentes.

### Bloque de Problemas (2 ejercicios)

#### Problema 6 (Relación Tema 7, Ej. 4.C): Conteo de `a` o `A` con atributos léxicos `lex`

Para $S \to \texttt{may}\;X \mid X \mid \texttt{dig}\;Y$, $X \to X\;\texttt{min} \mid \lambda$, $Y \to \texttt{dig}\;Y \mid \lambda$:

```text
S -> may X     { S.na = (may.lex == 'A') ? 1 + X.na : X.na; }
S -> X         { S.na = X.na; }
S -> dig Y     { S.na = Y.na; }
X -> X1 min    { X.na = (min.lex == 'a') ? X1.na + 1 : X1.na; }
X -> lambda    { X.na = 0; }
Y -> dig Y1    { Y.na = Y1.na; }
Y -> lambda    { Y.na = 0; }
```

Todas las acciones se sitúan al final (gramática S-atribuida) y los atributos de los no terminales son enteros, cumpliendo la evaluación en análisis ascendente. Con `Aba`, `X` reduce $\lambda$ (`0`), `b` (`0`), `a` (`1`), y `S -> may X` suma `1` por `'A'` dando `S.na = 2`.

#### Problema 7 (Relación Tema 7, Ej. 3): Emparejamiento de delimitadores en `Mas -> Fin`

Para $Lis \to Ini\;\texttt{elem}\;Mas$, $Mas \to \texttt{sep}\;\texttt{elem}\;Mas \mid Fin$, $Ini \to \texttt{apar} \mid \texttt{acor} \mid \texttt{alla}$, $Fin \to \texttt{cpar} \mid \texttt{ccor} \mid \texttt{clla}$, con restricción de atributos enteros y llamada a `trata_error()` en `Mas -> Fin`:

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

Al ser una gramática L-atribuida, el atributo heredado `Mas.val` se propaga por la pila sin necesidad de variables globales. Con `alla elem sep elem ccor`, `Mas.val` recibe `3` y `Fin.val` recibe `2`, disparando `trata_error()` al reducir `Mas -> Fin`.

## 2. Banco deduplicado de cuestiones cortas de teoría (Wuolah UGR)

### Tema 7: Análisis semántico

1. **Funciones del analizador semántico y diferencia con el sintáctico.**
   El sintáctico solo valida la estructura gramatical (forma); el semántico comprueba el significado y la coherencia del programa: detecta errores semánticos no captables por la GLC, reúne información de tipos para generación de código, verifica compatibilidad operador-operando y comprueba unicidad y relación de nombres.

2. **Función, características y operaciones de la Tabla de Símbolos.**
   Registra identificadores, ámbitos y atributos. Es volátil y dinámica, simplifica la gramática y asiste al semántico y al generador de código. Operaciones: `CREAR`, `INSERTAR`, `CONSULTAR`, `MODIFICAR` y `CREAR SUBTABLAS`. Con declaración explícita, las declaraciones solo insertan y las referencias solo consultan; con declaración implícita, siempre se consulta primero y si no existe se inserta. Con bloques, se organiza como pila de subtablas usando `Set` (marca de inicio) y `Reset` (desapilar hasta la marca).

3. **Evaluación de atributos heredados en análisis ascendente.**
   Un atributo heredado asociado al no terminal de la **parte izquierda** de una regla no puede evaluarse en esa reducción porque depende del contexto padre aún no visible. Sí pueden evaluarse en análisis ascendente los atributos heredados de símbolos de la **parte derecha** cuando la gramática es **L-atribuida** (solo dependen de los símbolos a su izquierda y de los heredados del padre).

4. **Inconvenientes de intercalar acciones semánticas en YACC.**
   (1) YACC crea un nuevo no terminal vacío `$$1 -> epsilon`, lo que puede introducir conflictos desplazamiento/reducción o reducción/reducción en el autómata LR y desplaza la numeración `$n` de los símbolos posteriores. (2) La acción intercalada no puede referir atributos sintetizados de símbolos situados a su derecha. (3) Existe dependencia temporal: sus efectos laterales se ejecutan antes de confirmar que la producción completa sea válida.

5. **Comprobaciones semánticas estáticas frente a dinámicas.**
   Las estáticas se realizan al compilar (sintácticas y semánticas: tipos, unicidad de declaración, relación de nombres); las dinámicas se posponen a tiempo de ejecución cuando dependen de valores de entrada (como límites de arrays variables o divisores).

6. **Diferencia entre equivalencia de tipos estructural y de nombre.**
   La equivalencia estructural verifica si dos expresiones comparten tipo básico o aplican los mismos constructores sobre subtipos estructuralmente equivalentes (expandiendo nombres de tipo; algoritmo `equivest` o GDA). La de nombre exige que los nombres de tipo declarados sean idénticos. Con `type A = array[1..10] of integer; type B = array[1..10] of integer; var x: A; var y: B;`, `x` e `y` son compatibles estructuralmente pero incompatibles por nombre.

### Tema 8: Lenguajes intermedios

7. **Sentido del código intermedio si hubiera una ALU para expresiones complejas.**
   Incluso con una ALU capaz de evaluar expresiones complejas directamente, el código intermedio sigue teniendo sentido porque desacopla el análisis semántico y las optimizaciones de la máquina concreta, aportando portabilidad y mejor código final, a costa de introducir una etapa más de traducción.

8. **Tercetos frente a cuartetos y generación desde el AST.**
   En tercetos `(op, op1, op2)` los resultados se referencian por posición `[k]` (ahorran temporales pero complican reordenar al optimizar, salvo con tabla auxiliar en tercetos indirectos). En cuartetos `(op, op1, op2, res)` se generan temporales explícitos (`tempnuevo`, `etiqnueva`, `gen`) mediante los atributos sintetizados `lugar` y `codigo`. Para `d = a + b * c`: tercetos `[1] (*,b,c)`, `[2] (+,a,[1])`, `[3] (=,d,[2])`; cuartetos `(*,b,c,t1)`, `(+,a,t1,t2)`, `(=,t2,--,d)`.

9. **Métodos para traducir expresiones lógicas.**
   *Representación numérica:* asigna valores numéricos (`1`/`0`) en temporales evaluando ambos operandos. *Control de flujo:* codifica el valor lógico según la posición alcanzada mediante saltos a etiquetas `verdadera` y `falsa`, logrando evaluación en cortocircuito sin temporales.

### Tema 9: Organización de la memoria

10. **Cuestiones en el diseño del mapa de memoria y árbol de activación.**
    Hay que decidir: (1) recursividad, (2) persistencia de locales al salir, (3) referencias no locales, (4) paso de parámetros, (5) procedimientos como parámetros, (6) devolución de procedimientos o direcciones locales, y (7) memoria dinámica controlada por el programa. Una *activación* es la ejecución de un procedimiento; una *desactivación*, el retorno tras la llamada; el *árbol de activación* tiene al programa principal como raíz y cada nodo hijo es un subprograma activado por su padre.

11. **Pila sin procedimientos anidados frente a con anidamiento y parámetros procedimiento.**
    Sin anidamiento (C): basta el apuntador al RA actual y el enlace de control (las variables `static` van al área estática). Con anidamiento (Pascal): hace falta el **enlace de acceso** (o un **Display**) para localizar variables no locales en el padre léxico. Si se pasan procedimientos como parámetros, se envía una **clausura** `<ipa, ep>` (dirección del código + apuntador de ambiente léxico).

12. **Similitudes y diferencias entre enlace de control, enlace de acceso y Display.**
    Enlace de control y enlace de acceso son campos opcionales del RA que apuntan a otros RAs; el de control sigue el orden dinámico de llamadas (llamador), mientras que el de acceso sigue el ámbito léxico (padre estático). El **Display** `d[i]` es un vector de punteros al RA activo en cada nivel de anidamiento $i$: da acceso $O(1)$ a no locales frente a recorrer la cadena de enlaces de acceso, pero duplica esa información y requiere mantenerla usando los propios enlaces de acceso.

13. **Organización dinámica y estrategias del montículo (*heap*).**
    Es imprescindible cuando las referencias sobreviven al retorno (evitando referencias colgantes como devolver `&x` de una variable local). Asignación en el *heap*: **bloques fijos** (lista libre uniforme, desperdicio interno), **bloques variables** (fragmentación externa e interna), **primero apto (*first-fit*)** (primer bloque libre suficiente) y **bordes marcados** (marcas al inicio y fin que fusionan bloques libres contiguos al liberar). Liberación: contador de referencias, recolector de basura (marcar y barrer) y compactación.

14. **Mecanismos de paso de parámetros.**
    **Valor** (copia entrada), **referencia** (dirección real, modifica inmediatamente), **resultado** (copia solo al salir), **valor-resultado** (copia al entrar y al salir) y **nombre** (sustitución textual del argumento en cada uso dentro del cuerpo).

### Tema 10: Intérpretes

15. **Cuándo usar intérprete frente a compilador.**
    El intérprete conviene en sesiones interactivas, ejecuciones esporádicas donde no importa la velocidad, instrucciones simples y código ejecutado una sola vez. El compilador conviene en producción, código con bucles intensivos y lenguajes con construcciones complejas.

## 3. Problemas tipo examen adicionales (Temas 9, 11 y 12)

### Problema A (Tema 9): Enlaces, Display y paso de parámetros

#### Parte 1: Traza de pila en programa Pascal con procedimientos anidados

Considera el programa del Ejemplo 9.4-9.6 (`main` llama a `p`, `p` declara `var n: integer` y los anidados `q` y `r(n: integer)`, fija `n := 1` y llama `r(2)`, y `r` llama a `q`, donde `q` referencia `n`).

- **Niveles léxicos:** `main` está en nivel 1; `p` en nivel 2; `q` y `r` en nivel 3 (ambos declarados dentro de `p`).
- **Contenido de la pila al entrar en `q`:**
  1. `RA(main)`: base de la pila.
  2. `RA(p)`: enlace de control $\to$ `RA(main)`; enlace de acceso $\to$ `RA(main)`; variable local `n = 1`.
  3. `RA(r)`: enlace de control $\to$ `RA(p)`; enlace de acceso $\to$ `RA(p)` (su padre léxico); parámetro `n = 2`.
  4. `RA(q)`: enlace de control $\to$ `RA(r)` (quien la llamó); **enlace de acceso $\to$ `RA(p)`** (su padre léxico, NO `r`).
- **Resolución de `n` dentro de `q`:** siguiendo un salto por su enlace de acceso llega a `RA(p)`, obteniendo `n = 1`. Con **Display**, `d[1] = RA(main)`, `d[2] = RA(p)` y `d[3] = RA(q)`, por lo que `n` (declarada en nivel 2) se lee directamente en `d[2]`.

#### Parte 2: Contraste de los 5 mecanismos de paso de parámetros

Sea el fragmento con variables globales `i = 1`, `a = [10, 20]` (indexado desde 1) y el procedimiento `proc P(x, y)` que ejecuta `x := x + 1; y := x + y;` tras invocar `P(i, a[i])`:

1. **Por valor:** `x` copia `1` (pasa a `2`), `y` copia `a[1] = 10` (pasa a `12`). Al salir, los globales siguen intactos: `i = 1`, `a = [10, 20]`.
2. **Por referencia:** `x` apunta a `i` y `y` apunta a `a[1]`. `x := x + 1` deja `i = 2`; `y := x + y` lee `i = 2` y `a[1] = 10` y escribe en `a[1] = 12`. Resultado: `i = 2`, `a = [12, 20]`.
3. **Por valor-resultado:** `x` inicia en `1` e `y` en `10`. `x` pasa a `2` e `y` a `2 + 10 = 12`. Al terminar, copia a las direcciones evaluadas al llamar (`i` y `a[1]`): `i = 2`, `a = [12, 20]`. *(Nota: si `P` hubiera imprimido `i` antes de salir, por referencia habría visto `2` y por valor-resultado habría visto `1`.)*
4. **Por resultado:** `x` e `y` no se inicializan con los valores de entrada (no tendría sentido leer `x + 1` sin inicializar; solo es válido en parámetros de pura salida).
5. **Por nombre:** sustituye textualmente `x` por `i` e `y` por `a[i]`, quedando `i := i + 1; a[i] := i + a[i];`. Primero `i` pasa a `2`; luego `a[2] := 2 + a[2] = 22`. Resultado: `i = 2`, `a = [10, 22]`.

### Problema B (Tema 11): Bloques básicos, GDA, etiquetado óptimo y código objeto

Dado el bloque de código intermedio:

```text
(1) t1 := a + b
(2) t2 := c + d
(3) t3 := e - t2
(4) t4 := t1 - t3
```

suponiendo que al salir del bloque solo está activa `t4` y disponemos de 2 registros `R0, R1`:

1. **Bloque básico:** hay una única proposición líder (la `(1)`, por ser la primera y no existir saltos), luego todo forma un solo bloque $B_1$.
2. **GDA y árbol de expresión:** `t1 = +(a0, b0)`, `t2 = +(c0, d0)`, `t3 = -(e0, t2)`, `t4 = -(t1, t3)`. No hay subexpresiones comunes ni copias innecesarias.
3. **Etiquetado óptimo de registros (Ershov / Sethi-Ullman):**
   - Hojas izquierdas: `etiqueta(a0) = 1`, `etiqueta(c0) = 1`, `etiqueta(e0) = 1`.
   - Hojas derechas: `etiqueta(b0) = 0`, `etiqueta(d0) = 0`.
   - `t1 = +(a0, b0)`: hijos distintos ($1 \neq 0$) $\Rightarrow$ $\max(1, 0) = 1$.
   - `t2 = +(c0, d0)`: hijos distintos ($1 \neq 0$) $\Rightarrow$ $\max(1, 0) = 1$.
   - `t3 = -(e0, t2)`: hijos iguales ($1 = 1$) $\Rightarrow$ $1 + 1 = 2$.
   - `t4 = -(t1, t3)`: hijos distintos ($1 \neq 2$) $\Rightarrow$ $\max(1, 2) = 2$.
   Mínimo teórico sin volcado a memoria: **2 registros**.
4. **Generación de código óptima (primero el hijo de mayor etiqueta, `t3`):**

```text
MOV c, R0      ; calcula t2 (etiqueta 1)
ADD d, R0      ; R0 = t2
MOV e, R1      ; e (hoja izquierda de t3) en R1
SUB R0, R1     ; R1 = e - t2 = t3 (R0 queda libre)
MOV a, R0      ; calcula t1 (etiqueta 1) en R0
ADD b, R0      ; R0 = t1
SUB R1, R0     ; R0 = t1 - t3 = t4
MOV R0, t4     ; t4 activo al final -> guardar en memoria
```

Se logra en **8 instrucciones** y **0 volcados temporales**, frente a las 10 instrucciones que requeriría evaluar primero `t1` (obligando a volcar `t1` a memoria porque `t3` necesita 2 registros).

### Problema C (Tema 12): Dominadores, lazos y flujo de datos iterativo

Consideremos el grafo de flujo del ejemplo oficial de la diapositiva 39 (Expresiones Disponibles), con tres bloques básicos:

- $B_1$ (entrada): `t1 := 4*i; t3 := a[t2]; t2 := 4*j;` con aristas hacia $B_3$ y $B_2$.
- $B_3$ (rama lateral): `i := i + 1; d := c[t2];` con arista hacia $B_2$.
- $B_2$ (salida): `t6 := 4*i; t7 := a[t6]; t8 := 4*j;`.

Siguiendo exactamente los conjuntos de la diapositiva 39: $\text{gen}(B_1) = \{4*i, 4*j\}$, $\text{desact}(B_1) = \{a[t_2]\}$; $\text{gen}(B_2) = \{4*i, 4*j, a[t_6]\}$, $\text{desact}(B_2) = \emptyset$; $\text{gen}(B_3) = \{c[t_2]\}$, $\text{desact}(B_3) = \{4*i, i+1\}$. Universo $T = \{4*i, 4*j, a[t_6], a[t_2], i+1, c[t_2]\}$.

1. **Dominadores:** $B_1$ domina a $B_1, B_2, B_3$. Todas las aristas ($B_1 \to B_3$, $B_1 \to B_2$, $B_3 \to B_2$) son de avance, por lo que no hay lazos y el grafo es acíclico y reducible.
2. **Inicialización ($\bigcap$ hacia adelante):**
   - $\text{ent}(B_1) = \emptyset$, $\text{sal}(B_1) = \text{gen}(B_1) = \{4*i, 4*j\}$.
   - $\text{sal}(B_2) = T - \text{desact}(B_2) = T$.
   - $\text{sal}(B_3) = T - \text{desact}(B_3) = \{4*j, a[t_6], a[t_2], c[t_2]\}$.
3. **Iteración 1:**
   - $\text{ent}(B_3) = \text{sal}(B_1) = \{4*i, 4*j\}$; $\text{sal}(B_3) = (\{4*i, 4*j\} - \{4*i, i+1\}) \cup \{c[t_2]\} = \{4*j, c[t_2]\}$.
   - $\text{ent}(B_2) = \text{sal}(B_1) \cap \text{sal}(B_3) = \{4*i, 4*j\} \cap \{4*j, c[t_2]\} = \{4*j\}$; $\text{sal}(B_2) = (\{4*j\} - \emptyset) \cup \{4*i, 4*j, a[t_6]\} = \{4*i, 4*j, a[t_6]\}$.
4. **Iteración 2 (punto fijo alcanzado):** ningún conjunto cambia, concluyendo que a la entrada de $B_2$ solo llega disponible la expresión `4 * j` (porque `4 * i` fue anulada en $B_3$ al incrementar `i`). Así, en $B_2$ la instrucción `t8 := 4*j` puede eliminarse y sustituirse por `t2`, mientras que `t6 := 4*i` debe conservarse.
