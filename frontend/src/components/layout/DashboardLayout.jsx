import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  Building2, 
  Users, 
  FileText, 
  CreditCard, 
  Ticket, 
  Settings,
  Menu,
  X,
  Bell,
  Search,
  LogOut,
  ChevronDown,
  User,
  HelpCircle,
  UserCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const menuItems = [
    { path: '/dashboard', icon: Home, label: 'Tableau de bord', exact: true },
    { path: '/dashboard/biens', icon: Building2, label: 'Biens' },
    { path: '/dashboard/locataires', icon: Users, label: 'Locataires' },
    { path: '/dashboard/proprietaires', icon: UserCircle2, label: 'Propriétaires' },
    { path: '/dashboard/contrats', icon: FileText, label: 'Contrats & Baux' },
    { path: '/dashboard/paiements', icon: CreditCard, label: 'Paiements' },
    { path: '/dashboard/tickets', icon: Ticket, label: 'Tickets' },
  ];

  const bottomMenuItems = [
    { path: '/dashboard/parametres', icon: Settings, label: 'Paramètres' },
  ];

  const isActive = (item) => {
    if (item.exact) {
      return location.pathname === item.path;
    }
    return location.pathname.startsWith(item.path);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-base-200">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-base-100 border-b border-base-300 z-40 flex items-center justify-between px-4">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 hover:bg-base-200 rounded-lg"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
            <Home className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold gradient-text">Hope Gestion</span>
        </Link>

        <button className="p-2 hover:bg-base-200 rounded-lg relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-accent-500 rounded-full" />
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 bottom-0 z-50 bg-base-100 border-r border-base-300 transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-20'
        } ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className={`h-16 flex items-center border-b border-base-300 ${sidebarOpen ? 'px-6' : 'px-4 justify-center'}`}>
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Home className="w-6 h-6 text-white" />
              </div>
              {sidebarOpen && (
                <div className="flex flex-col">
                  <span className="font-display font-bold text-base leading-tight">
                    Hope <span className="gradient-text">Gestion</span>
                  </span>
                  <span className="text-xs text-base-content/60">Immobilière</span>
                </div>
              )}
            </Link>
          </div>

          {/* Toggle Button (Desktop) */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 bg-base-100 border border-base-300 rounded-full items-center justify-center hover:bg-base-200 transition-colors"
          >
            <ChevronDown className={`w-4 h-4 transition-transform ${sidebarOpen ? 'rotate-90' : '-rotate-90'}`} />
          </button>

          {/* Navigation */}
          <nav className="flex-1 py-4 px-3 overflow-y-auto scrollbar-thin">
            <ul className="space-y-1">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`sidebar-link ${isActive(item) ? 'active' : ''} ${!sidebarOpen && 'justify-center px-2'}`}
                    title={!sidebarOpen ? item.label : ''}
                  >
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    {sidebarOpen && <span>{item.label}</span>}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Divider */}
            <div className="my-4 border-t border-base-200" />

            {/* Bottom Menu */}
            <ul className="space-y-1">
              {bottomMenuItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`sidebar-link ${isActive(item) ? 'active' : ''} ${!sidebarOpen && 'justify-center px-2'}`}
                    title={!sidebarOpen ? item.label : ''}
                  >
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    {sidebarOpen && <span>{item.label}</span>}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="#"
                  className={`sidebar-link ${!sidebarOpen && 'justify-center px-2'}`}
                  title={!sidebarOpen ? 'Aide' : ''}
                >
                  <HelpCircle className="w-5 h-5 flex-shrink-0" />
                  {sidebarOpen && <span>Aide & Support</span>}
                </a>
              </li>
            </ul>
          </nav>

          {/* User Profile */}
          <div className={`p-4 border-t border-base-300 ${!sidebarOpen && 'flex justify-center'}`}>
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className={`flex items-center gap-3 w-full p-2 rounded-xl hover:bg-base-200 transition-colors ${!sidebarOpen && 'justify-center'}`}
              >
                <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                {sidebarOpen && (
                  <>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-sm truncate">{user?.name || 'Utilisateur'}</p>
                      <p className="text-xs text-base-content/60 truncate">{user?.agency || 'Mon Agence'}</p>
                    </div>
                    <ChevronDown className={`w-4 h-4 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </>
                )}
              </button>

              {/* User Dropdown */}
              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-full left-0 right-0 mb-2 bg-base-100 border border-base-300 rounded-xl shadow-lg overflow-hidden"
                  >
                    <Link
                      to="/dashboard/parametres"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-base-200 transition-colors"
                    >
                      <User className="w-4 h-4" />
                      <span className="text-sm">Mon profil</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-base-200 transition-colors w-full text-accent-500"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm">Déconnexion</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={`transition-all duration-300 ${
          sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'
        } pt-16 lg:pt-0`}
      >
        {/* Top Header */}
        <header className="hidden lg:flex h-16 bg-base-100 border-b border-base-300 items-center justify-between px-6">
          {/* Search */}
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
              <input
                type="text"
                placeholder="Rechercher un bien, locataire, contrat..."
                className="w-full pl-10 pr-4 py-2.5 bg-base-200 rounded-xl border-0 focus:ring-2 focus:ring-primary-500/50 transition-all"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2.5 hover:bg-base-200 rounded-xl relative transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-500 rounded-full" />
            </button>

            <div className="h-8 w-px bg-base-300" />

            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="font-semibold text-sm">{user?.name || 'Utilisateur'}</p>
                <p className="text-xs text-base-content/60">{user?.role || 'Gestionnaire'}</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                {user?.name?.charAt(0) || 'U'}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 lg:p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
