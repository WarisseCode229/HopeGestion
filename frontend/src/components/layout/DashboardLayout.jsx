import { useState, useEffect } from 'react';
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
  ChevronLeft,
  User,
  HelpCircle,
  UserCircle2,
  Moon,
  Sun,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
    setNotificationsOpen(false);
  }, [location]);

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

  const notifications = [
    { id: 1, title: 'Nouveau paiement reçu', desc: 'Kokou Mensah - 150,000 FCFA', time: 'Il y a 5 min', unread: true },
    { id: 2, title: 'Ticket de maintenance', desc: 'Fuite d\'eau - Apt 101', time: 'Il y a 1h', unread: true },
    { id: 3, title: 'Contrat à renouveler', desc: 'Villa Fidjrossè - Expire dans 15 jours', time: 'Il y a 3h', unread: false },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-40 flex items-center justify-between px-4 shadow-sm">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-md">
            <Home className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-slate-800">Hope <span className="gradient-text">Gestion</span></span>
        </Link>

        <button 
          onClick={() => setNotificationsOpen(!notificationsOpen)}
          className="p-2 hover:bg-slate-100 rounded-xl relative transition-colors"
        >
          <Bell size={20} className="text-slate-600" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 bottom-0 z-50 bg-white border-r border-slate-200 transition-all duration-300 shadow-lg lg:shadow-none ${
          sidebarOpen ? 'w-64' : 'w-20'
        } ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className={`h-16 flex items-center border-b border-slate-100 ${sidebarOpen ? 'px-6' : 'px-4 justify-center'}`}>
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary-500/30">
                <Home className="w-6 h-6 text-white" />
              </div>
              {sidebarOpen && (
                <div className="flex flex-col">
                  <span className="font-display font-bold text-base leading-tight text-slate-800">
                    Hope <span className="gradient-text">Gestion</span>
                  </span>
                  <span className="text-xs text-slate-400 font-medium">Immobilière</span>
                </div>
              )}
            </Link>
          </div>

          {/* Toggle Button (Desktop) */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 bg-white border border-slate-200 rounded-full items-center justify-center hover:bg-slate-50 transition-colors shadow-md z-10"
            aria-label={sidebarOpen ? "Réduire le menu" : "Agrandir le menu"}
          >
            <ChevronLeft className={`w-4 h-4 text-slate-500 transition-transform ${!sidebarOpen && 'rotate-180'}`} />
          </button>

          {/* Navigation */}
          <nav className="flex-1 py-6 px-3 overflow-y-auto scrollbar-thin">
            <div className={`text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 ${sidebarOpen ? 'px-3' : 'text-center'}`}>
              {sidebarOpen ? 'Menu principal' : '•••'}
            </div>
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
            <div className="my-6 border-t border-slate-100" />

            {/* Bottom Menu */}
            <div className={`text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 ${sidebarOpen ? 'px-3' : 'text-center'}`}>
              {sidebarOpen ? 'Autres' : '•••'}
            </div>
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

          {/* Pro Badge */}
          {sidebarOpen && (
            <div className="px-4 mb-4">
              <div className="bg-gradient-to-r from-primary-500/10 to-emerald-500/10 rounded-xl p-4 border border-primary-200">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-primary-500" />
                  <span className="font-semibold text-sm text-slate-700">Passez Pro</span>
                </div>
                <p className="text-xs text-slate-500 mb-3">Débloquez toutes les fonctionnalités</p>
                <button className="w-full py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-semibold rounded-lg hover:shadow-md transition-shadow">
                  Voir les plans
                </button>
              </div>
            </div>
          )}

          {/* User Profile */}
          <div className={`p-4 border-t border-slate-100 ${!sidebarOpen && 'flex justify-center'}`}>
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className={`flex items-center gap-3 w-full p-2.5 rounded-xl hover:bg-slate-50 transition-colors ${!sidebarOpen && 'justify-center'}`}
              >
                <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 shadow-md">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                {sidebarOpen && (
                  <>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-sm text-slate-700 truncate">{user?.name || 'Utilisateur'}</p>
                      <p className="text-xs text-slate-400 truncate">{user?.agency || 'Mon Agence'}</p>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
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
                    className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden"
                  >
                    <Link
                      to="/dashboard/parametres"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors text-slate-600"
                    >
                      <User className="w-4 h-4" />
                      <span className="text-sm font-medium">Mon profil</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-colors w-full text-red-500"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm font-medium">Déconnexion</span>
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
        <header className="hidden lg:flex h-16 bg-white border-b border-slate-200 items-center justify-between px-6 sticky top-0 z-30">
          {/* Search */}
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Rechercher un bien, locataire, contrat..."
                className="w-full pl-12 pr-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all outline-none text-slate-600 placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2.5 hover:bg-slate-100 rounded-xl relative transition-colors"
              >
                <Bell className="w-5 h-5 text-slate-500" />
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
              </button>

              {/* Notifications Dropdown */}
              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden"
                  >
                    <div className="p-4 border-b border-slate-100">
                      <h3 className="font-bold text-slate-800">Notifications</h3>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.map((notif) => (
                        <div key={notif.id} className={`p-4 hover:bg-slate-50 transition-colors border-b border-slate-50 ${notif.unread ? 'bg-primary-50/50' : ''}`}>
                          <div className="flex items-start gap-3">
                            {notif.unread && <span className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />}
                            <div className="flex-1">
                              <p className="font-medium text-sm text-slate-700">{notif.title}</p>
                              <p className="text-xs text-slate-500 mt-0.5">{notif.desc}</p>
                              <p className="text-xs text-slate-400 mt-1">{notif.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 border-t border-slate-100">
                      <button className="w-full py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                        Voir toutes les notifications
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="h-8 w-px bg-slate-200" />

            {/* User Info */}
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="font-semibold text-sm text-slate-700">{user?.name || 'Utilisateur'}</p>
                <p className="text-xs text-slate-400">{user?.role || 'Gestionnaire'}</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold shadow-md cursor-pointer hover:shadow-lg transition-shadow">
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
