# Procesadores de Lenguajes · Test de la ordinaria (temas 7 a 12)

* **Autor:** Ismael Sallami Moreno
* **Descripción:** 50 preguntas de aplicación sobre análisis semántico, lenguajes intermedios, organización de la memoria, intérpretes, generación de código objeto y optimización. Cada respuesta incluye su justificación.
* **Titulación:** Doble Grado en Ingeniería Informática y ADE (UGR) · Procesadores de Lenguajes

<!-- Tema 7: Análisis semántico -->

1. En la gramática `S -> may X | X | dig Y`, `X -> X min | lambda`, `Y -> dig Y | lambda`, ¿cuál de estas entradas pertenece al lenguaje?

    - ( ) a) `bcAa`.
    - (x) b) `Bcaa`.
    - ( ) c) `Ab7`.
    - ( ) d) `7ab`.

    > Correcta: b. La mayúscula solo puede aparecer al principio, seguida de minúsculas, y los dígitos no se mezclan con letras. Tema 7.

2. Con esa gramática, ¿qué valor debe tener `S.na`, número de letras a o A, para la entrada `Abaca`?

    - ( ) a) 2.
    - ( ) b) 5.
    - ( ) c) 4.
    - (x) d) 3.

    > Correcta: d. `X` acumula 2 por las dos minúsculas a, y la mayúscula inicial A añade 1. Tema 7.

3. En `Lis -> Ini elem Mas`, `Mas -> Fin`, se quiere comparar apertura y cierre dentro de `Mas -> Fin`. ¿Qué atributo se necesita?

    - (x) a) Uno heredado en `Mas`, calculado a partir de `Ini`.
    - ( ) b) Uno sintetizado en `Mas`, calculado a partir de `Fin`.
    - ( ) c) Uno heredado en `Ini`, calculado a partir de `Fin`.
    - ( ) d) Uno sintetizado en `Lis`, calculado a partir de `Mas`.

    > Correcta: a. La apertura está a la izquierda de `Mas`. El dato debe transmitirse hacia abajo para que esté disponible al reducir `Mas -> Fin`. Tema 7.

4. ¿Qué ocurre con `$3` en la regla YACC `A : B { $$ = 1; } C D { x = $3; } ;`?

    - ( ) a) Es el atributo de `D`, porque las acciones no ocupan posición.
    - ( ) b) Es el valor de la acción intermedia.
    - (x) c) Es el atributo de `C`, porque la acción intermedia ocupa la posición 2.
    - ( ) d) Provoca un error, porque solo hay tres símbolos.

    > Correcta: c. YACC sustituye la acción por un no terminal vacío que ocupa una posición: `B` es `$1`, la acción `$2`, `C` es `$3` y `D`, `$4`. Tema 7.

5. En una declaración `D -> T L`, `L -> L , id | id`, analizada con YACC, ¿qué contiene `$0` al reducir `L : ID`?

    - ( ) a) El atributo de `D`.
    - ( ) b) El atributo del propio `ID`.
    - (x) c) El atributo de `T`.
    - ( ) d) El atributo de la coma.

    > Correcta: c. `$0` es el símbolo situado en la pila justo a la izquierda del no terminal que se reduce, que en este caso es `T`. Tema 7.

6. Una gramática solo tiene atributos sintetizados. ¿Qué puede afirmarse?

    - (x) a) Es S-atribuida y también L-atribuida.
    - ( ) b) Es S-atribuida y no puede ser L-atribuida.
    - ( ) c) Es L-atribuida, pero no S-atribuida.
    - ( ) d) No puede evaluarse en un análisis ascendente.

    > Correcta: a. Es S-atribuida por definición, y cumple la condición de las L-atribuidas porque no tiene atributos heredados que la incumplan. Tema 7.

7. En `A -> X1 X2 X3`, ¿qué dependencia de un atributo heredado de `X2` impide que la gramática sea L-atribuida?

    - ( ) a) Que dependa de un atributo de `X1`.
    - ( ) b) Que dependa de un atributo heredado de `A`.
    - ( ) c) Que dependa a la vez de `X1` y de `A`.
    - (x) d) Que dependa de un atributo de `X3`.

    > Correcta: d. Los heredados solo pueden depender del padre y de los símbolos situados a su izquierda. Tema 7.

