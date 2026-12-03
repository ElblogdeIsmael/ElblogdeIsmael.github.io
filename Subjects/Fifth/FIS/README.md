# Derecho Fiscal (FIS) — 5.º Doble Grado Informática y ADE (UGR)

Material de estudio de **Derecho Fiscal** organizado en piezas independientes.

## Estructura

- `libro/`: manual de teoría (Tema 1 LGT y Temas 2–4.1 IRPF) en `libro/build/FIS_Libro.pdf`.
- `casos/`: cuestiones teóricas del Tema 1 y 28 supuestos prácticos de IRPF en `casos/build/FIS_Casos.pdf`.
- `resumen/`: guías y resúmenes del Parcial 1 (`resumen/build/*.pdf`) junto con sus fuentes HTML recuperadas en `resumen/src/`.
- `test/`: tests interactivos (`*.md` -> `*.html` con [`/md2html/`](../../../md2html/)).
- `otros/`: volumen combinado anterior (`FIS_anterior.pdf`).

## Compilación

```bash
make -C libro clean all
make -C casos clean all
make -C resumen all
```

@author Ismael Sallami Moreno
