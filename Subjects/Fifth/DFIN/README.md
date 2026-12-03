# Dirección Financiera (DFIN) — 5.º Doble Grado Informática y ADE (UGR)

Material de **Dirección Financiera** organizado en piezas independientes.

## Estructura

- `libro/`: manual completo de teoría y casos (Temas 1 al 8 y ampliaciones) en `libro/build/DFIN_Libro.pdf`.
- `resumen/`:
  - `resumen/parcial1/`: síntesis, problemas y exámenes del Parcial 1 (`resumen/parcial1/build/DFIN_Parcial1.pdf`).
  - `resumen/parcial2/`: síntesis, ejercicios y formulario del Parcial 2 (`resumen/parcial2/build/DFIN_Parcial2.pdf`).
  - `resumen/formulario1/`: formulario esquemático del Parcial 1 (`resumen/formulario1/build/DFIN_Formulario_Parcial1.pdf`).
- `casos/`: problemas tipo resueltos paso a paso del Parcial 1 (`casos/build/DFIN_Casos.pdf`).
- `test/`: cuestionario interactivo del Parcial 1 (`test/test-parcial1.md` -> `test/test-parcial1.html`).
- `otros/version_t1_t4/`: versión inicial anterior (Temas 1–4) conservada sin enlace activo.

## Compilación

```bash
make -C libro clean all
make -C resumen clean all
make -C casos clean all
```

@author Ismael Sallami Moreno
