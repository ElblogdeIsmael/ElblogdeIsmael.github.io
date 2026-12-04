# Organización de la Memoria en Tiempo de Ejecución

## 1. Decisiones de diseño y semántica de procedimientos

El código intermedio descompone las expresiones complejas en operaciones unarias y binarias creando temporales nuevos que se incorporan a la Tabla de Símbolos (TS). Antes de emitir código objeto, el compilador debe definir estrategias para dos tareas (Tema 9, diap. 2): **asignar memoria a los símbolos** (enlace o *binding*) y **acceder a los valores almacenados** durante la ejecución (estado).

El diseño del mapa de memoria de un compilador queda determinado por siete cuestiones sobre el lenguaje fuente (diap. 3):

1. Permitir o no la recursividad de los procedimientos.
2. Qué ocurre con los valores locales al salir de un procedimiento (si se destruyen o persisten entre llamadas).
3. Permitir o no el uso de nombres no locales (y no globales) dentro de procedimientos anidados.
4. Qué técnica de paso de parámetros se emplea.
5. Permitir o no pasar procedimientos como parámetros.
6. Permitir o no devolver procedimientos (o referencias a variables locales) como resultado.
7. Permitir o no la asignación dinámica de memoria bajo control explícito del programa.

En cuanto al flujo de control de subprogramas, la **activación** es la ejecución del cuerpo de un procedimiento tras su invocación, y la **desactivación** es el retorno a la instrucción inmediatamente posterior al punto de llamada (diap. 4). La jerarquía de llamadas durante una ejecución forma un **árbol de activación**, cuya raíz es el programa principal y cuyos hijos son los procedimientos activados por su padre. Cuando las activaciones siguen un orden LIFO, se gestionan con una **pila de activación**: se apila al llamar y se desapila al retornar.

## 2. Mapa de memoria y Registro de Activación

La memoria disponible para un programa en ejecución se reparte entre el **área de registros** del procesador y cuatro zonas en la memoria principal (diap. 5-7):

- **Área de código:** instrucciones compiladas del programa principal y de cada procedimiento, cuya ubicación se fija en tiempo de compilación.
- **Área global / estática:** datos cuyo tamaño y posición fija se conocen antes de ejecutar (todos los datos en Fortran 77, variables globales en Pascal, variables `static` y `extern` en C).
- **Pila (*stack*):** área de crecimiento dinámico LIFO que guarda los registros de activación conforme se producen llamadas y retornos.
- **Montículo (*heap*):** zona reservada para asignación y liberación dinámica bajo control del programa o del entorno de ejecución.

Un **registro de activación (RA)** (o marco de pila) es un bloque contiguo de memoria que agrupa toda la información necesaria para una ejecución concreta de un procedimiento (diap. 8-10). Como mínimo debe contener espacio para los argumentos, información de administración (dirección de retorno), datos locales y temporales locales. Siguiendo el esquema general de Aho et al. (2006) adoptado en las diapositivas (diap. 9), un RA completo consta de siete campos:

1. **Valor devuelto:** espacio para devolver un resultado al llamador.
2. **Parámetros actuales:** valores o direcciones suministrados por quien realiza la llamada.
3. **Enlace de control** (*opcional*): puntero al RA del procedimiento autor de la llamada (enlace dinámico).
4. **Enlace de acceso** (*opcional*): puntero al RA donde residen los datos no locales visibles en el ámbito léxico (enlace estático).
5. **Estado de la máquina guardado:** copia de registros (incluido contador de programa y dirección de retorno) justo antes de la llamada.
6. **Espacio para datos locales:** variables locales del procedimiento.
7. **Espacio para temporales locales:** resultados intermedios de la evaluación de expresiones.

El tamaño de casi todos los campos se conoce en tiempo de compilación, salvo en arrays locales cuya dimensión dependa de un parámetro. Además, el procesador aporta registros dedicados: contador de programa (`PC`/`CP`), apuntador de pila (`SP`), apuntador al registro de activación actual (`FP`) y apuntador de argumentos (`AP`). En arquitecturas RISC con muchos registros, parte o todo el RA puede residir en registros en lugar de memoria.

Las tres estrategias generales de asignación son: **estática**, **por pila** y **por montículo** (diap. 11).

## 3. Organización estática

En la gestión estática, todos los nombres y objetos de datos quedan ligados a posiciones fijas de memoria en tiempo de compilación (diap. 12-13). La memoria se divide únicamente en área de código (programa principal y procedimientos uno tras otro) y área de datos (datos globales seguidos de un único RA fijo por cada procedimiento).

