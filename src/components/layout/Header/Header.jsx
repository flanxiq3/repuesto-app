import React from 'react';
import TopBar from './TopBar';
import Navbar from './Navbar';
import { getDarkModeStyles } from '../../../utils/darkModeStyles';

export default function Header({
  darkMode,
  cart,
  page,
  setPage,
  setCartOpen,
  setMenuOpen,
  toggleDarkMode,
  topSearchTerm,
  setTopSearchTerm,
  filteredTopProducts,
  openProductModal,
  navigateToCategory // ✅ NUEVO: recibir función
}) {
  const darkModeStyles = getDarkModeStyles(darkMode);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToFooter = () => {
    const footer = document.getElementById('footer-contacto');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
    }
  };

  const scrollToSearch = () => {
    const searchSection = document.getElementById('catalog-search');
    if (searchSection) {
      searchSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <TopBar darkModeStyles={darkModeStyles} />
      <Navbar 
        darkMode={darkMode}
        darkModeStyles={darkModeStyles}
        cart={cart}
        setCartOpen={setCartOpen}
        setMenuOpen={setMenuOpen}
        toggleDarkMode={toggleDarkMode}
        setPage={setPage}
        setSearchTerm={setTopSearchTerm}
        scrollToTop={scrollToTop}
        scrollToBottom={scrollToFooter}
        scrollToSearch={scrollToSearch}
        navigateToCategory={navigateToCategory} // ✅ NUEVO: pasar función
      />
    </>
  );
}