8. ¿Qué falla en el esquema `S -> A B { B.her = A.num }`, `B -> b { print(B.her) }`?

    - ( ) a) `A.num` no puede usarse fuera de `A`.
    - (x) b) `B.her` se imprime antes de haber recibido valor.
    - ( ) c) `B.her` debería ser sintetizado en `S`.
    - ( ) d) Una acción no puede situarse al final de una producción.

    > Correcta: b. El atributo heredado de `B` debe calcularse en una acción situada antes de `B`. Tema 7.

9. Con `type t1 = array[1..10] of integer; t2 = array[1..10] of integer; var a: t1; b: t2;`, ¿son equivalentes los tipos de `a` y `b`?

    - ( ) a) Sí de nombre, no de forma estructural.
    - (x) b) Sí de forma estructural, no de nombre.
    - ( ) c) Sí en ambos casos.
    - ( ) d) No en ninguno de los dos casos.

    > Correcta: b. Tienen la misma estructura y nombres distintos. La equivalencia de nombre exige que las expresiones de tipo sean idénticas. Tema 7.

10. ¿Qué entradas elimina la operación `Reset` de la tabla de símbolos?

    - ( ) a) Todas las de la tabla.
    - ( ) b) Solo la última insertada.
    - ( ) c) Las que no se han consultado.
    - (x) d) Las situadas por encima de la última marca.

    > Correcta: d. `Reset` indica el fin de un bloque y descarta los símbolos declarados desde su `Set`. Tema 7.

11. En un lenguaje con declaración explícita se usa un identificador no declarado. ¿Cómo se detecta?

    - (x) a) La operación de consulta no encuentra la entrada.
    - ( ) b) La operación de inserción falla por duplicado.
    - ( ) c) El analizador sintáctico rechaza la sentencia.
    - ( ) d) La operación `Reset` no encuentra la marca.

    > Correcta: a. En una referencia solo se consulta. La sentencia puede ser sintácticamente correcta. Tema 7.

12. La tabla usa formato variable y el área auxiliar contiene `SUMA50`. ¿Qué par representa `50`?

    - ( ) a) (4, 5).
    - ( ) b) (5, 9).
    - (x) c) (5, 2).
    - ( ) d) (5, 4).

    > Correcta: c. El primer valor es la posición inicial, contando desde 1, y el segundo, la longitud: `SUMA` ocupa las posiciones 1 a 4 y `50` empieza en la 5, con 2 caracteres. Tema 7.

13. ¿Qué comprobación debe realizarse en tiempo de ejecución?

    - ( ) a) Que `a` y `b` tengan tipos compatibles.
    - ( ) b) Que `a` se haya declarado una sola vez.
    - (x) c) Que el divisor de `a / b` no sea cero, con `b` leída de teclado.
    - ( ) d) Que una función reciba el número correcto de argumentos.

    > Correcta: c. El valor de `b` solo se conoce al ejecutar. Las demás son comprobaciones estáticas. Tema 7.

14. Se ejecuta `2 + 3.5`. ¿Qué se denomina coerción?

    - (x) a) La conversión implícita del entero 2 en un valor real.
    - ( ) b) La elección de la suma de reales entre varias versiones de `+`.
    - ( ) c) La comprobación de que ambos operandos son numéricos.
    - ( ) d) La conversión del resultado que escribe el programador.

    > Correcta: a. La coerción es la conversión de tipo que realiza el traductor. La elección del operador es la resolución de la sobrecarga. Tema 7.

<!-- Tema 8: Lenguajes intermedios -->

15. ¿Qué calcula la secuencia `ldc 4`, `lod x`, `mpi`, `ldc 1`, `sbi`?

    - ( ) a) `1 - 4*x`.
    - ( ) b) `4*(x - 1)`.
    - ( ) c) `(4 - 1)*x`.
    - (x) d) `4*x - 1`.

    > Correcta: d. Tras `mpi` la pila contiene `4*x`; `sbi` resta el tope al elemento anterior. Tema 8.

16. ¿Por qué los cuartetos facilitan más la optimización que los tercetos?

    - ( ) a) Porque ocupan menos memoria.
    - (x) b) Porque mover una instrucción no obliga a cambiar referencias numéricas.
    - ( ) c) Porque no necesitan nombres temporales.
    - ( ) d) Porque admiten operadores ternarios.

    > Correcta: b. En los tercetos el resultado se referencia por posición, de modo que mover una instrucción altera las referencias. Tema 8.

17. En `E -> E1 or E2` con control de flujo, ¿qué etiqueta recibe `E1.falsa`?

    - ( ) a) `E.falsa`.
    - (x) b) Una etiqueta nueva, situada antes del código de `E2`.
    - ( ) c) `E.verdadera`.
    - ( ) d) La misma que `E2.verdadera`.

    > Correcta: b. Si `E1` es falsa todavía hay que evaluar `E2`. Tema 8.

