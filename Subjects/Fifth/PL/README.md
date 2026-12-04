# Procesadores de Lenguajes (PL) — 5.º Doble Grado Informática y ADE (UGR)

Material de estudio de **Procesadores de Lenguajes** (Temas 1 al 12) organizado por piezas independientes.

## Estructura

- `libro/`: manual de teoría de los Temas 1 al 12 (la segunda parte, T7 a T12, cubre análisis semántico, código intermedio, memoria, intérpretes, código objeto y optimización) (`libro/build/PL_Libro.pdf`).
- `resumen/`: hoja esquemática de métodos sintácticos, guía práctica LR, láminas apaisadas T7-T12 y síntesis evaluable de la segunda parte (`resumen/build/PL_Resumen.pdf`).
- `casos/`: relaciones de problemas resueltas (Relaciones 1 a 5 y relación del Tema 7), cuestiones de teoría y exámenes reales resueltos (`casos/build/PL_Casos.pdf`).
- `test/`: banco de 40 cuestiones de teoría de la segunda parte para autoevaluación (`test/test-teoria-p2.md` -> `test/test-teoria-p2.html` con [`/md2html/`](../../../md2html/)).
- `otros/`: volumen combinado anterior (`PL_anterior.pdf`) y marcadores retirados.

## Compilación

```bash
make -C libro clean all
make -C resumen clean all
make -C casos clean all
```

@author Ismael Sallami Moreno
