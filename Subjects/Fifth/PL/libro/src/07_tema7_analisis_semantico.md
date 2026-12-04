# Análisis Semántico

## 1. Función del analizador semántico

El analizador sintáctico comprueba que las palabras del programa aparecen en el orden permitido por la gramática, pero no entiende qué significan ni si son coherentes entre sí. Una asignación como `x := y + "hola"` encaja sin problemas en una regla `id := id + literal`, aunque no tenga sentido en un lenguaje tipado. El analizador semántico cubre justo ese hueco entre la forma y el significado (Tema 7, diap. 3).

Sus tareas concretas durante el análisis son cuatro:

- Revisar el texto fuente para detectar errores semánticos que escapan al análisis sintáctico (variables no declaradas, duplicidades en un mismo ámbito o incompatibilidades de tipo).
- Reunir y mantener la información de tipos necesaria para las fases posteriores, en especial para la generación de código intermedio y objeto.
- Comprobar que cada operador actúa sobre operandos admitidos (enteros, reales, cadenas o matrices según las reglas del lenguaje).
- Realizar comprobaciones adicionales ligadas al control y al uso de identificadores, como la unicidad de declaraciones o la correspondencia entre parámetros formales y reales.

## 2. La Tabla de Símbolos

### 2.1 Función, características y contenido

La Tabla de Símbolos (TS) es la estructura de datos que mantiene el traductor para registrar los identificadores del programa, su ámbito de validez y sus atributos. Se consulta cada vez que aparece un nombre en el texto fuente, tanto en declaraciones como en referencias. Como esta consulta se repite cientos o miles de veces por compilación, la estructura elegida debe permitir inserciones y búsquedas rápidas (diap. 4).

Sus rasgos principales frente a otras estructuras del compilador son:

- Es **volátil y dinámica**: se construye y modifica durante la compilación y, en lenguajes con bloques, cambia de tamaño y contenido conforme se entra y se sale de cada ámbito.
- Simplifica la gramática del analizador sintáctico, porque evita tener que codificar tipos o declaraciones en las reglas sintácticas.
- Da soporte directo a las comprobaciones semánticas y aporta las direcciones, tamaños y tipos que luego necesita la generación de código.

La información que guarda cada entrada de la TS se reparte en dos bloques (diap. 5): el **propio símbolo** (nombre del identificador) y sus **atributos** (si es variable, subprograma, parámetro formal o etiqueta, su tipo y su posición). Qué atributos concretos hacen falta depende de tres factores del lenguaje: el tipo de gestión de memoria (estática, pila o montículo), si existe o no estructura de bloques y si el símbolo actúa como parámetro de un procedimiento o función.

### 2.2 Operaciones y reparto entre fases

El mantenimiento de la TS se reparte entre el analizador léxico y el semántico (diap. 6-8). El analizador léxico crea parcialmente la tabla al detectar lexemas de identificadores, inserta los símbolos encontrados y anota el número de línea del fuente donde aparecen. Después, el analizador semántico completa cada entrada añadiendo su tipo y resto de atributos cuando procede.

Las cinco operaciones básicas sobre la TS son: `CREAR`, `INSERTAR`, `CONSULTAR`, `MODIFICAR` (añadir atributos a una entrada ya existente) y `CREAR SUBTABLAS` (para ámbitos anidados). El momento de invocarlas cambia según las reglas del lenguaje:

- **Declaración explícita de variables** (como C o Pascal): al analizar una declaración solo se llama a `INSERTAR` (comprobando antes que no exista duplicado en el ámbito actual); al analizar una referencia en una expresión o sentencia solo se llama a `CONSULTAR` (dando error si no está declarado).
- **Declaración implícita de variables** (como Fortran o lenguajes de *scripting*): cada vez que aparece un nombre se ejecuta `CONSULTAR`; si ya figura en la tabla se recupera su entrada, y en caso contrario se invoca `INSERTAR` automáticamente.
- **Lenguajes con estructura de bloques**: al entrar en un bloque se crea una subtabla mediante `CREAR SUBTABLAS`, y al salir se descarta su contenido.

### 2.3 Estructura física y organización por ámbitos

La distribución interna de una entrada de la TS depende de las restricciones del lenguaje sobre los identificadores (diap. 9-12):

