/**
 * Doble Grado en Ingenieria Informatica y ADE (UGR).
 *
 * Five course pages, one per academic year. To add a sixth, drop a file in
 * `pages/` and list it below. Nothing else needs to change.
 *
 * @author Ismael Sallami Moreno
 * @type {import("../../types.d.ts").Section}
 */

import primero from "./pages/primero.mjs";
import segundo from "./pages/segundo.mjs";
import tercero from "./pages/tercero.mjs";
import cuarto from "./pages/cuarto.mjs";
import quinto from "./pages/quinto.mjs";

const pages = [primero, segundo, tercero, cuarto, quinto];

// Counted, not typed: the hand-written figure said 59 while the site held 62.
const subjects = pages
  .flatMap((page) => page.groups)
  .reduce((total, group) => total + group.entries.length, 0);

export default {
  slug: "doble-grado",
  index: "01",
  name: "Doble Grado",
  title: "Doble",
  titleOutline: "Grado",
  blurb:
    "Cinco cursos de Ingeniería Informática y ADE en la Universidad de Granada. " +
    "Los cuatro primeros cuentan con temario propio siguiendo la guía docente " +
    "de cada asignatura, y quinto se completa a lo largo del curso.",
  summary: `${pages.length} cursos · ${subjects} asignaturas`,
  pages,
};
