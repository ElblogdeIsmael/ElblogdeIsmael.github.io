# Casos prácticos resueltos paso a paso

> **Nota de fuentes:** Los casos marcados **[caso de clase]** se basan en material de trabajo de la asignatura. Los marcados **[caso de otros cursos]** proceden de casos resueltos de cursos anteriores.

---

## Caso 1. Canvas: TallerMec

**Origen.** caso de clase

**Enunciado:** Tres graduados de la UGR (Informática y ADE) lanzan *TallerMec*: software de gestión para talleres mecánicos independientes. El modelo es una suscripción mensual por taller. Validaron el problema con 8 talleres piloto. Necesitan completar el Canvas para presentar el proyecto a ENISA.

### Resolución: 9 bloques

| Bloque | Contenido |
|---|---|
| **1. Segmentos Clientes** | **Nicho:** talleres mecánicos independientes de España y Portugal con entre 2 y 10 empleados (SAM = 45.000 talleres). **Decisor:** el dueño o el gerente. **Usuario:** el mecánico y el recepcionista. **Prescriptor:** asociaciones y federaciones de talleres. |
| **2. Propuesta Valor** | - **Cuantitativo:** reduce 6 h/semana el trabajo en órdenes, presupuestos y facturación. Incluye integración con proveedores de recambios y cumplimiento de Verifactu.<br>- **Cualitativo:** interfaz sencilla para el mecánico, sin formación larga. Datos alojados en la UE.<br>- **Dolor resuelto:** papeleo acumulado, errores de facturación y stock de recambios descontrolado. |
| **3. Canales** (5 fases) | 1. **Notoriedad:** demos en talleres, ferias del motor y SEO con la frase "software taller mecánico".<br>2. **Evaluación:** prueba piloto gratuita de 30 días, sin compromiso, y caso de éxito de un taller de referencia.<br>3. **Compra:** alta mensual en la web (tarjeta o SEPA) o factura del taller.<br>4. **Entrega:** aprovisionamiento instantáneo de cuentas en la nube y acompañamiento guiado de 20 min.<br>5. **Posventa:** soporte por correo y chat con SLA de 24 h, webinars de formación y avisos de actualización de Verifactu. |
| **4. Relación Clientes** | **Autoservicio y servicios automatizados** (recordatorios de mantenimiento a los clientes del taller) y **comunidad de talleres** (foro de buenas prácticas, plantillas de presupuesto). Objetivos: captación (piloto gratuito), fidelización (renovación anual superior al 85 %) y venta adicional (módulo de recambios y analítica de rentabilidad). |
| **5. Fuentes Ingresos** | **Suscripción recurrente mensual** por taller: Plan Básico de 59 €/mes (órdenes, presupuestos y facturación) y Plan Plus de 109 €/mes (inventario de recambios y analítica de rentabilidad). Margen bruto objetivo del 78 %. |
| **6. Recursos Clave** | - **Intelectuales:** software de gestión multitaller, base de datos de recambios y vehículos, marca TallerMec.<br>- **Humanos:** 2 fundadores (CEO y CTO) en nómina; 1 mecánico asesor y 1 desarrollador como colaboradores externos, no incluidos en los costes fijos.<br>- **Financieros:** capital semilla de 25.000 € (premios UGR y FFF) y préstamo de ENISA de 50.000 € solicitado. |
| **7. Actividades Clave** | **Plataforma y red:** desarrollo continuo, monitorización de servidores, ciberseguridad y actualizaciones normativas (Verifactu). **Resolución de problemas:** incorporación de los talleres piloto e integración con los catálogos de proveedores de recambios. |
| **8. Asociaciones Clave** | - **Optimización de escala:** AWS (nube), Stripe (pagos) y SendGrid (correo transaccional).<br>- **Adquisición de recursos:** acuerdos con distribuidores de recambios y convenios con la UGR y Andalucía Emprende (vivero y mentoría).<br>- **Coopetición:** integración con plataformas de recambios en lugar de competir con ellas. |
| **9. Estructura Costes** | **Orientada al valor** (la calidad del dato y la facilidad de uso importan más que el precio mínimo).<br>- **Fijos mensuales:** 7.800 € (2 sueldos brutos de 2.400 € cada uno, más la SS de la empresa al 31,65 %, es decir, 759,60 €/mes cada uno y 6.319,20 € entre los dos; oficina en el vivero 300 €; gestoría 200 €; cloud base 500 €; herramientas 480 €; total 7.799,20 €). Se supone que los fundadores cotizan en el Régimen General; con control societario cotizarían en el RETA.<br>- **Variables:** 9 €/taller·mes (cloud por taller activo, APIs SMS de recordatorios, comisión de Stripe del 1,4 % más 0,25 €). |

### Verificación Círculo Virtuoso
1. Propuesta y clientes: el dolor real (papeleo y facturación manual) genera recomendación entre talleres y asociaciones, y el CAC disminuye.
2. Clientes y flujos: la renovación mensual y la venta adicional del módulo de recambios aumentan el LTV y generan tesorería recurrente.
3. Flujos y recursos: la reinversión permite mejor software e integraciones, y el coste unitario disminuye.
4. Recursos y propuesta: más catálogos de recambios y actualizaciones de Verifactu aumentan la ventaja competitiva.

---

## Caso 2. Propuesta de valor: TallerMec

**Origen.** caso de clase

**Enunciado:** A partir del Canvas anterior, completar el VPC y diagnosticar 3 fallos estructurales de un borrador previo del proyecto (suscripción de 29 €/mes, CAC de 380 € con comerciales puerta a puerta, soporte telefónico 24/7, 12 módulos de IA predictiva antes de lanzar). El Canvas del caso 1 recoge ya el precio corregido de 59 €/mes.

### Perfil del Cliente (derecha): dueños y mecánicos de talleres independientes