1. **Campo dedicado al símbolo.** Si el lenguaje impone un límite máximo pequeño de caracteres por identificador, se usa **formato fijo** reservando un array de tamaño constante en cada fila de la tabla. Cuando los identificadores tienen longitud arbitraria, se emplea **formato variable**: todos los lexemas se guardan seguidos en un área auxiliar de cadenas (`MATITRE...`) y la fila de la TS solo guarda dos enteros, `Inicio` (posición en el área auxiliar) y `Longitud` (por ejemplo, `(1, 4)` para `MATI` y `(5, 3)` para `TRE`, diap. 10).
2. **Campo Dirección.** En lenguajes sin estructura de bloques se asignan direcciones consecutivas por orden de declaración. En lenguajes con estructura de bloques hace falta un par `(Num. Bloque, Dirección Bloque)`, pues cada subtabla numera las direcciones locales de su bloque de forma consecutiva desde el inicio del bloque (diap. 11).
3. **Campo Tipo.** Se rellena al procesar la declaración explícita o implícita y sirve tanto para comprobar compatibilidades como para calcular el tamaño de almacenamiento.
4. **Campo Num. de dimensiones o parámetros.** Permite dimensionar arrays (límites y número de índices) o registrar la aridad y tipos de argumentos de funciones y procedimientos.
5. **Campos auxiliares.** La **lista cruzada de referencias** guarda los números de línea donde aparece el identificador (útil para depuración y listados), y el **puntero de orden** permite reconstruir el orden original de inserción si la tabla se almacena en una estructura hash o árbol.

Según la estructura de bloques del lenguaje, la TS se organiza de dos maneras (diap. 13-14):

- **Sin estructura de bloques:** como lista no ordenada (búsqueda lineal, sencilla pero lenta) o como lista ordenada mediante **árboles binarios** o **tablas hash con encadenamiento**.
- **Con estructura de bloques:** se organiza como una **pila de subtablas** (una por bloque activo). Para gestionarla se añaden dos operaciones de control de ámbito: `Set` (coloca una marca en la pila al abrir un bloque) y `Reset` (desapila y elimina todas las entradas hasta la marca más reciente al cerrar el bloque).

En el Ejemplo 7.1 de las diapositivas (diap. 15-26), un programa en C con `main`, `funcion1(dato1, dato2)` y una función anidada `funcion2(dato1, dato2)` (más un bloque `while` con variable `aux`) va apilando una `marca` al entrar en cada ámbito y eliminando mediante `Reset` las entradas desde la cima hasta esa marca al cerrarlo. Cuando `funcion2` termina, desaparecen su `ca` local y sus parámetros `dato1, dato2`, volviendo a quedar visibles los de `funcion1`.

```text
Estado en pila dentro del bloque while de funcion1 (diap. 21):
[ia, ib, ic, fa, fb, fc, funcion1, dato1, dato2 | marca | ca, cb, funcion2, dato1, dato2 | marca | aux] <- TSP
Al cerrar el while (Reset): se retira hasta la última marca y queda visible el bloque de funcion1.
```

## 3. Gramáticas con atributos

### 3.1 Definición formal y clasificación de atributos

Una **gramática con atributos** extiende una gramática libre de contexto $G = (T, N, P, S)$ asociando a cada símbolo terminal o no terminal un conjunto de atributos $C = \{c_1, c_2, \dots, c_n\}$ que toman valores en dominios definidos, junto con reglas semánticas asociadas a cada producción $A \to \alpha \in P$ que se ejecutan cuando se aplica la regla (diap. 27-28).

Dada una regla de evaluación $b = f(c_1, \dots, c_k)$ ligada a la producción $A \to \alpha$:

- **$b$ es un atributo sintetizado** si pertenece al no terminal $A$ de la parte izquierda y se calcula a partir de los atributos de los símbolos de $\alpha$ (flujo de abajo arriba en el árbol sintáctico).
- **$b$ es un atributo heredado** si pertenece a algún símbolo de la parte derecha $\alpha$ y su valor depende de los atributos del padre $A$ o de los hermanos situados a su izquierda en $\alpha$ (flujo de arriba abajo o de izquierda a derecha).

Los métodos para evaluar estas reglas sobre un programa se agrupan en tres enfoques (diap. 32): construir primero el árbol de análisis completo y recorrerlo como grafo acíclico de dependencias; fijar un orden de evaluación a partir de las propias reglas semánticas; o emplear evaluación **dirigida por sintaxis**, donde el propio analizador sintáctico impone el orden de cálculo en una sola pasada.

### 3.2 Gramáticas S-atribuidas y L-atribuidas

