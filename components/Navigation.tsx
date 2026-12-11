import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { SALE_CATEGORIES } from '../services/saleCategories';

// "Deer For Sale" is a drop-down of its own pages (services/saleCategories.ts).
const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [saleOpen, setSaleOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const saleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on navigation, and the drop-down on a click elsewhere.
  useEffect(() => {
    setIsOpen(false);
    setSaleOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (saleRef.current && !saleRef.current.contains(e.target as Node)) setSaleOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const isHome = location.pathname === '/';
  const navClass = isHome && !isScrolled && !isOpen ? 'bg-transparent py-6' : 'bg-ranch-navy shadow-lg py-3';
  const onSale = location.pathname.startsWith('/sale');

  const before = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Our Breeders', href: '/breeders' },
  ];
  const after = [{ name: 'Visit', href: '/visit' }];

  const desktopLink = (link: { name: string; href: string }) => (
    <Link
      key={link.name}
      to={link.href}
      className={`text-sm font-medium tracking-wide uppercase transition-colors ${
        location.pathname === link.href ? 'text-ranch-gold' : 'text-gray-300 hover:text-white'
      }`}
    >
      {link.name}
    </Link>
  );

  const mobileLink = (link: { name: string; href: string }, sub = false) => (
    <Link
      key={link.href}
      to={link.href}
      className={`block px-3 py-2.5 rounded-md text-base font-medium ${sub ? 'pl-8 text-left text-[15px]' : 'text-center'} ${
        location.pathname === link.href ? 'bg-slate-800 text-ranch-gold' : 'text-gray-300 hover:text-white hover:bg-slate-800'
      }`}
    >
      {link.name}
    </Link>
  );

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${navClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <img src="/images/cr-fallow-logo-horizontal.svg" alt="CR Fallow" className="h-12 w-auto" />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {before.map(desktopLink)}
            <div className="relative" ref={saleRef} onMouseEnter={() => setSaleOpen(true)} onMouseLeave={() => setSaleOpen(false)}>
              <button
                type="button"
                onClick={() => setSaleOpen((o) => !o)}
                aria-expanded={saleOpen}
                className={`inline-flex items-center gap-1 text-sm font-medium tracking-wide uppercase transition-colors ${
                  onSale ? 'text-ranch-gold' : 'text-gray-300 hover:text-white'
                }`}
              >
                Deer For Sale <ChevronDown size={16} className={`transition-transform ${saleOpen ? 'rotate-180' : ''}`} />
              </button>
              {saleOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3">
                  <div className="bg-ranch-navy border border-slate-700 rounded-lg shadow-2xl py-2 w-56">
                    {SALE_CATEGORIES.map((c) => (
                      <Link
                        key={c.id}
                        to={c.path}
                        className={`block px-4 py-2.5 text-sm font-medium ${
                          location.pathname === c.path ? 'text-ranch-gold bg-slate-800' : 'text-gray-200 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        {c.label}
                      </Link>
                    ))}
                    <div className="border-t border-slate-700 mt-2 pt-2">
                      <Link to="/sale" className="block px-4 py-2 text-xs font-bold uppercase tracking-wider text-ranch-gold hover:text-white">
                        See all
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
            {after.map(desktopLink)}
            <a
              href="tel:2102757107"
              className="flex items-center gap-2 bg-ranch-gold text-white px-4 py-2 rounded hover:bg-amber-700 transition-colors text-sm font-bold uppercase"
            >
              <Phone size={16} />
              (210) 275-7107
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-ranch-navy absolute w-full shadow-xl border-t border-slate-800 max-h-[calc(100vh-72px)] overflow-y-auto">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {before.map((l) => mobileLink(l))}
            <Link
              to="/sale"
              className={`block px-3 py-2.5 rounded-md text-base font-medium text-center ${
                location.pathname === '/sale' ? 'bg-slate-800 text-ranch-gold' : 'text-gray-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              Deer For Sale
            </Link>
            <div className="mx-6 border-l-2 border-ranch-gold/50">
              {SALE_CATEGORIES.map((c) => mobileLink({ name: c.label, href: c.path }, true))}
            </div>
            {after.map((l) => mobileLink(l))}
            <a
              href="tel:+12102757107"
              className="mt-2 flex items-center justify-center gap-2 bg-ranch-gold text-white px-4 py-3 rounded font-bold uppercase text-sm"
            >
              <Phone size={16} /> Call (210) 275-7107
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