| Trabajos (Jobs) | Frustraciones (Pains) | Alegrías (Gains) |
|---|---|---|
| **Funcional:** cerrar órdenes y facturas sin errores, controlar el stock de recambios y cumplir Verifactu | - Software antiguo con pantallas lentas<br>- Formación larga para el mecánico<br>- Facturación manual y propensa a errores<br>- Recambios que no llegan a tiempo | - **Necesaria:** facturación correcta y a tiempo<br>- **Esperada:** integración con proveedores de recambios<br>- **Deseada:** informes de rentabilidad por tipo de trabajo<br>- **Inesperada:** avisos automáticos de mantenimiento a los clientes del taller |
| **Social:** proyectar la imagen de un taller profesional y cumplidor | - Miedo a sanciones por facturación incorrecta<br>- Sensación de quedarse atrás frente a talleres grandes | - Certificado de cumplimiento Verifactu que se puede compartir con la gestoría |
| **Emocional:** tranquilidad de no perder clientes ni recibir sanciones | - Estrés en campaña de ITV o temporada alta<br>- Desconfianza ante los datos en la nube | - Confianza: datos en la UE y copias de seguridad verificadas |

### Mapa de Valor (izquierda): corrección estratégica

| Productos/Servicios | Aliviadores (Pain Relievers) | Creadores (Gain Creators) |
|---|---|---|
| - App web y móvil de órdenes, presupuestos, facturación e inventario<br>- Panel del dueño con rentabilidad por trabajo<br>- Integración con catálogos de recambios<br>- Canal B2B2C: convenio con asociaciones de talleres, plan anual de 588 €/año (pago anticipado) | - **Elimina** el papeleo y la facturación manual<br>- **Reduce** el tiempo de cierre de orden a minutos<br>- **Neutraliza** el miedo a sanciones con Verifactu al día<br>- **Cumple** RGPD: datos en la UE, sin publicidad | - **Ahorro de tiempo:** 6 h/semana por taller<br>- **Mejora medible:** menos errores de facturación y stock ajustado<br>- **Accesibilidad:** plan anual de 588 €/año, equivalente a 49 €/mes (frente a 59 €/mes en plan mensual)<br>- **Prescripción:** la asociación recomienda, y el CAC del canal B2B2C es de unos 90 € (frente a 380 € con comerciales) |

### 3 Fallos estructurales iniciales y corrección (diagnóstico de 4 Viabilidades y Círculo Virtuoso)

| Fallo | Viabilidad afectada | Corrección |
|---|---|---|
| **1. Economía unitaria rota:** precio de 29 €/mes y margen neto de unos 23 €/mes tras comisión y cloud. Con un CAC de 380 €, se tardan más de 16 meses en recuperarlo, sin contar el soporte 24/7 ni los 12 módulos de IA. | Comercial / Económica | Sustituir el soporte telefónico 24/7 por autoservicio y avisos por email. Canal B2B2C con asociaciones de talleres (CAC de unos 90 € y plan anual de 588 € que adelanta caja). |
| **2. Sobreingeniería prematura:** construir 12 módulos de IA predictiva antes de lanzar supone un año consumiendo caja sin aprendizaje validado. | Técnica / Lean Startup | MVP con 1 módulo de órdenes y facturación. Medir la retención a 30 días con 30 talleres reales. Ampliar solo los módulos con uso continuado. |
| **3. Comprador distinto de usuario:** vender IA predictiva al mecánico olvida que quien paga es el dueño, preocupado por Verifactu, horas de trabajo y recambios. | Comercial (Propuesta de valor) | Reposicionar el mensaje: "6 horas menos de papeleo a la semana, facturación sin errores y Verifactu al día". |

---

## Caso 3. Estrategia competitiva: Nintendo Wii

**Origen.** caso de examen de otros cursos

**Enunciado:** Aplicar las 5 Fuerzas de Porter al sector de las consolas en 2006 (PS3, Xbox 360, Wii) y justificar con la matriz ERIC cómo Wii rompió la dinámica competitiva.

### 5 Fuerzas sector consolas 2006
| Fuerza | Diagnóstico | Presión |
|---|---|---|
| **Rivalidad** | 3 gigantes (Sony, Microsoft y Nintendo) de tamaño similar; crecimiento lento del sector; alta diferenciación técnica (gráficos); costes fijos de I+D masivos; barreras de salida altas (inversiones en hardware). | **ALTA** |
| **Nuevos entrantes** | Barreras enormes: capital de I+D (chips, SDK), efectos de red (catálogo de juegos), licencias a desarrolladores, distribución minorista y marca. | **BAJA** |
| **Sustitutivos** | PC para juegos, móvil incipiente (iPhone 2007), entretenimiento pasivo (televisión, cine). Demanda elástica al precio. | **MEDIA-ALTA** |
| **Poder proveedores** | Pocos fabricantes de chips (IBM, Nvidia, ATI), fundiciones (TSMC) y desarrolladores AAA (EA, Ubisoft, Activision) con poder de negociación. | **ALTA** |
| **Poder clientes** | Los jugadores hardcore comparan especificaciones y precio; el coste de cambio es medio (juegos físicos); los segmentos de nicho (familias) están desatendidos. | **MEDIA** |

**Conclusión de Porter:** el sector es de competencia muy intensa. Las estrategias genéricas de Sony y Microsoft coinciden en la diferenciación por potencia gráfica, con costes altísimos. Nintendo no puede ganar en ese terreno.

### Matriz ERIC: Nintendo Wii (Océano Azul)
| Acción | Qué hizo Nintendo | Impacto coste/valor |
|---|---|---|
| **Eliminar** | Disco de alta definición (Blu-ray o HD-DVD), salida de vídeo compleja y exclusividad para el jugador *hardcore*. | - Coste unitario de fabricación<br>- Elimina la guerra de especificaciones técnicas |
| **Reducir** | Potencia de CPU y GPU drásticamente reducida (nivel de la generación anterior). Precio de venta de 249 €, frente a 499-599 € de la PS3 y 299-399 € de la Xbox 360 (precios de lanzamiento aproximados). | - Reducción masiva del coste unitario<br>- Precio accesible para las familias |
| **Incrementar** | Facilidad y diversión inmediata en grupo (*party games*). Interacción sencilla, sin tutoriales complejos. | - Más valor percibido por las familias<br>- La curva de aprendizaje se reduce a 0 |
| **Crear** | **Wiimote:** control gestual inalámbrico por movimiento. Convierte el videojuego en una actividad física accesible para niños, padres y ancianos. | **Nuevo mercado:** "no jugadores" (millones de hogares)<br>Además, efecto de red social (juego en el salón) |

