# Procesadores de Lenguajes · Banco de Teoría Segunda Parte (Temas 7 a 12)

* **Autor:** Ismael Sallami Moreno
* **Descripción:** Banco de 40 cuestiones de autoevaluación de la segunda parte de Procesadores de Lenguajes (Temas 7 a 12), elaboradas a partir del examen real de ordinaria 2023/2024 (UGR), los recopilatorios de preguntas cortas de Wuolah y las diapositivas oficiales. Como el examen oficial es escrito de desarrollo breve, cada explicación recoge el esquema completo de respuesta para estudiar de forma activa.
* **Titulación:** Doble Grado en Ingeniería Informática y ADE (UGR) · Procesadores de Lenguajes

<!-- Tema 7: Análisis Semántico -->

1. ¿Qué diferencia esencial separa al analizador semántico del analizador sintáctico y cuáles son sus funciones principales?

    - ( ) a) El sintáctico optimiza los bucles y el semántico genera código objeto en ensamblador.
    - (x) b) El sintáctico valida la forma estructural según la gramática, mientras que el semántico comprueba el significado (tipos, operandos permitidos, unicidad, relación de nombres) y reúne información de tipos para fases posteriores.
    - ( ) c) El sintáctico construye la tabla de símbolos completa y el semántico solo tokeniza los identificadores.
    - ( ) d) El semántico sustituye completamente al léxico cuando el lenguaje tiene estructura de bloques.

    > Correcta: b. El análisis sintáctico comprueba que los tokens aparecen en el orden permitido por la gramática; el semántico verifica que las construcciones tienen significado válido (errores semánticos, compatibilidad operador-operando, unicidad y relación de nombres) y reúne la información de tipos necesaria para la generación de código. Fuente: Tema 7 (diap. 3) y recopilatorio P2.

2. En un lenguaje con declaración **explícita** de variables (como C o Pascal), ¿qué operaciones sobre la Tabla de Símbolos se invocan en una declaración frente a una referencia?

    - ( ) a) En declaraciones se consulta y si no está se inserta; en referencias se crea una subtabla nueva.
    - (x) b) En declaraciones solo se usa INSERTAR; en referencias solo se usa CONSULTAR.
    - ( ) c) En declaraciones se usa MODIFICAR y en referencias siempre INSERTAR.
    - ( ) d) Tanto en declaraciones como en referencias se usa primero CONSULTAR y después INSERTAR.

    > Correcta: b. Con declaración explícita, al procesar una declaración únicamente se inserta (comprobando que no haya duplicado en el ámbito) y al usar el identificador solo se consulta (error si no existe). El patrón consultar-y-si-no-está-insertar corresponde a la declaración implícita. Fuente: Tema 7 (diap. 8) y recopilatorio P2.

3. ¿Qué campos suele incluir la estructura de una Tabla de Símbolos según los apuntes de la UGR?

    - ( ) a) Únicamente nombre en formato fijo y un booleano de error sintáctico.
    - (x) b) Campo del símbolo (formato fijo o variable con puntero de inicio y longitud), dirección (o par bloque + dirección), tipo, número de dimensiones o parámetros, lista cruzada de referencias y puntero de orden.
    - ( ) c) Solo el árbol sintáctico abstracto y el registro de activación del procedimiento llamador.
    - ( ) d) Exclusivamente el mapa de bits de Ritchie y la cadena de enlaces de control.

    > Correcta: b. Estos son los seis campos estudiados en clase (Tema 7, diap. 9-12) y preguntados textualmente en la ordinaria 2023/2024. En formato variable se usa un área auxiliar contigua para los lexemas y dos enteros (`Inicio`, `Longitud`) en la tabla. Fuente: Ordinaria 2023/24 y Tema 7 (diap. 9-12).

4. ¿Cómo se organiza la Tabla de Símbolos en un lenguaje con estructura de bloques y para qué sirven `Set` y `Reset`?

    - ( ) a) Como una lista desordenada global que nunca elimina entradas durante la compilación.
    - (x) b) Como una pila de subtablas: `Set` coloca una marca al iniciar un bloque y `Reset` desapila las entradas hasta la marca más reciente al cerrarlo.
    - ( ) c) Como un montículo con bloques fijos y recolección de basura en tiempo de ejecución.
    - ( ) d) Como una tabla hash estática sin marcas donde todas las variables locales comparten el bloque 0.

    > Correcta: b. En lenguajes con bloques anidados se organiza como una pila de subtablas. `Set` marca el comienzo de cada bloque y `Reset` indica su fin retirando sus símbolos locales para restaurar la visibilidad del bloque exterior. Fuente: Tema 7 (diap. 14) y Ejemplo 7.1.

