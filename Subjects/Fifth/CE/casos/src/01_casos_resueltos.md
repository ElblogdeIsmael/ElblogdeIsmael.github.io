# Casos prácticos resueltos paso a paso

> **Nota de fuentes:** Los casos marcados **[caso de clase]** provienen de los dossieres de trabajo presencial UGR (Prueba 1 y Prueba 2). Los marcados **[caso de examen de otros cursos]** proceden del repositorio Wuolah de exámenes resueltos de cursos anteriores. Todos los cálculos han sido re-verificados.

---

## Caso 1. Canvas: TallerMec

**Origen.** caso de clase

**Enunciado:** Tres graduados UGR (Informática + ADE) lanzan *TallerMec*: software de gestión para talleres mecánicos independientes. Suscripción mensual por taller. Validaron el problema con 8 talleres piloto. Necesitan completar el Canvas para presentar a ENISA.

### Resolución: 9 bloques

| Bloque | Contenido |
|---|---|
| **1. Segmentos Clientes** | **Nicho:** talleres mecánicos independientes de España y Portugal con 2-10 empleados (SAM = 45.000 talleres). Decisor: dueño o gerente. Usuario: mecánico y recepcionista. Prescriptor: asociaciones y federaciones de talleres. |
| **2. Propuesta Valor** | - **Cuantitativo:** reduce 6 h/semana en órdenes, presupuestos y facturación; integración con proveedores de recambios; cumplimiento Verifactu.<br>- **Cualitativo:** interfaz simple para el mecánico, sin formación larga; datos alojados en la UE.<br>- **Dolor resuelto:** papeleo acumulado, errores de facturación y stock de recambios descontrolado. |
| **3. Canales** (5 fases) | 1. **Notoriedad:** demos en talleres, ferias del motor, SEO "software taller mecánico".<br>2. **Evaluación:** prueba piloto 30 días gratis sin compromiso + caso de éxito de un taller de referencia.<br>3. **Compra:** alta web mensual (tarjeta/SEPA) o factura del taller.<br>4. **Entrega:** aprovisionamiento instantáneo de cuentas cloud y onboarding guiado de 20 min.<br>5. **Posventa:** soporte email/chat SLA 24h, webinars de formación y avisos de actualización Verifactu. |
| **4. Relación Clientes** | **Autoservicio + servicios automatizados** (recordatorios de mantenimiento a clientes del taller) + **comunidad de talleres** (foro de buenas prácticas, plantillas de presupuesto). Objetivos: captación (piloto gratis), fidelización (renovación anual > 85%), upselling (módulo de recambios y analítica de rentabilidad). |
| **5. Fuentes Ingresos** | **Suscripción recurrente mensual** por taller: Plan Básico 59 €/mes (órdenes, presupuestos y facturación), Plan Plus 109 €/mes (inventario de recambios + analítica de rentabilidad). Margen bruto objetivo 78%. |
| **6. Recursos Clave** | - **Intelectuales:** software de gestión multi-taller, base de datos de recambios y vehículos, marca TallerMec.<br>- **Humanos:** 2 fundadores (CEO/CTO) + 1 mecánico asesor + 1 dev fullstack.<br>- **Financieros:** capital semilla 25.000 € (premios UGR + FFF) + préstamo ENISA 50.000 € solicitado. |
| **7. Actividades Clave** | **Plataforma/Red:** desarrollo continuo, monitorización de servidores, ciberseguridad y actualizaciones normativas (Verifactu). **Resolución problemas:** onboarding de talleres piloto e integración con catálogos de proveedores de recambios. |
| **8. Asociaciones Clave** | - **Optimización escala:** AWS (cloud), Stripe (pagos), SendGrid (email transaccional).<br>- **Adquisición recursos:** acuerdos con distribuidores de recambios, convenios UGR/Andalucía Emprende (vivero, mentoría).<br>- **Coopetición:** integración con plataformas de recambios en lugar de competir. |
| **9. Estructura Costes** | **Value-driven** (calidad del dato y facilidad de uso > precio mínimo).<br>- **Fijos mensuales:** 7.800 € (2 sueldos brutos 2.400 € c/u + SS empresa 31,65% = 759,60 €/mes c/u, 6.319,20 € los dos; oficina vivero 300 €; gestoría 200 €; cloud base 500 €; herramientas 480 €; total 7.799,20 €).<br>- **Variables:** 9 €/taller·mes (cloud por taller activo, APIs SMS de recordatorios, comisión Stripe 1,4% + 0,25 €). |

### Verificación Círculo Virtuoso
1. Propuesta $\rightarrow$ Clientes: dolor real (papeleo y facturación manual) $\rightarrow$ recomendación entre talleres y asociaciones $\rightarrow$ CAC $\downarrow$.
2. Clientes $\rightarrow$ Flujos: renovación mensual + upselling del módulo de recambios $\rightarrow$ LTV $\uparrow$ $\rightarrow$ tesorería recurrente.
3. Flujos $\rightarrow$ Recursos: reinversión $\rightarrow$ mejor software e integraciones $\rightarrow$ coste unitario $\downarrow$.
4. Recursos $\rightarrow$ Propuesta: más catálogos de recambios y actualizaciones Verifactu $\rightarrow$ ventaja competitiva $\uparrow$.

---

## Caso 2. Propuesta de valor: TallerMec

**Origen.** caso de clase