**Resultado:** Wii vendió 101,6 millones de unidades (PS3: 87,4 millones; Xbox 360: 84 millones). Captó un segmento completamente nuevo (familias, residencias de ancianos, rehabilitación física) al que Sony y Microsoft no llegaban.

---

## Caso 4. Producción: sensores IoT agrícolas

**Origen.** caso de clase

**Enunciado:** Una startup granadina de dispositivos IoT de medición agrícola debe decidir si ensambla los sensores de humedad en un taller propio o si los compra a un integrador industrial de Valencia.
- **Fabricar:** el taller y la maquinaria de precisión suponen 54.000 €/año de costes fijos. El coste de materias primas y de mano de obra directa es de 14 €/sensor.
- **Comprar:** el proveedor cobra 32 €/sensor puesto en nave.
- Demanda prevista para el año 1: 4.200 sensores. Año 2 (escenario pesimista): 2.000 sensores.

### Resolución

**1. Umbral de indiferencia ($Q^*$):**
$$Q^* = \frac{CF}{P_{\text{adq}} - CVu_{\text{fab}}} = \frac{54.000}{32 - 14} = \frac{54.000}{18} = \mathbf{3.000 \text{ unidades/año}}$$

**2. Escenario año 1: con $Q = 4.200 > Q^*$, conviene FABRICAR**
- Coste de fabricar = $54.000 + 14 \times 4.200 = 54.000 + 58.800 = \mathbf{112.800 \text{ €}}$
- Coste de comprar = $32 \times 4.200 = \mathbf{134.400 \text{ €}}$
- **Ahorro fabricando = 134.400 - 112.800 = 21.600 €/año**

**3. Escenario año 2 pesimista: con $Q = 2.000 < Q^*$, conviene COMPRAR**
- Coste de fabricar = $54.000 + 14 \times 2.000 = 54.000 + 28.000 = \mathbf{82.000 \text{ €}}$
- Coste de comprar = $32 \times 2.000 = \mathbf{64.000 \text{ €}}$
- **Ahorro comprando = 82.000 - 64.000 = 18.000 €** (evita costes fijos ociosos no amortizados)

**Recomendación estratégica:** fabricar en el año 1, porque el volumen amortiza los costes fijos. Incluir en el contrato con el proveedor de Valencia una cláusula de flexibilidad que permita volver a comprar si la demanda cae por debajo de 3.000 uds. (opción real de *switch*).

---

## Caso 5. Coste laboral: ingeniero informático

**Origen.** caso de examen de otros cursos

**Enunciado:** Una startup SaaS granadina contrata con carácter indefinido a un graduado en Ingeniería Informática, con un salario bruto anual de 32.000 € (12 pagas). El IRPF medio es del 16,5%. Para el CNAE de programación, AT/EP = 1,00%. Calcular el salario neto mensual y el coste laboral real mensual y anual de la empresa en 2026.

### Resolución paso a paso (cotizaciones 2026 vigentes)

**1. Salario bruto mensual:**
$$\text{Bruto}_{\text{mes}} = \frac{32.000}{12} = \mathbf{2.666,67 \text{ €/mes}}$$

**2. Deducciones del trabajador (Régimen General 2026):**
- Cotización SS trabajador: 4,70% CC + 1,55% Desempleo + 0,10% Form. Prof. + **0,15% MEI 2026** = **6,50%**
- SS mensual trabajador = $2.666,67 \times 0,0650 = \mathbf{173,33 \text{ €/mes}}$
- IRPF mensual = $2.666,67 \times 0,1650 = \mathbf{440,00 \text{ €/mes}}$
- **Neto mensual percibido** = $2.666,67 - 173,33 - 440,00 = \mathbf{2.053,34 \text{ €/mes}}$ (24.640,00 €/año)

**3. Cotización empresarial y coste laboral total (2026):**
- Cuota empresa: 23,60% CC, 5,50% desempleo indefinido, 0,20% FOGASA, 0,60% formación profesional, **0,75% MEI 2026** y 1,00% AT/EP = **31,65%**
- SS mensual empresa = $2.666,67 \times 0,3165 = \mathbf{844,00 \text{ €/mes}}$
- **Coste laboral total empresa** = $2.666,67 + 844,00 = \mathbf{3.510,67 \text{ €/mes}}$
- **Anual** = $32.000 \times 1,3165 = \mathbf{42.128,00 \text{ €/año}}$

**Lectura empresarial:** la brecha entre el neto del trabajador (2.053,34 €) y el coste real para la empresa (3.510,67 €) es de **1.457,33 €/mes (un 70,97 % más que el neto)**. Presupuestar solo el bruto omite **10.128 €/año** por trabajador.

> **Error frecuente:** si el socio fundador tiene al menos el 25 % del capital y cargo de administrador, cotiza en el **RETA** (autónomos), no en el Régimen General. La cuota se calcula por tramos de rendimientos netos reales y existe una tarifa plana inicial reducida.

---

## Caso 6. Punto muerto: clínicas dentales

**Origen.** caso de examen de otros cursos

**Enunciado:** Plataforma analítica para clínicas dentales con una suscripción de 90 €/mes (sin IVA). Costes fijos mensuales de 7.800 € (2 sueldos técnicos con SS, oficina en el vivero y gestoría). Coste variable por clínica y mes de 12 € (cloud, APIs SMS y comisión de pasarela).
1. ¿Cuántas clínicas activas se necesitan para alcanzar el punto muerto mensual?
2. Objetivo del año 2: 145 clínicas activas. Calcular el margen de seguridad en %.
3. Un proveedor ofrece automatizar la mensajería y la documentación por 2.100 €/mes fijos, y reduce el coste variable de 12 € a 4 € por clínica. ¿A partir de cuántas clínicas compensa?

### Resolución

**1. Margen de contribución unitario:** $M_u = 90 - 12 = \mathbf{78 \text{ €/clínica·mes}}$
**Punto muerto mensual:**
$$Q^* = \frac{7.800}{78} = \mathbf{100 \text{ clínicas activas}} \quad (V^* = 100 \times 90 = \mathbf{9.000 \text{ €/mes}})$$

