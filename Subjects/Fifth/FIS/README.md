# Derecho Fiscal (FIS) — 5.º Doble Grado Informática y ADE (UGR)

Material completo de **Derecho Fiscal** para la convocatoria ordinaria (Temas 1 a 9, LGT e IRPF) organizado en piezas independientes.

## Estructura

- `libro/`: manual completo de teoría (Tema 1 LGT y Temas 2 a 9 IRPF, con las cifras vigentes de 2026) en `libro/build/FIS_Libro.pdf`.
- `resumen/`: síntesis completa de los Temas 1 a 9 (`resumen/build/FIS_Resumen.pdf`), hoja de ruta imprimible del Código (`resumen/build/FIS_Hoja_Ruta_Codigo.pdf`) y guías previas del Parcial 1 en `resumen/build/`.
- `casos/`: cuestiones teóricas del Tema 1, las 28 prácticas oficiales de clase y tres liquidaciones completas de exámenes reales resueltas paso a paso (`casos/build/FIS_Casos.pdf`).
- `test/`: tests interactivos (`*.md` -> `*.html` con [`/md2html/`](../../../md2html/)), incluyendo `test/test-ordinaria.md` y `test/test-ordinaria.html` (90 preguntas reales deduplicadas de Temas 1 a 9) y los bancos del Parcial 1.
- `otros/`: volumen combinado anterior (`FIS_anterior.pdf`).

## Compilación

```bash
make -C libro clean all
make -C resumen clean all
make -C casos clean all
```

@author Ismael Sallami Moreno
