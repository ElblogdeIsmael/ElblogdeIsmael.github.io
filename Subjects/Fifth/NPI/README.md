# Nuevos Paradigmas de Interacción (NPI) — 5.º Doble Grado Informática y ADE (UGR)

Manual teórico y técnico de **Nuevos Paradigmas de Interacción** (Universidad de Granada), compilado con `latexmk` (`pdflatex`) a partir de fuentes Markdown (`libro/src/*.md`), diagramas TikZ (`libro/src/tex/*.tex`) y figuras (`libro/media/`).

## Estructura

- `libro/`: manual completo de teoría (Temas 1–6 y Apéndices A y B) en `libro/src/`, plantilla `estilo_libro_npi.latex` y resultado `libro/build/NPI_Libro.pdf`.
- `otros/`: marcadores y ficheros auxiliares retirados.

## Compilación

```bash
make -C libro clean all
```

Genera `libro/build/NPI_Libro.pdf`.

@author Ismael Sallami Moreno
