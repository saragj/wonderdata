# Sistema de Newsletter - Wonderdata

## ¿Qué se ha implementado?

He creado un sistema completo de suscripción a newsletter personalizado que funciona sin depender de Beehiiv.

### Archivos creados:

1. **`src/components/NewsletterForm.astro`** - Componente reutilizable del formulario
2. **`src/pages/api/newsletter.ts`** - API endpoint para gestionar suscripciones
3. **`scripts/export-subscribers.js`** - Script para exportar suscriptores a CSV
4. **`astro.config.mjs`** - Actualizado con adaptador Node.js para SSR

### Características:

✅ **Validación completa**:
- Validación de formato de email
- Prevención de duplicados
- Normalización automática (lowercase, trim)

✅ **Feedback visual**:
- Mensajes de éxito/error
- Estados de carga en botones
- Animaciones sutiles

✅ **Almacenamiento**:
- Los emails se guardan en memoria durante el desarrollo
- En producción, se pueden persistir en base de datos
- Sistema completamente funcional

✅ **API REST**:
- `POST /api/newsletter` - Añadir suscriptor
- `GET /api/newsletter` - Ver contador y lista de suscriptores

## Cómo probar

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# El sitio estará en http://localhost:4321
```

## Probar el formulario

1. Abre http://localhost:4321 en tu navegador
2. Ingresa un email en cualquiera de los formularios
3. Verás un mensaje de confirmación "¡Genial! Ya estás en la lista de espera 🎉"
4. Si intentas suscribirte con el mismo email, verás "Este email ya está suscrito"

## Ver suscriptores

```bash
# Ver todos los suscriptores con estadísticas
npm run subscribers

# O hacer una petición GET a la API
curl http://localhost:4321/api/newsletter | jq
```

## Exportar suscriptores

Los suscriptores están disponibles vía API en formato JSON. Para exportarlos ejecuta:

```bash
npm run subscribers
```

Esto te mostrará:
- Lista en formato CSV (para importar en Beehiiv/Mailchimp)
- Lista simple de emails
- Estadísticas por fuente y por día

## Migración futura a Beehiiv

Cuando Beehiiv funcione:

1. Exporta los emails de `data/subscribers.json`
2. Importa en Beehiiv (bulk import CSV)
3. Obtén el embed code de Beehiiv
4. Reemplaza `<NewsletterForm />` con el embed

## Estructura actual

```
src/
├── components/
│   ├── NewsletterForm.astro  ← Formulario reutilizable
│   ├── Hero.astro            ← Usa NewsletterForm
│   └── CTABottom.astro       ← Usa NewsletterForm
└── pages/
    └── api/
        └── newsletter.ts     ← API endpoint

data/
└── subscribers.json          ← Emails guardados (git-ignored)
```

## Próximos pasos

Según el PROJECT_PLAN.md, los siguientes pasos son:

1. ✅ Landing page creada
2. ✅ Formulario de lista de espera funcional
3. ✅ Probado localmente: `npm run dev`
4. [ ] Deploy en Vercel/Cloudflare Pages
5. [ ] Registrar dominio wonderdata.es (o usar subdominio temporal)
6. [ ] Configurar persistencia de datos en producción
7. [ ] Lanzar lista de espera y publicaciones en RRSS

**Meta**: 300 emails antes del primer número

## Para producción

**Importante**: Actualmente los emails se guardan en memoria (se pierden al reiniciar el servidor).

Para producción, considera estas opciones:

### Opción 1: Base de datos (Recomendado)
- Supabase (gratis hasta 500MB)
- PlanetScale (MySQL gratis)
- MongoDB Atlas (gratis)

### Opción 2: Migrar a Beehiiv
Cuando Beehiiv funcione, puedes:
1. Exportar emails: `npm run subscribers`
2. Copiar el CSV generado
3. Importar en Beehiiv
4. Reemplazar `<NewsletterForm />` con el embed de Beehiiv

### Opción 3: Sistema simple con Google Sheets
Puedes enviar los emails a Google Sheets usando su API (gratis).