18. En `E -> E1 and E2` con control de flujo, ¿qué etiqueta recibe `E1.falsa`?

    - ( ) a) Una etiqueta nueva, situada antes de `E2`.
    - ( ) b) `E.verdadera`.
    - ( ) c) `E2.verdadera`.
    - (x) d) `E.falsa`.

    > Correcta: d. Si `E1` es falsa, toda la expresión es falsa y no hace falta evaluar `E2`. Tema 8.

19. ¿Dónde se coloca la etiqueta de comienzo en la traducción de `while E do S1`?

    - (x) a) Antes del código que evalúa `E`.
    - ( ) b) Entre el código de `E` y el salto condicional.
    - ( ) c) Antes del código de `S1`.
    - ( ) d) Después del código de `S1`.

    > Correcta: a. La condición debe volver a evaluarse en cada iteración. Tema 8.

20. ¿Cuántos temporales nuevos crea el esquema básico, sin reutilizarlos, al traducir `a := b*c + d*e`?

    - ( ) a) 2.
    - ( ) b) 4.
    - (x) c) 3.
    - ( ) d) 5.

    > Correcta: c. Uno por cada operación binaria: dos productos y una suma. Tema 8.

21. ¿Qué instrucción representa la llamada a un procedimiento `p` con dos argumentos ya enviados?

    - ( ) a) `param p, 2`.
    - ( ) b) `return p, 2`.
    - (x) c) `call p, 2`.
    - ( ) d) `goto p, 2`.

    > Correcta: c. Los argumentos se envían con `param` y la llamada indica su número. Tema 8.

22. ¿Cuál es la principal razón histórica del código P?

    - (x) a) Facilitar el transporte de los compiladores de Pascal a distintas arquitecturas.
    - ( ) b) Acelerar la ejecución respecto al código máquina.
    - ( ) c) Eliminar el análisis semántico.
    - ( ) d) Sustituir la pila por registros.

    > Correcta: a. Bastaba con escribir un intérprete de la máquina P en la arquitectura nueva. Tema 8.

23. ¿Cuántos nodos suma tiene el GDA de `(a+b)*(a+b)`?

    - ( ) a) 2.
    - ( ) b) 3.
    - ( ) c) 4.
    - (x) d) 1.

    > Correcta: d. El GDA comparte las subexpresiones comunes. El árbol tendría dos. Tema 8.

<!-- Tema 9: Organización de la memoria -->

24. ¿Por qué la gestión estática no admite recursividad?

    - ( ) a) Porque no guarda la dirección de retorno.
    - (x) b) Porque cada procedimiento tiene un único registro de activación.
    - ( ) c) Porque los parámetros no se pueden evaluar.
    - ( ) d) Porque el área de código es de tamaño fijo.

    > Correcta: b. Dos activaciones simultáneas compartirían el registro y la segunda sobrescribiría los datos de la primera. Tema 9.

25. Con `int mcd(int u,int v){ if (v==0) return u; else return mcd(v,u%v); }`, ¿cuántos registros de `mcd` coexisten como máximo en `mcd(15,10)`?

    - ( ) a) 2.
    - (x) b) 3.
    - ( ) c) 4.
    - ( ) d) 1.

    > Correcta: b. Las activaciones son `mcd(15,10)`, `mcd(10,5)` y `mcd(5,0)`. Tema 9.

26. El programa `M` contiene a `A` y a `C`; `A` contiene a `B`. Si `B` llama a `C`, ¿a qué registro apunta el enlace de acceso de `C`?

    - ( ) a) Al de `B`.
    - ( ) b) Al de `A`.
    - ( ) c) Al del propio `C`.
    - (x) d) Al de `M`.

    > Correcta: d. El enlace de acceso señala al procedimiento que contiene la declaración. El de control señalaría a `B`. Tema 9.

27. En el caso anterior, ¿a qué registro apunta el enlace de control de `C`?

    - (x) a) Al de `B`.
    - ( ) b) Al de `M`.
    - ( ) c) Al de `A`.
    - ( ) d) A ninguno, porque no son anidados.

    > Correcta: a. El enlace de control señala al llamador. Tema 9.

28. Se accede desde un procedimiento de profundidad 4 a una variable declarada en el de profundidad 2. ¿Cuántos enlaces de acceso se siguen?

    - ( ) a) 1.
    - ( ) b) 4.
    - (x) c) 2.
    - ( ) d) 3.

    > Correcta: c. Se sigue un enlace por cada nivel de diferencia. Con display se haría un solo acceso, a `d[2]`. Tema 9.

