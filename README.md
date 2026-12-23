# Portal Web — Unidad Educativa Privada Urubó y Centro de Apoyo Escolar

Sitio web institucional responsive (4 páginas) para la **Unidad Educativa Privada Urubó** y su **Programa de Apoyo Escolar** en Zona Pampa de la Isla, Santa Cruz de la Sierra, Bolivia (Proyecto Socioformativo · Diseño Web I — SIS-0140).

## Estructura del proyecto

- `index.html`, `nosotros.html`, `servicios.html`, `contacto.html`: páginas principales del portal.
- `src/css/input.css`: fuente de estilos Tailwind CSS v4 y reglas personalizadas.
- `assets/css/styles.css`: CSS compilado y minificado por Tailwind CLI (**generado automáticamente**, no editar a mano).
- `assets/js/script.js`: interactividad (modo claro/oscuro, menú móvil, Swiper, galería filtrable, modales y formularios).
- `assets/js/supabase-config.js`: configuración pública de Supabase.
- `supabase/schema.sql`: definición de la tabla `public.consultas` y políticas RLS en PostgreSQL.
- `vercel.json`: configuración de compilación y despliegue en Vercel.

## Desarrollo local y compilación de estilos

Requiere Node.js 18+ y npm.

```bash
# 1. Instalar dependencias (Tailwind CSS v4 CLI)
npm ci

# 2. Modo desarrollo (recompila assets/css/styles.css al guardar)
npm run dev

# 3. Compilación de producción minificada
npm run build
```

> **Importante:** Nunca edites `assets/css/styles.css` manualmente ni ejecutes *buscar y reemplazar* global sobre ese archivo. Haz los cambios en los `.html` o en `src/css/input.css` y ejecuta `npm run build` para regenerarlo de forma limpia.

## Base de datos (Supabase)

1. Ejecuta `supabase/schema.sql` en el **SQL Editor** de tu proyecto Supabase.
2. Verifica `url`, `anonKey` (publishable/anon key pública) y `table` en `assets/js/supabase-config.js`.
3. Si Supabase no está configurado o no responde, las consultas se guardan automáticamente en el respaldo local (`localStorage`) y mantienen el envío por WhatsApp / correo.

## Flujo de trabajo en Git (equipo)

1. Actualiza tu copia de `master` antes de comenzar:
   ```bash
   git checkout master
   git pull origin master
   ```
2. Crea una rama descriptiva para tu tarea (`feature/...` o `fix/...`):
   ```bash
   git checkout -b feature/mi-cambio
   ```
3. Si modificas clases Tailwind o `src/css/input.css`, ejecuta `npm run build` antes de hacer commit.
4. Sube tu rama y abre un **Pull Request** hacia `master` (evita commits directos en `master`).
5. **Recomendación para administradores:** habilitar *Branch Protection Rules* sobre `master` en GitHub (requerir Pull Request antes de mergear) y eliminar ramas antiguas ya integradas cuando el equipo lo considere oportuno.
