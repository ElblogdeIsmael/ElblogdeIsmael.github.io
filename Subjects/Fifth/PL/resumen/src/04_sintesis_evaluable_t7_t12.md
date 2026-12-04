# Síntesis Evaluable de los Temas 7 a 12

Este bloque recoge los puntos concretos que más se repiten en los exámenes escritos de la segunda parte (ordinaria de enero) junto con las comprobaciones prácticas habituales en problemas de análisis semántico y generación de código intermedio.

## 1. Preguntas cortas de teoría más preguntadas en UGR

1. **Tabla de símbolos (T7):** campos habituales (símbolo fijo o variable con `Inicio` y `Longitud`, dirección o par `bloque + dirección`, tipo, número de dimensiones o parámetros, lista cruzada de referencias, puntero de orden), operaciones (`CREAR`, `INSERTAR`, `CONSULTAR`, `MODIFICAR`, `CREAR SUBTABLAS`) y diferencia entre declaración explícita e implícita, así como organización con pila (`Set` y `Reset`) en lenguajes con bloques.
2. **Gramáticas atribuidas y YACC (T7):** atributos sintetizados frente a heredados; gramáticas S-atribuidas frente a L-atribuidas; por qué un atributo heredado en la parte izquierda no se evalúa directamente al reducir en ascendente; los tres problemas de intercalar acciones en mitad de una regla YACC (creación de no terminal vacío `$$1`, imposibilidad de leer sintetizados de la derecha, dependencia temporal y desplazamiento de `$n`).
3. **Equivalencia de tipos (T7):** equivalencia estructural (por constructores o GDA, expandiendo nombres) frente a equivalencia de nombre (`type A = ...; type B = ...` son incompatibles), con ejemplo práctico en Pascal o C.
4. **Comprobaciones semánticas (T7):** estáticas (compilación: tipo, unicidad, relación de nombres) frente a dinámicas (ejecución).
5. **Lenguajes intermedios (T8):** misión (descomponer expresiones y sentencias complejas), ventajas y desventajas; diferencia entre tercetos, tercetos indirectos y cuartetos con ejemplo (`d = a + b * c`); los dos métodos de traducción lógica (representación numérica frente a control de flujo); qué es el Código P y para qué sirve.
6. **Organización de la memoria (T9):** las 7 decisiones del mapa de memoria; estructura completa del Registro de Activación (7 campos); características y limitaciones de la gestión estática; similitudes y diferencias entre enlace de control y enlace de acceso; Display frente a enlace de acceso; clausuras `<ipa, ep>` para procedimientos como parámetros; estrategias de gestión del montículo (bloques fijos, variables, *first-fit*, bordes marcados) y liberación (contador de referencias, *garbage collection*, compactación); los cinco mecanismos de paso de parámetros.
7. **Intérpretes (T10):** cuándo usar intérprete frente a compilador; tipos de intérpretes (iterativo frente a recursivo), similitudes y diferencias; los tres formatos en memoria de Mini BASIC (texto, tokens, árbol sintáctico).
8. **Código objeto y optimización (T11-T12):** reglas de proposiciones líderes en bloques básicos; Descriptor de Registros frente a Descriptor de Direcciones; etiquetado de Ershov/Sethi-Ullman para minimizar registros; reglas de reescritura GGC; dominancia, aristas de retroceso y grafos reducibles; dirección y operador de confluencia de cada análisis de flujo de datos.

## 2. Lista de comprobación para problemas escritos

### Problemas de Análisis Semántico (Tema 7)

- **Restricciones del enunciado:** comprobar si prohíbe acciones intercaladas ("solo en el extremo derecho"), qué tipos de atributos permite (por ejemplo solo `entero` y `lógico`), o si obliga a disparar `trata_error` desde una regla específica.
- **Análisis ascendente:** si solo hay atributos sintetizados, basta una gramática S-atribuida con acciones al final. Si hace falta propagar hacia abajo o de izquierda a derecha sin poder esperar a la raíz (como el tipo de apertura hacia `Mas -> Fin`), usar atributos heredados L-atribuidos o variable local auxiliar si las construcciones no se anidan.
- **No olvidar inicializar al bajar:** en producciones recursivas con atributo heredado (como `A -> x A1`), hay que copiar explícitamente `{ A1.p = A.p; }` antes de `A1` aunque el valor no cambie.
- **Coerciones y tipo `ERROR`:** propagar `ERROR` hacia arriba en toda operación binaria o unaria para evitar cascadas de falsos mensajes, y recordar que la coerción `entero -> real` es asimétrica (no va de `real` a `entero`).

### Problemas de Código Intermedio (Tema 8)

- **Cuartetos frente a esquema de traducción:** en `E -> E1 op E2` con acciones, usar siempre `E.lugar = tempnuevo()` y concatenar `E1.codigo || E2.codigo || gen(...)` (en evaluación numérica o aritmética).
- **Control de flujo en una pasada (*backpatching*):** sintetizar `listaverdad`, `listafalso` y `S.siguiente` (lista de saltos pendientes), usar marcadores `M -> epsilon { M.quad = sig_inst; }` y rellenar con `completa(lista, M.quad)` al conocer las direcciones.
- **Control de flujo en dos pasadas o con etiquetas simbólicas:** heredar `E.verdadera`, `E.falsa` y `S.siguiente` pasando por `etiqnueva()`, y recordar que `not E1` simplemente invierte `E.verdadera` y `E.falsa`.