Una gramática es **S-atribuida** cuando todos sus atributos son sintetizados (diap. 29 y 33). Es el caso más cómodo para el análisis ascendente LR: la pila del analizador guarda junto a cada símbolo su vector de atributos, y cada regla semántica se ejecuta justo en el instante de la reducción, porque todos los símbolos de la parte derecha ya están en la cima de la pila con sus atributos calculados.

El Ejemplo 7.2 (diap. 30) muestra la calculadora S-atribuida para `3*5+4n`:

```text
L -> E         { print(E.val); }
E -> E1 + T    { E.val = E1.val + T.val; }
E -> T         { E.val = T.val; }
T -> T1 * F    { T.val = T1.val * F.val; }
T -> F         { T.val = F.val; }
F -> ( E )     { F.val = E.val; }
F -> digito    { F.val = digito.val; }
```

Cuando hacen falta atributos heredados (como pasar el tipo declarado `T.tipo` hacia abajo por la lista de identificadores `L` en `real id1, id2, id3`, Ejemplo 7.3, diap. 31, con $D \to T L$, $L \to L_1, \text{id} \mid \text{id}$), no siempre podemos esperar al final de la regla. Surge así la clase de las **gramáticas L-atribuidas** (diap. 34).

Dada una producción $A \to X_1 X_2 \dots X_n$, la gramática es **L-atribuida** si todo atributo heredado de cualquier símbolo $X_j$ ($1 \le j \le n$) depende únicamente de:

1. Los atributos (heredados o sintetizados) de los símbolos situados a su izquierda $X_1, X_2, \dots, X_{j-1}$.
2. Los atributos heredados del símbolo padre $A$.

Toda gramática S-atribuida es L-atribuida, y toda gramática L-atribuida puede evaluarse mediante análisis sintáctico ascendente (adaptando la pila con acceso al contexto izquierdo o mediante marcadores $\varepsilon$).

### 3.3 Esquemas de traducción y restricciones de posición

Un **esquema de traducción** es una gramática con atributos en la que las acciones semánticas van incrustadas directamente dentro de las producciones entre llaves `{ }` (diap. 35). El lugar donde aparece cada bloque `{ ... }` determina exactamente en qué momento se ejecuta durante el recorrido izquierda-derecha, por lo que debe respetar tres reglas estrictas:

1. Un atributo sintetizado del no terminal izquierdo $A$ solo puede calcularse cuando ya se hayan evaluado todos los atributos de los que depende (habitualmente al final de la producción).
2. Una acción semántica no puede consultar un atributo sintetizado de ningún símbolo situado a su derecha en la parte derecha de la producción.
3. Un atributo heredado de un símbolo $X_j$ de la parte derecha debe calcularse en una acción situada **antes** de $X_j$.

Si se viola la tercera condición, el analizador ejecuta la lectura antes de haber asignado el valor. En el Ejemplo 7.4 (diap. 36), la regla $S \to A B \; \{ B.\text{her} = A.\text{num} \}$ coloca la asignación tras $B$, pero `B -> b { print(B.her) }` se reduce antes que $S$: cuando imprime `B.her` ante la entrada `ab`, el atributo aún no ha recibido el valor `A.num = 1`. Basta mover la acción antes de $B$: $S \to A \; \{ B.\text{her} = A.\text{num} \} \; B$.

## 4. Comprobaciones semánticas y sistemas de tipos

### 4.1 Tipos de comprobaciones

Las comprobaciones de un compilador se dividen en **estáticas** (sintácticas y semánticas resueltas durante la compilación) y **dinámicas** (evaluadas en tiempo de ejecución cuando la información depende de los datos de entrada, como comprobar que un índice no sale de rango si la cota viene de un parámetro, diap. 37).

Las comprobaciones semánticas estáticas más habituales son (diap. 38):

- **De tipo:** verificar que los operandos de una expresión, asignación o llamada son compatibles con el operador o función.
- **De unicidad:** asegurar que un identificador se declara una sola vez en un mismo ámbito o que las etiquetas de un `switch` no se repiten.
- **De relación de nombres:** comprobar que los nombres de bloques o procedimientos coinciden cuando el lenguaje exige emparejar el cierre con el nombre de apertura (por ejemplo, `end NOMBRE` en Ada).

### 4.2 Expresiones de tipos y constructores

