# Análisis semántico

El analizador sintáctico comprueba que los componentes léxicos aparecen en un orden permitido. El analizador semántico comprueba que la construcción tiene significado. La sentencia `x = y + 1;` es sintácticamente correcta aunque `y` no se haya declarado; ese error lo detecta el análisis semántico.

## Función del analizador semántico

El analizador semántico realiza tres tareas:

- Revisa el programa fuente para encontrar errores semánticos.
- Reúne la información de tipos que necesitan las fases posteriores.
- Verifica que cada operador recibe operandos permitidos.

## Tabla de símbolos

La **tabla de símbolos** es la estructura en la que el traductor registra la información sobre los nombres del programa y su ámbito. Se consulta cada vez que aparece un nombre en el texto fuente, por lo que la inserción y la búsqueda deben ser eficientes. Es una estructura volátil y dinámica: existe mientras dura la traducción y cambia a medida que se analiza el programa.

Contiene dos tipos de información: el propio símbolo y los atributos necesarios para definirlo en el análisis semántico y en la generación de código. Los atributos concretos dependen de tres factores: la gestión de memoria, si el lenguaje tiene estructura de bloques y si el símbolo es parámetro de un subprograma.

### Campos

| Campo | Contenido | Utilidad |
|:------------|:---------------------------|:---------------------------|
| Símbolo | Nombre, en formato fijo o variable | Identificar la entrada |
| Dirección | Posición, o par bloque y posición | Generación de código |
| Tipo | Tipo del dato | Reserva de memoria y comprobación de tipos |
| Nº de dimensiones o parámetros | Tamaño de un array o número de argumentos y sus tipos | Tamaño de memoria y comprobación de llamadas |
| Lista cruzada de referencias | Líneas en las que aparece el símbolo | Localizar sus usos |
| Puntero de orden | Enlace a otra entrada | Recorrer la tabla en un orden determinado |

El campo del símbolo admite dos formatos. En el **formato fijo** se reserva un área del mismo tamaño para todos los nombres; es adecuado cuando la longitud máxima es pequeña. En el **formato variable** los nombres se guardan de forma consecutiva en un área auxiliar y la tabla contiene un puntero al inicio y la longitud. Por ejemplo, si el área auxiliar contiene `MATITRE`, el par (1, 4) representa `MATI` y el par (5, 3) representa `TRE`.

En los lenguajes sin estructura de bloques las direcciones son consecutivas según el orden de declaración. Con estructura de bloques se utiliza una subtabla por bloque y cada dirección se expresa con dos datos: número de bloque y posición dentro del bloque.

### Operaciones

Las operaciones son crear, insertar, consultar, modificar y crear subtablas. Su uso depende de cómo se declaren las variables:

- **Declaración explícita.** Una declaración solo inserta. Una referencia solo consulta, y si el nombre no existe se produce un error.
- **Declaración implícita.** Se consulta el nombre y, si no está, se inserta.
- **Estructura de bloques.** Se crean subtablas organizadas como una pila.

En el último caso se añaden dos operaciones: `Set` marca el comienzo de un bloque y `Reset` indica su final. Al ejecutar `Reset` se eliminan las entradas hasta la última marca.

> **Ejemplo.** En el fragmento siguiente, la búsqueda de `x` en la línea 4 recorre la pila desde el tope y encuentra primero la declaración interior, de tipo `char`. Al cerrar el bloque se elimina esa entrada y la `x` de la línea 6 vuelve a ser la entera.

```c
int main() {         /* Set */
  int x;
  {                  /* Set */
    char x; x = 'a';
  }                  /* Reset: se elimina la x de tipo char */
  x = 3;
}                    /* Reset */
```

## Gramáticas con atributos

Una **gramática con atributos** es una gramática libre de contexto en la que se asocian atributos a los símbolos y reglas de evaluación a las producciones. Una regla se ejecuta cuando se aplica su producción durante el análisis.

Sea la producción $A \to \alpha$ y una regla $b = f(c_1, \ldots, c_k)$:

- Si $b$ pertenece a $A$, el atributo es **sintetizado**. Se calcula a partir de los atributos de los símbolos de la parte derecha y se evalúa al reducir.
- Si $b$ pertenece a un símbolo de $\alpha$, el atributo es **heredado**. Se calcula a partir del padre o de los hermanos.

### Métodos de evaluación

- **Mediante árbol de análisis.** Para cada entrada se construye el árbol y un grafo de dependencias. El grafo debe ser acíclico.
- **Basado en las reglas semánticas.** El orden se fija al construir el compilador, según las dependencias entre atributos.
- **Dirigido por la sintaxis.** El orden lo impone la estrategia de análisis sintáctico.

### Gramáticas S-atribuidas y L-atribuidas

