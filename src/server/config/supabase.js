// src/config/supabase.js
import { createClient } from '@supabase/supabase-js';

// ✅ Leer desde variables de entorno
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Verificar que las variables existan
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error('Falta configurar VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY en .env.local');
}

// Crear cliente de Supabase
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Funciones helper para manejo de errores
export const handleSupabaseError = (error) => {
  console.error('Supabase Error:', error);
  return {
    success: false,
    error: error.message || 'Error al conectar con la base de datos'
  };
};

export default supabase;