29. ¿Qué problema tiene `int *f(void){ int x; return &x; }`?

    - ( ) a) Provoca fragmentación del montículo.
    - ( ) b) Impide calcular el enlace de control.
    - (x) c) Devuelve una referencia colgante.
    - ( ) d) Reserva memoria que nunca se libera.

    > Correcta: c. Al terminar `f` se elimina su registro y la dirección deja de ser válida. Tema 9.

30. Con `i = 1` global y `procedure p(x) begin x := x+1; i := i+10 end`, ¿cuánto vale `i` tras `p(i)` con paso por referencia?

    - (x) a) 12.
    - ( ) b) 11.
    - ( ) c) 2.
    - ( ) d) 1.

    > Correcta: a. `x` e `i` son la misma posición: 1 + 1 + 10. Tema 9.

31. En el caso anterior, ¿cuánto vale `i` con paso por valor-resultado?

    - ( ) a) 12.
    - ( ) b) 11.
    - ( ) c) 1.
    - (x) d) 2.

    > Correcta: d. La copia `x` vale 2 y se escribe en `i` al terminar, sobrescribiendo el 11. Tema 9.

32. ¿Qué técnica une los bloques libres contiguos al liberar memoria?

    - ( ) a) Primero apto.
    - (x) b) Bordes marcados.
    - ( ) c) Bloques fijos.
    - ( ) d) Contador de referencias.

    > Correcta: b. Las marcas de inicio y fin permiten detectar si los vecinos están libres. Tema 9.

33. ¿Qué contiene una clausura?

    - ( ) a) Los parámetros y el valor devuelto.
    - (x) b) Un apuntador al código y otro al ambiente.
    - ( ) c) El enlace de control y la dirección de retorno.
    - ( ) d) El código del procedimiento y sus temporales.

    > Correcta: b. El segundo apuntador permite resolver las referencias no locales de un procedimiento recibido como parámetro. Tema 9.

34. Un lenguaje no tiene recursividad ni memoria dinámica, y todos los tamaños se conocen al compilar. ¿Qué organización es suficiente?

    - ( ) a) Pila con enlaces de acceso.
    - ( ) b) Montículo con recolección de basura.
    - ( ) c) Pila con display.
    - (x) d) Estática.

    > Correcta: d. No se necesita más de un registro por procedimiento, como en Fortran 77. Tema 9.

35. Se tiene `static int x` dentro de una función de C. ¿Dónde se almacena?

    - (x) a) En el área global o estática.
    - ( ) b) En el registro de activación de la función.
    - ( ) c) En el montículo.
    - ( ) d) En el campo de temporales.

    > Correcta: a. Conserva su valor entre llamadas, por lo que no puede eliminarse con el registro. Tema 9.

<!-- Tema 10: Intérpretes -->

36. Un lenguaje incluye bucles que contienen otras instrucciones. ¿Qué tipo de intérprete necesita?

    - ( ) a) Iterativo con almacenamiento en forma de texto.
    - ( ) b) Iterativo con secuencia de símbolos.
    - (x) c) Recursivo.
    - ( ) d) Cualquiera, porque no influye.

    > Correcta: c. Las instrucciones compuestas requieren que el intérprete se llame a sí mismo para ejecutar sus partes. Tema 10.

37. ¿Cuándo detecta un intérprete iterativo un error sintáctico en la última instrucción?

    - ( ) a) Antes de ejecutar la primera.
    - ( ) b) Al cargar el programa como árbol.
    - (x) c) Cuando llega a esa instrucción, después de ejecutar las anteriores.
    - ( ) d) Nunca, porque no realiza análisis.

    > Correcta: c. Analiza cada instrucción justo antes de ejecutarla. Tema 10.

38. ¿Qué representación en memoria permite la ejecución más inmediata?

    - (x) a) Árbol sintáctico.
    - ( ) b) Texto.
    - ( ) c) Secuencia de símbolos.
    - ( ) d) Las tres requieren el mismo trabajo.

    > Correcta: a. El análisis ya se ha realizado. A cambio, la edición es difícil. Tema 10.

39. ¿En qué situación es preferible un compilador?

    - ( ) a) Un entorno interactivo de consulta.
    - ( ) b) Un programa que se ejecutará una sola vez.
    - ( ) c) Un lenguaje de órdenes sencillo.
    - (x) d) Un programa en producción cuyos bucles se ejecutan millones de veces.

    > Correcta: d. El coste del análisis se paga una vez y el código objeto se ejecuta directamente. Tema 10.

