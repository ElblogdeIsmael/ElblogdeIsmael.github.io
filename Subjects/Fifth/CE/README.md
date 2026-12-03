# Creación de Empresas (CE) — 5.º Doble Grado Informática y ADE (UGR)

Libro completo de teoría, modelos visuales y supuestos cuantitativos resueltos para la asignatura **Creación de Empresas** (código `2161153`, Universidad de Granada), maquetado en XeLaTeX sobre fuentes Markdown (`src/*.md`) y diagramas vectoriales TikZ/PGFPlots (`src/tex/*.tex`).

## Contenido

1. **Parte I · El Emprendedor, Creatividad y Oportunidad:** espíritu emprendedor, Sarasvathy (*Effectuation*), datos GEM España y Andalucía, De Bono, *Design Thinking*.
2. **Parte II · Modelos de Negocio y Diseño de Propuesta de Valor:** *Círculo Virtuoso*, *Business Model Canvas*, *Lean Canvas*, *Value Proposition Design*, patrones (Desagregación, Larga Cola, Plataformas Multilaterales, *Freemium*/Gratis, Innovación Abierta, *Networking 2.0*).
3. **Parte III · Mercado, Estrategia Competitiva y Validación:** análisis de entorno (PESTEL, Fuerzas de Porter), DAFO/CAME, *Océanos Azules*, *Customer Development*, *Lean Startup* (BML y AARRR), cruce del abismo (Moore) e innovación disruptiva.
4. **Parte IV · Planificación Operativa, Jurídica, Económico-Financiera y Casos:** Cuatro Viabilidades, operaciones/RRHH (TGSS y MEI 2026), formas jurídicas y ayudas (CIRCE/PAE, Ley 18/2022, Ley 28/2022 de Startups, ENISA, CDTI, CADE), análisis de inversiones (Punto Muerto, VAN, TIR, Devengo vs. Caja, *Valley of Death*), modelos e-business (Weill y Vitale) y cinco supuestos prácticos resueltos.

## Estructura

- `libro/`: manual completo de teoría y casos cuantitativos (`libro/src/`, `libro/build/CE_Libro.pdf`).
- `otros/`: marcadores y ficheros auxiliares retirados.

## Compilación

```bash
make -C libro clean all
```

Genera `libro/build/CE_Libro.pdf` enlazado desde la sección de Quinto Curso de la web.

@author Ismael Sallami Moreno