**Enunciado:** A partir del Canvas anterior, completar el VPC y diagnosticar 3 fallos estructurales del diseño inicial (suscripción 29 €/mes, CAC 380 € con comerciales puerta a puerta, soporte telefónico 24/7, 12 módulos de IA predictiva antes de lanzar).

### Perfil del Cliente (derecha): dueños y mecánicos de talleres independientes

| Trabajos (Jobs) | Frustraciones (Pains) | Alegrías (Gains) |
|---|---|---|
| **Funcional:** cerrar órdenes y facturas sin errores, controlar el stock de recambios y cumplir Verifactu | - Software antiguo con pantallas lentas<br>- Formación larga para el mecánico<br>- Facturación manual y propensa a errores<br>- Recambios que no llegan a tiempo | - **Necesaria:** facturación correcta y a tiempo<br>- **Esperada:** integración con proveedores de recambios<br>- **Deseada:** informes de rentabilidad por tipo de trabajo<br>- **Inesperada:** avisos automáticos de mantenimiento a los clientes del taller |
| **Social:** dar imagen de taller profesional y cumplidor | - Miedo a sanciones por facturación incorrecta<br>- Sensación de quedarse atrás frente a talleres grandes | - Certificado de cumplimiento Verifactu compartible con la gestoría |
| **Emocional:** tranquilidad de no perder clientes ni recibir sanciones | - Estrés en campaña de ITV o temporada alta<br>- Desconfianza ante datos en la nube | - Confianza: datos en la UE y copias de seguridad verificadas |

### Mapa de Valor (izquierda): corrección estratégica

| Productos/Servicios | Aliviadores (Pain Relievers) | Creadores (Gain Creators) |
|---|---|---|
| - App web/móvil de órdenes, presupuestos, facturación e inventario<br>- Panel del dueño con rentabilidad por trabajo<br>- Integración con catálogos de recambios<br>- Canal B2B2C: convenio con asociaciones de talleres, plan anual 588 €/año (pago anticipado) | - **Elimina** el papeleo y la facturación manual<br>- **Reduce** el tiempo de cierre de orden a minutos<br>- **Neutraliza** el miedo a sanciones con Verifactu al día<br>- **Cumple** RGPD: datos en la UE, sin publicidad | - **Ahorro tiempo:** 6 h/semana por taller<br>- **Mejora medible:** menos errores de facturación y stock ajustado<br>- **Accesibilidad:** plan anual 588 €/año = 49 €/mes (frente a 59 €/mes suelto)<br>- **Prescripción:** la asociación recomienda $\rightarrow$ CAC canal B2B2C $\approx$ 90 € (frente a 380 € con comerciales) |

### 3 Fallos estructurales iniciales y corrección (diagnóstico 4 Viabilidades + Círculo Virtuoso)

| Fallo | Viabilidad afectada | Corrección |
|---|---|---|
| **1. Economía unitaria rota:** precio 29 €/mes, margen neto ~23 €/mes tras comisión y cloud $\rightarrow$ CAC 380 € = más de 16 meses para empatar sin contar soporte 24/7 ni los 12 módulos de IA. | Comercial / Económica | Sustituir el soporte telefónico 24/7 por autoservicio + avisos por email; canal B2B2C con asociaciones de talleres (CAC $\approx$ 90 €, plan anual 588 € que adelanta caja). |
| **2. Sobreingeniería prematura:** 12 módulos de IA predictiva antes de lanzar = un año quemando caja sin aprendizaje validado. | Técnica / Lean Startup | MVP: 1 módulo de órdenes y facturación. Medir retención a 30 días con 30 talleres reales. Ampliar solo los módulos con uso continuado. |
| **3. Comprador ≠ Usuario:** vender IA predictiva al mecánico olvida que quien paga es el dueño, preocupado por Verifactu, horas de trabajo y recambios. | Comercial (Propuesta Valor) | Reposicionar el mensaje: "6 horas menos de papeleo a la semana, facturación sin errores y Verifactu al día". |

---

## Caso 3. Estrategia competitiva: Nintendo Wii

**Origen.** caso de examen de otros cursos

**Enunciado:** Aplicar las 5 Fuerzas de Porter al sector consolas 2006 (PS3, Xbox 360, Wii) y justificar con matriz ERIC cómo Wii rompió la dinámica competitiva.

### 5 Fuerzas sector consolas 2006
| Fuerza | Diagnóstico | Presión |
|---|---|---|
| **Rivalidad** | 3 gigantes (Sony, Microsoft, Nintendo) tamaño similar; crecimiento sector lento; alta diferenciación técnica (gráficos); costes fijos I+D masivos; barreras salida altas (inversiones hardware). | **ALTA** |
| **Nuevos entrantes** | Barreras enormes: capital I+D (chips, SDK), efectos red (catálogo juegos), licencias desarrolladores, distribución retail, marca. | **BAJA** |
| **Sustitutivos** | PC gaming, móvil incipiente (iPhone 2007), entretenimiento pasivo (TV, cine). Demanda elástica en precio. | **MEDIA-ALTA** |
| **Poder proveedores** | Pocos fabricantes chips (IBM, Nvidia, ATI), fundiciones (TSMC), desarrolladores AAA (EA, Ubisoft, Activision) con poder negociación. | **ALTA** |
| **Poder clientes** | Jugadores hardcore comparan specs/precio; coste cambio medio (juegos físicos); segmentos nicho (familias) desatendidos. | **MEDIA** |

