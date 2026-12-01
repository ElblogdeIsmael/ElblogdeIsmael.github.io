# Dirección Financiera (DFIN)

Material de Dirección Financiera correspondiente al quinto curso del Doble Grado en Ingeniería Informática y Administración y Dirección de Empresas (Universidad de Granada).

## Estructura del directorio

- `src/` y `Makefile`: relación de problemas oficial (`build/DFIN.pdf`).
- `libro/`: manual completo de la asignatura, Temas 1 a 8 (`libro/build/DFIN_Libro.pdf`).
- `parcial1/`: apuntes, problemas resueltos y exámenes del Parcial 1, Temas 1 a 4 (`parcial1/build/DFIN_Parcial1.pdf`).
- `parcial2/`: apuntes consolidados de teoría y ejercicios resueltos del Parcial 2, Temas 5 a 8 (`parcial2/build/DFIN_Parcial2.pdf`).
- `problemas1/`: colección de problemas tipo del Parcial 1 (`problemas1/build/DFIN_Problemas_Tipo_Parcial1.pdf`).
- `formulario1/`: formulario resumen del Parcial 1 (`formulario1/build/DFIN_Formulario_Parcial1.pdf`).
- `test/`: cuestionario interactivo de autoevaluación del Parcial 1 (`test/test-parcial1.html`).

## Compilación

En cualquiera de los subdirectorios con `Makefile` (o en la raíz de `DFIN/`):

```bash
make all
```

Para limpiar archivos auxiliares conservando los PDF generados:

```bash
make clean
```