El sistema de tipos se modela mediante **expresiones de tipos** (diap. 39-42). Son expresiones de tipos los tipos básicos (`boolean`, `char`, `integer`, `real`), los nombres de tipos definidos por el usuario, las variables de tipo y el resultado de aplicar constructores de tipos sobre otras expresiones de tipo:

- **Matrices (`array(I, T)`):** conjunto de elementos de tipo $T$ indexados por el conjunto de índices $I$. Por ejemplo, `VAR A: array [1..10] of integer;` asigna a `A` la expresión $\text{array}(1..10, \text{integer})$.
- **Producto cartesiano ($T_1 \times T_2$):** tupla de dos o más expresiones de tipos.
- **Registros (`record`):** producto cartesiano con nombres de campo. Así, un `record` Pascal con `direccion : integer` y `lexema : array[1..15] of char` se representa como $\text{record}((\text{direccion} \times \text{integer}) \times (\text{lexema} \times \text{array}(1..15, \text{char})))$.
- **Apuntadores (`pointer(T)`):** puntero a un objeto de tipo $T$ (en Pascal `^FILA` equivale a $\text{pointer}(\text{FILA})$).
- **Funciones ($D \to R$):** aplicación del tipo dominio $D$ en el tipo rango $R$. Por ejemplo, `function f(a, b : char) : ^integer;` tiene tipo $\text{char} \times \text{char} \to \text{pointer}(\text{integer})$.

Para almacenar estas expresiones en memoria existen dos representaciones clásicas (diap. 43-44):

1. **Grafo Dirigido Acíclico (GDA):** los nodos interiores llevan el constructor ($\to$, $\times$, `pointer`, `array`) y las hojas los tipos básicos. Al compartir nodos repetidos (como dos hojas `char` en `char x char -> pointer(integer)`), ocupa menos que un árbol sintáctico de tipos.
2. **Mapa de bits (D. M. Ritchie para C):** codifica los tipos básicos en 4 bits (`boolean = 0000`, `char = 0001`, `integer = 0010`, `real = 0011`) y antepone pares de 2 bits por cada constructor aplicado de derecha a izquierda (`pointer = 01`, `array = 10`, `freturn = 11`). Así, `array(pointer(freturn(char)))` se compacta en `10 01 11 0001` (con relleno a ceros por la izquierda si la palabra es fija), ahorrando espacio y reduciendo la comparación de tipos a comparar dos enteros binarios.

### 4.3 Equivalencia de tipos: estructural frente a de nombre

Cuando un comprobador de tipos verifica si dos expresiones $s$ y $t$ son compatibles, el lenguaje sigue uno de estos dos criterios (diap. 45-47):

- **Equivalencia estructural:** dos expresiones de tipos son equivalentes si representan el mismo tipo básico o si resultan de aplicar el mismo constructor sobre subexpresiones estructuralmente equivalentes. Se decide mediante un recorrido recursivo sobre constructores (`equivest(s, t)`) o comparando sus GDAs. Si aparecen nombres de tipo (`type A = ...`), la equivalencia estructural sustituye cada nombre por su definición subyacente antes de comparar.
- **Equivalencia de nombre:** cuando las expresiones reciben un identificador de tipo explícito, dos expresiones son equivalentes **si y solo si tienen exactamente el mismo nombre**.

El ejemplo clásico de examen ilustra la diferencia al instante:

```pascal
type A = array[1..10] of integer;
type B = array[1..10] of integer;
var x : A;
var y : B;
```

Bajo **equivalencia estructural**, `x` e `y` son compatibles porque ambos se expanden a `array(1..10, integer)`. Bajo **equivalencia de nombre**, `x` e `y` son **incompatibles**, porque `A` y `B` son nombres de tipo distintos.

El algoritmo recursivo `equivest(s, t)` de la diapositiva 46 comprueba caso por caso:

```text
function equivest(s, t) : boolean;
begin
    if s y t son el mismo tipo_basico then return true;
    else if s = array(s1, s2) and t = array(t1, t2) then
        return equivest(s1, t1) and equivest(s2, t2);
    else if s = s1 x s2 and t = t1 x t2 then
        return equivest(s1, t1) and equivest(s2, t2);
    else if s = pointer(s1) and t = pointer(t1) then
        return equivest(s1, t1);
    else if s = s1 -> s2 and t = t1 -> t2 then
        return equivest(s1, t1) and equivest(s2, t2);
    else return false;
end;
```

### 4.4 Diseño de un comprobador de tipos, coerciones y sobrecarga

