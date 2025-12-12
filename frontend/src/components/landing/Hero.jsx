import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Play, 
  Building2, 
  Smartphone, 
  TrendingUp, 
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Shield,
  Zap
} from 'lucide-react';

const Hero = () => {
  const stats = [
    { value: '100%', label: 'Digital', icon: '💻' },
    { value: 'FCFA', label: 'Monnaie locale', icon: '💰' },
    { value: '24/7', label: 'Disponible', icon: '🕐' },
  ];

  const floatingCards = [
    {
      icon: Building2,
      title: '245 Biens',
      subtitle: 'Gérés ce mois',
      position: 'top-12 -left-6',
      delay: 0,
      gradient: 'from-primary-500 to-primary-600',
    },
    {
      icon: Smartphone,
      title: 'Mobile Money',
      subtitle: 'MTN • Moov',
      position: 'top-1/3 -right-10',
      delay: 0.2,
      gradient: 'from-secondary-500 to-secondary-600',
    },
    {
      icon: TrendingUp,
      title: '+85%',
      subtitle: 'Taux de paiement',
      position: 'bottom-16 -left-10',
      delay: 0.4,
      gradient: 'from-green-500 to-emerald-600',
    },
  ];

  const trustPoints = [
    { icon: CheckCircle2, text: 'Essai gratuit 14 jours' },
    { icon: Shield, text: 'Données sécurisées' },
    { icon: Zap, text: 'Support réactif' },
  ];

  return (
    <section 
      id="accueil" 
      className="min-h-screen pt-28 pb-20 relative overflow-hidden"
    >
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-pattern-dots opacity-50" />
      
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15] 
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(37, 155, 36, 0.4) 0%, transparent 70%)',
          }}
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.15, 1],
            opacity: [0.1, 0.2, 0.1] 
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          className="absolute bottom-10 right-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 215, 0, 0.4) 0%, transparent 70%)',
          }}
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.08, 0.15, 0.08] 
          }}
          transition={{ duration: 12, repeat: Infinity, delay: 4 }}
          className="absolute top-1/2 right-10 w-[300px] h-[300px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(232, 65, 24, 0.3) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[calc(100vh-180px)]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <span className="badge-benin">
                <span className="text-lg">🇧🇯</span>
                Conçu pour le Bénin
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 bg-white/80 backdrop-blur px-3 py-2 rounded-full text-sm font-medium text-primary-600 border border-primary-100">
                <Sparkles className="w-4 h-4" />
                Nouveau
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-extrabold leading-[1.1] mb-6"
            >
              Gérez votre patrimoine{' '}
              <span className="gradient-text">immobilier</span>{' '}
              <span className="text-slate-700">en toute</span>{' '}
              <span className="gradient-text-gold">simplicité</span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-xl"
            >
              La première plateforme <strong className="text-slate-800">PropTech béninoise</strong> pour une gestion moderne et 
              automatisée de vos biens. Paiements <strong className="text-slate-800">Mobile Money</strong>, contrats 
              digitaux, suivi en temps réel.
            </motion.p>

            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-wrap gap-6 md:gap-10 mb-8 py-6 border-y-2 border-slate-200"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex flex-col items-start"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{stat.icon}</span>
                    <span className="text-3xl md:text-4xl font-extrabold text-primary-500">{stat.value}</span>
                  </div>
                  <span className="text-sm text-slate-500 font-medium uppercase tracking-wider mt-1">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <Link 
                to="/register" 
                className="btn-primary-gradient text-lg group"
              >
                Commencer gratuitement
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a 
                href="#demo" 
                className="btn-outline-primary group"
              >
                <Play className="w-5 h-5 transition-transform group-hover:scale-110" />
                Voir la démo
              </a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-slate-500"
            >
              {trustPoints.map((point, index) => (
                <div key={index} className="flex items-center gap-2">
                  <point.icon className="w-4 h-4 text-primary-500" />
                  <span className="font-medium">{point.text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Image with Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            {/* Main Image Container */}
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-secondary-500/15 to-accent-500/10 rounded-3xl transform rotate-6 scale-105" />
              <div className="absolute inset-0 bg-gradient-to-tr from-secondary-500/10 to-primary-500/10 rounded-3xl transform -rotate-3 scale-102" />
              
              {/* Main Image */}
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop&q=80"
                  alt="Dashboard Hope Gestion Immobilière"
                  className="w-full h-full object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
                
                {/* Dashboard preview badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-700">Tableau de bord</p>
                      <p className="text-xs text-slate-500">Vue temps réel</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-xs font-medium text-green-600">En ligne</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              {floatingCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.7 + card.delay, duration: 0.5 }}
                  className={`absolute ${card.position} floating-delay-${index}`}
                >
                  <div className="glass-card p-4 flex items-center gap-3 shadow-xl hover:shadow-2xl transition-shadow cursor-pointer">
                    <div className={`w-12 h-12 bg-gradient-to-r ${card.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                      <card.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-800">{card.title}</div>
                      <div className="text-sm text-slate-500">{card.subtitle}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <a href="#fonctionnalites" className="flex flex-col items-center gap-2 text-slate-400 hover:text-primary-500 transition-colors">
          <span className="text-xs font-medium uppercase tracking-wider">Découvrir</span>
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-current rounded-full"
            />
          </div>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