5. ¿Cuál es la diferencia entre un atributo sintetizado y un atributo heredado en una gramática con atributos?

    - ( ) a) El sintetizado solo existe en terminales y el heredado solo en la raíz inicial.
    - (x) b) El sintetizado pertenece al no terminal de la parte izquierda y se calcula desde los símbolos de la parte derecha; el heredado pertenece a un símbolo de la parte derecha y depende del padre o de hermanos anteriores.
    - ( ) c) El sintetizado requiere análisis descendente obligatorio y el heredado es exclusivo de expresiones regulares.
    - ( ) d) No hay diferencia operativa; ambos se calculan únicamente tras construir el código objeto.

    > Correcta: b. Dada $A \to \alpha$ y una regla $b = f(c_1,\dots,c_k)$, $b$ es sintetizado si está asociado a $A$ (flujo abajo-arriba) y heredado si está asociado a algún símbolo de $\alpha$ (flujo arriba-abajo o izquierda-derecha). Fuente: Tema 7 (diap. 28-31).

6. ¿Qué define a una gramática **S-atribuida** frente a una **L-atribuida**?

    - ( ) a) La S-atribuida usa solo atributos heredados; la L-atribuida solo atributos sintetizados.
    - (x) b) En la S-atribuida todos los atributos son sintetizados; en la L-atribuida se admiten heredados si cada $X_j$ de $A \to X_1 \dots X_n$ solo depende de $X_1 \dots X_{j-1}$ y de los heredados de $A$.
    - ( ) c) La L-atribuida permite que $X_1$ dependa de los atributos sintetizados de $X_n$ a su derecha.
    - ( ) d) Ninguna gramática L-atribuida puede evaluarse mediante análisis sintáctico ascendente.

    > Correcta: b. Toda gramática S-atribuida es L-atribuida, y toda gramática L-atribuida puede evaluarse en análisis sintáctico ascendente adaptando la pila (diap. 33-34). La restricción L-atribuida prohíbe dependencias hacia la derecha. Fuente: Tema 7 (diap. 33-34) y recopilatorio P2.

7. En un esquema de traducción, ¿qué tres restricciones rigen la colocación de las acciones semánticas `{ ... }`?

    - ( ) a) Todas las acciones deben ir antes del primer terminal y pueden leer cualquier atributo situado a su derecha.
    - (x) b) Un sintetizado de la parte izquierda se calcula cuando ya existen sus dependencias; una acción no puede leer sintetizados de símbolos situados a su derecha; y un heredado de un símbolo derecho debe calcularse en una acción previa a ese símbolo.
    - ( ) c) Los heredados deben evaluarse siempre al final de la producción y los sintetizados al principio.
    - ( ) d) Solo se permite una acción por gramática, situada en la regla del axioma.

    > Correcta: b. Si una acción lee un atributo heredado antes de que se fije su valor (como en el Ejemplo 7.4 `S -> A B { B.her = A.num }`), `B` se reduce antes de asignar `B.her`. Fuente: Tema 7 (diap. 35-36).

8. Si el símbolo no terminal de la parte izquierda de una producción tiene un atributo heredado, ¿puede evaluarse ese atributo en la reducción ascendente de esa regla?

    - ( ) a) Sí, siempre en el mismo instante de reducir la producción.
    - (x) b) No directamente en esa reducción, porque su valor proviene del contexto padre que está por encima; en ascendente solo se evalúan heredados de símbolos de la parte derecha si la gramática es L-atribuida.
    - ( ) c) Sí, usando únicamente `%left` en YACC.
    - ( ) d) No, ningún atributo de ningún tipo puede evaluarse en análisis ascendente.

    > Correcta: b. Un atributo heredado de la parte izquierda viene determinado por el contexto superior (el padre y hermanos izquierdos en la regla que lo invoca), no por sus propios hijos. En análisis ascendente sí pueden calcularse atributos heredados de símbolos de la parte derecha cuando cumplen la condición L-atribuida. Fuente: recopilatorio P2 (pregunta 9 de T7).

9. ¿Qué inconvenientes provoca intercalar acciones semánticas en mitad de las reglas de YACC?

    - ( ) a) Impide usar `%token` en la sección de declaraciones.
    - (x) b) YACC transforma la regla insertando un no terminal vacío `$$1 -> epsilon` (desplazando los índices `$n` y pudiendo crear conflictos d/r o r/r), la acción no puede acceder a sintetizados de la derecha y se ejecuta antes de validar el resto de la regla.
    - ( ) c) Convierte el analizador LALR(1) en un autómata de precedencia de operador sin pila.
    - ( ) d) Obliga a escribir todo el analizador léxico dentro de la sección de reglas de YACC.

    > Correcta: b. La transformación `A : B $$1 C D` añade una $\varepsilon$-producción oculta (`$$1`), desplaza la numeración (`C` pasa a `$3`), prohíbe leer `$3`/`$4` dentro de la acción media y provoca efectos laterales prematuros si luego falla la entrada. Fuente: Tema 7 (diap. 61) y recopilatorio P2.

