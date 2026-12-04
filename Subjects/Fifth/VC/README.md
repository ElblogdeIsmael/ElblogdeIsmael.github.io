# Visión por Computador (VC) — 5.º Doble Grado Informática y ADE (UGR)

Material de estudio de **Visión por Computador** organizado en piezas independientes.

## Estructura

- `libro/`: manual de teoría de los Temas 1 a 5 (`libro/build/VC_Libro.pdf`), con el Tema 5 marcado como provisional hasta publicación de diapositivas oficiales en PRADO.
- `resumen/`: resumen condensado orientado al examen teórico de los Temas 1 a 5 y formulario (`resumen/build/VC_Resumen.pdf`).
- `casos/`: cuestiones teóricas y problemas resueltos de los Temas 2 y 3 (`casos/build/VC_Casos.pdf`).
- `practicas/`: cuadernos Jupyter entregables (`practicas/practica1.ipynb`).
- `test/`: banco completo de teoría con 90 preguntas tipo test de los Temas 1 a 5 y modo simulacro de 20 preguntas (`test/test-teoria.md` -> `test/test-teoria.html` con [`/md2html/`](../../../md2html/)).
- `otros/`: volumen combinado anterior (`VC_anterior.pdf`).

## Compilación

```bash
make -C libro clean all
make -C resumen clean all
make -C casos clean all
```

@author Ismael Sallami Moreno