Sus **características** principales son que no necesita ningún paquete de apoyo en tiempo de ejecución, todos los datos permanecen fijos durante toda la corrida y el gasto de administración es mínimo. A cambio, impone tres **limitaciones** severas:

1. El tamaño y la dirección de cada objeto de datos deben conocerse en tiempo de compilación.
2. **No se permiten llamadas recursivas**, porque todas las activaciones compartirían el mismo RA fijo y sobrescribirían los datos previos.
3. No permite creación ni liberación dinámica de memoria en ejecución.

En el Ejemplo 9.1 (diap. 14), un programa en Fortran 77 con el módulo principal `TEST` y la subrutina `QUADMEAN(A, SIZE, QMEAN)` reparte la memoria en tres bloques contiguos estáticos: área global (`COMMON MAXSIZE`), RA de `TEST` (`TABLE(1..10)`, `TEMP`) y RA de `QUADMEAN` (`A`, `SIZE`, `QMEAN`, dirección de retorno, `TEMP`, `K`).

## 4. Organización basada en pila (*stack*)

Cuando el lenguaje admite recursividad, pueden coexistir varias activaciones vivas de un mismo procedimiento. Los RA ya no pueden ser fijos y se apilan y desapilan siguiendo una disciplina LIFO en la **pila de ejecución** (diap. 15). La gestión cambia según el lenguaje admita o no procedimientos anidados.

### 4.1 Pila sin procedimientos anidados (modelo de C)

En lenguajes donde todos los procedimientos tienen ámbito global (como C), no existen referencias a variables locales de otros procedimientos; solo hay variables globales/estáticas y locales/parámetros propios. Para gestionar la pila bastan dos elementos (diap. 16): un apuntador al RA actual (para acceder a locales y parámetros por desplazamiento relativo) y el **enlace de control** (que guarda el tamaño o posición del RA llamador para poder restaurarlo al volver).

El tema ilustra este funcionamiento con dos trazas completas:

- **Ejemplo 9.2 (`mcd` de Euclides, diap. 17-21):** con `x = 15, y = 10` en el área global, la pila apila sucesivamente los marcos de `main`, `mcd(15, 10)`, `mcd(10, 5)` y `mcd(5, 0)`. Cada marco de `mcd` guarda `u`, `v`, el enlace de control al marco llamador y la dirección de retorno.
- **Ejemplo 9.3 (`f` y `g` con `static int x`, diap. 22-27):** la variable global `x = 2` y la variable estática local de `f` (`static int x = 1`) **no van a la pila**, sino al área global/estática, por lo que conservan su valor tras `x--` cuando `f` o `g` retornan (`x` pasa a `1` y `x` de `f` pasa a `0` antes de la tercera llamada `g(1)`).

La responsabilidad entre llamador y llamado en las secuencias de llamada y retorno se reparte así (diap. 29):

- **Procedimiento llamador:** evalúa los parámetros reales y deposita la dirección de retorno junto con el valor anterior del tope de pila en el nuevo RA del llamado.
- **Procedimiento llamado:** salva los registros y el estado de la máquina, inicializa sus datos locales y ejecuta el cuerpo; al terminar, coloca el valor devuelto justo tras el RA del llamador, restaura el puntero de pila y salta a la dirección de retorno.

### 4.2 Pila con procedimientos anidados: enlace de acceso y Display

En lenguajes con bloques o procedimientos anidados y ámbito léxico estático (como Pascal), un procedimiento `q` declarado dentro de `p` puede referenciar una variable `n` declarada en `p`, que no es ni local de `q` ni global del programa (Ejemplo 9.4 `nonLocalRef`, donde `main -> p -> r(2) -> q`, diap. 30). En el instante de ejecutar `q`, en la pila hay dos variables llamadas `n`: la de `p` (`n = 1`) y el parámetro de `r` (`n = 2`). Por ámbito estático, `q` debe acceder a la `n` de `p` (su padre léxico), no a la de `r` (su llamador dinámico).

Guardar todas las tablas de símbolos en ejecución para buscar por nombre (solución dinámica) es ineficiente y resuelve en ejecución algo ya conocido al compilar (diap. 31). Para resolverlo estáticamente existen dos mecanismos:

1. **Enlace de acceso (vínculo de acceso):** cada RA añade un campo que apunta directamente al RA del procedimiento que lo **abarca léxicamente** en el código fuente (diap. 32-33). En el Ejemplo 9.5 (`main -> p -> r -> q`), aunque `q` fue llamado por `r`, tanto el enlace de acceso de `r` como el de `q` apuntan al RA de `p` (el bloque léxico que contiene a ambos), mientras que sus enlaces de control siguen la cadena dinámica `q -> r -> p -> main`. Para acceder a una variable a distancia de anidamiento $k$, el código sigue $k$ veces el puntero de enlace de acceso.
2. **Display:** matriz global `d` de punteros a RAs indexada por nivel de profundidad de anidamiento (diap. 34-35). Una variable con profundidad léxica $i$ se localiza en un solo acceso indirecto a través de `d[i]`, sin recorrer cadenas de punteros. En el Ejemplo 9.6, `d[1]` apunta a `nonLocalRef`, `d[2]` a `p` y `d[3]` a `r` (y luego a `q` al mismo nivel léxico 3 dentro de `p`). El Display acelera la lectura frente al enlace de acceso, pero duplica información y exige mantener actualizados los enlaces de acceso para restaurar `d[i]` en cada llamada y retorno.

| Criterio | Enlace de control | Enlace de acceso | Display (`d[i]`) |
| :--- | :--- | :--- | :--- |
| Qué sigue | Orden dinámico de llamadas | Anidamiento léxico estático | Anidamiento léxico estático |
| A quién apunta | RA del llamador | RA del bloque padre léxico | Último RA activo en nivel $i$ |
| Coste de acceso no local | No sirve para no locales | $O(\Delta\text{anidamiento})$ saltos | $O(1)$ (acceso directo a `d[i]`) |
| Mantenimiento | Guardar/restaurar al llamar | Fijar al llamar según salto léxico | Salvar/restaurar entrada `d[i]` |

### 4.3 Pila con procedimientos como parámetros (clausuras)

Cuando un procedimiento `r` declarado dentro de `q` se pasa como parámetro a otro procedimiento `p(procedure a)` (Ejemplo 9.7 `clausura`, diap. 36-38), dentro de `p` se ejecuta `a;` sin que el compilador pueda saber en tiempo de compilación qué entorno léxico le corresponde a `a`. No basta con pasar la dirección de la primera instrucción de `r` (`ipr`): hace falta pasar un par **`<ipa, ep>` (clausura)** formado por el puntero al código (`ipa`) y el **apuntador de ambiente (`ep`)**, que guarda la dirección del RA donde se definió `r` (el RA de `q`). Al llamar a `a` desde `p`, el enlace de acceso de `a` toma directamente el valor `ep` guardado en el parámetro, de modo que `writeln(x)` encuentra `x = 2` en `q`.

Algunos lenguajes evitan esta complejidad por diseño (diap. 39): C no tiene procedimientos anidados (solo punteros a función), Modula-2 solo permite pasar como parámetro procedimientos globales, y Ada prohíbe pasar procedimientos como parámetros.

## 5. Organización dinámica y gestión del montículo (*heap*)

La disciplina LIFO de la pila falla en cuanto una variable o marco debe sobrevivir al retorno del procedimiento que lo creó. El Ejemplo 9.8 (diap. 40) muestra el peligro clásico en C de devolver la dirección de una variable local:

```c
int * fvarlocal(void) {
    int x;
    return &x;
}
```

Al retornar, el RA de `fvarlocal` se desapila y el puntero recibido por el llamador queda como **referencia colgante**, apuntando a memoria libre que sobrescribirá la siguiente llamada. Cuando los registros de activación o los objetos deben permanecer válidos mientras existan referencias hacia ellos (como ocurre en Lisp, Smalltalk o con objetos dinámicos en C++), hace falta una **organización completamente dinámica** sobre un **montículo (*heap*)** con un administrador de memoria y recolección de basura (diap. 41-43).

El montículo ofrece dos operaciones: `allocate(tamaño)` (devuelve puntero al bloque asignado o nulo si no hay espacio) y `free(puntero)` (marca el bloque como libre).

### Estrategias de asignación y liberación en el montículo

Para gestionar los bloques del montículo existen cuatro estrategias (diap. 44-47):

1. **Bloques fijos:** lista de bloques libres todos del mismo tamaño. Asignar toma la cabeza de la lista y liberar lo devuelve a la cabeza. Es muy rápido, pero desperdicia memoria interna si los datos son mucho menores que el tamaño fijo del bloque (o falla si son mayores).
2. **Bloques variables:** el montículo empieza como un único bloque libre que se parte en dos (tamaño pedido + resto) en cada asignación. Sufre **fragmentación** externa (huecos pequeños dispersos tras liberar) e interna.
3. **Primero apto (*First-fit*):** mantiene una lista enlazada de bloques libres con su tamaño en cabecera y recorre la lista hasta encontrar el primer bloque con tamaño suficiente. Puede dejar fragmentos residuales pequeños si elige un bloque mucho mayor de lo pedido; se optimiza ordenando los bloques por tamaño (*best-fit* o listas segregadas).
4. **Bordes marcados (*Boundary tags*):** cada bloque lleva una marca de estado y tamaño tanto al principio como al final. Cuando se libera un bloque, puede inspeccionar en $O(1)$ si sus vecinos contiguos izquierdo y derecho también están libres y fusionarlos en un único bloque mayor, combatiendo la fragmentación externa.

