# Repaso final

## Definiciones

| Concepto | Definición breve |
|:---------------------|:-----------------------------------------------|
| Tabla de símbolos | Registro de los nombres del programa y sus atributos |
| Atributo sintetizado | Se calcula a partir de los hijos |
| Atributo heredado | Se calcula a partir del padre o de los hermanos |
| Gramática S-atribuida | Todos sus atributos son sintetizados |
| Gramática L-atribuida | Los heredados dependen solo del padre y de la izquierda |
| Coerción | Conversión de tipo implícita |
| Lenguaje intermedio | Representación independiente de la máquina |
| Código P | Lenguaje de una máquina abstracta de pila |
| Registro de activación | Información de una ejecución de un procedimiento |
| Display | Array de punteros a registros por nivel de anidamiento |
| Clausura | Par de puntero a código y puntero a ambiente |
| Referencia colgante | Puntero a memoria ya liberada |
| Bloque básico | Secuencia sin saltos intermedios |
| Líder | Primera proposición de un bloque básico |
| Lazo natural | Lazo con una única entrada, definido por un arco de retroceso |

## Listas

- **Campos de la tabla de símbolos:** símbolo, dirección, tipo, número de dimensiones o parámetros, lista cruzada de referencias y puntero de orden.
- **Operaciones de la tabla:** crear, insertar, consultar, modificar, crear subtablas; con bloques, `Set` y `Reset`.
- **Campos del registro de activación:** valor devuelto, parámetros, enlace de control, enlace de acceso, estado de la máquina, datos locales y temporales.
- **Limitaciones de la gestión estática:** tamaños conocidos al compilar, sin recursividad y sin datos dinámicos.
- **Comprobaciones estáticas:** de tipos, de unicidad y de relación de nombres.
- **Constructores de tipos:** array, producto, registro, puntero y función.
- **Lenguajes intermedios:** árbol, GDA, posfija, máquina abstracta y n-tuplas.
- **Gestión del montículo:** bloques fijos, bloques variables, primero apto y bordes marcados.
- **Recuperación de memoria:** contador de referencias, recolector de basura y compactación.
- **Paso de parámetros:** valor, referencia, resultado, valor-resultado y nombre.
- **Representación en un intérprete:** texto, secuencia de símbolos y árbol sintáctico.
- **Optimización de lazos:** traslado de código, reducción de intensidad y eliminación de variables de inducción.

## Diferencias

| Pareja | Diferencia |
|:-------------------------|:-------------------------------------------|
| Equivalencia estructural y de nombre | Compara la forma del tipo; exige el mismo nombre |
| Tercetos y cuartetos | Resultado por posición; resultado explícito |
| Representación numérica y control de flujo | Evalúa todo; permite cortocircuito |
| Enlace de control y de acceso | Señala al llamador; señala al que lo contiene |
| Intérprete iterativo y recursivo | Instrucciones primitivas; instrucciones compuestas |
| Expresión disponible y variable activa | Adelante con intersección; atrás con unión |

## Antes de entregar un problema de atributos

- ¿Todas las producciones tienen la acción que necesitan, incluida $\lambda$?
- ¿Los atributos son de los tipos permitidos?
- ¿Las acciones están donde exige el enunciado?
- ¿Cada atributo heredado se calcula antes de su símbolo?
- ¿Se ha probado una cadena que pertenece al lenguaje?
