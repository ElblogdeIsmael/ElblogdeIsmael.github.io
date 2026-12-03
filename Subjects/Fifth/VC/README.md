# Visión por Computador (VC) — 5.º Doble Grado Informática y ADE (UGR)

Material de estudio de **Visión por Computador** organizado en piezas independientes.

## Estructura

- `libro/`: manual de teoría de los Temas 1 y 2 (`libro/build/VC_Libro.pdf`).
- `casos/`: cuestiones teóricas y problemas resueltos de los Temas 2 y 3 (`casos/build/VC_Casos.pdf`).
- `practicas/`: cuadernos Jupyter entregables (`practicas/practica1.ipynb`).
- `test/`: tests de autoevaluación (`*.md` -> `*.html` con [`/md2html/`](../../../md2html/)).
- `otros/`: volumen combinado anterior (`VC_anterior.pdf`).

## Compilación

```bash
make -C libro clean all
make -C casos clean all
```

@author Ismael Sallami Moreno