10. Dadas las declaraciones `type A = array[1..10] of integer; type B = array[1..10] of integer; var x: A; var y: B;`, ¿son compatibles `x` e `y`?

    - ( ) a) Bajo equivalencia de nombre sí, y bajo equivalencia estructural no.
    - (x) b) Bajo equivalencia estructural sí (ambos son `array(1..10, integer)`), pero bajo equivalencia de nombre no (`A` y `B` son nombres distintos).
    - ( ) c) Son incompatibles bajo ambos criterios por tener distinto identificador de variable (`x` e `y`).
    - ( ) d) Son compatibles bajo ambos criterios porque tienen la misma longitud en memoria.

    > Correcta: b. La equivalencia estructural expande los nombres de tipo y compara constructores y tipos básicos (`equivest` o GDA); la equivalencia de nombre exige igualdad exacta del nombre del tipo declarado. Fuente: Tema 7 (diap. 45-47) y recopilatorio P2.

11. ¿Cómo codifica el mapa de bits de D. M. Ritchie la expresión de tipo `array(pointer(freturn(char)))`?

    - ( ) a) `0001 11 01 10` (de izquierda a derecha, con tipos básicos al principio).
    - (x) b) `10 01 11 0001` (4 bits básicos `char = 0001` a la derecha y pares de constructores `freturn = 11`, `pointer = 01`, `array = 10` antepuestos hacia la izquierda).
    - ( ) c) `11 10 01 0010` usando la codificación de `integer`.
    - ( ) d) Mediante una lista enlazada de cadenas ASCII sin compresión binaria.

    > Correcta: b. En la codificación de Ritchie (Tema 7, diap. 44), los 4 bits menos significativos fijan el tipo básico (`boolean = 0000`, `char = 0001`, `integer = 0010`, `real = 0011`) y cada constructor añade 2 bits por la izquierda (`pointer = 01`, `array = 10`, `freturn = 11`). Fuente: Tema 7 (diap. 44).

<!-- Tema 8: Lenguajes Intermedios -->

12. Si dispusiéramos de una ALU capaz de evaluar expresiones aritméticas complejas directamente, ¿seguiría teniendo sentido generar código intermedio?

    - ( ) a) No, porque la única función del código intermedio es descomponer expresiones aritméticas.
    - (x) b) Sí, porque permite mantener el análisis independiente de la máquina destino, aplicar optimizaciones portables y descomponer sentencias de control compuestas.
    - ( ) c) Solo si el lenguaje carece de sentencias `if` y `while`.
    - ( ) d) No, ya que el código intermedio nunca aporta ventaja alguna para la optimización.

    > Correcta: b. Aunque su misión básica es descomponer expresiones y sentencias complejas, el código intermedio aporta independencia de máquina en el *front-end* y permite ejecutar las complejas rutinas de optimización una sola vez para múltiples arquitecturas (a costa de añadir una etapa más de traducción). Fuente: Tema 8 (diap. 3) y recopilatorio P2.

13. ¿Qué diferencia hay entre tercetos, tercetos indirectos y cuartetos al representar `d = a + b * c`?

    - ( ) a) Los cuartetos usan índices de instrucción `[1]` y los tercetos usan temporales explícitos `temp1`.
    - (x) b) Los tercetos `(op, op1, op2)` referencian resultados previos por índice `[1]` (los indirectos añaden un vector de orden para poder reordenarlos), mientras que los cuartetos `(op, op1, op2, res)` usan temporales explícitos como `temp1`.
    - ( ) c) Los tercetos tienen 4 campos y los cuartetos 3 campos.
    - ( ) d) Los cuartetos impiden cualquier tipo de optimización posterior porque fijan posiciones de línea.

    > Correcta: b. En tercetos: `[1] (*, b, c)`, `[2] (+, a, [1])`, `[3] (=, d, [2])`. En cuartetos: `(*, b, c, temp1)`, `(+, a, temp1, temp2)`, `(=, temp2, --, d)`. Al nombrar explícitamente los temporales, los cuartetos facilitan mover instrucciones al optimizar. Fuente: Tema 8 (diap. 5) y recopilatorio P2.

14. En la generación de código de tres direcciones a partir de un árbol sintáctico, ¿qué funciones auxiliares y atributos sintetizados se usan?

    - ( ) a) Atributos `her` y `pos`, con funciones `clausura` e `ir_a`.
    - (x) b) Atributos sintetizados `lugar` (nombre donde queda el valor) y `codigo` (secuencia generada), junto con `tempnuevo`, `etiqnueva` y `gen(...)`.
    - ( ) c) Únicamente el atributo `val` de tipo entero y `trata_error()`.
    - ( ) d) Solo `Set` y `Reset` sobre la pila de símbolos.

    > Correcta: b. `tempnuevo` genera temporales frescos `t1, t2, ...`, `etiqnueva` genera etiquetas únicas `e1, e2, ...` y `gen(...)` construye la proposición de tres direcciones concatenada en `codigo`. Fuente: Tema 8 (diap. 12) y recopilatorio P2.

