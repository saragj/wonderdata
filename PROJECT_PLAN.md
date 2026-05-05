# Wonderdata — Plan Maestro: Newsletter de Viajeros Tech-First

## 1. Visión y Posicionamiento

**Nombre:** Wonderdata

**Propuesta de valor única:**

> "La única newsletter de viajes en español que toma decisiones basadas en datos reales, no en opiniones. Cada semana: cuándo volar, dónde ir y cuánto gastar, respaldado por análisis propio y contenido visual exclusivo con dron."

**Audiencia objetivo:** Trabajadores españoles/latinoamericanos de 28-42 años, ingresos medios-altos, que viajan 3-6 veces al año y quieren maximizar cada viaje sin dedicarle horas de investigación.

**Diferenciadores no replicables:**

- Datos propios procesados (no refritos de blogs)
- Fotografía y vídeo de dron propio (activo visual exclusivo)
- Tono técnico-analítico en un nicho dominado por contenido aspiracional vacío

---

## 2. Fases del Proyecto

### Fase 0 — Validación `Mes 1-2` | ~40h total

**Objetivo:** Confirmar que hay demanda antes de invertir tiempo en producción.

**Acciones:**

- ✅ Landing page creada (este repositorio)
- Landing page de lista de espera con formulario Beehiiv
- Publicar 5 posts de prueba en LinkedIn e Instagram
- Meta de validación: **300 emails antes de lanzar el primer número**

### Fase 1 — MVP `Mes 3-6` | ~6h/semana

**Objetivo:** Publicar con consistencia, llegar a 1.500 suscriptores, establecer estructura de producción.

**Estructura semanal de la newsletter (plantilla fija):**

```
📊 DATO DE LA SEMANA
   Insight basado en datos: precio, temporada, ruta

✈️  DESTINO INFRAVALORADO
   Un destino con datos reales de coste vs experiencia

🗺️  RUTA OPTIMIZADA
   Itinerario concreto con precios reales actuales

📸  VISUAL DE LA SEMANA
   Foto o clip de dron propio

🔗  RECURSOS RÁPIDOS
   3-5 links útiles curados
```

**Pipeline de datos:**

- Skyscanner Affiliate API — histórico de precios por ruta
- Google Flights Explore — mapa de precios por fecha
- Kayak Explore — destinos más baratos desde una ciudad
- Aviasales API — alternativa con datos de mercado europeo
- Script propio en Python simple para recopilar y comparar

### Fase 2 — Crecimiento `Mes 6-15` | ~8h/semana

**Objetivo:** Escalar a 8.000-10.000 suscriptores, activar primeros ingresos reales.

**Canales de crecimiento:**

1. SEO con artículos de datos largos
2. Referral program nativo de Beehiiv
3. Colaboraciones cruzadas con otras newsletters
4. Reels de dron en Instagram/TikTok
5. YouTube (secundario)

**Comunidad (mes 9+):**

- Discord gratuito para suscriptores activos
- Canal #alertas-vuelos donde la comunidad comparte deals

### Fase 3 — Monetización Plena `Mes 12+` | ongoing

---

## 3. Stack Tecnológico

| Capa          | Herramienta                     | Coste mensual         |
| ------------- | ------------------------------- | --------------------- |
| Newsletter    | Beehiiv                         | 0€ → 42€ (>2.5k subs) |
| Web/Blog      | Astro + Cloudflare Pages        | 0€                    |
| Dominio       | Namecheap                       | ~10€/año              |
| Analytics web | Plausible                       | 9€                    |
| Comunidad     | Discord                         | 0€                    |
| Datos vuelos  | Skyscanner API + scripts Python | 0€                    |
| Edición foto  | Lightroom                       | 12€                   |
| Edición vídeo | DaVinci Resolve                 | 0€                    |

---

## 4. Monetización en Profundidad

### Canal 1 — Sponsorización

**Estructura de slots por envío:**

- **Header Sponsor** — precio base × 1.5
- **Mención Nativa** — precio base × 1.0 (integrada en contenido)
- **Classified Footer** — precio base × 0.4

**Tarifas por tamaño de lista:**

| Suscriptores | Header | Nativa | Footer |
| ------------ | ------ | ------ | ------ |
| 1.000        | 50€    | 35€    | 20€    |
| 2.000        | 100€   | 70€    | 35€    |
| 5.000        | 250€   | 170€   | 70€    |
| 10.000       | 550€   | 370€   | 140€   |
| 20.000       | 1.100€ | 750€   | 280€   |

