# Procesadores de Lenguajes (PL) — 5.º Doble Grado Informática y ADE (UGR)

Material de estudio de **Procesadores de Lenguajes** (Temas 1 al 6) organizado por piezas independientes.

## Estructura

- `libro/`: manual de teoría de los Temas 1 al 6 (`libro/build/PL_Libro.pdf`).
- `resumen/`: hoja esquemática de métodos sintácticos y guía práctica LR paso a paso (`resumen/build/PL_Resumen.pdf`).
- `casos/`: relaciones de problemas resueltas y ejercicios tipo examen (`casos/build/PL_Casos.pdf`).
- `otros/`: volumen combinado anterior (`PL_anterior.pdf`) y marcadores retirados.

## Compilación

```bash
make -C libro clean all
make -C resumen clean all
make -C casos clean all
```

@author Ismael Sallami Moreno