15. ¿Qué diferencia a los dos métodos principales de evaluación de expresiones lógicas en código intermedio?

    - ( ) a) El numérico usa etiquetas heredadas y el de control de flujo guarda `1` y `0` en temporales.
    - (x) b) La representación numérica asigna `1`/`0` a `true`/`false` guardando el valor en temporales (sin cortocircuito), mientras que el control de flujo codifica el resultado según la posición alcanzada mediante saltos a `E.verdadera` y `E.falsa` (con cortocircuito).
    - ( ) c) El numérico solo funciona con Código P y el de control de flujo solo con tercetos indirectos.
    - ( ) d) Ambos generan exactamente las mismas instrucciones de tres direcciones.

    > Correcta: b. En control de flujo, `not E1` ni siquiera emite código: simplemente intercambia `E1.verdadera = E.falsa` y `E1.falsa = E.verdadera`. Para una sola pasada ascendente se usan listas de *backpatching* (`listaverdad`, `listafalso`). Fuente: Tema 8 (diap. 14-19) y recopilatorio P2.

16. ¿Cómo funciona la segunda forma de implantar `switch E` en cuartetos (diap. 11 del Tema 8)?

    - ( ) a) Evalúa `E`, compara caso a caso intercalado y salta hacia delante si no coincide.
    - (x) b) Evalúa `E` en `t`, emite `goto prueba`, coloca los cuerpos `L1..Ln` con `goto s_despues` y sitúa al final el bloque `prueba:` con todos los `if t = Vi goto Li` seguidos de `goto Ln`.
    - ( ) c) Ejecuta todos los casos en paralelo sin saltos.
    - ( ) d) Traduce el `switch` a un intérprete iterativo en tiempo de ejecución.

    > Correcta: b. Concentrar todas las comparaciones al final en la etiqueta `prueba:` facilita inspeccionar el rango de constantes y sustituir la cadena de saltos por una tabla de saltos indexada. Fuente: Tema 8 (diap. 10-11).

17. ¿Qué es el Código P y cuál es su finalidad principal?

    - ( ) a) Un lenguaje de alto nivel orientado a objetos para sustituir a C++.
    - (x) b) Un lenguaje ensamblador intermedio de bajo nivel diseñado para una máquina virtual de pila (máquina P), usado originalmente por compiladores de Pascal para portar programas fácilmente escribiendo intérpretes por arquitectura.
    - ( ) c) Una gramática libre de contexto en forma normal de Chomsky.
    - ( ) d) Un algoritmo de optimización de mirilla sobre registros RISC.

    > Correcta: b. Pregunta oficial de la ordinaria 2023/2024. La máquina P consta de conjunto de instrucciones (`ldc`, `lod`, `mpi`, `sbi`, `adi`), datos, memoria con pila y montículo, y registros de control; está más cerca del código máquina que del de tres direcciones. Fuente: Ordinaria 2023/24 y Tema 8 (diap. 23-24).

18. En Código P, ¿qué secuencia traduce la expresión `2*a + (b-3)`?

    - ( ) a) `ldc 2; lod a; adi; lod b; ldc 3; sbi; mpi`
    - (x) b) `ldc 2; lod a; mpi; lod b; ldc 3; sbi; adi`
    - ( ) c) `lod a; lod b; ldc 2; mpi; ldc 3; adi; sbi`
    - ( ) d) `t1:=2*a; t2:=b-3; t3:=t1+t2`

    > Correcta: b. Al operar sobre pila en orden postfijo, primero apila `2` y `a` y multiplica (`mpi`), luego apila `b` y `3` y resta (`sbi`), y finalmente suma ambos resultados de la cima (`adi`). Fuente: Tema 8 (Ejemplo 8.3, diap. 24).

<!-- Tema 9: Organización de la Memoria -->

19. ¿Cuál de las siguientes NO es una cuestión de diseño del mapa de memoria de un compilador (Tema 9, diap. 3)?

    - ( ) a) Permitir o no la recursividad y el uso de valores no locales.
    - ( ) b) Decidir qué hacer con los valores locales al salir de un procedimiento y la técnica de paso de parámetros.
    - (x) c) Determinar el algoritmo de determinización de Thompson a AFD.
    - ( ) d) Permitir o no pasar o devolver procedimientos y la asignación dinámica bajo control del programa.

    > Correcta: c. Las siete cuestiones del diseño del mapa de memoria son: recursividad, persistencia de locales al salir, valores no locales, paso de parámetros, procedimientos como parámetros, devolución de procedimientos, y asignación dinámica controlada por el programa. Fuente: Tema 9 (diap. 3) y recopilatorio P2.