Un comprobador de tipos completo (Ejemplo 7.7, diap. 48-55) cubre cuatro bloques en la gramática:

1. **Asignación de tipos en declaraciones (`D` y `T`):** `D -> id : T` llama a `añadetipo(id.entrada, T.tipo)`, mientras `T` sintetiza `char`, `integer`, `pointer(T1.tipo)`, `array(1..num.val, T1.tipo)` o `T1.tipo -> T2.tipo`.
2. **Comprobación en expresiones (`E`):** `literal` recibe `char`, `num` recibe `integer`, `id` consulta `busca(id.entrada)`. Para `E1 mod E2` exige que ambos sean `integer`; para `E1[E2]` exige que `E2.tipo = integer` y `E1.tipo = array(s, t)`, devolviendo `t`; para `E1^` exige `E1.tipo = pointer(t)` y devuelve `t`. En cualquier fallo devuelve `error_tipo`.
3. **Comprobación en proposiciones (`S`):** `id := E` comprueba `busca(id.entrada) = E.tipo`, devolviendo `vacio` si coincide o `error_tipo` si falla. Las estructuras `if E then S1` y `while E do S1` exigen `E.tipo = boolean` y propagan `S1.tipo`. Una secuencia `S1 ; S2` devuelve `vacio` solo si ambas subsentencias valen `vacio`.
4. **Comprobación en llamadas a funciones:** `E -> E1(E2)` verifica `E2.tipo = s` y `E1.tipo = s -> t`, devolviendo `t`.

A este esquema básico se añaden dos mecanismos propios de lenguajes reales (diap. 56-58):

- **Conversión de tipos (coerción):** puede ser **implícita** (el traductor promueve automáticamente un `integer` a `real` cuando opera con un `real`, como en el Ejemplo 7.9, o al asignar un entero a una variable real, nunca al revés si no se admite pérdida de precisión) o **explícita** (*cast* escrito por el programador).
- **Sobrecarga de operadores y funciones:** un mismo símbolo tiene significados distintos según el contexto o el tipo de sus operandos (`+` y `-` como unarios o binarios, o enteros frente a reales; `(` y `)` usados tanto para llamadas a función como para indexación de matrices en Ada y Fortran). El analizador semántico resuelve la sobrecarga consultando los tipos de los operandos disponibles en la tabla de símbolos.

## 5. Acciones semánticas en YACC / Bison

En YACC/Bison las acciones en C van entre llaves en las reglas y se comunican con la pila de atributos mediante seudovariables (diap. 59-60):

- `$$` representa el valor del atributo asociado al símbolo no terminal de la parte izquierda de la regla.
- `$n` ($n \ge 1$) representa el atributo del $n$-ésimo símbolo (terminal o no terminal) de la parte derecha.

### 5.1 Acciones en mitad de una regla e inconvenientes

YACC permite escribir una acción en medio de la parte derecha: `A : B { accion1 } C D { accion2 } ;` (diap. 61). Para implementarlo en análisis ascendente LR sin romper el algoritmo de reducción, YACC transforma internamente la regla creando un nuevo no terminal anónimo que deriva en vacío:

```yacc
$$1 : /* vacio */ { accion1 } ;
A   : B $$1 C D   { accion2 } ;
```

Como `$$1` ocupa una posición real en la parte derecha (`$2` en la regla transformada), **desplaza la numeración de los símbolos siguientes**: en el Ejemplo 7.12, `x = $2; y = $3;` accede a `$$1` (`$2`) y a `C` (`$3`), no a `C` y `D`.

Incluir acciones intercaladas provoca además otros tres problemas prácticos que conviene vigilar en examen (diap. 61 y recopilatorios UGR):

1. La introducción de `$$1 -> epsilon` puede generar **nuevos conflictos desplazamiento/reducción o reducción/reducción** en el autómata LR, porque el analizador debe decidir reducir `$$1` a vacío antes de leer `C`.
2. La acción intermedia **no puede referirse a atributos sintetizados de símbolos situados a su derecha** (`C` o `D`), pues todavía no se han desplazado ni reducido en la pila.
3. Existe **dependencia temporal**: la acción se ejecuta antes de comprobar si la regla completa se termina reconociendo con éxito, de modo que si luego hay un error sintáctico en `C` o `D`, los efectos laterales de `accion1` (impresiones o inserciones en la TS) ya se habrán ejecutado.

### 5.2 Acceso al contexto izquierdo y tipos en la pila (`%union`)