**2. Margen de seguridad con 145 clínicas:**
$$MS = \frac{145 - 100}{145} \times 100 = \mathbf{31,03\%}$$
(Sus ingresos pueden caer un 31 % antes de entrar en pérdidas operativas).

**3. Umbral de indiferencia de la automatización (make o buy):**
- Ahorro variable = $12 - 4 = 8 \text{ €/clínica·mes}$
- Coste fijo adicional = 2.100 €/mes
$$Q_{\text{indif}} = \frac{2.100}{8} = \mathbf{262,5 \approx 263 \text{ clínicas}}$$

**Conclusión:** con 100 o 145 clínicas **no compensa** la automatización, porque 145 $\times$ 8 = 1.160 € de ahorro frente a una cuota de 2.100 €. Solo conviene contratarla al superar 263 clientes activos.

---

## Caso 7. Devengo y caja: consultora B2B

**Origen.** caso de clase

**Enunciado:** Consultora tecnológica B2B empieza el mes 1 con 15.000 € de tesorería inicial (aportación de los socios). En el mes 1 compra ordenadores por 9.000 € al contado (amortizables en 36 meses, es decir, 250 €/mes). Tiene gastos fijos operativos de 6.000 €/mes al contado (sueldos, alquiler y cloud). Factura servicios crecientes a grandes empresas que pagan **estrictamente a 60 días (2 meses después)**: M1: 5.000 €, M2: 8.000 €, M3: 12.000 €, M4: 16.000 €. Comparar mes a mes la viabilidad económica (PyG) con la viabilidad financiera (tesorería), sin IVA ni IS.

### Resolución: tabla cruzada de devengo y caja

| Concepto (€) | Mes 1 | Mes 2 | Mes 3 | Mes 4 |
|---|---:|---:|---:|---:|
| **DEVENGO (PyG)** | | | | |
| Ingresos devengados (facturas) | 5.000 | 8.000 | 12.000 | 16.000 |
| Gastos fijos operativos | -6.000 | -6.000 | -6.000 | -6.000 |
| Amortización equipos (9.000/36) | -250 | -250 | -250 | -250 |
| **Resultado económico mensual** | **-1.250** | **+1.750** | **+5.750** | **+9.750** |
| **Beneficio acumulado (PyG)** | **-1.250** | **+500** | **+6.250** | **+16.000** |
| **CAJA (Tesorería)** | | | | |
| Cobros reales (a 60 días) | 0 | 0 | +5.000 | +8.000 |
| Pagos operativos mensuales | -6.000 | -6.000 | -6.000 | -6.000 |
| Pago inversión equipos (contado M1) | -9.000 | 0 | 0 | 0 |
| Flujo neto caja mes | -15.000 | -6.000 | -1.000 | +2.000 |
| **Saldo final banco** | **0** | **-6.000** | **-7.000** | **-5.000** |

### Diagnóstico
- **Mes 3:** beneficio contable acumulado de **+6.250 €** (viabilidad económica $\checkmark$), pero saldo bancario de **-7.000 €** desde el mes 2 (viabilidad financiera $\times$).
- **Causa:** desfase de cobro a 60 días, pago al contado de la inversión inmovilizada (9.000 €) y nóminas y proveedores a 30 días.
- **Solución de financiación:** capital inicial mínimo de 22.000 € para cubrir el déficit de caja, o 27.000 € si se añade una reserva de seguridad de 5.000 €; o bien póliza de crédito, *renting* de equipos o *factoring* de facturas aplazadas.

---

## Caso 8. Tesorería: ciberseguridad SaaS

**Origen.** caso de clase

**Enunciado:** Una consultora de ciberseguridad arranca el 1 de enero con 15.000 € de capital social en el banco. Operativa del primer cuatrimestre:
- Ventas facturadas (devengadas): Ene 20.000 €, Feb 30.000 €, Mar 40.000 €, Abr 50.000 €.
- Cobro de clientes: 20% al contado en el mes de la venta, 40% a 30 días y 40% a 60 días.
- Costes variables (servidores y licencias): 25% de las ventas cada mes. Pago: 50% al contado y 50% a 30 días.
- Gastos fijos de personal: sueldos brutos de 10.000 €/mes. SS de la empresa del 30% sobre el bruto (3.000 €/mes).
- Calendario laboral: sueldos netos (10.000 €) el último día del mes corriente. **SS (3.000 €) el último día del mes siguiente**.
- Otros fijos (alquiler y suministros): 2.000 €/mes al contado en el mes corriente.
- Amortización del inmovilizado: 1.000 €/mes (gasto contable sin salida de caja).

### Resolución: PyG por devengo (acumulado de enero a abril)

| Partida | Importe (€) |
|---|---:|
| Facturación total devengada | 140.000 |
| Coste variable total (25%) | -35.000 |
| **Margen bruto** | **105.000** |
| Gastos de personal (13.000 $\times$ 4) | -52.000 |
| Gastos fijos alquiler/suministros (2.000 $\times$ 4) | -8.000 |
| Amortizaciones (1.000 $\times$ 4) | -4.000 |
| **EBIT / BAII** | **+41.000** |

La viabilidad económica es **rotunda**: 41.000 € de beneficio antes de impuestos.

### Resolución: tesorería mensual (caja)

| Concepto (€) | Ene | Feb | Mar | Abr |
|---|---:|---:|---:|---:|
| **Saldo inicial banco** | **15.000** | **4.500** | **-2.750** | **+1.500** |
| **COBROS** | | | | |
| Ventas contado (20% mes $t$) | 4.000 | 6.000 | 8.000 | 10.000 |
| Ventas 30 días (40% mes $t-1$) | 0 | 8.000 | 12.000 | 16.000 |
| Ventas 60 días (40% mes $t-2$) | 0 | 0 | 8.000 | 12.000 |
| **Total cobros mes** | **4.000** | **14.000** | **28.000** | **38.000** |
| **PAGOS** | | | | |
| Coste variable contado (50% mes $t$) | 2.500 | 3.750 | 5.000 | 6.250 |
| Coste variable 30 días (50% $t-1$) | 0 | 2.500 | 3.750 | 5.000 |
| Sueldos netos (mes corriente) | 10.000 | 10.000 | 10.000 | 10.000 |
| **Seguridad Social (mes anterior $t-1$)** | **0** | **3.000** | **3.000** | **3.000** |
| Alquiler/suministros corriente | 2.000 | 2.000 | 2.000 | 2.000 |
| **Total pagos mes** | **14.500** | **21.250** | **23.750** | **26.250** |
| **Flujo neto caja mes** | **-10.500** | **-7.250** | **+4.250** | **+11.750** |
| **SALDO FINAL BANCO** | **+4.500** | **-2.750** | **+1.500** | **+13.250** |