20. ¿Qué campos componen la estructura general de un Registro de Activación (Aho et al.)?

    - ( ) a) Únicamente el contador de programa y los datos globales.
    - (x) b) Valor devuelto, parámetros actuales, enlace de control (opcional), enlace de acceso (opcional), estado de la máquina guardado, espacio para datos locales y espacio para temporales locales.
    - ( ) c) Tabla de símbolos completa, grafo de flujo y árbol de dominación.
    - ( ) d) Solo los registros físicos de propósito general y la lista de bloques libres del montículo.

    > Correcta: b. Pregunta oficial de la ordinaria 2023/2024. Como mínimo absoluto un RA precisa argumentos, administración (dirección de retorno), datos locales y temporales locales; la composición general incluye los siete campos citados. Fuente: Ordinaria 2023/24 y Tema 9 (diap. 8-9).

21. ¿Cuáles son las características y limitaciones de la gestión **estática** de memoria en ejecución?

    - ( ) a) Permite recursividad ilimitada pero exige un recolector de basura obligatorio.
    - (x) b) Fija los nombres en memoria al compilar sin paquete de apoyo en ejecución y con mínimo coste, pero exige conocer tamaños y posiciones al compilar y prohíbe recursividad y creación dinámica de datos.
    - ( ) c) Usa exclusivamente el montículo para todas las variables locales y parámetros.
    - ( ) d) Necesita enlaces de acceso y Display para acceder a variables globales.

    > Correcta: b. Pregunta oficial de la ordinaria 2023/2024. Es el modelo clásico de Fortran 77: la memoria se divide en un área fija de código y un área fija de datos globales más un único RA estático por subprograma. Fuente: Ordinaria 2023/24 y Tema 9 (diap. 12-14).

22. En un programa en C (pila sin procedimientos anidados), ¿dónde se almacenan una variable global `x` y una variable `static int y` declarada dentro de una función `f`?

    - ( ) a) Ambas en el Registro de Activación de `f` dentro de la pila.
    - (x) b) Ambas en el área global/estática, por lo que conservan su valor aunque `f` retorne.
    - ( ) c) En el montículo bajo control del recolector de basura.
    - ( ) d) `x` en el código y `y` como temporal en la pila.

    > Correcta: b. Como muestra el Ejemplo 9.3 (diap. 22-27), las variables globales y las `static` locales de C tienen tiempo de vida estático durante toda la ejecución y residen fuera de la pila, en el área global/estática. Fuente: Tema 9 (diap. 6 y 22-27).

23. ¿Qué diferencia existe entre el **enlace de control** y el **enlace de acceso** en un Registro de Activación?

    - ( ) a) El enlace de control apunta al área de código y el de acceso al montículo.
    - (x) b) Ambos son campos opcionales que apuntan a otro RA, pero el enlace de control apunta al RA del llamador (cadena dinámica) y el enlace de acceso al RA del procedimiento padre léxico que contiene los datos no locales (cadena estática).
    - ( ) c) El enlace de acceso solo se usa en lenguajes sin procedimientos anidados como Fortran 77.
    - ( ) d) Son nombres sinónimos para el mismo puntero del registro `SP`.

    > Correcta: b. Pregunta del recopilatorio P2. En el Ejemplo 9.5 (`main -> p -> r -> q` donde `q` y `r` están declarados dentro de `p`), el enlace de control de `q` apunta a `r`, pero su enlace de acceso apunta a `p`. Fuente: Tema 9 (diap. 9, 32-33) y recopilatorio P2.

24. ¿Qué es el **Display** en la gestión de pila con procedimientos anidados y qué relación guarda con los enlaces de acceso?

    - ( ) a) Una tabla estática de cadenas de caracteres para la Tabla de Símbolos.
    - (x) b) Una matriz `d` de punteros al RA activo en cada nivel de profundidad léxica `i`, que acelera el acceso a no locales a $O(1)$ duplicando la información de los enlaces de acceso (que siguen usándose para mantenerlo actualizado).
    - ( ) c) Un algoritmo de compactación del montículo basado en marcas de borde.
    - ( ) d) El conjunto de registros libres del procesador RISC.

    > Correcta: b. Pregunta del recopilatorio P2. Para acceder a una variable no local de nivel léxico $i$ basta consultar `d[i]`; al entrar o salir de un procedimiento se actualiza `d` apoyándose en los enlaces de acceso. Fuente: Tema 9 (diap. 34-35) y recopilatorio P2.

