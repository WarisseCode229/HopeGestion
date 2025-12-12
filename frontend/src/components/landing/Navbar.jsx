import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  Menu, 
  X, 
  Sparkles,
  ChevronRight,
  Phone,
  Mail
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { href: '#accueil', label: 'Accueil' },
    { href: '#fonctionnalites', label: 'Fonctionnalités' },
    { href: '#comment-ca-marche', label: 'Comment ça marche' },
    { href: '#tarifs', label: 'Tarifs' },
    { href: '#temoignages', label: 'Témoignages' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className={`hidden lg:block bg-slate-900 text-white py-2 transition-all duration-300 ${isScrolled ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+22990000000" className="flex items-center gap-2 hover:text-primary-400 transition-colors">
              <Phone className="w-4 h-4" />
              +229 90 00 00 00
            </a>
            <a href="mailto:contact@hopegestion.bj" className="flex items-center gap-2 hover:text-primary-400 transition-colors">
              <Mail className="w-4 h-4" />
              contact@hopegestion.bj
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">🇧🇯 Plateforme 100% Béninoise</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-xl shadow-lg py-2' 
            : 'bg-transparent py-4 lg:top-10'
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-all duration-300 group-hover:scale-105">
                <Home className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg leading-tight text-slate-800">
                  Hope <span className="gradient-text">Gestion</span>
                </span>
                <span className="text-xs text-slate-500 font-medium">Immobilière</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-slate-600 font-medium hover:text-primary-600 transition-colors rounded-lg hover:bg-primary-50 group"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link 
                to="/login" 
                className="px-5 py-2.5 text-slate-700 font-semibold hover:text-primary-600 transition-colors rounded-xl hover:bg-primary-50"
              >
                Connexion
              </Link>
              <Link 
                to="/register" 
                className="btn-primary-gradient group"
              >
                <Sparkles className="w-4 h-4 transition-transform group-hover:rotate-12" />
                Commencer
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white border-t border-slate-100 shadow-xl"
            >
              <div className="container mx-auto px-4 py-6 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between py-3 px-4 text-slate-700 font-medium hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </motion.a>
                ))}
                
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <Link 
                    to="/login" 
                    className="block w-full py-3 px-4 text-center font-semibold text-slate-700 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Connexion
                  </Link>
                  <Link 
                    to="/register" 
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 btn-primary-gradient"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Sparkles className="w-4 h-4" />
                    Commencer gratuitement
                  </Link>
                </div>

                {/* Mobile Contact Info */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <a href="tel:+22990000000" className="flex items-center gap-2 hover:text-primary-600">
                      <Phone className="w-4 h-4" />
                      +229 90 00 00 00
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