### Diagnóstico y dictamen
- **Febrero:** saldo de **-2.750 €**, es decir, **tensión de tesorería**, pese a los 41.000 € de EBIT acumulado.
- **Causa técnica:** el desfase de cobro a 60 días impide liquidar a tiempo a proveedores, nóminas y SS de enero.
- **Solución:** capital inicial de al menos 22.750 € (15.000 + 2.750 de déficit + 5.000 de seguridad), **o bien** póliza de crédito de 10.000 €, **o bien** *factoring* de facturas aplazadas, **o bien** negociar con los clientes un cobro a 30 días.

---

## Caso 9. Punto muerto: planes SaaS

**Origen.** caso de examen de otros cursos

**Enunciado:** Una empresa tecnológica ofrece dos soluciones:
- **Producto A (Básico):** $P_A = 40$ €/mes, $CVu_A = 10$ €/mes. 60% de los ingresos.
- **Producto B (Prémium):** $P_B = 100$ €/mes, $CVu_B = 25$ €/mes. 40% de los ingresos.
- Costes fijos estructurales: 120.000 €/año (10.000 €/mes).
1. Calcular el ratio de margen de contribución ponderado y la facturación de punto muerto anual ($V^*$).
2. Calcular las unidades físicas de cada producto en equilibrio.
3. Una guerra de precios obliga a bajar $P_A$ un 10% ($P_A' = 36$ €). Calcular el nuevo punto muerto.

### Resolución

**1. Margen de contribución y ratio ponderado:**
- $m_{c,A} = \frac{40-10}{40} = 0,75$ (75%)
- $m_{c,B} = \frac{100-25}{100} = 0,75$ (75%)
- Ratio ponderado $\bar{m}_c = 0,60 \times 0,75 + 0,40 \times 0,75 = \mathbf{0,75}$
- **Facturación de punto muerto anual:** $V^* = \frac{120.000}{0,75} = \mathbf{160.000 \text{ €/año}}$

**2. Reparto de unidades de equilibrio:**
- Ventas A = $60\% \times 160.000 = 96.000$ €, luego $Q_A^* = \frac{96.000}{40} = \mathbf{2.400 \text{ suscripciones A}}$
- Ventas B = $40\% \times 160.000 = 64.000$ €, luego $Q_B^* = \frac{64.000}{100} = \mathbf{640 \text{ suscripciones B}}$

**3. Sensibilidad con $P_A' = 36$ €:**
- $m_{c,A}' = \frac{36-10}{36} = \frac{26}{36} \approx 0,7222$ (72,22%)
- $\bar{m}_c' = 0,60 \times 0,7222 + 0,40 \times 0,75 = 0,4333 + 0,30 = 0,7333$
- $V^{*\prime} = \frac{120.000}{0,7333} = \mathbf{163.636 \text{ €}}$
- **Incremento del punto muerto = 3.636 €/año** (un 2,27% más de facturación necesaria para equilibrar).

*Nota:* si el reparto 60/40 se refiriera a unidades vendidas, el punto muerto inicial seguiría siendo 160.000 €, con 1.500 suscripciones de A y 1.000 de B. Tras la bajada de precio sería de unos 162.105 €.

---

## Caso 10. VAN, TIR y payback: VeloCity

**Origen.** caso de examen de otros cursos

**Enunciado:** VeloCity, servicio de alquiler de bicis eléctricas, evalúa la expansión a Portugal. Inversión inicial de 200.000 € (flota inicial, estaciones y marketing de lanzamiento). Flujos netos de caja anuales proyectados (tras impuestos):
- Año 1: -30.000 € (ramp-up)
- Año 2: +55.000 €
- Año 3: +90.000 €
- Año 4: +105.000 €
- Año 5: +115.000 €

La rentabilidad mínima exigida (coste de capital) es $k = 11\%$. Calcular el VAN, la TIR y el payback, y decidir si el proyecto es viable.

### Resolución

**VAN ($k=11\%$):**
$$\text{VAN} = -200.000 + \frac{-30.000}{1,11} + \frac{55.000}{1,11^2} + \frac{90.000}{1,11^3} + \frac{105.000}{1,11^4} + \frac{115.000}{1,11^5}$$
$$= -200.000 - 27.027 + 44.639 + 65.807 + 69.167 + 68.247 = \mathbf{+20.833 \text{ €}} \quad (\text{VAN} > 0 \checkmark)$$

**TIR ($r$ tal que VAN=0):**
Por interpolación o con calculadora financiera, **TIR $\approx$ 13,8%** ($> k=11\% \checkmark$)

**Payback (sin descontar):**
- Acumulado año 1: -230.000 €
- Acumulado año 2: -175.000 €
- Acumulado año 3: -85.000 €
- Acumulado año 4: +20.000 €, de modo que **el payback está entre el año 3 y el año 4**
- Exacto: $3 + \frac{85.000}{105.000} = \mathbf{3,81 \text{ años}}$ (unos 3 años y 10 meses)

**Conclusión:** proyecto **viable** (VAN > 0, TIR > k, payback inferior a 4 años). Recomendación: presentar el proyecto a ENISA, en la línea *Crecimiento*, o a Business Angels para financiar los 200.000 € sin diluir en exceso (valoración pre-money razonable de 700-900k €).

---

## Caso 11. Dilución y LTV/CAC: ronda semilla

**Origen.** caso de examen de otros cursos

**Enunciado:** Dos cofundadores, con el 50% cada uno de una S.L., captan una ronda semilla de 150.000 € de Business Angels con una valoración *pre-money* de 600.000 €. La app cobra 29 €/mes, con un margen bruto del 80%, un churn mensual del 4% y un CAC de 120 €. Calcular la nueva *cap table* y verificar si la economía unitaria justifica invertir en acelerar el marketing.

### Resolución

**1. Valoración post-money y participación:**
- $V_{\text{post}} = 600.000 + 150.000 = \mathbf{750.000 \text{ €}}$
- $\% \text{Inversores} = \frac{150.000}{750.000} = \mathbf{20,0\%}$
- $\% \text{Cada fundador} = 50\% \times (1 - 0,20) = \mathbf{40,0\%}$

**Nueva *cap table*:** Fundador 1: 40%, Fundador 2: 40%, Business Angels: 20%.

**2. Auditoría de la economía unitaria:**
- Margen bruto mensual por cliente = $29 \times 0,80 = \mathbf{23,20 \text{ €/mes}}$
- $\text{LTV} = \frac{23,20}{0,04} = \mathbf{580,00 \text{ €}}$
- $\frac{\text{LTV}}{\text{CAC}} = \frac{580}{120} = \mathbf{4,83} \quad (> 3 \checkmark)$
- Payback del CAC = $\frac{120}{23,20} = \mathbf{5,17 \text{ meses}} \quad (\le 12 \checkmark)$

**Interpretación:** la ronda diluye a los fundadores del 50% al 40%, pero las métricas comerciales son **muy sanas** (LTV/CAC de 4,83 y recuperación de caja en 5,17 meses). Justifica escalar el presupuesto de captación, **vigilando que el CAC no se dispare** al agotar los canales iniciales.

---

## Caso 12. Forma jurídica: SaaS biomédico

**Origen.** caso de clase

**Enunciado:** Tres graduados en Informática y ADE desarrollan un SaaS de visión por computador para el sector biomédico. Necesitan contratar a un ingeniero sénior y servidores en la nube con alta responsabilidad por el RGPD, y prevén cerrar en 6 meses una ronda de 80.000 € con un Business Angel. Un promotor propone darse de alta como autónomos para ahorrar gestoría y notaría. Redactar un dictamen formal que evalúe: (1) los riesgos del autónomo, (2) la figura societaria idónea según la Ley Crea y Crece y la Ley Startups, y (3) el régimen fiscal comparado.

### Dictamen formal

**1. Descarte del empresario individual (autónomo):**
- **Riesgo patrimonial crítico (art. 1.911 CC):** el autónomo responde con todo su patrimonio presente y futuro, sin límite. Si procesa datos biomédicos de salud, una fuga de datos del RGPD puede acarrear sanciones de hasta 20 M€ y el embargo inmediato de los bienes particulares de los socios.
- **Imposibilidad de inversión formal:** el Business Angel no puede tomar participaciones de una persona física y exige una sociedad mercantil con participaciones delimitadas y un pacto de socios.

**2. Elección: sociedad de responsabilidad limitada (S.L.):**
- **Blindaje patrimonial:** la responsabilidad de los fundadores queda estrictamente limitada a su aportación de capital.
- **Constitución ágil con 1 € (Ley Crea y Crece):** elimina la barrera de los 3.000 € mínimos. Se puede constituir con 1 € dotando una reserva legal del 20% del beneficio hasta que capital y reserva igualen 3.000 €.
- **Calificación de empresa emergente (Ley Startups):** con una base tecnológica innovadora y la certificación de ENISA se obtienen beneficios, como las stock options exentas de IRPF hasta 50.000 €/año, para atraer a un ingeniero sénior sin tensión inmediata de tesorería.

**3. Ventajas fiscales comparadas:**
| Escenario | Tributación | Ejemplo con 60.000 € de base |
|---|---|---|
| **Autónomos (IRPF)** | Escala progresiva estatal y autonómica | Unos 16.800 € de cuota por socio (escala de Andalucía, solo con el mínimo personal), más la cuota del RETA |
| **S.L. Emergente certificada (IS 15%)** | **Tipo hiperreducido 15%** (primer año base + 3 siguientes) | 9.000 € por cada 60.000 € de beneficio de la sociedad; el socio tributa además en su IRPF por el sueldo o los dividendos que perciba |

**Recomendación final:** constituir una **S.L. (con 1 € de capital)** a través del PAE, CIRCE o DUE antes de contratar o alquilar servidores. Registrar la marca en la OEPM. Incluir en los estatutos y en el pacto de socios la cesión a la S.L. de los derechos de explotación del software de los fundadores, un vesting de 4 años (cliff de 12 meses), cláusulas de *drag-along* y *tag-along*, y las figuras de *good leaver* y *bad leaver*. Solicitar la certificación de Empresa Emergente de ENISA tras la constitución, para acceder al IS del 15% y a las stock options ventajosas.

---

## Caso 13. TAM/SAM/SOM: FisioReserva

**Origen.** caso de clase

**Enunciado:** FisioReserva, app de reservas para clínicas de fisioterapia.
- UE: 140.000 clínicas de fisioterapia (TAM).
- España y Portugal: 32.000 clínicas (SAM).
- El equipo prevé captar el 5% del mercado accesible en el año 1.
- Costes fijos anuales: 80.000 € (servidores base, oficinas, licencias).
- Coste variable por clínica y año: 240 € (soporte técnico, almacenamiento, recordatorios).
- Margen de contribución objetivo: 40% sobre el precio de venta final.
1. Volumen de clientes SOM y precio de venta anual por clínica ($P$).
2. Facturación total esperada en el año 1.
3. Número de clínicas del punto muerto y margen de seguridad.

### Resolución

**1. SOM y precio:**
- $\text{SOM} = 32.000 \times 5\% = \mathbf{1.600 \text{ clínicas clientes}}$
- Con un margen de contribución sobre precio $m_v = 0,40$, el precio es $P = \frac{CV_u}{1 - m_v} = \frac{240}{1 - 0,40} = \frac{240}{0,60} = \mathbf{400 \text{ €/año por clínica}}$

**2. Facturación total proyectada:**
- $\text{Ventas} = 1.600 \times 400 = \mathbf{640.000 \text{ €/año}}$

**3. Punto muerto y margen de seguridad:**
- $Q^* = \frac{80.000}{400 - 240} = \frac{80.000}{160} = \mathbf{500 \text{ clínicas}}$
- $V^* = 500 \times 400 = \mathbf{200.000 \text{ €}}$
- $MS = \frac{1.600 - 500}{1.600} \times 100 = \mathbf{68,75\%}$

**Conclusión:** modelo con viabilidad comercial amplia. Las ventas pueden caer un 68,75 % antes de entrar en pérdidas contables.

---

## Caso 14. Balance y resultados: CaféOrigen

**Origen.** caso de examen de otros cursos

**Enunciado:** CaféOrigen, tienda online de café de especialidad, cierra su primer ejercicio (año 1) con estos datos:
- Inmovilizado intangible (desarrollo web y marca): 45.000 € (amortización de 5 años = 9.000 €/año).
- Inmovilizado material (tostadora y equipos): 24.000 € (amortización de 6 años = 4.000 €/año).
- Existencias (café verde y tostado): 30.000 €.
- Deudores clientes (cafeterías con cobro a 30-60 días): 40.000 €.
- Tesorería en banco: 33.000 €.
- Capital social: 3.000 €.
- Reservas: 0.
- Acreedores proveedores (café, packaging, envío): 25.000 €.
- Deudas con la SS y Hacienda (IVA, IRPF): 20.000 €.
- Préstamo ENISA (largo plazo): 50.000 €.
- Préstamo ENISA (corto plazo, cuota del año): 10.000 €.
- Facturación neta (devengada): 850.000 €.
- Costes variables (café, packaging, envío, comisiones): 510.000 €.
- Gastos de personal (sueldos y SS empresa): 180.000 €.
- Otros gastos fijos (alquiler, marketing, gestoría): 84.000 €.
- Amortizaciones: 13.000 €.
- Intereses del préstamo ENISA: 3.000 €.
- IS al tipo del 15% (empresa emergente).

### Balance de Situación (31/12/año 1)

| ACTIVO | € | PASIVO | € |
|---|---:|---|---|
| **No Corriente** | | **Patrimonio Neto** | |
| Inmovilizado intangible (45.000 - 9.000) | 36.000 | Capital social | 3.000 |
| Inmovilizado material (24.000 - 4.000) | 20.000 | Resultado ejercicio (ver PyG) | 51.000 |
| **Total No Corriente** | **56.000** | **Total Patrimonio Neto** | **54.000** |
| **Corriente** | | **No Corriente** | |
| Existencias | 30.000 | Préstamo ENISA (largo plazo) | 50.000 |
| Deudores clientes | 40.000 | **Corriente** | |
| Tesorería | 33.000 | Acreedores proveedores | 25.000 |
| **Total Corriente** | **103.000** | Deudas SS/Hacienda | 20.000 |
| | | Préstamo ENISA (corto plazo, 1 año) | 10.000 |
| **TOTAL ACTIVO** | **159.000** | **TOTAL PASIVO Y PATRIMONIO NETO** | **159.000** |


### Cuenta de Pérdidas y Ganancias (Año 1)

| Partida | € |
|---|---:|
| **Facturación neta (devengada)** | **850.000** |
| Costes variables (café, packaging, envío, comisiones) | -510.000 |
| **Margen Bruto** | **340.000** |
| Gastos de personal (sueldos y SS empresa) | -180.000 |
| Otros gastos fijos (alquiler, marketing, gestoría) | -84.000 |
| **EBITDA** | **76.000** |
| Amortizaciones (9.000 + 4.000) | -13.000 |
| **EBIT / BAII** | **63.000** |
| Gastos financieros (intereses ENISA) | -3.000 |
| **EBT / BAI (Base imponible)** | **60.000** |
| Impuesto Sociedades (15%) | -9.000 |
| **RESULTADO NETO EJERCICIO** | **51.000** |

*Nota:* el resultado del ejercicio (51.000 €) coincide con el que figura en el patrimonio neto. Se supone que el impuesto (9.000 €) se ha pagado antes del cierre, por eso no aparece como deuda.

---

## Caso 15. Viabilidades: PetCare

**Origen.** caso de examen de otros cursos

**Enunciado:** Primer borrador de PetCare: marketplace de cuidadores de mascotas (paseadores, cuidadores a domicilio, guarderías). Suscripción del dueño de 9,99 €/mes (acceso ilimitado a la red), captación solo mediante anuncios pagados en redes sociales (CAC = 50 €), soporte telefónico 24/7 personalizado para los dueños y desarrollo de un algoritmo de matching con IA predictiva de compatibilidad mascota-cuidador antes de lanzar. Identificar mediante el Círculo Virtuoso y las 4 Viabilidades los 3 fallos estructurales y formular la corrección estratégica.

### Diagnóstico y Solución

| Fallo | Viabilidad/Círculo roto | Corrección estratégica |
|---|---|---|
| **1. Economía unitaria rota + Círculo Virtuoso roto (Comercial/Económica)** | Margen neto de unos 7 €/mes (9,99 € menos 0,30 € de comisión de pasarela y unos 2,69 € de otros costes por usuario). Con un CAC de 50 € se tarda 7 o más meses en empatar, **sin contar** el soporte 24/7 ni el desarrollo de IA. Cada cliente nuevo destruye caja, lo que genera una espiral viciosa. | - Sustituir el soporte telefónico 24/7 por **autoservicio, chat asíncrono con SLA de 12 h y guías en PDF**.<br>- Incorporar un **canal B2B2C**: los convenios con clínicas veterinarias y peluquerías caninas agrupan a decenas de dueños, con un CAC de unos 18 € y un plan anual anticipado de 89 €/año que **adelanta caja**. |
| **2. Desalineación Técnica + Lean Startup (Técnica)** | Construir el matching con IA predictiva antes de lanzar supone 10 meses consumiendo caja **sin aprendizaje validado** (sobreingeniería prematura). | - **MVP:** formulario manual, hoja de cálculo compartida y WhatsApp Business para coordinar los 30 primeros servicios.<br>- Medir la **retención del día 30** y el **NPS** con 50 dueños reales.<br>- Automatizar el matching **solo** sobre patrones que demuestren uso recurrente. |
| **3. Comprador distinto de usuario (Comercial/Propuesta Valor)** | Vender "tranquilidad para su mascota" al animal olvida que **quien paga y decide es el dueño**, preocupado por seguridad, llaves de casa y fiabilidad. | - Reposicionar el **Mensaje de Valor**: "Cuidador verificado con seguro RC, fotos en tiempo real y protocolo emergencias 24/7".<br>- Panel del dueño con una lista de comprobación de seguridad antes del servicio, un informe de 1 página después del servicio y una alerta automática si el cuidador no llega. |

**Verificación post-corrección (4 Viabilidades):**
- $\checkmark$ **Comercial:** dolor real (los dueños necesitan confianza y flexibilidad) y canal B2B2C validado con pilotos en 5 clínicas.
- $\checkmark$ **Técnica:** MVP de 3-4 semanas (no 10 meses) y arquitectura *serverless* de pago por uso.
- $\checkmark$ **Económica:** el plan de clínica de 89 €/año deja un margen bruto de 67,64 €/año (76%). El cociente entre el margen bruto del primer año y el CAC es de 3,76, con un CAC de 18 €. No hay datos de retención para calcular el LTV/CAC.
- $\checkmark$ **Financiera:** el pago anual anticipado de 89 € entra en caja el día 1 y financia el desarrollo incremental y la comunidad de cuidadores.

---


## Apéndice: formulario de consulta rápida

| Concepto | Fórmula | Umbral/Regla |
|---|---|---|
| **CAC** | $\frac{\text{Mkt+Ventas}}{\text{Nuevos clientes pago}}$ | Recuperar con margen bruto $\le$ 12 meses |
| **LTV** | $\frac{\text{ARPA} \times \text{Margen Bruto\%}}{\text{Churn mensual}}$ | LTV/CAC $\ge$ 3 (escalables) |
| **Punto muerto (uds.)** | $Q^* = \frac{CF}{p - CV_u}$ | Unidades sin IVA para B=0 |
| **Punto muerto (€)** | $V^* = \frac{CF}{1 - CV_u/p}$ | Facturación de equilibrio |
| **Make o buy** | $Q_{\text{indif}} = \frac{CF_{\text{nuevo}}}{P_{\text{ext}} - CV_u}$ | Si $Q < Q_{\text{indif}}$, conviene subcontratar |
| **Coste laboral (2026)** | $\text{Bruto} \times (1 + 0,3065 + t_{\text{AT/EP}})$ | 23,60% CC + 5,50% Desemp. + 0,20% FOGASA + 0,60% FP + **0,75% MEI** + AT/EP |
| **Neto trabajador (2026)** | $\text{Bruto} \times (1 - 0,0650 - t_{\text{IRPF}})$ | 4,70% CC + 1,55% Desemp. + 0,10% FP + **0,15% MEI** + IRPF |
| **Dilución ronda** | $\%_{\text{inv}} = \frac{I}{V_{\text{pre}} + I}$ | Socio previo $\times$ $(1 - \%_{\text{inv}})$ |
| **VAN** | $-A + \sum \frac{Q_t}{(1+k)^t}$ | Viable si VAN > 0 y TIR > k |
| **TAM/SAM/SOM** | $N_{\text{global}} \times \text{Gasto} \to N_{\text{accesible}} \times \text{Gasto} \to \text{SAM} \times \text{Cuota}$ | Proyectar **siempre desde SOM bottom-up** |
| **Devengo y caja** | PyG: devengados / Tesorería: cobros/pagos líquidos mes exacto | El beneficio no equivale a liquidez; "morir de éxito" = desfase PMC > PMP |
| **Runway** | $\frac{\text{Saldo banco}}{\text{Net Burn Rate mensual}}$ | Meses de vida restantes |

---

## Glosario de autores y modelos

- **Canvas de 9 bloques (Osterwalder y Pigneur, 2010):** hemisferio derecho (valor y mercado) frente al izquierdo (eficiencia y operativa).
- **Círculo Virtuoso (UGR):** propuesta, clientes, flujos, recursos y de nuevo propuesta (refuerzo mutuo).
- **4 Viabilidades (UGR):** Comercial (vender), Técnica (hacer), Económica (beneficio: devengo), Financiera (atender pagos: caja).
- **Destrucción Creativa (Schumpeter, 1934):** romper el equilibrio con innovaciones radicales.
- **Alerta Emprendedora (Kirzner, 1973):** arbitraje de las ineficiencias de información.
- **Locus de Control Interno (Rotter, 1966):** el éxito depende de las decisiones y el esfuerzo propios.
- **7 Fuentes de Drucker (1985):** inesperado, incongruencia, necesidad de proceso, cambios en el sector, cambios demográficos, cambios de percepción y nuevo conocimiento.
- **Lean Startup / BML (Ries, 2011):** aprendizaje validado por encima de las funcionalidades. El MVP busca el máximo aprendizaje con el mínimo esfuerzo.
- **Abismo de Moore (1991):** paso de visionarios a pragmáticos (bolera: 1 nicho y producto completo).
- **Disrupción de Christensen (1997):** gama baja o nuevo mercado, sin atacar al líder en su producto rentable.
- **Océano Azul / ERIC (Kim y Mauborgne, 2005):** eliminar, reducir, incrementar y crear, lo que lleva a la innovación en valor.
- **Monopolio creativo, de 0 a 1 (Thiel, 2014):** tecnología 10x, efectos de red, economías de escala y marca.
- **Ley Crea y Crece (18/2022):** S.L. con 1€ de capital y reserva del 20% hasta 3.000€.
- **Ley Startups (28/2022):** certificación de ENISA, con IS del 15% (4 años) y stock options exentas de IRPF hasta 50k€/año.
- **ENISA:** préstamos participativos sin avales, con tipo fijo más una parte variable ligada a la rentabilidad.
- **Weill y Vitale (2001):** 8 modelos electrónicos atómicos para la arquitectura TI.
