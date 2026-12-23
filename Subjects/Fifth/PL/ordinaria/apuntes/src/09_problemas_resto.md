# Problemas de los temas 8 a 12

## Problema 1. Código de tres direcciones

> **Enunciado.** Traduzca a código de tres direcciones `while (a < b and c != 0) { a := a + c * 2; }` con control de flujo.

```text
comienzo:  if a < b goto L1
           goto despues
L1:        if c <> 0 goto cuerpo
           goto despues
cuerpo:    t1 := c * 2
           t2 := a + t1
           a  := t2
           goto comienzo
despues:
```

En un `and`, el primer operando tiene como destino verdadero el código del segundo (`L1`) y como destino falso, el de la expresión completa (`despues`). Los saltos condicionales al destino inmediato pueden invertirse en una optimización posterior.

## Problema 2. Un condicional con or

> **Enunciado.** Traduzca `if (x > 0 or y > 0) z := 1; else z := x * y;`.

```text
           if x > 0 goto verdad
           goto L1
L1:        if y > 0 goto verdad
           goto falso
verdad:    z := 1
           goto siguiente
falso:     t1 := x * y
           z := t1
siguiente:
```

Si `x > 0` se cumple, no se evalúa `y > 0`.

## Problema 3. Código P

> **Enunciado.** Traduzca `(a + 2) * (b - c)` y muestre la pila para a = 3, b = 9, c = 4.

| Instrucción | Pila |
|:----------|:-----------|
| `lod a` | 3 |
| `ldc 2` | 3, 2 |
| `adi` | 5 |
| `lod b` | 5, 9 |
| `lod c` | 5, 9, 4 |
| `sbi` | 5, 5 |
| `mpi` | 25 |

El orden de las instrucciones coincide con la notación posfija `a 2 + b c - *`.

## Problema 4. Pila de registros de activación

> **Enunciado.** Indique la secuencia de activaciones del programa y el valor de las dos variables `x` al terminar.

```c
int x = 2;
void g(int m);
void f(int n) { static int x = 1; g(n); x--; }
void g(int m) { int y = m - 1; if (y > 0) { f(y); x--; g(y); } }
int main() { g(x); return 0; }
```

La `x` global y la `x` estática de `f` están en el área global y conservan su valor entre llamadas. En `g`, el nombre `x` se refiere a la global.

| Paso | Registros en la pila (tope a la derecha) | `x` global | `x` de `f` |
|:-----------------|:-------------------------|:----:|:----:|
| `main` llama a `g(2)` | `main`, `g(2)` | 2 | 1 |
| `g(2)` llama a `f(1)` | `main`, `g(2)`, `f(1)` | 2 | 1 |
| `f(1)` llama a `g(1)` | `main`, `g(2)`, `f(1)`, `g(1)` | 2 | 1 |
| Retornan `g(1)` y `f(1)` | `main`, `g(2)` | 2 | 0 |
| `g(2)` ejecuta `x--` | `main`, `g(2)` | 1 | 0 |
| `g(2)` llama a `g(1)` | `main`, `g(2)`, `g(1)` | 1 | 0 |

En `g(1)` se obtiene `y` = 0 y no hay más llamadas. Al terminar, la global vale 1 y la estática, 0. En el árbol de activación, `main` tiene como hijo a `g(2)`; este, a `f(1)` y `g(1)`; y `f(1)`, a otro `g(1)`.

## Problema 5. Enlaces de acceso y display

> **Enunciado.** Un programa `M` contiene los procedimientos `A` y `C`, y `A` contiene a `B`. Se produce la secuencia de llamadas `M`, `A`, `B`, `C`. Indique los enlaces de cada registro y el display al ejecutar `B`.

| Registro | Profundidad | Enlace de control | Enlace de acceso |
|:------|:------:|:----------|:----------|
| `M` | 1 | | |
| `A` | 2 | `M` | `M` |
| `B` | 3 | `A` | `A` |
| `C` | 2 | `B` | `M` |

`C` es llamado por `B`, a quien apunta su enlace de control, y está declarado en `M`, a quien apunta el de acceso. Durante la ejecución de `B`, `d[1]` apunta a `M`, `d[2]` a `A` y `d[3]` a `B`. Al llamar a `C`, `d[2]` pasa a señalar el registro de `C`; al retornar, recupera el de `A`.

## Problema 6. Bloques básicos y grafo de flujo

> **Enunciado.** Determine los bloques básicos y el grafo de flujo.

