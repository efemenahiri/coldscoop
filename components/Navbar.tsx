
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Lounge', href: '#lounge' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-display font-bold gold-gradient flex flex-col leading-none">
          <span>COLD SCOOP</span>
          <span className="text-xs tracking-[0.3em] font-sans text-[#d4af37]">GMAESTRO LOUNGE</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-semibold hover:text-[#d4af37] transition-colors uppercase tracking-widest">
              {link.name}
            </a>
          ))}
          <a href="#order" className="bg-[#d4af37] text-[#0a0a0a] px-6 py-2 rounded-full text-sm font-bold hover:bg-[#b8860b] transition-all transform hover:scale-105">
            ORDER NOW
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-[#d4af37]">
          {isMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#0a0a0a] absolute top-full left-0 right-0 py-8 border-t border-[#d4af37]/20 flex flex-col items-center space-y-6 animate-fadeIn">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-lg font-semibold tracking-widest uppercase">
              {link.name}
            </a>
          ))}
          <a href="#order" onClick={() => setIsMenuOpen(false)} className="bg-[#d4af37] text-[#0a0a0a] px-10 py-3 rounded-full font-bold">
            ORDER NOW
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