Para **liberar la memoria** cuando no se hace manualmente existen tres mecanismos (diap. 48):

- **Contador de referencias:** cada bloque almacena cuántas referencias apuntan a él; al llegar a 0 se libera de inmediato (no detecta ciclos de referencias por sí solo).
- **Recolector de basura (*Garbage Collection*):** cuando el montículo se agota, se ejecuta en dos fases (*mark-and-sweep*): primero recorre desde las raíces marcando los bloques alcanzables y luego barre el montículo liberando los no marcados.
- **Compactación:** tras recolectar, reubica los bloques ocupados juntándolos en un extremo del montículo para dejar toda la memoria libre en un bloque contiguo sin fragmentación.

## 6. Mecanismos de paso de parámetros

La transmisión de argumentos entre llamador (`a`) y llamado (`X`) admite cinco mecanismos estándar (diap. 49-50):

| Mecanismo | Qué se pasa / cuándo se copia | Efecto sobre el parámetro real `a` |
| :--- | :--- | :--- |
| **Por valor** | Se copia el valor de `a` en la entrada del RA de `X` | No modifica `a` (salvo si `a` es un puntero y se desreferencia) |
| **Por referencia** | Se pasa la dirección de memoria de `a` | Toda escritura en `X` modifica `a` inmediatamente (crea *aliasing*) |
| **Por resultado** | `X` usa una variable local sin copiar entrada; al salir copia `X` en `a` | `X` no recibe el valor inicial de `a`; actualiza `a` al retornar |
| **Por valor-resultado** | Copia `a -> X` al entrar y copia `X -> a` al salir | Modifica `a` solo al finalizar `X`; sin *aliasing* durante la ejecución |
| **Por nombre** | Sustitución textual de `X` por la expresión real `a` en cada uso | Evalúa `a` (y su dirección si es L-valor, ej. `v[i]`) cada vez que aparece |

Un contraste clásico muestra la diferencia entre referencia, valor-resultado y nombre: si `i = 1`, `v = [10, 20]` y llamamos `f(i, v[i])` donde `f` hace `x := x + 1; y := 0;`, **por referencia** fija la dirección de `v[1]` antes de entrar (pone `v[1] = 0`); **por valor-resultado** copia los valores al entrar y escribe en `v[1]` al salir (también deja `v[1] = 0`); pero **por nombre** sustituye `x` por `i` e `y` por `v[i]`, de manera que tras incrementar `i` a `2`, `v[i] := 0` modifica `v[2] = 0`.

## 7. Cuestiones de examen resueltas

### Cuestión 1: Características y limitaciones de la gestión estática

*Pregunta oficial ordinaria 2023/24.* Se caracteriza porque los nombres quedan fijados en memoria en tiempo de compilación, no necesita soporte en tiempo de ejecución y todos los datos permanecen fijos durante toda la corrida con mínimo gasto administrativo. Sus limitaciones son que el tamaño y ubicación de todo dato deben conocerse al compilar, no permite recursividad y no admite creación ni liberación dinámica de memoria.

### Cuestión 2: Estructura del Registro de Activación

*Pregunta oficial ordinaria 2023/24.* Bloque contiguo de memoria asociado a cada ejecución de un procedimiento. Según el modelo general visto en clase (Aho et al.), contiene: valor devuelto, parámetros actuales, enlace de control (opcional, apunta al RA del llamador), enlace de acceso (opcional, apunta al RA léxico padre para variables no locales), estado de la máquina guardado (registros y dirección de retorno), espacio para datos locales y espacio para temporales locales.

### Cuestión 3: Similitudes y diferencias entre enlace de control y enlace de acceso

*Pregunta del recopilatorio P2.* Similitudes: ambos son campos opcionales del RA y ambos son punteros a otros RAs de la pila. Diferencias: el enlace de control apunta al RA del procedimiento que realizó la llamada (cadena dinámica), mientras que el enlace de acceso apunta al RA del bloque que contiene léxicamente al procedimiento actual para resolver variables no locales (cadena estática).