Una gramática es **S-atribuida** cuando todos sus atributos son sintetizados. Se evalúa de forma natural en el análisis ascendente: la pila guarda los atributos junto a cada símbolo y el valor del padre se calcula en la reducción.

Una gramática es **L-atribuida** si, en cada producción $A \to X_1 X_2 \cdots X_n$, los atributos heredados de $X_j$ dependen únicamente de los atributos de $X_1, \ldots, X_{j-1}$ y de los atributos heredados de $A$. La información circula de izquierda a derecha, en el mismo orden en que se lee la entrada.

Toda gramática S-atribuida es L-atribuida, porque no tiene atributos heredados que puedan incumplir la condición. El recíproco no es cierto. En la asignatura se admite que toda gramática L-atribuida puede evaluarse mediante análisis ascendente.

### Esquemas de traducción

Un **esquema de traducción** es una gramática con atributos en la que las acciones se escriben entre llaves dentro de las producciones. La posición de la acción determina cuándo se ejecuta. Deben cumplirse tres reglas:

1. El atributo sintetizado de la parte izquierda se calcula cuando ya se conocen los atributos de los que depende; normalmente, al final de la producción.
2. Una acción no puede utilizar un atributo sintetizado de un símbolo situado a su derecha.
3. El atributo heredado de un símbolo de la parte derecha se calcula en una acción situada antes de ese símbolo.

> **Ejemplo.** El esquema siguiente es incorrecto. La acción `print(B.her)` se ejecuta al reconocer `B`, antes de que la acción final de `S` asigne el valor.

```text
S -> A B { B.her = A.num }      incorrecto
S -> A { B.her = A.num } B      correcto
A -> a   { A.num = 1 }
B -> b   { print(B.her) }
```

## Comprobaciones semánticas

Las comprobaciones **estáticas** se realizan durante la traducción. Las **dinámicas** se realizan durante la ejecución, como la división por cero o el acceso a un índice que depende de la entrada. Las estáticas de tipo semántico son:

- **De tipos.** Los operandos deben ser compatibles con el operador.
- **De unicidad.** Un símbolo se declara una sola vez en su ámbito.
- **De relación de nombres.** Un mismo nombre debe aparecer en dos lugares, como el nombre de un bloque al principio y al final en Ada.

### Expresiones y constructores de tipos

Una expresión de tipo es un tipo básico (`boolean`, `char`, `integer`, `real`), un nombre de tipo o el resultado de aplicar un constructor:

| Constructor | Expresión | Ejemplo |
|:----------|:------------------------|:----------------------------|
| Array | `array(I, T)` | `array(1..10, integer)` |
| Producto | $T_1 \times T_2$ | $char \times char$ |
| Registro | `record(...)` | `record((direccion` $\times$ `integer) ...)` |
| Puntero | `pointer(T)` | `pointer(FILA)` |
| Función | $D \to R$ | $char \times char \to pointer(integer)$ |

Se representan con un grafo dirigido acíclico, que permite compartir subexpresiones, o con un mapa de bits, que ahorra espacio. En el mapa de bits, dos secuencias distintas representan tipos distintos.

### Equivalencia de tipos

Dos expresiones de tipo son **estructuralmente equivalentes** si son el mismo tipo básico o si se han formado aplicando el mismo constructor a expresiones estructuralmente equivalentes. Son **equivalentes de nombre** si y solo si son idénticas, es decir, si utilizan el mismo nombre de tipo.

```pascal
type t1 = array [1..10] of integer;
     t2 = array [1..10] of integer;
var  a : t1;  b : t2;  c : t1;
```

Con equivalencia de nombre, `a` y `c` son compatibles y `a` y `b` no lo son. Con equivalencia estructural, las tres variables tienen el mismo tipo, porque al sustituir los nombres por sus definiciones se obtiene la misma expresión.

El algoritmo de equivalencia estructural compara de forma recursiva:

```text
funcion equiv(s, t): logico
  si s y t son el mismo tipo basico          devolver verdadero
  si s = array(s1, s2) y t = array(t1, t2)   devolver equiv(s1,t1) y equiv(s2,t2)
  si s = s1 x s2 y t = t1 x t2               devolver equiv(s1,t1) y equiv(s2,t2)
  si s = pointer(s1) y t = pointer(t1)       devolver equiv(s1,t1)
  si s = s1 -> s2 y t = t1 -> t2             devolver equiv(s1,t1) y equiv(s2,t2)
  en otro caso                               devolver falso
```

### Comprobador de tipos

Un comprobador de tipos asigna tipos a los identificadores y los comprueba en expresiones, sentencias y funciones. Las reglas siguientes resumen su funcionamiento:

```text
D -> id : T          { insertar(id.nombre, T.tipo) }
E -> num             { E.tipo = integer }
E -> id              { E.tipo = consultar(id.nombre) }
E -> E1 mod E2       { E.tipo = si E1.tipo == integer y E2.tipo == integer
                                entonces integer si no error_tipo }
E -> E1 [ E2 ]       { E.tipo = si E2.tipo == integer y E1.tipo == array(s,t)
                                entonces t si no error_tipo }
S -> id := E         { S.tipo = si consultar(id.nombre) == E.tipo
                                entonces vacio si no error_tipo }
S -> while E do S1   { S.tipo = si E.tipo == boolean
                                entonces S1.tipo si no error_tipo }
E -> E1 ( E2 )       { E.tipo = si E1.tipo == s -> t y E2.tipo == s
                                entonces t si no error_tipo }
```

Con las declaraciones `a : integer; b : char;`, la sentencia `a := b mod 18` produce un error: `b` es de tipo `char` y `mod` exige dos enteros. La expresión recibe `error_tipo` y la asignación lo propaga.

### Conversión y sobrecarga

La conversión de tipos o **coerción** es implícita cuando la realiza el traductor, como al sumar un entero y un real, y explícita cuando la escribe el programador. Un símbolo está **sobrecargado** cuando su significado depende del contexto. El signo `-` puede ser unario o binario. En Ada y Fortran, los paréntesis sirven tanto para indexar una matriz como para llamar a una función, y la ambigüedad se resuelve a partir de los tipos.

## Acciones semánticas en YACC

Cada regla puede llevar una acción en C, que se ejecuta al reducir. La pseudovariable `$$` representa el atributo del símbolo de la izquierda y `$n`, el del símbolo número *n* de la derecha.

```c
expr : expr '+' term   { $$ = $1 + $3; }
     | '(' expr ')'    { $$ = $2; }
     ;
```

### Acciones en mitad de regla

YACC transforma una acción intermedia en un no terminal nuevo que deriva la cadena vacía. La regla `A : B { $$ = 1; } C D { x = $2; y = $3; } ;` equivale a:

```c
M : /* vacio */        { $$ = 1; } ;
A : B M C D            { x = $2; y = $3; } ;
```

Tiene dos consecuencias. La acción **ocupa una posición**, de modo que `$2` es su valor y `C` pasa a ser `$3`. Además, el no terminal vacío puede introducir **conflictos** en una gramática que no los tenía, porque el analizador debe decidir la reducción antes de haber leído lo que sigue.

> **Ejemplo.** En `A : { f(); } b c | b d ;` el analizador debe ejecutar `f()` antes de leer `b`, cuando todavía no sabe si la entrada es `bc` o `bd`. Con las dos alternativas `b c` y `b d` sin acción inicial no existe conflicto.

### Contexto izquierdo

Una acción puede consultar valores que están en la pila por debajo de su propia regla. `$0` es el símbolo situado inmediatamente a la izquierda del no terminal que se reduce, y `$-1` es el anterior. Así se implementan los atributos heredados.

> **Error habitual.** Utilizar `$0` cuando el no terminal aparece en varios contextos. Solo es seguro si en todas las producciones hay un símbolo con el mismo significado en esa posición de la pila.

### Tipos de los atributos

Por defecto, los elementos de la pila son enteros (`YYSTYPE` es `int`). Para utilizar otros tipos se redefine `YYSTYPE` o se declara una unión:

```c
%union { int ent; float real; char *cad; }
%token <cad> ID
%type  <real> expr
%left  <ent> '+' '-'
```

## Preguntas de examen resueltas

> **Pregunta 1. Comenta los campos que suele tener la tabla de símbolos.**

La tabla de símbolos guarda la información de cada nombre del programa y se utiliza en el análisis semántico y en la generación de código. Sus campos habituales son los siguientes. El *símbolo* identifica la entrada; se almacena en formato fijo, con un área de tamaño constante, o variable, con un puntero y una longitud que remiten a un área auxiliar. La *dirección* indica la posición de memoria y se usa al generar código; en lenguajes con bloques se compone del número de bloque y la posición dentro de él. El *tipo* permite calcular la memoria necesaria y comprobar las expresiones. El *número de dimensiones o de parámetros* delimita el tamaño de un array o los argumentos de un subprograma. La *lista cruzada de referencias* recoge dónde aparece el símbolo y el *puntero de orden* permite recorrer la tabla en un orden determinado. Los campos concretos dependen de la gestión de memoria, de la estructura de bloques y de si el símbolo es un parámetro.

> **Pregunta 2. ¿Cómo se organiza la tabla de símbolos en un lenguaje con estructura de bloques?**

