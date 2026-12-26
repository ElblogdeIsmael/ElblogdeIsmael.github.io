# Ideas clave · Uber (Express POOL)

Lo mínimo para preparar el debate del caso.

## El caso en tres frases

- UberPOOL crecía en volumen pero perdía dinero: casi la mitad de los viajes no se emparejaban y los desvíos puerta a puerta molestaban a usuarios y conductores.
- Express POOL introduce dos sacrificios para el pasajero (esperar dos minutos y caminar a una esquina designada) a cambio de un descuento mínimo del 20 % sobre POOL y emparejamientos mucho más eficientes.
- En marzo de 2018, un experimento de alternancia en Boston muestra que subir la espera a cinco minutos baja el coste por viaje (7,37 a 6,99 $), pero dispara las cancelaciones (+15 % general y +22,8 % en hora punta) y plantea si romper la congelación de cinco semanas del experimento en doce ciudades.

## Respuesta corta a cada pregunta

| P | Idea |
|---|---|
| 1 | Uber innova combinando observación de patrones reales, equipos multifuncionales de cuatro perfiles (Producto, Ciencia de Datos, Diseño e Ingeniería) y una potente base de ciencia de datos que prueba prototipos rápido en mercado. |
| 2 | Porque cada pregunta exige aislar efectos distintos: las pruebas A/B miden cambios de interfaz sin efecto de red; las alternancias (switchback) miden cambios de algoritmo en un mercado sin sesgo entre usuarios; el control sintético mide lanzamientos de producto completos entre ciudades. |
| 3 | El desarrollo técnico y organizativo fue riguroso (grupo conjunto, algoritmo JIT, simulaciones, pruebas en la sombra y piloto acotado), aunque falló al no prever el invierno de Boston y la resistencia en hora punta. Postura: mantener la congelación de cinco semanas y probar reglas de espera diferenciadas (2 min en hora punta, más margen en horas valle). |
| 4 | Muestra una ambidexteridad clara pero imperfecta: separa las apuestas radicales (UberEATS, autónomos) en unidades propias, mientras explota UberX y busca un punto intermedio con Express dentro del negocio central, aunque con rotación alta y fricciones culturales. |
| 5 | Es sobre todo una innovación arquitectural (reconfigura componentes ya existentes como JIT, precios dinámicos, app y esquinas para cambiar la lógica del emparejamiento) con ajuste parcial del modelo de negocio al desplazar costes de recogida hacia el tiempo y desplazamiento del pasajero. |
| 6 | Iterar rápido con datos evita optimizar sobre intuiciones ("Me siento afortunado" fracasó), pero moverse rápido sin control genera contaminación experimental ("salvaje oeste"), fatiga de producto, desgaste interno y riesgos regulatorios o reputacionales. |

## Cinco cifras

- **2,4 %** de los 16.000 empleados de Uber son científicos de datos (tercer puesto tras Facebook y Airbnb; frente al 0,9 % de Lyft).
- **95 %** de emparejamiento en Express en San Francisco a finales de febrero de 2018 (la mitad de los viajes compartidos de la ciudad), frente a casi la mitad de POOL sin emparejar en 2016.
- **7,37 $ frente a 6,99 $** de coste por viaje en el switchback de Boston al pasar de 2 a 5 minutos (-5,1 %), con subida de emparejamientos dobles del 32,2 % al 34,9 %.
- **+22,8 %** en cancelaciones en hora punta en Boston al subir a 5 minutos (246,9 a 303,2), con caída de viajes Express del 9,7 % (3.527,5 a 3.184,2).
- **1,6 millones de dólares**: pérdida estimada por Rahematpura si no se sube la espera a 5 minutos en las seis ciudades experimentales.

## Nuestra postura

Uber acierta al profesionalizar su experimentación con el Protocolo de Cambios en el Mercado (MCP). Romper el experimento de doce ciudades por un resultado parcial de un solo mercado en invierno destruiría la única medición limpia disponible y nos impediría distinguir si un fallo futuro se debe al producto o a la espera de cinco minutos. Además, los datos de Boston demuestran que la espera única de cinco minutos es un error en hora punta.

**Pregunta para el debate:** ¿hasta qué punto puede Uber pedir al pasajero que camine y espere sin perder la esencia "puerta a puerta y al instante" que diferencia a su servicio frente al transporte público?
