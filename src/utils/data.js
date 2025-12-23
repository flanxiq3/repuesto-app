// src/utils/data.js

export const slides = [
  { badge: "Nuevos", title: "Filtros Originales", desc: "Protege tu motor" },
  { badge: "Ofertas", title: "Kits Completos", desc: "Ahorra hasta 30%" },
  { badge: "Envío Gratis", title: "Repuestos Certificados", desc: "Garantía total" }
];

export const promoImages = [
  "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1583363411009-cd5a5bcb2924?w=400&h=400&fit=crop"
];

export const experienceBlockImages = [
  { 
    id: 1,
    img: "https://images.unsplash.com/photo-1563720223486-7a66c5d2239a?w=600&h=400&fit=crop",
    title: "Garantía de Calidad",
    content: "Todos nuestros productos cuentan con certificación de calidad y garantía. Trabajamos directamente con los fabricantes más reconocidos del mercado automotriz internacional."
  },
  { 
    id: 2,
    img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&h=400&fit=crop",
    title: "30 Años de Experiencia",
    content: "Desde 1995 brindando los mejores repuestos originales para tu vehículo. Calidad garantizada en cada producto que ofrecemos."
  },
  { 
    id: 3,
    img: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=600&h=400&fit=crop",
    title: "Asesoría Especializada",
    content: "Nuestro equipo de expertos te ayuda a encontrar exactamente el repuesto que necesitas para tu vehículo."
  }
];

export const repuestos = {
  "Filtros": ["Filtro de Aceite", "Filtro de Aire", "Filtro de Combustible", "Filtro AA", "Filtro Gasolina"],
  "Embrague": ["Disco", "Plato", "Collarín", "Cable", "Bomba", "Reten Palier"],
  "Motor": ["Reten Motor", "Templador", "Tapa Aceite", "Cigüeñal", "Válvulas", "Inyectores"],
  "Suspensión": ["Amortiguadores", "Trapecios", "Terminal"],
  "Frenos": ["Pastillas", "Zapatas", "Disco", "Bombínes", "Switch"],
  "Refrigeración": ["Faja Bomba", "Termostato", "Tapa Radiador", "Radiador", "Base", "Sensor"],
  "Encendido": ["Bobina", "Bujías"]
};

export const products = [
  { 
    id: 1, 
    name: "Filtro de Aceite Accent (2014-2022) | Verna (2020) | i20 (2017)", 
    price: 23.55, 
    old: 34.75, 
    img: "/productos/2630002503_filtro-aceite_kia-hyundai.png",
    discount: "15%", 
    category: "Filtro de Aceite", 
    brand: "Hyundai", 
    model: "Accent / Verna / i20",
    sku: "2630002503",
    description: "Filtro de aceite original OEM Hyundai para Accent (2014-2022), Verna (2020) e i20 (2017). Garantiza la mejor protección y durabilidad para tu motor.",
    features: [
      "Original OEM Hyundai",
      "Compatible con múltiples modelos",
      "Alta capacidad de filtración",
      "Durabilidad comprobada",
      "Fácil instalación"
    ]
  },
  { 
    id: 2, 
    name: "Filtro de Aceite Tucson (2016-2021)", 
    price: 17.37, 
    old: 30.89, 
    img: "/productos/2630035505_filtro_aceite_hyundai-kia-h-mobis.png",
    discount: "15%", 
    category: "Filtro de Aceite", 
    brand: "Hyundai", 
    model: "Tucson",
    sku: "2630035505",
    description: "Filtro de aceite H-Mobis original para Hyundai Tucson 2016-2021. Compatible con Hyundai y Kia.",
    features: [
      "Original H-Mobis",
      "Alta eficiencia de filtración",
      "Materiales de calidad premium",
      "Compatibilidad garantizada",
      "Instalación sencilla"
    ]
  },
  { 
    id: 3, 
    name: "Kit de Embrague Hyundai Accent Blue 2014 / Kia Rio", 
    price: 189.99, 
    old: 245.50, 
    img: "/productos/kit-embrague-hyundai-accent-blue-2014-kia-rio-motor.jpg",
    discount: "23%", 
    category: "Embrague", 
    brand: "Hyundai / Kia", 
    model: "Accent Blue / Rio",
    sku: "KIT-EMBRAGUE-ACCENT",
    description: "Kit completo de embrague para Hyundai Accent Blue 2014 y Kia Rio. Incluye todos los componentes necesarios para el cambio completo.",
    features: [
      "Kit completo (disco + plato + collarín)",
      "Compatibilidad exacta",
      "Materiales de alta resistencia",
      "Durabilidad garantizada",
      "Incluye todos los componentes"
    ]
  },
  { 
    id: 4, 
    name: "Kit de Embrague Hyundai Tucson / Kia Sportage", 
    price: 219.99, 
    old: 285.75, 
    img: "/productos/KIT-EMBRAGUE-HYUNDAI-TUCSON-KIA.png",
    discount: "23%", 
    category: "Embrague", 
    brand: "Hyundai / Kia", 
    model: "Tucson / Sportage",
    sku: "KIT-EMBRAGUE-TUCSON",
    description: "Kit de embrague completo para Hyundai Tucson y Kia Sportage. Incluye todos los elementos necesarios para una instalación profesional.",
    features: [
      "Kit completo OEM equivalente",
      "Alta capacidad de torque",
      "Materiales premium",
      "Compatibilidad verificada",
      "Larga vida útil"
    ]
  },
  { 
    id: 5, 
    name: "Filtro de Aire Hyundai Creta 2017-2022", 
    price: 18.95, 
    old: 27.80, 
    img: "/productos/28113-2W000_filtro-aire_creta.jpg",
    discount: "32%", 
    category: "Filtro de Aire", 
    brand: "Hyundai", 
    model: "Creta",
    sku: "28113-2W000",
    description: "Filtro de aire original Hyundai para Creta 2017-2022. Mejora el rendimiento del motor y la eficiencia del combustible.",
    features: [
      "Original Hyundai",
      "Alta capacidad de flujo de aire",
      "Filtración eficiente de partículas",
      "Fácil de reemplazar",
      "Mejora el rendimiento"
    ]
  },
  { 
    id: 6, 
    name: "Filtro de Combustible Geely Coolray 2020-2023", 
    price: 34.99, 
    old: 48.50, 
    img: "/productos/2013021700_filtro-combustible-coolray.jpg",
    discount: "28%", 
    category: "Filtro de Combustible", 
    brand: "Geely", 
    model: "Coolray",
    sku: "2013021700",
    description: "Filtro de combustible original para Geely Coolray 2020-2023. Protege el sistema de inyección de impurezas y contaminantes.",
    features: [
      "Original Geely",
      "Protección del sistema de inyección",
      "Filtración de alta precisión",
      "Resistente a la corrosión",
      "Compatibilidad exacta"
    ]
  }
];