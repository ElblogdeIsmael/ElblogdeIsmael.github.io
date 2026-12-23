# Estructura del examen y método de respuesta

La segunda parte de la asignatura abarca del tema 7 al 12. Se evalúa con preguntas de teoría que se responden por escrito y con problemas. El modelo de examen de referencia contiene cinco preguntas de teoría, repartidas entre los temas 7, 8, 9 y 10, y dos problemas de acciones semánticas del tema 7.

## Preguntas por prioridad

La prioridad alta corresponde a preguntas que aparecen en ese modelo de examen. La media, a cuestiones del mismo tipo que se deducen de los apartados principales del temario.

| Tema | Pregunta | Prioridad |
|:--|:----------------------------------------------|:--|
| 7 | Campos de la tabla de símbolos | Alta |
| 7 | Problemas de atributos en análisis ascendente | Alta |
| 8 | Código P: qué es y para qué se usa | Alta |
| 9 | Gestión estática: características y limitaciones | Alta |
| 9 | Registro de activación | Alta |
| 10 | Tipos de intérpretes, similitudes y diferencias | Alta |
| 7 | Gramáticas S-atribuidas y L-atribuidas | Media |
| 7 | Equivalencia de tipos estructural y de nombre | Media |
| 7 | Acciones en mitad de regla y contexto izquierdo en YACC | Media |
| 8 | Finalidad y tipos de lenguajes intermedios | Media |
| 9 | Enlace de control, enlace de acceso y display | Media |
| 9 | Cuestiones de diseño del mapa de memoria | Media |
| 9 | Gestión del montículo | Media |
| 10 | Cuándo conviene interpretar y cuándo compilar | Media |
| 11 | Problemas de la generación de código | Media |
| 12 | Optimizaciones locales y de bucles | Baja |

## Cómo redactar una respuesta de teoría

Las preguntas suelen empezar por "Comenta". Una respuesta completa tiene cuatro partes y cabe en media cara:

1. **Definición.** Una o dos frases que digan qué es el concepto y en qué fase interviene.
2. **Desarrollo.** Los elementos que lo componen, cada uno con su función. Aquí se concentra la mayor parte del contenido evaluable.
3. **Ejemplo.** Tres o cuatro líneas de código, una tabla pequeña o un esquema.
4. **Limitación o comparación.** Qué no permite, o en qué se diferencia de la alternativa.

> **Error habitual.** Enumerar los elementos sin explicar su función. En la pregunta sobre los campos de la tabla de símbolos, escribir solo "dirección, tipo, dimensiones" deja sin responder para qué se guarda cada dato.

## Cómo abordar un problema de acciones semánticas

1. Leer las **restricciones** antes que la gramática: tipo de análisis, tipos permitidos para los atributos y posición de las acciones.
2. Escribir en una frase qué representa cada atributo. Por ejemplo, "`X.na` es el número de letras a generadas por `X`".
3. Decidir el sentido de la información. Si el dato sube de los hijos al padre, el atributo es sintetizado. Si un símbolo necesita un dato situado a su izquierda o en su padre, es heredado.
4. Asignar una acción a **todas** las producciones, incluidas las que derivan $\lambda$.
5. Comprobar el resultado con una cadena corta que pertenezca al lenguaje. Conviene confirmar primero que la gramática la genera.
