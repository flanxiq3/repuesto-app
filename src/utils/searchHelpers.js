// src/utils/searchHelpers.js

// Función para normalizar texto (eliminar acentos, minúsculas, etc.)
export const normalizeText = (text) => {
  if (!text) return '';
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Elimina acentos
    .replace(/[^a-z0-9\s]/g, "") // Elimina caracteres especiales
    .replace(/\s+/g, ' ') // Normaliza espacios
    .trim();
};

// Diccionario de correcciones comunes
export const correctionDict = {
  'flitro': 'filtro',
  'flitros': 'filtro',
  'fltros': 'filtro',
  'fltro': 'filtro',
  'frenso': 'frenos',
  'frenoz': 'frenos',
  'frenoss': 'frenos',
  'amortiguadore': 'amortiguador',
  'amortiguadores': 'amortiguador',
  'embrague': 'embrague',
  'embragues': 'embrague',
  'embraguee': 'embrague',
  'kits': 'kit',
  'kitss': 'kit',
  'kitts': 'kit',
  'tusson': 'tucson',
  'tuson': 'tucson',
  'accent': 'accent',
  'accentt': 'accent',
  'creta': 'creta',
  'cretas': 'creta',
  'coolray': 'coolray',
  'coolrayy': 'coolray'
};

// Función para corregir términos de búsqueda
export const correctSearchTerm = (term) => {
  const normalized = normalizeText(term);
  const words = normalized.split(' ');
  
  const correctedWords = words.map(word => {
    // Busca correcciones en el diccionario
    for (const [wrong, correct] of Object.entries(correctionDict)) {
      if (word.includes(wrong) || wrong.includes(word)) {
        return correct;
      }
    }
    return word;
  });
  
  return correctedWords.join(' ');
};

// Función para realizar búsqueda
export const performSearch = (products, searchTerm) => {
  if (!searchTerm) return products;
  
  const correctedSearch = correctSearchTerm(searchTerm);
  const normalizedSearch = normalizeText(correctedSearch);
  
  if (!normalizedSearch) return products;
  
  const searchWords = normalizedSearch.split(' ');
  
  return products.filter(product => {
    const normalizedName = normalizeText(product.name);
    const keywords = product.keywords?.map(kw => normalizeText(kw)) || [];
    const normalizedCategory = normalizeText(product.category || '');
    
    return searchWords.every(searchWord => {
      return normalizedName.includes(searchWord) || 
             keywords.some(kw => kw.includes(searchWord)) ||
             normalizedCategory.includes(searchWord);
    });
  });
};