**Conclusión Porter:** océano rojo sangrante; estrategias genéricas de Sony/MS = diferenciación potencia gráfica (costes altísimos); Nintendo no puede ganar en ese terreno.

### Matriz ERIC: Nintendo Wii (Océano Azul)
| Acción | Qué hizo Nintendo | Impacto coste/valor |
|---|---|---|
| **Eliminar** | Disco alta definición (Blu-ray/HD-DVD), salida vídeo compleja, exclusividad jugador *hardcore*. | - Coste unitario fabricación<br>- Elimina guerra specs técnicas |
| **Reducir** | Potencia CPU/GPU drásticamente (nivel generación anterior). Precio venta 249 € vs. 499-599 € PS3/Xbox. | - Coste unitario masivo<br>- Precio accesible familias |
| **Incrementar** | Facilidad y diversión inmediata en grupo (*party games*). Sencillez interacción (sin tutoriales complejos). | + Valor percibido familias<br>- Curva aprendizaje $\rightarrow$ 0 |
| **Crear** | **Wiimote:** control gestual inalámbrico por movimiento. Transforma videojuego en actividad física accesible niños, padres, ancianos. | **Nuevo mercado:** "no-jugadores" (millones hogares)<br>+ Efecto red social (juego en salón) |

**Resultado:** Wii vendió 101,6 M unidades (PS3: 87,4 M; Xbox 360: 84 M). Captó segmento completamente nuevo (familias, residencias ancianos, rehabilitación física) al que Sony/MS no llegaban.

---

## Caso 4. Producción: sensores IoT agrícolas

**Origen.** caso de clase

**Enunciado:** Startup granadina dispositivos medición agrícola IoT decide ensamblar sensores humedad en taller propio o comprar a integrador industrial Valencia.
- **Fabricar:** taller + maquinaria precisión = 54.000 €/año fijos. Coste materias primas + mano obra directa = 14 €/sensor.
- **Comprar:** proveedor cobra 32 €/sensor puesto en nave.
- Demanda prevista año 1: 4.200 sensores. Año 2 (escenario pesimista): 2.000 sensores.

### Resolución

**1. Umbral de indiferencia ($Q^*$):**
$$Q^* = \frac{CF}{P_{\text{adq}} - CVu_{\text{fab}}} = \frac{54.000}{32 - 14} = \frac{54.000}{18} = \mathbf{3.000 \text{ unidades/año}}$$

**2. Escenario año 1: $Q = 4.200 > Q^*$ $\rightarrow$ FABRICAR**
- Coste fabricar = $54.000 + 14 \times 4.200 = 54.000 + 58.800 = \mathbf{112.800 \text{ €}}$
- Coste comprar = $32 \times 4.200 = \mathbf{134.400 \text{ €}}$
- **Ahorro fabricando = 134.400 - 112.800 = 21.600 €/año**

**3. Escenario año 2 pesimista: $Q = 2.000 < Q^*$ $\rightarrow$ COMPRAR**
- Coste fabricar = $54.000 + 14 \times 2.000 = 54.000 + 28.000 = \mathbf{82.000 \text{ €}}$
- Coste comprar = $32 \times 2.000 = \mathbf{64.000 \text{ €}}$
- **Ahorro comprando = 82.000 - 64.000 = 18.000 €** (evita costes fijos ociosos no amortizados)

**Recomendación estratégica:** Fabricar año 1 (volumen amortiza fijos). Incluir cláusula flexibilidad contrato proveedor Valencia para volver a comprar si demanda cae < 3.000 uds. (opción real de *switch*).

---

## Caso 5. Coste laboral: ingeniero informático

**Origen.** caso de examen de otros cursos, libro 90_casos_examen.md

**Enunciado:** Startup SaaS granadina contrata indefinido graduado Ingeniería Informática: salario bruto anual 32.000 € (12 pagas). IRPF medio 16,5%. CNAE programación $\rightarrow$ AT/EP = 1,00%. Calcular salario neto mensual y coste laboral real mensual/anual empresa 2026.

### Resolución paso a paso (cotizaciones 2026 vigentes)

**1. Salario bruto mensual:**
$$\text{Bruto}_{\text{mes}} = \frac{32.000}{12} = \mathbf{2.666,67 \text{ €/mes}}$$

**2. Deducciones trabajador (Régimen General 2026):**
- Cotización SS trabajador: 4,70% CC + 1,55% Desempleo + 0,10% Form. Prof. + **0,15% MEI 2026** = **6,50%**
- SS mensual trabajador = $2.666,67 \times 0,0650 = \mathbf{173,33 \text{ €/mes}}$
- IRPF mensual = $2.666,67 \times 0,1650 = \mathbf{440,00 \text{ €/mes}}$
- **Neto mensual percibido** = $2.666,67 - 173,33 - 440,00 = \mathbf{2.053,34 \text{ €/mes}}$ ($24.640,00 €/año)

**3. Cotización empresarial y Coste Laboral Total (2026):**
- Cuota empresa: 23,60% CC + 5,50% Desempleo indef. + 0,20% FOGASA + 0,60% Form. Prof. + **0,75% MEI 2026** + 1,00% AT/EP = **31,65%**
- SS mensual empresa = $2.666,67 \times 0,3165 = \mathbf{844,00 \text{ €/mes}}$
- **Coste Laboral Total empresa** = $2.666,67 + 844,00 = \mathbf{3.510,67 \text{ €/mes}}$
- **Anual** = $32.000 \times 1,3165 = \mathbf{42.128,00 \text{ €/año}}$