25. ¿Qué se pasa exactamente en la pila cuando un lenguaje con procedimientos anidados permite pasar un procedimiento como parámetro?

    - ( ) a) Únicamente el nombre simbólico del procedimiento como cadena de texto.
    - (x) b) Una clausura `<ipa, ep>`: el apuntador al código del procedimiento (`ipa`) junto con el apuntador de ambiente (`ep`) al RA donde fue declarado.
    - ( ) c) Una copia completa del código máquina dentro del RA del procedimiento receptor.
    - ( ) d) Un enlace de control hacia `main` y una lista de bloques fijos del montículo.

    > Correcta: b. Sin el apuntador de ambiente `ep`, quien llama al parámetro formal `a` no sabría cuál es el enlace de acceso léxico de la definición original (Ejemplo 9.7 `clausura`, diap. 36-38). Fuente: Tema 9 (diap. 36-39).

26. ¿Por qué `int *fvarlocal(void) { int x; return &x; }` falla con una gestión basada únicamente en pila?

    - ( ) a) Porque C no permite funciones que devuelvan punteros.
    - (x) b) Porque al retornar se desapila el RA de `fvarlocal` y el puntero devuelto queda como referencia colgante hacia memoria que sobrescribirán llamadas posteriores.
    - ( ) c) Porque `x` reside en el área estática de solo lectura.
    - ( ) d) Porque el compilador convierte `&x` en paso por nombre.

    > Correcta: b. Cuando los datos deben vivir más allá del retorno de su procedimiento creador, la disciplina LIFO de la pila no basta y hace falta asignar esos objetos dinámicamente en el montículo (*heap*). Fuente: Tema 9 (Ejemplo 9.8, diap. 40-41).

27. Empareja correctamente la estrategia del montículo (*heap*) con su mecanismo de trabajo:

    - ( ) a) Bloques fijos fusiona bloques libres vecinos mediante marcas al inicio y final.
    - (x) b) Primero apto (*first-fit*) recorre la lista de libres buscando el primer bloque suficiente, mientras que bordes marcados añade marcas inicial y final para fusionar bloques libres contiguos al liberar.
    - ( ) c) Bloques variables evita por completo toda fragmentación interna y externa.
    - ( ) d) Contador de referencias solo se ejecuta cuando el montículo queda lleno mediante marcado y barrido.

    > Correcta: b. Las cuatro estrategias de gestión de *heap* son bloques fijos, bloques variables, *first-fit* y bordes marcados; las tres técnicas de liberación automática son contador de referencias, recolector de basura (marcar/barrer) y compactación. Fuente: Tema 9 (diap. 44-48) y recopilatorio P2.

28. ¿Qué diferencia al paso de parámetros por **valor-resultado** del paso por **referencia** y del paso por **nombre**?

    - ( ) a) Valor-resultado nunca modifica el argumento real al salir del procedimiento.
    - (x) b) Referencia pasa la dirección (modifica el original al instante), valor-resultado copia al entrar y vuelve a copiar al salir (sin *aliasing* durante la ejecución), y nombre reevalúa la expresión del argumento en cada uso como sustitución textual.
    - ( ) c) Nombre copia el valor una sola vez al entrar y no permite expresiones como `v[i]`.
    - ( ) d) Resultado copia el argumento real al parámetro formal al comienzo de la llamada.

    > Correcta: b. En llamadas como `P(i, v[i])`, referencia fija la dirección de `v[i]` antes de empezar, mientras que por nombre el índice `i` se reevalúa cada vez que se accede al parámetro formal. Fuente: Tema 9 (diap. 49-50) y recopilatorio P2.

<!-- Tema 10: Intérpretes -->

29. ¿En qué situación es preferible usar un **intérprete** en lugar de un **compilador**?

    - ( ) a) Programas complejos que correrán en producción con bucles muy repetitivos.
    - (x) b) Entornos interactivos donde interesa ver el resultado tras cada instrucción, ejecuciones esporádicas sin prioridad de velocidad, instrucciones simples y una sola ejecución por instrucción.
    - ( ) c) Cuando se quiere generar código máquina absoluto o relocalizable.
    - ( ) d) Exclusivamente cuando el código fuente supera el millón de líneas en producción.

    > Correcta: b. Si las instrucciones son complejas, se ejecutan con frecuencia o prima el rendimiento en producción, compensa pagar la compilación previa. Fuente: Tema 10 (diap. 2-3) y recopilatorio P2.

30. ¿Qué tipos de intérpretes existen y cuál es la diferencia clave entre ellos?

    - ( ) a) Léxicos y semánticos; los léxicos no leen entrada.
    - (x) b) Iterativos (para lenguajes de instrucciones primitivas, con bucle que captura-analiza-ejecuta cada orden) y recursivos (necesarios ante sentencias compuestas; analizan todo $P$ previamente y ejecutan sus componentes de forma recursiva).
    - ( ) c) Estáticos y dinámicos; solo los estáticos ejecutan código fuente directamente.
    - ( ) d) De una pasada y de mil pasadas; ambos traducen primero a ensamblador x86.

    > Correcta: b. Pregunta oficial de la ordinaria 2023/2024. Ambos comparten la ejecución inmediata del programa fuente sin fase previa de generación de código objeto. Fuente: Ordinaria 2023/24 y Tema 10 (diap. 4-16).

