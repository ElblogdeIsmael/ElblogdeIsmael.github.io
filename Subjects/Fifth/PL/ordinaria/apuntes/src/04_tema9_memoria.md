# Organización de la memoria

El código intermedio descompone las expresiones e introduce temporales, y la tabla de símbolos recoge todos los nombres. Para generar código objeto falta decidir dónde se almacena cada dato y cómo se accede a él durante la ejecución.

## Cuestiones de diseño

El mapa de memoria depende de las respuestas a estas preguntas sobre el lenguaje:

- ¿Se permite la recursividad?
- ¿Qué ocurre con los valores locales al salir de un procedimiento?
- ¿Puede un procedimiento utilizar valores no locales?
- ¿Cómo se pasan los parámetros?
- ¿Se pueden pasar procedimientos como parámetros o devolverlos como resultado?
- ¿Puede el programa solicitar memoria de forma dinámica?

## Activaciones

La **activación** de un procedimiento es la ejecución de sus instrucciones. La **desactivación** es el salto a la instrucción siguiente a la que lo activó. El **árbol de activación** representa las llamadas: la raíz es el programa principal y los hijos de un nodo son los procedimientos que este ha activado. La **pila de activación** contiene en cada momento los procedimientos activos, es decir, el camino desde la raíz hasta el nodo en ejecución.

## Mapa de memoria

| Zona | Contenido | Cuándo se conoce su tamaño |
|:----------------|:--------------------------|:--------------------|
| Código | Instrucciones de los procedimientos | Compilación |
| Global o estática | Variables globales y estáticas | Compilación |
| Pila (*stack*) | Registros de activación | Ejecución |
| Montículo (*heap*) | Datos solicitados por el programa | Ejecución |

En Fortran 77 todos los datos son estáticos. En Pascal lo son las variables globales y en C, las estáticas y externas.

## Registro de activación

El **registro de activación** es un bloque contiguo de memoria con la información necesaria para una ejecución de un procedimiento.

| Campo | Función |
|:---------------------|:-------------------------------------------|
| Valor devuelto | Resultado que recibe el procedimiento llamador |
| Parámetros actuales | Argumentos que proporciona el llamador |
| Enlace de control (opcional) | Apunta al registro de activación del llamador |
| Enlace de acceso (opcional) | Permite acceder a datos no locales de otros registros |
| Estado de la máquina | Contador de programa y registros antes de la llamada |
| Datos locales | Variables declaradas en el procedimiento |
| Temporales | Resultados intermedios de las expresiones |

El tamaño de los campos suele conocerse durante la compilación, salvo en los arrays cuya dimensión depende de los parámetros. Los registros se asignan en el área estática (Fortran 77), en la pila (C y Pascal) o en el montículo (Lisp).

## Organización estática

La posición de todos los datos se fija durante la compilación y no cambia en la ejecución. Cada procedimiento tiene un único registro de activación.

**Características**

- Los nombres se asocian a posiciones de memoria al compilar.
- No se necesita un paquete de apoyo durante la ejecución.
- Los datos permanecen fijos mientras se ejecuta el programa, por lo que el gasto de administración es reducido.

**Limitaciones**

- El tamaño y la posición de los objetos deben conocerse al compilar.
- No se permiten llamadas recursivas. Dos activaciones del mismo procedimiento compartirían el registro y la segunda sobrescribiría los datos de la primera.
- No se pueden crear datos dinámicamente, porque no hay mecanismos de asignación y liberación.

## Organización basada en pila

Cada llamada apila un registro de activación y cada retorno lo desapila. Así, dos activaciones del mismo procedimiento tienen registros distintos y la recursividad es posible.

### Sin procedimientos anidados

En lenguajes como C todos los procedimientos son globales. Se necesitan un apuntador al registro actual, para acceder a las variables locales mediante desplazamientos, y el **enlace de control**, que permite recuperar el registro del llamador.

> **Ejemplo.** Con `int mcd(int u, int v) { if (v == 0) return u; else return mcd(v, u % v); }`, la llamada `mcd(15,10)` produce tres activaciones. En el momento de mayor profundidad la pila contiene:

| Registro | Contenido |
|:----------------|:------------------------------------------|
| `main` | |
| `mcd(15,10)` | `u=15`, `v=10`, enlace de control a `main`, dirección de retorno |
| `mcd(10,5)` | `u=10`, `v=5`, enlace de control a `mcd(15,10)`, dirección de retorno |
| `mcd(5,0)` | `u=5`, `v=0`, enlace de control a `mcd(10,5)`, dirección de retorno |

La última activación devuelve 5 y los registros se retiran en orden inverso.

La **secuencia de llamada** crea el registro y rellena sus campos. La **secuencia de retorno** restablece el estado de la máquina. Un reparto habitual es el siguiente:

- El *llamador* evalúa los parámetros reales y guarda la dirección de retorno y el valor anterior del tope de la pila.
- El *llamado* guarda los registros y el estado de la máquina, inicializa sus datos locales y se ejecuta. Al terminar, coloca el valor devuelto, restablece el tope de la pila y salta a la dirección de retorno.