**Lectura empresarial:** Brecha entre neto trabajador (2.053,34 €) y coste real empresa (3.510,67 €) = **1.457,33 €/mes (+70,97% sobre neto)**. Presupuestar solo bruto omite **10.128 €/año** por trabajador.

> **Trampa examen:** si el socio fundador tiene $\ge$ 25% capital + cargo administrador $\rightarrow$ **RETA** (autónomos), NO Régimen General. Cotización por tramos rendimientos netos reales + tarifa plana inicial reducida.

---

## Caso 6. Punto muerto: clínicas dentales

**Origen.** caso de examen de otros cursos, libro 90_casos_examen.md

**Enunciado:** Plataforma analítica clínicas dentales: suscripción 90 €/mes (sin IVA). Costes fijos mensuales 7.800 €/mes (2 sueldos técnicos con SS, oficina vivero, gestoría). Coste variable/clínica·mes = 12 € (cloud, APIs SMS, comisión pasarela).
1. ¿Clínicas activas para punto muerto mensual?
2. Objetivo año 2: 145 clínicas activas $\rightarrow$ margen seguridad %.
3. Proveedor ofrece automatizar mensajería/documental: 2.100 €/mes fijos + reduce variable 12 € $\rightarrow$ 4 €/clínica. ¿A partir de cuántas clínicas compensa?

### Resolución

**1. Margen contribución unitario:** $M_u = 90 - 12 = \mathbf{78 \text{ €/clínica·mes}}$
**Punto muerto mensual:**
$$Q^* = \frac{7.800}{78} = \mathbf{100 \text{ clínicas activas}} \quad (V^* = 100 \times 90 = \mathbf{9.000 \text{ €/mes}})$$

**2. Margen seguridad con 145 clínicas:**
$$MS = \frac{145 - 100}{145} \times 100 = \mathbf{31,03\%}$$
(Sus ingresos pueden caer 31% antes de entrar en pérdidas operativas).

**3. Umbral indiferencia automatización (Make vs. Buy):**
- Ahorro variable = $12 - 4 = 8 \text{ €/clínica·mes}$
- Coste fijo adicional = 2.100 €/mes
$$Q_{\text{indif}} = \frac{2.100}{8} = \mathbf{262,5 \approx 263 \text{ clínicas}}$$

**Conclusión:** Con 100 o 145 clínicas **NO compensa** (145 $\times$ 8 = 1.160 € ahorro vs. 2.100 € cuota). Solo conviene contratar al superar 263 clientes activos.

---

## Caso 7. Devengo y caja: consultora B2B

**Origen.** caso de clase

**Enunciado:** Consultora tecnológica B2B empieza Mes 1 con 15.000 € tesorería inicial (aportación socios). Compra Mes 1 ordenadores 9.000 € contado (amortizables 36 meses = 250 €/mes). Gastos fijos operativos 6.000 €/mes contado (sueldos, alquiler, cloud). Factura servicios crecientes a grandes empresas que pagan **estrictamente a 60 días (2 meses después)**: M1: 5.000 €, M2: 8.000 €, M3: 12.000 €, M4: 16.000 €. Comparar viabilidad económica (PyG) vs. financiera (Tesorería) mes a mes (sin IVA ni IS).

### Resolución: Tabla cruzada Devengo vs. Caja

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

### Diagnóstico de examen
- **Mes 3:** Beneficio contable acumulado **+6.250 €** (viabilidad económica $\checkmark$) pero cuenta bancaria **-7.000 €** desde Mes 2 (viabilidad financiera $\times$).
- **Causa:** Desfase cobro 60 días + pago contado inmovilizado (9.000 €) + nóminas/proveedores 30 días.
- **Solución financiación:** capital inicial mínimo de 22.000 € para cubrir el déficit de caja, o 27.000 € si se añade una reserva de seguridad de 5.000 € **O** póliza de crédito / *renting* de equipos / *factoring* de facturas aplazadas.

---

## Caso 8. Tesorería: ciberseguridad SaaS

**Origen.** caso de clase

**Enunciado:** Consultora ciberseguridad arranca 1 ene con 15.000 € capital social en banco. Operativa primer cuatrimestre:
- Ventas facturadas (devengadas): Ene 20.000 €, Feb 30.000 €, Mar 40.000 €, Abr 50.000 €.
- Cobro clientes: 20% contado mes venta, 40% a 30 días, 40% a 60 días.
- Costes variables (servidores/licencias): 25% ventas cada mes. Pago: 50% contado, 50% a 30 días.
- Gastos fijos personal: sueldos brutos 10.000 €/mes. SS empresa 30% sobre bruto (3.000 €/mes).
- Calendario laboral: sueldos netos (10.000 €) último día mes corriente. **SS (3.000 €) último día mes SIGUIENTE**.
- Otros fijos (alquiler/suministros): 2.000 €/mes contado mes corriente.
- Amortización inmovilizado: 1.000 €/mes (gasto contable sin salida caja).

### Resolución: PyG Devengo (Ene-Abr acumulado)

| Partida | Importe (€) |
|---|---:|
| Facturación total devengada | 140.000 |
| Coste variable total (25%) | -35.000 |
| **Margen Bruto** | **105.000** |
| Gastos personal (13.000 $\times$ 4) | -52.000 |
| Gastos fijos alquiler/suministros (2.000 $\times$ 4) | -8.000 |
| Amortizaciones (1.000 $\times$ 4) | -4.000 |
| **EBIT / BAII** | **+41.000** |