Cuando una acción necesita leer un atributo calculado en símbolos situados a la izquierda del no terminal actual en la regla padre (contexto izquierdo), YACC permite usar índices **cero o negativos** (`$0`, `$-1`, `$-2`, ..., diap. 63-64). En el Ejemplo 7.13:

```yacc
S : Z W Y { printf("Numero de simbolos: %d\n", $3); }
  | Z R Y { printf("Numero de simbolos: %d\n", $3); }
  ;
Y : E     { $$ = $0 + $-1; }
  ;
```

Cuando se reduce `Y : E`, justo debajo de `E` en la pila está `W` o `R` (que es `$0`, primer símbolo a la izquierda de `Y` en la regla de `S`), y un nivel más abajo está `Z` (que es `$-1`, segundo símbolo a la izquierda). Este truco exige conocer con seguridad todas las reglas donde aparece `Y` para garantizar qué hay en la pila en esas posiciones.

Por defecto, todos los valores semánticos de la pila tienen tipo `int` (`typedef int YYSTYPE;`, diap. 65-66). Cuando se necesitan varios tipos (por ejemplo un valor numérico, un tipo enum y un puntero al lexema como en los Ejemplos 7.14 y 7.15), hay dos opciones:

- Redefinir `#define YYSTYPE struct { ... }` cuando todos los símbolos comparten la misma estructura (como hace el Ejemplo 7.15 con `{ int token; dtype tipo; char *lexema; }`).
- Declarar una unión `%union { int val; double rval; char *lex; }` en la cabecera YACC y asociar cada campo a los símbolos mediante `%type <campo> no_terminales` y `%token <campo> terminales` (o `%left <campo>` / `%right <campo>`).

El Ejemplo 7.15 de las diapositivas (diap. 73-74) cierra el tema integrando Lex y Yacc con una tabla de símbolos sin bloques `TS[900]` y dos rutinas clave: `introTS(identificador)`, que comprueba si el nombre ya está insertado (dando error de identificador duplicado si existe) y si no lo añade con tipo `no_asignado`, y `buscaTS(identificador)`, que devuelve su `dtype` o imprime identificador no declarado retornando `desconocido`.

## 6. Cuestiones de examen resueltas

### Cuestión 1: Campos habituales de la Tabla de Símbolos

*Pregunta frecuente de ordinaria (2023/24 y recopilatorio UGR).* La TS suele incluir: campo para el nombre del símbolo (formato fijo si la longitud está muy acotada, o formato variable con puntero de inicio y longitud hacia un área auxiliar de cadenas); campo dirección (consecutiva en lenguajes sin bloques, o par `num. bloque` + `dirección en el bloque` en lenguajes con bloques); campo tipo (rellenado en la declaración para reservar memoria y validar operaciones); campo número de dimensiones o parámetros; lista cruzada de referencias (líneas de aparición); y puntero de orden para mantener la secuencia de inserción.

### Cuestión 2: Diferencia entre gramática S-atribuida y L-atribuida

*Pregunta del recopilatorio P2.* En una gramática **S-atribuida**, todos los atributos son sintetizados; se evalúan al reducir en análisis ascendente leyendo únicamente atributos de los hijos en la parte derecha. En una gramática **L-atribuida**, se admiten atributos heredados con la condición de que el atributo heredado de cada símbolo $X_j$ en $A \to X_1 \dots X_n$ dependa solo de los atributos de $X_1 \dots X_{j-1}$ (su izquierda) y de los heredados de $A$. Si un no terminal de la parte izquierda tiene un atributo heredado, no se puede evaluar directamente en la reducción de esa regla en ascendente porque viene de su padre en el árbol; solo se evalúan en ascendente los atributos heredados de símbolos de la parte derecha cuando cumplen la restricción L-atribuida.

### Cuestión 3: Equivalencia estructural frente a equivalencia de nombre

*Pregunta del recopilatorio P2.* La equivalencia estructural considera dos tipos iguales si coinciden en el tipo básico o aplican los mismos constructores sobre subtipos equivalentes (expandiendo nombres de tipo si los hay; se comprueba con el algoritmo `equivest` o comparando GDAs). La equivalencia de nombre considera equivalentes dos expresiones nombradas si y solo si tienen exactamente el mismo nombre de tipo. Con `type A = array[1..10] of integer; type B = array[1..10] of integer; var x: A; var y: B;`, `x` e `y` son compatibles bajo equivalencia estructural pero incompatibles bajo equivalencia de nombre.