### Con procedimientos anidados

En Pascal un procedimiento puede declararse dentro de otro y utilizar variables que no son ni locales ni globales. El enlace de control no basta para localizarlas, porque señala a quien hizo la llamada y no a quien contiene la declaración.

El **enlace de acceso** apunta al registro de activación del procedimiento que abarca textualmente al actual. Para acceder a una variable declarada *k* niveles más arriba se siguen *k* enlaces de acceso.

```pascal
program ejemplo;
  procedure p;
    var n: integer;
    procedure q;
      begin writeln(n) end;
    procedure r(n: integer);
      begin q end;
    begin n := 1; r(2) end;
begin p end.
```

En `q` se utiliza `n`. La llamada procede de `r`, cuyo parámetro `n` vale 2, pero `q` está declarado dentro de `p`. El enlace de control de `q` apunta a `r` y su enlace de acceso, a `p`. Con ámbito estático se escribe 1. Con ámbito dinámico se seguiría la cadena de llamadas y se escribiría 2.

| | Enlace de control | Enlace de acceso |
|:----------|:-------------------------|:---------------------------|
| Apunta a | Registro del llamador | Registro del procedimiento que lo contiene |
| Relación | Dinámica (llamadas) | Estática (texto del programa) |
| Se usa para | Volver al llamador | Acceder a nombres no locales |
| Cuándo se incluye | Es opcional; si falta, el llamador debe localizarse de otro modo | Lenguajes con procedimientos anidados |

El **display** es una alternativa más rápida. Es un array `d` de apuntadores a registros de activación: una variable declarada a profundidad *i* se encuentra en el registro apuntado por `d[i]`, y se llega a ella con un solo acceso. A cambio, el display debe actualizarse en las llamadas y los retornos, y duplica información de la cadena de enlaces.

### Procedimientos como parámetros

Si un procedimiento se recibe como parámetro, al compilar la llamada no se sabe cuál se ejecutará y no es posible calcular su enlace de acceso. La solución es pasar un par `<ip, ep>`, denominado **clausura**: `ip` apunta al código del procedimiento y `ep`, a su ambiente. C evita el problema porque no tiene procedimientos locales, y Modula-2, porque solo admite como parámetros los globales.

## Organización dinámica

La pila no es suficiente cuando un dato debe sobrevivir al procedimiento que lo crea.

```c
int *f(void) { int x; return &x; }
```

Al terminar `f` se elimina su registro y el puntero devuelto señala una posición no válida. Es una **referencia colgante**. En una organización completamente dinámica, los registros de activación permanecen mientras exista alguna referencia a ellos. Se requiere un administrador de memoria que asigne y libere bloques en cualquier orden.

El montículo ofrece dos operaciones. La **asignación** recibe un tamaño y devuelve un puntero, o nulo si no hay espacio. La **liberación** recibe un puntero y marca su bloque como libre.

### Gestión del montículo

| Método | Funcionamiento | Inconveniente |
|:-------------|:-------------------------------|:-------------------------|
| Bloques fijos | Lista de bloques libres del mismo tamaño | Se desperdicia memoria si el dato no ocupa un bloque exacto |
| Bloques variables | Se divide un bloque libre en dos: lo pedido y el resto | Fragmentación |
| Primero apto | Se toma el primer bloque libre suficiente | Fragmentación si es mucho mayor; se mejora ordenando por tamaño |
| Bordes marcados | Marcas al inicio y al final; al liberar se unen los bloques libres contiguos | Espacio de las marcas |

### Recuperación de memoria

- **Contador de referencias.** Cada bloque cuenta los punteros que lo señalan. Se libera cuando llega a cero.
- **Recolector de basura.** Cuando se agota el montículo se marcan los bloques en uso y se recuperan los que no tienen marca.
- **Compactación.** Los bloques ocupados se desplazan hacia un extremo para reunir el espacio libre.

## Paso de parámetros

| Mecanismo | Qué recibe el procedimiento | Efecto en el argumento |
|:------------|:-------------------------------|:-------------------------|
| Valor | Una copia del valor | Ninguno |
| Referencia | La dirección del argumento | Inmediato |
| Resultado | Un parámetro sin valor inicial | Se copia al terminar |
| Valor-resultado | Una copia, que se devuelve | Se copia al terminar |
| Nombre | La expresión, que se evalúa en cada uso | Depende de cada evaluación |

> **Ejemplo.** Con `i` global igual a 1 y `procedure p(x) begin x := x + 1; i := i + 10 end`, la llamada `p(i)` deja `i` con los valores siguientes. Por valor: 11, porque `x` es una copia. Por referencia: 12, porque `x` e `i` son la misma posición y se suman 1 y 10. Por valor-resultado: 2, porque la copia final de `x` sobrescribe el 11.

## Preguntas de examen resueltas

