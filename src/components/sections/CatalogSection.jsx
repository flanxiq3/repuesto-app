import React, { useState, useEffect } from 'react';
import { Search, Filter, ChevronDown, X } from 'lucide-react';
import ProductCard from '../ui/ProductCard';

export default function CatalogSection({
  darkMode,
  searchTerm,
  setSearchTerm,
  selectedCategory, // ✅ NUEVO: recibir categoría desde App
  setSelectedCategory, // ✅ NUEVO: poder cambiar categoría
  filteredProducts,
  openProductModal,
  addToCart
}) {
  const [selectedBrand, setSelectedBrand] = useState('');
  const [localCategory, setLocalCategory] = useState(''); // Categoría local del dropdown
  const [showFilters, setShowFilters] = useState(false);

  // ✅ NUEVO: Sincronizar categoría externa con local
  useEffect(() => {
    if (selectedCategory) {
      setLocalCategory(selectedCategory);
    }
  }, [selectedCategory]);

  const styles = darkMode ? {
    bg: '#121212',
    cardBg: '#1e1e1e',
    textColor: '#ffffff',
    borderColor: '#333333',
    accentColor: '#ff8200',
    hoverBg: '#2d2d2d',
    navBg: '#dc2626'
  } : {
    bg: '#f9f9f9',
    cardBg: '#ffffff',
    textColor: '#333333',
    borderColor: '#e5e5e5',
    accentColor: '#dc2626',
    hoverBg: '#f7f7f7',
    navBg: '#dc2626'
  };

  // Marcas únicas de los productos
  const brands = ['Todas', 'Hyundai', 'Geely', 'Toyota', 'Nissan', 'Chevrolet', 'Kia'];
  
  // Categorías con "Kits de Repuestos" incluido
  const categories = [
    'Todas', 
    'Filtros', 
    'Embrague', 
    'Motor', 
    'Frenos', 
    'Suspensión', 
    'Refrigeración', 
    'Encendido',
    'Kits de Repuestos',
    'Kits embrague',
    'Kits frenos',
    'Kits amortiguadores',
    'Kits aceite Hyundai',
    'Kits aceite Geely'
  ];

  // Función mejorada para verificar si un producto pertenece a una categoría
  const productMatchesCategory = (product, category) => {
    if (!category || category === 'Todas') return true;
    
    const productCategory = (product.category || '').toLowerCase().trim();
    const filterCategory = category.toLowerCase().trim();
    
    // Si es "Kits de Repuestos", mostrar todos los productos que empiecen con "kits"
    if (filterCategory === 'kits de repuestos') {
      return productCategory.startsWith('kits');
    }
    
    // Para las subcategorías de kits (desde la navegación principal)
    if (filterCategory.startsWith('kits ')) {
      return productCategory === filterCategory;
    }
    
    // Para otras categorías, verificar si el producto contiene la categoría
    return productCategory.includes(filterCategory) || productCategory === filterCategory;
  };

  // Filtrado adicional por marca y categoría local del dropdown
  const finalFilteredProducts = filteredProducts.filter(product => {
    const matchesBrand = !selectedBrand || selectedBrand === 'Todas' || product.brand === selectedBrand;
    const matchesCategory = productMatchesCategory(product, localCategory);
    return matchesBrand && matchesCategory;
  });

  // ✅ NUEVO: Handler para cambio de categoría en dropdown
  const handleCategoryChange = (category) => {
    setLocalCategory(category);
    if (setSelectedCategory) {
      setSelectedCategory(category);
    }
  };

  return (
    <div style={{ background: styles.bg, minHeight: '80vh' }} id="catalog-search">
      {/* Barra de búsqueda y filtros - Estilo navbar */}
      <div style={{ 
        background: styles.navBg,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: '70px',
        zIndex: 90,
        borderBottom: `3px solid ${darkMode ? '#ff8200' : '#b91c1c'}`
      }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto', 
          padding: '15px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          flexWrap: 'wrap'
        }}>
          {/* Búsqueda */}
          <div style={{ flex: 1, minWidth: '280px', position: 'relative' }}>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar repuestos... Ej: Filtro de aceite"
              style={{
                width: '100%',
                padding: '12px 45px 12px 45px',
                border: 'none',
                borderRadius: '25px',
                fontSize: '15px',
                background: 'white',
                color: '#333',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                transition: 'all 0.3s',
                fontWeight: '500'
              }}
              onFocus={(e) => {
                e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.25)';
                e.target.style.transform = 'translateY(-1px)';
              }}
              onBlur={(e) => {
                e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)';
                e.target.style.transform = 'translateY(0)';
              }}
            />
            <Search 
              size={20} 
              style={{ 
                position: 'absolute', 
                left: '15px', 
                top: '50%', 
                transform: 'translateY(-50%)',
                color: '#dc2626',
                pointerEvents: 'none'
              }} 
            />
            {searchTerm && (
              <X 
                size={20} 
                style={{ 
                  position: 'absolute', 
                  right: '15px', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: '#999',
                  cursor: 'pointer'
                }}
                onClick={() => setSearchTerm('')}
              />
            )}
          </div>

          {/* Botón Filtros */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowFilters(!showFilters)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 25px',
                background: 'white',
                color: styles.navBg,
                border: 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: '700',
                fontSize: '15px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                transition: 'all 0.3s',
                whiteSpace: 'nowrap'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.25)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)';
              }}
            >
              <Filter size={18} />
              <span>Filtros</span>
              <ChevronDown size={16} style={{ 
                transition: 'transform 0.3s',
                transform: showFilters ? 'rotate(180deg)' : 'rotate(0deg)'
              }} />
              {(selectedBrand && selectedBrand !== 'Todas') || (localCategory && localCategory !== 'Todas') ? (
                <span style={{
                  background: styles.navBg,
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  marginLeft: '-5px'
                }}>
                  {((selectedBrand && selectedBrand !== 'Todas') ? 1 : 0) + 
                   ((localCategory && localCategory !== 'Todas') ? 1 : 0)}
                </span>
              ) : null}
            </button>

            {/* Dropdown de filtros */}
            {showFilters && (
              <div style={{
                position: 'absolute',
                top: '110%',
                right: 0,
                background: 'white',
                borderRadius: '12px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
                padding: '20px',
                minWidth: '320px',
                zIndex: 100,
                border: '2px solid #e5e5e5'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <h3 style={{ fontSize: '16px', color: '#333', fontWeight: '700', margin: 0 }}>
                    Filtrar por
                  </h3>
                  <X 
                    size={20} 
                    style={{ cursor: 'pointer', color: '#999' }}
                    onClick={() => setShowFilters(false)}
                  />
                </div>

                {/* Marcas */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ fontSize: '14px', fontWeight: '600', color: '#666', display: 'block', marginBottom: '8px' }}>
                    Marca
                  </label>
                  <select
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '2px solid #e5e5e5',
                      borderRadius: '8px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      background: 'white',
                      color: '#333',
                      fontWeight: '500'
                    }}
                  >
                    {brands.map(brand => (
                      <option key={brand} value={brand}>{brand}</option>
                    ))}
                  </select>
                </div>

                {/* Categorías */}
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ fontSize: '14px', fontWeight: '600', color: '#666', display: 'block', marginBottom: '8px' }}>
                    Categoría
                  </label>
                  <select
                    value={localCategory}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '2px solid #e5e5e5',
                      borderRadius: '8px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      background: 'white',
                      color: '#333',
                      fontWeight: '500'
                    }}
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Limpiar filtros */}
                {((selectedBrand && selectedBrand !== 'Todas') || (localCategory && localCategory !== 'Todas')) && (
                  <button
                    onClick={() => {
                      setSelectedBrand('');
                      handleCategoryChange('');
                    }}
                    style={{
                      width: '100%',
                      padding: '10px',
                      background: 'transparent',
                      border: '2px solid #dc2626',
                      borderRadius: '8px',
                      color: '#dc2626',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontSize: '14px',
                      transition: 'all 0.3s'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.background = '#dc2626';
                      e.target.style.color = 'white';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = 'transparent';
                      e.target.style.color = '#dc2626';
                    }}
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Contador de resultados */}
          <div style={{ 
            color: 'white', 
            fontSize: '14px', 
            fontWeight: '600',
            padding: '8px 16px',
            background: 'rgba(255,255,255,0.15)',
            borderRadius: '20px',
            whiteSpace: 'nowrap'
          }}>
            {finalFilteredProducts.length} productos
          </div>
        </div>
      </div>

      {/* Productos */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 20px' }}>
        {finalFilteredProducts.length > 0 ? (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
            gap: '25px' 
          }}>
            {finalFilteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                darkMode={darkMode}
                openProductModal={openProductModal}
                addToCart={addToCart}
              />
            ))}
          </div>
        ) : (
          <div style={{ 
            textAlign: 'center', 
            padding: '80px 20px',
            background: styles.cardBg,
            borderRadius: '16px',
            border: `1px solid ${styles.borderColor}`,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <Filter size={48} style={{ color: styles.textColor, opacity: 0.3, marginBottom: '20px' }} />
            <h3 style={{ fontSize: '22px', color: styles.textColor, marginBottom: '10px' }}>
              No se encontraron productos
            </h3>
            <p style={{ fontSize: '16px', color: styles.textColor, opacity: 0.7 }}>
              Intenta ajustar los filtros o busca otro término
            </p>
          </div>
        )}
      </div>

      {/* CSS Responsive */}
      <style>{`
        @media (max-width: 768px) {
          #catalog-search > div > div {
            flex-direction: column !important;
            align-items: stretch !important;
          }
          #catalog-search > div > div > div:first-child {
            min-width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
}