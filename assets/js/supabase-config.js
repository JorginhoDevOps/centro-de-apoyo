/* ==========================================================================
   Configuración de conexión a Supabase (PostgreSQL en la nube)
   Funciona tanto en entorno local (XAMPP / servidor estático) como en Vercel.

   Requisitos:
   1. Ejecutar supabase/schema.sql en el SQL Editor del proyecto Supabase.
   2. Configurar Project URL y publishable/anon key pública (Settings -> API).
   Si url o anonKey quedan vacías, el formulario funciona en modo respaldo local.
   ========================================================================== */
window.URUBO_SUPABASE = {
  url: "https://mxhtbtikbbqdifqktyeb.supabase.co",
  anonKey: "sb_publishable_SWS-s9X8HJzywDkDIiOhyg_WznqNemo",
  table: "consultas"
};
