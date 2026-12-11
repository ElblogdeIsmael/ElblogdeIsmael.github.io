# Dirección Financiera (DFIN) — 5.º Doble Grado Informática y ADE (UGR)

Material de **Dirección Financiera** organizado en piezas independientes.

## Estructura

- `libro/`: manual completo de teoría y casos (Temas 1 al 8 y ampliaciones) en `libro/build/DFIN_Libro.pdf`.
- `resumen/`:
  - `resumen/parcial1/`: síntesis, problemas y exámenes del Parcial 1 (`resumen/parcial1/build/DFIN_Parcial1.pdf`).
  - `resumen/parcial2/`: síntesis, ejercicios y formulario del Parcial 2 (`resumen/parcial2/build/DFIN_Parcial2.pdf`).
  - `resumen/formulario1/`: formulario esquemático del Parcial 1 (`resumen/formulario1/build/DFIN_Formulario_Parcial1.pdf`).
  - `resumen/formulario2/`: formulario esquemático del Parcial 2 en 1 página (`resumen/formulario2/build/DFIN_Formulario_Parcial2.pdf`).
- `casos/`:
  - `casos/build/DFIN_Casos.pdf`: problemas tipo resueltos paso a paso del Parcial 1.
  - `casos/parcial2/build/DFIN_Casos_Parcial2.pdf`: problemas tipo resueltos paso a paso del Parcial 2 (Markowitz, CAPM/betas, fases y equivalentes ciertos, $CMPC^*$/VAA corto y Modigliani-Miller).
- `test/`:
  - `test/test-parcial1.md` -> `test/test-parcial1.html`: cuestionario interactivo del Parcial 1 (236 preguntas).
  - `test/test-parcial2.md` -> `test/test-parcial2.html`: cuestionario interactivo del Parcial 2 (164 preguntas: 55 del test base y 109 de ampliación, Temas 5 a 8 hasta el problema 58).
- `otros/version_t1_t4/`: versión inicial anterior (Temas 1-4) conservada sin enlace activo.

## Compilación

```bash
make -C libro clean all
make -C resumen clean all
make -C casos clean all
```

@author Ismael Sallami Moreno