> **Pregunta 1. Comenta las características y las limitaciones de la gestión estática de la memoria.**

En la gestión estática la posición de cada dato se decide durante la compilación y se mantiene fija durante la ejecución. La memoria se divide en un área de código y otra de datos, que contiene los datos globales y un único registro de activación por procedimiento. No necesita apoyo durante la ejecución y su gasto de administración es muy reducido. Es la organización de Fortran 77. Sus limitaciones son tres. El tamaño de los objetos debe conocerse al compilar. No se admite recursividad, porque todas las activaciones de un procedimiento compartirían el mismo registro. No es posible crear datos dinámicamente, al no existir mecanismos de asignación y liberación.

> **Pregunta 2. Comenta qué es el registro de activación.**

Es un bloque contiguo de memoria con la información que necesita una ejecución de un procedimiento. Contiene el valor devuelto, los parámetros actuales, el enlace de control, el enlace de acceso, el estado de la máquina guardado, los datos locales y los temporales. El enlace de control apunta al registro del llamador y el de acceso, al del procedimiento que contiene la declaración; ambos son opcionales. En una gestión en pila se crea al llamar y se elimina al retornar, de modo que cada llamada recursiva dispone de sus propios datos. Su tamaño suele conocerse al compilar. Según el lenguaje se sitúa en el área estática, en la pila o en el montículo.

> **Pregunta 3. Similitudes y diferencias entre el enlace de control y el enlace de acceso.**

Ambos son campos opcionales del registro de activación y ambos apuntan a otro registro. El de control señala al procedimiento que hizo la llamada y se utiliza para volver a él: refleja una relación dinámica. El de acceso señala al procedimiento que contiene la declaración del actual y se utiliza para acceder a variables no locales: refleja una relación estática. Coinciden cuando un procedimiento es llamado por el que lo contiene. El de acceso solo se necesita en lenguajes con procedimientos anidados.

> **Pregunta 4. ¿Qué es el display y qué ventaja tiene frente a los enlaces de acceso?**

Es un array de apuntadores a registros de activación en el que la posición *i* señala el registro activo de profundidad de anidamiento *i*. Una variable no local se localiza con un acceso a `d[i]`, mientras que con enlaces de acceso hay que recorrer tantos como niveles de diferencia existan. Su inconveniente es que debe actualizarse en cada llamada y retorno.

> **Pregunta 5. ¿Qué cuestiones hay que determinar para diseñar el mapa de memoria?**

Si se permite la recursividad, qué ocurre con los valores locales al terminar un procedimiento, si se usan valores no locales, cómo se pasan los parámetros, si los procedimientos pueden ser parámetros o resultados y si el programa puede pedir memoria dinámica. Las respuestas determinan la organización. Sin recursividad ni datos dinámicos basta la estática. La recursividad exige una pila. Los valores no locales con anidamiento exigen enlaces de acceso o display. Los datos que sobreviven a su procedimiento exigen un montículo.

> **Pregunta 6. Explica las estrategias de gestión del montículo.**

Con *bloques fijos* se mantiene una lista de bloques iguales; es simple y desperdicia memoria. Con *bloques variables* se divide un bloque libre según el tamaño pedido, lo que provoca fragmentación. El método del *primero apto* recorre la lista de libres hasta encontrar uno suficiente. Los *bordes marcados* permiten unir los bloques libres contiguos al liberar. La memoria se recupera mediante contador de referencias, recolección de basura o compactación.

> **Pregunta 7. ¿Qué es una referencia colgante?**

Es un puntero a una posición de memoria que ya se ha liberado. En una gestión en pila aparece cuando un procedimiento devuelve la dirección de una variable local: al retornar se elimina el registro y esa posición puede ser ocupada por otra llamada. Se evita reservando el dato en el montículo, que conserva su contenido hasta que se libera.

> **Pregunta 8. ¿Por qué la recursividad exige una pila?**

Cada llamada recursiva necesita sus propios parámetros, variables locales y dirección de retorno, y el número de llamadas no se conoce al compilar. La pila crea un registro por activación y lo elimina al retornar. Como la última activación en empezar es la primera en terminar, el orden de una pila coincide con el de las llamadas.

> **Pregunta 9. ¿Qué es una clausura?**

Es el par formado por un apuntador al código de un procedimiento y un apuntador a su ambiente. Se necesita cuando un procedimiento se pasa como parámetro en un lenguaje con anidamiento, porque al compilar la llamada no se conoce qué procedimiento se ejecutará ni, por tanto, su enlace de acceso. El segundo apuntador proporciona ese enlace.

> **Pregunta 10. Diferencia entre paso por referencia y por valor-resultado.**

Por referencia, el procedimiento trabaja sobre la dirección del argumento y los cambios son inmediatos. Por valor-resultado trabaja sobre una copia que se escribe en el argumento al terminar. El resultado difiere si durante la ejecución se accede al argumento por otro nombre, por ejemplo cuando también es una variable global.