```text
(1)  s = 0
(2)  i = 1
(3)  if i > n goto (9)
(4)  t1 = 4 * i
(5)  t2 = a[t1]
(6)  s = s + t2
(7)  i = i + 1
(8)  goto (3)
(9)  write s
```

Líderes: (1) por ser la primera, (3) y (9) por ser destino de un salto y (4) por seguir a un salto. La proposición (9) también sigue a un salto.

| Bloque | Proposiciones | Sucesores |
|:----:|:-----------|:----------|
| B1 | 1 y 2 | B2 |
| B2 | 3 | B3, B4 |
| B3 | 4 a 8 | B2 |
| B4 | 9 | |

El arco de B3 a B2 es de retroceso, porque B2 domina a B3. Define el lazo natural formado por B2 y B3, con encabezamiento en B2.

Dentro del lazo puede aplicarse reducción de intensidad. Se inicializa `t1 = 4` antes de B2, se elimina (4) y se añade `t1 = t1 + 4` junto a `i = i + 1`.

## Problema 7. Generación de código y coste

> **Enunciado.** Genere código para `x = (a + b) * (c - d)` con dos registros y calcule su coste. Solo `x` se usa después.

```text
t1 = a + b      MOV a,R0      coste 2
                ADD b,R0      coste 2
t2 = c - d      MOV c,R1      coste 2
                SUB d,R1      coste 2
x  = t1 * t2    MUL R1,R0     coste 1
                MOV R0,x      coste 2
```

El coste total es 11. Con un solo registro habría que guardar `t1` en memoria y recuperarlo después.

En el etiquetado del árbol, `a` y `c` reciben 1, y `b` y `d` reciben 0. Los nodos `t1` y `t2` reciben 1. Como son iguales, la raíz recibe 2, que es el número mínimo de registros.

## Problema 8. GDA de un bloque

> **Enunciado.** Construya el GDA de `a=b+c; b=a-d; c=b+c; d=a-d` y optimice el bloque.

| Proposición | Nodo | Identificadores |
|:--------|:------------------------------|:------------|
| `a=b+c` | n1: suma de las hojas `b0` y `c0` | `a` |
| `b=a-d` | n2: resta de n1 y `d0` | `b` |
| `c=b+c` | n3: suma de n2 y `c0` | `c` |
| `d=a-d` | Ya existe: n2 | `b`, `d` |

La cuarta proposición reutiliza n2, porque `a` y `d` no han cambiado desde la segunda. La tercera necesita un nodo nuevo, ya que `b` representa ahora a n2 y no a la hoja `b0`. El bloque resultante es `a=b+c; b=a-d; c=b+c; d=b`.

## Problema 9. Alcance de definiciones

> **Enunciado.** Calcule qué definiciones alcanzan la entrada de cada bloque. Los arcos son B1 a B2, B2 a B3, B3 a B4 y B4 a B2.

```text
B1: d1: i = m - 1     B2: d3: i = i + 1
    d2: j = n         B3: d4: j = j - 1
                      B4: d5: i = u
```

Cada definición desactiva las demás definiciones de la misma variable. Las de `i` son d1, d3 y d5. Las de `j` son d2 y d4.

| Bloque | `gen` | `desact` |
|:---:|:---------|:------------|
| B1 | d1, d2 | d3, d4, d5 |
| B2 | d3 | d1, d5 |
| B3 | d4 | d2 |
| B4 | d5 | d1, d3 |

Se aplica $ent(B) = \bigcup sal(P)$ para los predecesores y $sal(B) = (ent(B) - desact(B)) \cup gen(B)$:

| Bloque | `ent`, 1.ª | `sal`, 1.ª | `ent`, final | `sal`, final |
|:---:|:-----------|:---------|:---------------|:------------|
| B1 | $\emptyset$ | d1, d2 | $\emptyset$ | d1, d2 |
| B2 | d1, d2, d5 | d2, d3 | d1, d2, d4, d5 | d2, d3, d4 |
| B3 | d2, d3 | d3, d4 | d2, d3, d4 | d3, d4 |
| B4 | d3, d4 | d4, d5 | d3, d4 | d4, d5 |

La segunda iteración modifica los conjuntos y la tercera los repite, por lo que el algoritmo termina. En el uso de `i` en B2 llegan d1 y d5. Como hay más de una definición, no puede sustituirse `i` por un valor constante.

Se parte de `sal(B)` = `gen(B)`, y por eso d5 ya aparece en la entrada de B2 en la primera iteración.