31. En el intérprete iterativo de Mini BASIC (diap. 10 del Tema 10), ¿qué formato en memoria ofrece el mejor equilibrio entre edición interactiva fácil y velocidad de ejecución?

    - ( ) a) Texto fuente puro sin preanálisis.
    - (x) b) Secuencia de componentes léxicas (tokens), dejando el análisis sintáctico y semántico para el momento de capturar la instrucción.
    - ( ) c) Código objeto binario enlazado dinámicamente.
    - ( ) d) Árbol sintáctico completo, ya que permite editar caracteres sueltos más fácilmente que el texto.

    > Correcta: b. El texto es fácil de editar pero obliga a repetir el análisis léxico en cada ejecución; el árbol sintáctico ejecuta directo sin reanálisis pero dificulta editar líneas; la secuencia de tokens equilibra ambos criterios. Fuente: Tema 10 (diap. 10).

32. En la máquina abstracta de Mini BASIC de las diapositivas 12-15, ¿qué componentes mantienen el estado de ejecución?

    - ( ) a) Un Display de profundidad 10 y un recolector de basura generacional.
    - (x) b) Memoria de código (`code`), contador de programa (`CP`), 26 celdas reales de datos (`'a'..'z'`) y variable `status` (`running`, `halted`, `failed`).
    - ( ) c) Una pila de registros de activación con enlaces de acceso y clausuras.
    - ( ) d) Una tabla de cuartetos y un grafo de inferencia de registros.

    > Correcta: b. Al ejecutar cada iteración, lee `code[CP]`, incrementa `CP` en 1, analiza con `analyze` y ejecuta el caso correspondiente (`CP` solo cambia de orden secuencial ante `goL` o `ifEREgoL`). Fuente: Tema 10 (diap. 12-15).

<!-- Tema 11: Generación de Código Objeto -->

33. ¿Cómo se localizan las proposiciones líderes al particionar código de tres direcciones en bloques básicos?

    - ( ) a) Solo son líderes las sentencias de asignación aritmética.
    - (x) b) Son líderes: (1) la primera proposición del código, (2) toda proposición destino de un salto, y (3) toda proposición inmediatamente posterior a un salto.
    - ( ) c) Únicamente las etiquetas declaradas en el área estática.
    - ( ) d) Cada tres instrucciones consecutivas forman un bloque básico fijo.

    > Correcta: b. Cada bloque básico va desde una proposición líder hasta la anterior a la siguiente líder (o fin del programa), garantizando entrada única al principio y salida única al final. Fuente: Tema 11 (diap. 8).

34. En el generador de código simple (Tema 11), ¿para qué sirven el Descriptor de Registros y el Descriptor de Direcciones?

    - ( ) a) El de registros guarda las variables globales estáticas y el de direcciones el tamaño del montículo.
    - (x) b) El Descriptor de Registros indica qué nombres contiene cada registro físico $R_i$ en ese instante, y el Descriptor de Direcciones dónde reside actualmente el valor válido de cada nombre (registro, pila o memoria).
    - ( ) c) Ambos guardan únicamente el costo en palabras de cada modo de direccionamiento.
    - ( ) d) Sirven para calcular los conjuntos `INICIALES` y `SEGUIDORES` de la gramática.

    > Correcta: b. En cada instrucción `X = Y op Z` se consultan ambos descriptores para reutilizar registros si los operandos están vivos en registro o mueren tras usarse, volcando a memoria al salir del bloque o antes de saltos. Fuente: Tema 11 (diap. 16-18).

35. Según el algoritmo de etiquetado de nodos de un GDA para minimizar registros (Tema 11, diap. 25), ¿qué etiqueta recibe un nodo binario interior con hijos de etiquetas $l_1$ y $l_2$?

    - ( ) a) Siempre $l_1 + l_2$.
    - (x) b) $\max(l_1, l_2)$ si $l_1 \neq l_2$, y $l_1 + 1$ si $l_1 = l_2$ (con hojas izquierdas a 1 y derechas a 0).
    - ( ) c) $\min(l_1, l_2)$ en todos los casos.
    - ( ) d) Siempre $1$ si es suma y $2$ si es resta.

    > Correcta: b. En la Fase 2 del algoritmo se evalúa primero el hijo con mayor etiqueta, porque tras resolverlo deja su resultado en un único registro liberando el resto para el hijo más ligero. Fuente: Tema 11 (diap. 25-26).