<!-- Tema 11: Generación de código objeto -->

40. ¿Cuál es el coste de `ADD 8(R1),R0`?

    - ( ) a) 1.
    - (x) b) 2.
    - ( ) c) 3.
    - ( ) d) 4.

    > Correcta: b. Una palabra por la instrucción y otra por la constante 8. Tema 11.

41. ¿Qué proposición es siempre líder?

    - ( ) a) La que precede a un salto.
    - (x) b) La que sigue inmediatamente a un salto.
    - ( ) c) La que asigna un temporal.
    - ( ) d) La última del programa.

    > Correcta: b. También lo son la primera del programa y los destinos de salto. Tema 11.

42. En `a=b+c; b=a-d; c=b+c; d=a-d`, ¿qué simplificación es correcta?

    - ( ) a) Sustituir la tercera por `c=a`.
    - ( ) b) Sustituir la segunda por `b=d`.
    - ( ) c) Eliminar la primera.
    - (x) d) Sustituir la cuarta por `d=b`.

    > Correcta: d. `a` y `d` no cambian entre la segunda y la cuarta. En la tercera, `b` ya ha cambiado y `b+c` no es la misma expresión. Tema 11.

43. Un nodo tiene dos hijos con etiquetas 2 y 2. ¿Cuántos registros necesita como mínimo?

    - (x) a) 3.
    - ( ) b) 2.
    - ( ) c) 4.
    - ( ) d) 1.

    > Correcta: a. Con etiquetas iguales se suma 1, porque hay que conservar el primer resultado mientras se calcula el segundo. Tema 11.

44. En la coloración de grafos, ¿qué representa el número de colores?

    - ( ) a) Los registros simbólicos utilizados.
    - ( ) b) Los bloques básicos.
    - (x) c) Los registros físicos disponibles.
    - ( ) d) Las variables activas.

    > Correcta: c. Dos registros simbólicos unidos por un arco no pueden recibir el mismo color. Tema 11.

45. ¿Qué indica el descriptor de direcciones?

    - ( ) a) Qué contiene cada registro.
    - ( ) b) Qué instrucción se ejecuta a continuación.
    - (x) c) Dónde se encuentra el valor actual de cada nombre.
    - ( ) d) Qué bloque precede a otro.

    > Correcta: c. El contenido de los registros lo describe el descriptor de registros. Tema 11.

46. ¿Qué salida del generador de código permite compilar por separado y enlazar después?

    - (x) a) Lenguaje máquina relocalizable.
    - ( ) b) Lenguaje máquina absoluto.
    - ( ) c) Código de tres direcciones.
    - ( ) d) Código P.

    > Correcta: a. El absoluto usa posiciones fijas y se ejecuta de inmediato. Tema 11.

<!-- Tema 12: Optimización de código -->

47. En un lazo se ejecuta `j = j - 1; t = 4 * j`. ¿Qué transformación lo sustituye por `t = t - 4`?

    - ( ) a) Traslado de código.
    - ( ) b) Propagación de copias.
    - ( ) c) Eliminación de código inactivo.
    - (x) d) Reducción de intensidad.

    > Correcta: d. Un producto se reemplaza por una resta, tras inicializar `t = 4 * j` antes del lazo. Tema 12.

48. ¿Qué análisis se realiza hacia atrás y con unión?

    - ( ) a) Expresiones disponibles.
    - (x) b) Variables activas.
    - ( ) c) Alcance de definiciones.
    - ( ) d) Copias disponibles.

    > Correcta: b. El valor de una variable interesa si se usa en algún camino posterior. Tema 12.

49. ¿Por qué las expresiones disponibles se combinan con intersección?

    - ( ) a) Porque basta con que se calculen en un camino.
    - (x) b) Porque deben haberse calculado en todos los caminos que llegan al punto.
    - ( ) c) Porque se recorren los sucesores.
    - ( ) d) Porque cada bloque tiene un solo predecesor.

    > Correcta: b. Si faltara en algún camino, reutilizar el valor produciría un resultado incorrecto. Tema 12.

50. Un arco va de N a D. ¿Cuándo es de retroceso?

    - ( ) a) Cuando N domina a D.
    - ( ) b) Cuando N y D son el mismo bloque inicial.
    - ( ) c) Cuando D no tiene más predecesores.
    - (x) d) Cuando D domina a N.

    > Correcta: d. D es entonces el encabezamiento de un lazo natural. Tema 12.
