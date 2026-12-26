# Visión por Computador (VC) — 5.º Doble Grado Informática y ADE (UGR)

Material de estudio de **Visión por Computador** organizado en piezas independientes.

## Estructura

- `libro/`: manual de teoría de los Temas 1 a 4 (`libro/build/VC_Libro.pdf`). El Tema 5 espera a las diapositivas del profesor (borrador en `otros/tema5_pendiente/`).
- `resumen/`: resumen condensado orientado al examen teórico de los Temas 1 a 4 y formulario (`resumen/build/VC_Resumen.pdf`).
- `casos/`: cuestiones teóricas y problemas resueltos de los Temas 2 y 3 (`casos/build/VC_Casos.pdf`).
- `practicas/`: cuadernos Jupyter de las prácticas ya evaluadas (`practicas/practica1.ipynb` y `practicas/practica2.ipynb`).
- `test/`: banco completo de teoría con 84 preguntas tipo test de los Temas 1 a 4 y modo simulacro de 20 preguntas (`test/test-teoria.md` -> `test/test-teoria.html` con [`/md2html/`](../../../md2html/)).
- `otros/`: volumen combinado anterior (`VC_anterior.pdf`).

## Compilación

```bash
make -C libro clean all
make -C resumen clean all
make -C casos clean all
```

@author Ismael Sallami Moreno