36. ¿En qué se basan los Generadores de Generadores de Código (GGC) y cómo se enlazan con el análisis sintáctico?

    - ( ) a) En ejecutar el código intermedio mediante un intérprete iterativo.
    - (x) b) En sistemas de reescritura sobre árboles GDA (`Sustitución <- Plantilla { Acción }`); al escribir el GDA en notación prefija, las plantillas se convierten en reglas gramaticales dirigidas por sintaxis.
    - ( ) c) En asignar colores aleatorios al árbol de dominación.
    - ( ) d) En expandir todas las llamadas recursivas en tiempo de análisis léxico.

    > Correcta: b. Cada regla reduce un patrón de árbol del GDA a un registro o memoria emitiendo ensamblador (Ejemplos 11.8-11.10). Fuente: Tema 11 (diap. 27-33).

<!-- Tema 12: Optimización de Código -->

37. ¿Qué requisitos debe cumplir toda transformación de optimización y qué caracteriza a la optimización de mirilla (*peephole*)?

    - ( ) a) Debe cambiar el significado del programa si con ello reduce el tamaño del binario.
    - (x) b) Debe ser medible, compensar el esfuerzo de compilación y preservar el significado; la optimización *peephole* inspecciona una ventana pequeña de instrucciones consecutivas para sustituirlas por menos instrucciones o más rápidas.
    - ( ) c) Solo actúa sobre el árbol sintáctico antes de crear la Tabla de Símbolos.
    - ( ) d) Consiste exclusivamente en eliminar las variables de tipo `real`.

    > Correcta: b. Los tres tipos de optimizadores son *peephole*, independiente de la máquina (reducción simple/plegado, temporales, redundancias, reducción de potencia, sacar invariantes de lazos) y dependiente de la máquina. Fuente: Tema 12 (diap. 2-5).

38. ¿Cuándo es una arista $(N, D)$ una **arista de retroceso** y cuándo un grafo de flujo es **reducible**?

    - ( ) a) Toda arista cuyo origen es mayor numéricamente que el destino es de retroceso, y todo grafo con ciclos es no reducible.
    - (x) b) $(N, D)$ es arista de retroceso si $D$ domina a $N$ ($D \mathbin{\text{dom}} N$); un grafo es reducible si las aristas de avance forman un grafo acíclico alcanzable desde el nodo inicial y las de retroceso tienen todas cabeza dominadora.
    - ( ) c) Un grafo es reducible solo si no contiene ningún bloque básico con más de dos sucesores.
    - ( ) d) $D$ domina a $N$ si existe al menos un camino desde el nodo inicial hasta $N$ que evite $D$.

    > Correcta: b. Cada arista de retroceso $(N, D)$ define un lazo natural cuyo encabezamiento único es $D$. Si un ciclo tiene dos puntos de entrada (como `1->2, 1->3, 2<->3`), ninguna cabeza domina a su cola y el grafo no es reducible. Fuente: Tema 12 (diap. 18-25).

39. Según la matriz de reglas de confluencia del Tema 12 (diap. 45), ¿qué pareja (dirección, operador de confluencia) corresponde a **Expresiones disponibles** frente a **Variables activas**?

    - ( ) a) Expresiones disponibles: atrás con $\bigcup$; Variables activas: adelante con $\bigcap$.
    - (x) b) Expresiones disponibles: hacia adelante con intersección ($\bigcap$); Variables activas: hacia atrás con unión ($\bigcup$).
    - ( ) c) Ambas son hacia adelante con unión ($\bigcup$).
    - ( ) d) Ambas son hacia atrás con intersección ($\bigcap$).

    > Correcta: b. Resumen completo (diap. 45): adelante + $\bigcup$ = alcance de definiciones; adelante + $\bigcap$ = expresiones disponibles y copias disponibles; atrás + $\bigcup$ = variables activas, usos alcanzados y cadenas def-uso; atrás + $\bigcap$ = expresiones muy ocupadas. Fuente: Tema 12 (diap. 45).

40. Para **expresiones muy ocupadas** (Relación 5, Ej. 14), ¿qué dirección de propagación y operador de confluencia se utilizan?

    - ( ) a) Hacia adelante con unión ($\bigcup$).
    - (x) b) Hacia atrás con intersección ($\bigcap$).
    - ( ) c) Hacia adelante con intersección ($\bigcap$).
    - ( ) d) Hacia atrás con unión ($\bigcup$).

    > Correcta: b. Una expresión está muy ocupada en $p$ si se evalúa en *todos* los caminos futuros desde $p$ antes de redefinir sus operandos: mirar hacia el futuro implica análisis hacia atrás (usando sucesores), y exigir todos los caminos implica intersección ($\bigcap$). Fuente: Tema 12 (diap. 45) y Relación 5 (Ej. 14).
