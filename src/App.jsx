// src/App.jsx - Versión corregida con filtro de categoría
import React, { useState, useEffect } from 'react';
import Header from './components/layout/Header/Header';
import Footer from './components/layout/Footer/Footer';
import CartDrawer from './components/layout/CartDrawer';
import MobileMenu from './components/layout/MobileMenu';
import HeroSection from './components/sections/HeroSection';
import ProductsSection from './components/sections/ProductsSection';
import ExperienceSection from './components/sections/ExperienceSection';
import CatalogSection from './components/sections/CatalogSection';
import CTASection from './components/sections/CTASection';
import ProductModal from './components/ui/ProductModal';

// Importar datos y utilidades
import { products, slides, promoImages, experienceBlockImages, repuestos } from './utils/data';
import { performSearch } from './utils/searchHelpers';

export default function RepuestosShop() {
  const [page, setPage] = useState('home');
  const [searchTerm, setSearchTerm] = useState('');
  const [topSearchTerm, setTopSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(''); // ✅ NUEVO
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Funciones básicas
  const addToCart = (product) => {
    setCart([...cart, product]);
    setCartOpen(true);
    if (productModalOpen) {
      setProductModalOpen(false);
    }
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, idx) => idx !== index));
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setProductModalOpen(true);
  };

  const closeProductModal = () => {
    setProductModalOpen(false);
    setSelectedProduct(null);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // ✅ NUEVO: Función para cambiar de página y aplicar categoría
  const navigateToCategory = (category) => {
    setPage('catalog');
    setSelectedCategory(category);
    setSearchTerm(''); // Limpiar búsqueda al navegar por categoría
  };

  // ✅ NUEVO: Limpiar categoría cuando se busca algo
  useEffect(() => {
    if (searchTerm) {
      setSelectedCategory('');
    }
  }, [searchTerm]);

  // Búsquedas
  const filteredTopProducts = performSearch(products, topSearchTerm);
  
  // ✅ MEJORADO: Filtrado que considera tanto búsqueda como categoría
  let filteredProducts = products;
  
  // Primero aplicar búsqueda si existe
  if (searchTerm) {
    filteredProducts = performSearch(filteredProducts, searchTerm);
  }
  
  // Luego aplicar filtro de categoría si existe
  if (selectedCategory && selectedCategory !== 'Todas') {
    filteredProducts = filteredProducts.filter(product => {
      const productCategory = (product.category || '').toLowerCase().trim();
      const filterCategory = selectedCategory.toLowerCase().trim();
      
      // Si es "Kits de Repuestos", mostrar todos los kits
      if (filterCategory === 'kits de repuestos') {
        return productCategory.startsWith('kits');
      }
      
      // Para subcategorías específicas
      if (filterCategory.startsWith('kits ')) {
        return productCategory === filterCategory;
      }
      
      // Para otras categorías
      return productCategory.includes(filterCategory) || productCategory === filterCategory;
    });
  }

  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      minHeight: '100vh',
      backgroundColor: darkMode ? '#121212' : '#ffffff',
      color: darkMode ? '#ffffff' : '#333333',
      transition: 'background-color 0.3s, color 0.3s'
    }}>
      <Header
        darkMode={darkMode}
        cart={cart}
        page={page}
        setPage={setPage}
        setCartOpen={setCartOpen}
        setMenuOpen={setMenuOpen}
        toggleDarkMode={toggleDarkMode}
        topSearchTerm={topSearchTerm}
        setTopSearchTerm={setTopSearchTerm}
        filteredTopProducts={filteredTopProducts}
        openProductModal={openProductModal}
        navigateToCategory={navigateToCategory} // ✅ NUEVO
      />

      <MobileMenu
        darkMode={darkMode}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        toggleDarkMode={toggleDarkMode}
        setPage={setPage}
        navigateToCategory={navigateToCategory} // ✅ NUEVO
      />

      <CartDrawer
        darkMode={darkMode}
        cart={cart}
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        removeFromCart={removeFromCart}
      />

      {page === 'home' ? (
        <>
          <HeroSection
            darkMode={darkMode}
            slides={slides}
            topSearchTerm={topSearchTerm}
            setTopSearchTerm={setTopSearchTerm}
            setPage={setPage}
            setSearchTerm={setSearchTerm}
            filteredTopProducts={filteredTopProducts}
            openProductModal={openProductModal}
            promoImages={promoImages}
          />
          
          <ProductsSection
            darkMode={darkMode}
            products={products}
            openProductModal={openProductModal}
            addToCart={addToCart}
          />
          
          <ExperienceSection
            darkMode={darkMode}
            experienceBlockImages={experienceBlockImages}
          />
          
          <CTASection darkMode={darkMode} setPage={setPage} />
        </>
      ) : (
        <CatalogSection
          darkMode={darkMode}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory} // ✅ NUEVO
          setSelectedCategory={setSelectedCategory} // ✅ NUEVO
          filteredProducts={filteredProducts}
          openProductModal={openProductModal}
          addToCart={addToCart}
        />
      )}

      <ProductModal
  darkMode={darkMode}
  productModalOpen={productModalOpen}
  selectedProduct={selectedProduct}
  closeProductModal={closeProductModal}
  addToCart={addToCart}
  products={products}
  openProductModal={openProductModal} // ✅ AGREGAR ESTO
/>

      <Footer darkMode={darkMode} />
    </div>
  );
}