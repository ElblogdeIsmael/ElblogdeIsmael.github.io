# Dirección Estratégica de la Empresa I (DE-1) — 5.º Doble Grado Informática y ADE (UGR)

Material de **Dirección Estratégica de la Empresa I** organizado en piezas independientes.

## Estructura

- `casos/`: actividades prácticas y casos de debate de clase (EcoMóvil, GreenFOOD, Danone, Nestlé, Renfe/Ouigo/Iryo, TV Porter, Los expertos del tema, Nike, FreshBox, Primor, pionero o seguidor, océano azul, Inditex, REPARA360 y ALIMENTA) en `casos/build/DE-1_Casos.pdf`.
- `practicas/`: entregables LaTeX y notas de estudio de los casos (Honda, Unilever, LEGO, El Celler de Can Roca, Aldi, Uber y Hackathon Puleva Health), con fuentes en `practicas/src/` y PDFs en `practicas/build/`.
- `test/`: carpeta reservada para tests de autoevaluación (`*.md` -> `*.html` con [`/md2html/`](../../../md2html/)).

## Compilación

```bash
make -C casos clean all
make -C practicas all && make -C practicas clean
```

@author Ismael Sallami Moreno