$\rightarrow$ Viabilidad económica **rotunda** (41.000 € beneficio antes impuestos).

### Resolución: Tesorería Mensual (Caja)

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
- **Febrero:** saldo **-2.750 €** $\rightarrow$ **tensión de tesorería** pese a +41.000 € EBIT acumulado.
- **Causa técnica:** desfase cobro 60 días impide liquidar a tiempo proveedores, nóminas y SS de enero.
- **Solución examen:** capital inicial $\ge$ 22.750 € (15.000 + 2.750 agujero + 5.000 seguridad) **O** póliza crédito 10.000 € **O** *factoring* facturas aplazadas **O** negociar cobro 30 días con clientes.

---

## Caso 9. Punto muerto: planes SaaS

**Origen.** caso de examen de otros cursos

**Enunciado:** Empresa tecnológica dos soluciones:
- **Producto A (Básico):** $P_A = 40$ €/mes, $CVu_A = 10$ €/mes. 60% ventas totales.
- **Producto B (Prémium):** $P_B = 100$ €/mes, $CVu_B = 25$ €/mes. 40% ventas totales.
- Costes fijos estructurales: 120.000 €/año (10.000 €/mes).
1. Ratio margen contribución ponderado y facturación punto muerto anual ($V^*$).
2. Unidades físicas cada producto en equilibrio.
3. Guerra precios obliga bajar $P_A$ 10% ($P_A' = 36$ €). Nuevo punto muerto.

### Resolución

**1. Margen contribución y ratio ponderado:**
- $m_{c,A} = \frac{40-10}{40} = 0,75$ (75%)
- $m_{c,B} = \frac{100-25}{100} = 0,75$ (75%)
- Ratio ponderado $\bar{m}_c = 0,60 \times 0,75 + 0,40 \times 0,75 = \mathbf{0,75}$
- **Facturación punto muerto anual:** $V^* = \frac{120.000}{0,75} = \mathbf{160.000 \text{ €/año}}$

**2. Reparto unidades equilibrio:**
- Ventas A = $60\% \times 160.000 = 96.000$ € $\rightarrow$ $Q_A^* = \frac{96.000}{40} = \mathbf{2.400 \text{ suscripciones A}}$
- Ventas B = $40\% \times 160.000 = 64.000$ € $\rightarrow$ $Q_B^* = \frac{64.000}{100} = \mathbf{640 \text{ suscripciones B}}$

**3. Sensibilidad $P_A' = 36$ €:**
- $m_{c,A}' = \frac{36-10}{36} = \frac{26}{36} \approx 0,7222$ (72,22%)
- $\bar{m}_c' = 0,60 \times 0,7222 + 0,40 \times 0,75 = 0,4333 + 0,30 = 0,7333$
- $V^{*\prime} = \frac{120.000}{0,7333} = \mathbf{163.636 \text{ €}}$
- **Incremento punto muerto = 3.636 €/año** (2,27% más facturación necesaria para equilibrar).

---

## Caso 10. VAN, TIR y payback: VeloCity

**Origen.** caso de examen de otros cursos

**Enunciado:** VeloCity, servicio de alquiler de bicis eléctricas, evalúa la expansión a Portugal. Inversión inicial 200.000 € (flota inicial, estaciones y marketing de lanzamiento). Flujos netos de caja anuales proyectados (tras impuestos):
- Año 1: -30.000 € (ramp-up)
- Año 2: +55.000 €
- Año 3: +90.000 €
- Año 4: +105.000 €
- Año 5: +115.000 €
Coste capital / rentabilidad mínima exigida $k = 11\%$. Calcular VAN, TIR y Payback. ¿Viable?

### Resolución

**VAN ($k=11\%$):**
$$\text{VAN} = -200.000 + \frac{-30.000}{1,11} + \frac{55.000}{1,11^2} + \frac{90.000}{1,11^3} + \frac{105.000}{1,11^4} + \frac{115.000}{1,11^5}$$
$$= -200.000 - 27.027 + 44.639 + 65.807 + 69.167 + 68.247 = \mathbf{+20.833 \text{ €}} \quad (\text{VAN} > 0 \checkmark)$$

**TIR ($r$ tal que VAN=0):**
Interpolación / calculadora financiera $\rightarrow$ **TIR $\approx$ 13,8%** ($> k=11\% \checkmark$)

**Payback (sin descontar):**
- Acum. Año 1: -230.000 €
- Acum. Año 2: -175.000 €
- Acum. Año 3: -85.000 €
- Acum. Año 4: +20.000 € $\rightarrow$ **Payback entre año 3 y 4**
- Exacto: $3 + \frac{85.000}{105.000} = \mathbf{3,81 \text{ años}}$ (unos 3 años y 10 meses)

**Conclusión:** Proyecto **viable** (VAN > 0, TIR > k, Payback < 4 años). Recomendación: presentar a ENISA línea *Crecimiento* o Business Angels para financiar 200.000 € sin diluir en exceso (valoración pre-money razonable 700-900k €).

---

## Caso 11. Dilución y LTV/CAC: ronda semilla

**Origen.** caso de examen de otros cursos, libro 90_casos_examen.md

**Enunciado:** Dos cofundadores 50% cada uno en S.L. Captan ronda semilla 150.000 € de Business Angels con valoración *pre-money* 600.000 €. App cobra 29 €/mes, margen bruto 80%, churn mensual 4%, CAC = 120 €. Calcular nueva *cap table* y verificar si economía unitaria justifica invertir en acelerar marketing.

### Resolución

**1. Valoración post-money y participación:**
- $V_{\text{post}} = 600.000 + 150.000 = \mathbf{750.000 \text{ €}}$
- $\% \text{Inversores} = \frac{150.000}{750.000} = \mathbf{20,0\%}$
- $\% \text{Cada fundador} = 50\% \times (1 - 0,20) = \mathbf{40,0\%}$

**Nueva *cap table*:** Fundador 1: 40%, Fundador 2: 40%, Business Angels: 20%.

**2. Auditoría economía unitaria:**
- Margen bruto mensual/cliente = $29 \times 0,80 = \mathbf{23,20 \text{ €/mes}}$
- $\text{LTV} = \frac{23,20}{0,04} = \mathbf{580,00 \text{ €}}$
- $\frac{\text{LTV}}{\text{CAC}} = \frac{580}{120} = \mathbf{4,83} \quad (> 3 \checkmark)$
- Payback CAC = $\frac{120}{23,20} = \mathbf{5,17 \text{ meses}} \quad (\le 12 \checkmark)$

**Interpretación:** Ronda diluye fundadores 50% $\rightarrow$ 40%, pero métricas comerciales **muy sanas** (LTV/CAC 4,83, recuperación caja 5,17 meses). Justifica escalar presupuesto captación **vigilando que CAC no se dispare** al agotar canales iniciales.

---

## Caso 12. Forma jurídica: SaaS biomédico

**Origen.** caso de clase

**Enunciado:** Tres graduados Informática+ADE desarrollan SaaS visión computador sector biomédico. Necesitan: contratar ingeniero sénior, servidores cloud alta responsabilidad RGPD, preven cerrar ronda 80.000 € con Business Angel en 6 meses. Un promotor propone darse alta como Autónomos para ahorrar gestoría/notaría. Redactar dictamen formal evaluando: (1) riesgos autónomos, (2) figura societaria idónea Ley Crea y Crece + Ley Startups, (3) régimen fiscal comparado.

### Dictamen formal

**1. Desestimación Empresario Individual (Autónomo):**
- **Riesgo patrimonial crítico (Art. 1.911 CC):** Autónomo responde con patrimonio personal presente/futuro ilimitado. Procesando datos biomédicos salud $\rightarrow$ fuga datos RGPD = sanciones hasta 20 M€ $\rightarrow$ embargo inmediato bienes particulares socios.
- **Imposibilidad inversión formal:** Business Angel no puede tomar participaciones en persona física; exige sociedad mercantil con participaciones delimitadas + pacto socios.

**2. Elección: Sociedad Responsabilidad Limitada (S.L.):**
- **Blindaje patrimonial:** Responsabilidad fundadores acotada estrictamente a aportación capital.
- **Constitución ágil 1 € (Ley Crea y Crece):** Elimina barrera 3.000 € mínimos; constituible con 1 € dotando reserva legal 20% beneficio hasta capital+reserva=3.000 €.
- **Calificación Empresa Emergente (Ley Startups):** Base tecnológica innovadora $\rightarrow$ certificación ENISA $\rightarrow$ beneficios: stock options exentas IRPF hasta 50.000 €/año para atraer ingeniero sénior sin tensión tesorería inmediata.

**3. Ventajas fiscales comparadas:**
| Escenario | Tributación | Ejemplo beneficio 60.000 €/socio |
|---|---|---|
| **Autónomos (IRPF)** | Progresiva, tipo marginal >40-45% | ~27.000 €/socio a Hacienda (marginal alto) |
| **S.L. Emergente certificada (IS 15%)** | **Tipo hiperreducido 15%** (primer año base + 3 siguientes) | **9.000 €/socio** (maximiza reinversión crecimiento) |

**Recomendación final:** Constituir **S.L. (1 € capital)** vía PAE/CIRCE/DUE antes de contratar/alquilar servidores. Registrar marca OEPM. Incluir en estatutos/Pacto Socios: cesión derechos explotación software fundadores a favor SL, vesting 4 años (cliff 12m), drag-along/tag-along, good/bad leaver. Solicitar certificación ENISA Empresa Emergente tras constitución para acceder IS 15% y stock options ventajosas.

---

## Caso 13. TAM/SAM/SOM: FisioReserva

**Origen.** caso de clase

**Enunciado:** FisioReserva, app de reservas para clínicas de fisioterapia.
- UE: 140.000 clínicas de fisioterapia (TAM).
- España+Portugal: 32.000 clínicas (SAM).
- Equipo prevé captar 5% del mercado accesible año 1.
- Costes fijos anuales: 80.000 € (servidores base, oficinas, licencias).
- Coste variable/clínica·año: 240 € (soporte técnico, almacenamiento, recordatorios).
- Margen beneficio objetivo: 40% sobre precio venta final.
1. Volumen clientes SOM y precio venta anual/clínica ($P$).
2. Facturación total esperada año 1.
3. Punto muerto nº clínicas y margen seguridad.

### Resolución

**1. SOM y Precio:**
- $\text{SOM} = 32.000 \times 5\% = \mathbf{1.600 \text{ clínicas clientes}}$
- Margen sobre precio $m_v = 0,40$ $\rightarrow$ $P = \frac{CV_u}{1 - m_v} = \frac{240}{1 - 0,40} = \frac{240}{0,60} = \mathbf{400 \text{ €/año por clínica}}$

**2. Facturación total proyectada:**
- $\text{Ventas} = 1.600 \times 400 = \mathbf{640.000 \text{ €/año}}$

**3. Punto muerto y margen seguridad:**
- $Q^* = \frac{80.000}{400 - 240} = \frac{80.000}{160} = \mathbf{500 \text{ clínicas}}$
- $V^* = 500 \times 400 = \mathbf{200.000 \text{ €}}$
- $MS = \frac{1.600 - 500}{1.600} \times 100 = \mathbf{68,75\%}$

**Conclusión:** Modelo con viabilidad comercial amplia; las ventas pueden caer 68,75% antes de entrar en pérdidas contables.

---

## Caso 14. Balance y resultados: CaféOrigen

**Origen.** caso de examen de otros cursos

**Enunciado:** CaféOrigen, tienda online de café de especialidad, cierra su primer ejercicio (año 1) con estos datos:
- Inmovilizado intangible (desarrollo web y marca): 45.000 € (amortización 5 años = 9.000 €/año).
- Inmovilizado material (tostadora y equipos): 24.000 € (amortización 6 años = 4.000 €/año).
- Existencias (café verde y tostado): 30.000 €.
- Deudores clientes (cafeterías con cobro a 30-60 días): 40.000 €.
- Tesorería banco: 33.000 €.
- Capital social: 3.000 €.
- Reservas: 0.
- Acreedores proveedores (café, packaging, envío): 25.000 €.
- Deudas SS y Hacienda (IVA, IRPF): 20.000 €.
- Préstamo ENISA (largo plazo): 50.000 €.
- Préstamo ENISA (corto plazo, cuota año): 10.000 €.
- Facturación neta (devengada): 850.000 €.
- Costes variables (café, packaging, envío, comisiones): 510.000 €.
- Gastos personal (sueldos + SS empresa): 180.000 €.
- Otros gastos fijos (alquiler, marketing, gestoría): 84.000 €.
- Amortizaciones: 13.000 €.
- Intereses préstamo ENISA: 3.000 €.
- IS tipo 15% (empresa emergente).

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
| Gastos personal (sueldos + SS empresa) | -180.000 |
| Otros gastos fijos (alquiler, marketing, gestoría) | -84.000 |
| **EBITDA** | **76.000** |
| Amortizaciones (9.000 + 4.000) | -13.000 |
| **EBIT / BAII** | **63.000** |
| Gastos financieros (intereses ENISA) | -3.000 |
| **EBT / BAI (Base imponible)** | **60.000** |
| Impuesto Sociedades (15%) | -9.000 |
| **RESULTADO NETO EJERCICIO** | **51.000** |

*Nota: cuadrado con Patrimonio Neto del Balance (Resultado ejercicio 51.000 €).

---

## Caso 15. Viabilidades: PetCare

**Origen.** caso de examen de otros cursos, libro 90_casos_examen.md

**Enunciado:** Primer borrador PetCare: marketplace de cuidadores de mascotas (paseadores, cuidadores a domicilio, guarderías). Suscripción dueño 9,99 €/mes (acceso ilimitado a red), captación solo anuncios pagados redes sociales (CAC = 50 €), soporte telefónico 24/7 personalizado para dueños, desarrollo algoritmo de matching con IA predictiva de compatibilidad mascota-cuidador antes de lanzar. Identificar mediante Círculo Virtuoso y 4 Viabilidades los 3 fallos estructurales y formular corrección estratégica.

### Diagnóstico y Solución

| Fallo | Viabilidad/Círculo roto | Corrección estratégica |
|---|---|---|
| **1. Economía unitaria rota + Círculo Virtuoso roto (Comercial/Económica)** | Margen neto ~7 €/mes (tras comisión pasarela 3% + coste transacción). CAC 50 € = 7+ meses empatar **sin contar** soporte 24/7 ni desarrollo IA. Cada cliente nuevo destruye caja $\rightarrow$ espiral viciosa. | - Sustituir soporte telefónico 24/7 por **autoservicio + chat asíncrono SLA 12h + guías PDF**.<br>- Incorporar **canal B2B2C**: convenios clínicas veterinarias y peluquerías caninas agrupan decenas dueños $\rightarrow$ CAC $\approx$ 18 € + plan anual anticipado 89 €/año **adelanta caja**. |
| **2. Desalineación Técnica + Lean Startup (Técnica)** | Construir matching IA predictiva antes de lanzar = 10 meses quema caja **sin aprendizaje validado** (sobreingeniería prematura). | - **MVP:** formulario manual + hoja cálculo compartida + WhatsApp Business para coordinar 30 primeros servicios.<br>- Medir **retención día 30** y **NPS** con 50 dueños reales.<br>- Automatizar matching **solo** sobre patrones que demuestren uso recurrente. |
| **3. Comprador ≠ Usuario (Comercial/Propuesta Valor)** | Vender "tranquilidad para tu mascota" al animal olvida que **quien paga y decide es el dueño** preocupado por seguridad, llaves de casa y fiabilidad. | - Reposicionar **Mensaje de Valor**: "Cuidador verificado con seguro RC, fotos en tiempo real y protocolo emergencias 24/7".<br>- Panel dueño: checklist seguridad pre-servicio + informe post-servicio 1 página + alerta automática si cuidador no llega. |

**Verificación post-corrección (4 Viabilidades):**
- $\checkmark$ **Comercial:** Dolor real (dueños necesitan confianza y flexibilidad) + canal B2B2C validado pilotos con 5 clínicas.
- $\checkmark$ **Técnica:** MVP 3-4 semanas (no 10 meses) + arquitectura serverless pago por uso.
- $\checkmark$ **Económica:** plan clínica 89 €/año $\rightarrow$ margen bruto 67,64 €/año (76%) $\rightarrow$ margen bruto del primer año/CAC = 3,76 con CAC 18 €. No hay datos de retención para calcular LTV/CAC.
- $\checkmark$ **Financiera:** Pago anual anticipado 89 € $\rightarrow$ caja día 1 $\rightarrow$ financia desarrollo incremental + comunidad cuidadores.

---

## Apéndice: Formulario maestro examen (consulta rápida)

| Concepto | Fórmula | Umbral/Regla |
|---|---|---|
| **CAC** | $\frac{\text{Mkt+Ventas}}{\text{Nuevos clientes pago}}$ | Recuperar con margen bruto $\le$ 12 meses |
| **LTV** | $\frac{\text{ARPA} \times \text{Margen Bruto\%}}{\text{Churn mensual}}$ | LTV/CAC $\ge$ 3 (escalables) |
| **Punto muerto (uds.)** | $Q^* = \frac{CF}{p - CV_u}$ | Unidades sin IVA para B=0 |
| **Punto muerto (€)** | $V^* = \frac{CF}{1 - CV_u/p}$ | Facturación equilibrio |
| **Make vs. Buy** | $Q_{\text{indif}} = \frac{CF_{\text{nuevo}}}{P_{\text{ext}} - CV_u}$ | Si $Q < Q_{\text{indif}}$ $\rightarrow$ subcontratar |
| **Coste Laboral (2026)** | $\text{Bruto} \times (1 + 0,3065 + t_{\text{AT/EP}})$ | 23,60% CC + 5,50% Desemp. + 0,20% FOGASA + 0,60% FP + **0,75% MEI** + AT/EP |
| **Neto Trabajador (2026)** | $\text{Bruto} \times (1 - 0,0650 - t_{\text{IRPF}})$ | 4,70% CC + 1,55% Desemp. + 0,10% FP + **0,15% MEI** + IRPF |
| **Dilución ronda** | $\%_{\text{inv}} = \frac{I}{V_{\text{pre}} + I}$ | Socio previo $\times$ $(1 - \%_{\text{inv}})$ |
| **VAN** | $-A + \sum \frac{Q_t}{(1+k)^t}$ | Viable si VAN > 0 y TIR > k |
| **TAM/SAM/SOM** | $N_{\text{global}} \times \text{Gasto} \to N_{\text{accesible}} \times \text{Gasto} \to \text{SAM} \times \text{Cuota}$ | Proyectar **siempre desde SOM bottom-up** |
| **Devengo vs Caja** | PyG: devengados / Tesorería: cobros/pagos líquidos mes exacto | Beneficio ≠ liquidez; "morir de éxito" = desfase PMC > PMP |
| **Runway** | $\frac{\text{Saldo banco}}{\text{Net Burn Rate mensual}}$ | Meses de vida restantes |

---

## Glosario claves examen (autores/modelos)

- **Canvas 9 bloques (Osterwalder & Pigneur, 2010):** hemisferio der. (valor/mercado) vs. izq. (eficiencia/operativa).
- **Círculo Virtuoso (UGR):** propuesta$\rightarrow$clientes$\rightarrow$flujos$\rightarrow$recursos$\rightarrow$propuesta (refuerzo mutuo).
- **4 Viabilidades (UGR):** Comercial (vender), Técnica (hacer), Económica (beneficio: devengo), Financiera (atender pagos: caja).
- **Destrucción Creativa (Schumpeter, 1934):** romper equilibrio con innovaciones radicales.
- **Alerta Emprendedora (Kirzner, 1973):** arbitraje ineficiencias información.
- **Locus Control Interno (Rotter, 1966):** éxito depende decisiones/esfuerzo propios.
- **7 Fuentes Drucker (1985):** inesperado, incongruencia, necesidad proceso, cambios sector, demográficos, percepción, nuevo conocimiento.
- **Lean Startup / BML (Ries, 2011):** aprendizaje validado > funcionalidades; MVP = máximo aprendizaje/mínimo esfuerzo.
- **Abismo Moore (1991):** visionarios $\rightarrow$ pragmáticos (bolera: 1 nicho + producto completo).
- **Disrupción Christensen (1997):** gama baja o nuevo mercado, no atacar líder en su producto rentable.
- **Océano Azul / ERIC (Kim & Mauborgne, 2005):** eliminar, reducir, incrementar, crear $\rightarrow$ innovación en valor.
- **Monopolio creativo / $0\rightarrow 1$ (Thiel, 2014):** tecnología 10x, efectos red, economías escala, marca.
- **Ley Crea y Crece (18/2022):** SL 1€ + reserva 20% hasta 3.000€.
- **Ley Startups (28/2022):** ENISA $\rightarrow$ IS 15% (4 años), stock options 50k€/año exentas IRPF.
- **ENISA:** préstamos participativos sin avales, tipo fijo + variable rentabilidad.
- **Weill & Vitale (2001):** 8 modelos electrónicos atómicos para arquitectura TI.