**Sponsors target:**

- Tier A: Revolut, Wise, IATI, Heymondo, Booking, Away
- Tier B: Hopper, Skyscanner, TripIt, Hoteles boutique
- Tier C: Apps de idiomas, VPNs, Gadgets de viaje

### Canal 2 — Suscripción Premium

**Estructura freemium:**

- **Gratis:** Newsletter semanal, dato de la semana, destino infravalorado
- **Premium (7€/mes):** Archivo completo, Discord privado, alertas personalizadas, análisis mensuales

### Canal 3 — Afiliación

Programas activos desde el primer número:

- Booking Affiliate: 25-40% comisión
- GetYourGuide: 8% por actividad
- Wise Referral: hasta 50€ por cliente
- NordVPN: 40-100% primera suscripción

### Canal 4 — Cursos

**Curso principal (mes 15-18):**

> "Viaja el doble con el mismo presupuesto"

Precio: 97-147€
Lanzamiento: 2 veces al año
Producción: ~30-40h de contenido

### Canal 5 — Servicios

- Planificación personalizada: 150-300€ por itinerario
- Consultoría para marcas: 500-1.500€/proyecto

---

## 5. Proyección Financiera

|            | Mes 6    | Mes 12     | Mes 18      | Mes 24      |
| ---------- | -------- | ---------- | ----------- | ----------- |
| Sponsors   | 300€     | 1.600€     | 4.800€      | 9.000€      |
| Premium    | 0€       | 630€       | 2.450€      | 6.300€      |
| Afiliación | 100€     | 500€       | 900€        | 1.800€      |
| Cursos     | 0€       | 0€         | 6.000€\*    | 14.000€\*   |
| Servicios  | 0€       | 300€       | 800€        | 1.500€      |
| **TOTAL**  | **400€** | **3.030€** | **14.950€** | **32.600€** |

\*meses con lanzamiento de curso

**Ingresos recurrentes mensuales (sin cursos):**

- Mes 6: 400€/mes
- Mes 12: 3.030€/mes
- Mes 18: 8.950€/mes
- Mes 24: 18.600€/mes

**Breakeven:** Mes 8-9

---

## 6. Gestión del Tiempo

**Distribución semanal (estado estable, mes 6+):**

| Actividad            | Horas         |
| -------------------- | ------------- |
| Producción editorial | 3h            |
| Datos y análisis     | 1h            |
| Contenido visual     | 1h            |
| Distribución (RRSS)  | 1h            |
| Comunidad/admin      | 1h            |
| **Total**            | **7h/semana** |

---

## 7. Hitos Clave

```
Mes 1-2:   Landing + lista de espera. Meta: 300 emails
Mes 3:     Primer número enviado a lista de espera
Mes 4:     Media Kit listo. Primer sponsor gratuito de prueba
Mes 6:     1.500 suscriptores. Primer ingreso real (50-100€)
Mes 8:     Breakeven costes. Página /patrocina activa
Mes 9:     Lanzar Discord privado para activos
Mes 10:    Activar tier premium (7€/mes)
Mes 12:    3.000+ subs. 3.000€/mes recurrentes
Mes 15:    Producir curso. 7.000 subs
Mes 16:    Primer lanzamiento de curso
Mes 18:    Evaluar si justifica dedicación full-time
Mes 24:    15.000+ subs. Objetivo >15.000€/mes
```

---

## 8. Riesgos y Mitigaciones

| Riesgo                                 | Mitigación                                                        |
| -------------------------------------- | ----------------------------------------------------------------- |
| Crecimiento lento (<500 subs en mes 6) | Pivotar ángulo, colaboraciones cruzadas, invertir 50€/mes en paid |
| APIs de vuelos cambian/cobran          | Diversificar fuentes, script propio como backup                   |
| Burnout por consistencia               | Batching, números más cortos si hace falta                        |
| Sponsor cancela                        | Tener siempre 2 sponsors en pipeline                              |

---

## 9. Próximos Pasos Inmediatos

1. [x] Landing page creada
2. [ ] Probar localmente: `npm run dev`
3. [ ] Deploy en Vercel
4. [ ] Registrar dominio wonderdata.es
5. [ ] Crear cuenta Beehiiv
6. [ ] Reemplazar formularios placeholder por embed de Beehiiv
7. [ ] Lanzar lista de espera y primeras publicaciones en RRSS
