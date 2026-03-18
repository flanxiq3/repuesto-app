// backend/config/supabase.js
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY; // Service key para backend

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Falta configurar SUPABASE_URL o SUPABASE_SERVICE_KEY en .env');
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

module.exports = supabase;