Se organiza como una pila de subtablas, una por bloque abierto. Al comenzar un bloque, la operación `Set` coloca una marca. Las declaraciones se insertan por encima de ella. Al terminar, `Reset` elimina las entradas hasta la marca. La búsqueda de un nombre empieza en el tope, por lo que se obtiene siempre la declaración del bloque más interno y las variables de un bloque cerrado dejan de ser visibles. Para comprobar una declaración duplicada basta con buscar hasta la última marca.

> **Pregunta 3. Diferencia entre atributos sintetizados y heredados.**

Un atributo sintetizado pertenece al símbolo de la izquierda de la producción y se calcula a partir de los de la derecha: la información sube por el árbol y se evalúa en las reducciones del análisis ascendente. Un atributo heredado pertenece a un símbolo de la parte derecha y se calcula a partir del padre o de los hermanos: la información baja o se desplaza por el árbol, y se evalúa de forma natural en las derivaciones del análisis descendente. El valor de una expresión es un atributo sintetizado. El tipo que se transmite a una lista de identificadores en `int a, b, c;` es heredado.

> **Pregunta 4. Diferencia entre gramáticas S-atribuidas y L-atribuidas.**

En una gramática S-atribuida todos los atributos son sintetizados, y las acciones pueden situarse al final de las producciones. En una L-atribuida también se admiten atributos heredados, siempre que los de cada símbolo $X_j$ dependan solo de los símbolos situados a su izquierda y del padre. Toda gramática S-atribuida es L-atribuida, y no a la inversa. Las primeras se evalúan directamente al reducir; las segundas necesitan acciones intermedias o acceso al contexto izquierdo de la pila.

> **Pregunta 5. ¿Qué diferencia hay entre equivalencia estructural y de nombre?**

La equivalencia estructural compara la forma del tipo: dos tipos son equivalentes si resultan del mismo constructor aplicado a tipos equivalentes. La de nombre exige que las expresiones sean idénticas, es decir, el mismo nombre de tipo. Si `t1` y `t2` se definen ambos como `array [1..10] of integer`, son equivalentes estructuralmente y no lo son de nombre. La equivalencia de nombre es más sencilla de comprobar y más estricta. La estructural exige recorrer ambas expresiones.

> **Pregunta 6. ¿Qué inconvenientes puede tener incluir acciones semánticas en mitad de una regla?**

La acción se convierte en un no terminal que deriva la cadena vacía. El analizador debe reducirlo antes de leer los símbolos siguientes, y eso puede crear conflictos de desplazamiento y reducción o entre reducciones en una gramática que era correcta. Además, la acción ocupa una posición en la regla y desplaza la numeración de las pseudovariables posteriores: en `A : B {acción} C`, el atributo de `C` es `$3`. Una alternativa es reescribir la regla o situar la acción al final.

> **Pregunta 7. ¿Qué comprobaciones semánticas se realizan en tiempo de compilación?**

Las de tipos, que verifican que los operandos son compatibles con el operador, que la expresión asignada tiene el tipo de la variable, que las condiciones son lógicas y que los argumentos coinciden en número y tipo con los parámetros. Las de unicidad, que impiden declarar dos veces un símbolo en el mismo ámbito. Las de relación de nombres, que exigen que un nombre se repita donde el lenguaje lo requiere. También se comprueba que todo identificador utilizado esté declarado. Quedan para la ejecución las que dependen de valores concretos, como la división por cero.

> **Pregunta 8. ¿Qué es un esquema de traducción y qué restricciones tiene?**

Es una gramática con atributos con las acciones semánticas insertadas entre llaves en las producciones. La posición de cada acción fija el momento en que se ejecuta. Un atributo sintetizado se calcula después de aquellos de los que depende, una acción no puede utilizar atributos de símbolos situados a su derecha y un atributo heredado debe calcularse antes del símbolo al que pertenece.

> **Pregunta 9. ¿Qué son `$$`, `$n`, `$0` y `$-1` en YACC?**

Son pseudovariables que dan acceso a los atributos almacenados en la pila. `$$` es el atributo del no terminal de la izquierda y `$n`, con *n* mayor que cero, el del símbolo *n* de la parte derecha. Con *n* cero o negativo se accede al contexto izquierdo: `$0` es el símbolo que precede al no terminal que se está reduciendo y `$-1`, el anterior a ese. Permiten implementar atributos heredados en un análisis ascendente.

> **Pregunta 10. ¿Qué es la sobrecarga y en qué se diferencia de la coerción?**

La sobrecarga consiste en que un mismo símbolo u operador tiene varios significados y el traductor elige uno a partir del contexto y de los tipos. La coerción modifica el tipo de un operando para que la operación sea válida. En `2 + 3.5`, el traductor convierte el entero 2 en real (coerción) y selecciona la suma de reales entre las versiones disponibles del operador (sobrecarga).
