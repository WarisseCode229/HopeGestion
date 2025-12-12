import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Play, 
  Building2, 
  Smartphone, 
  TrendingUp, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const Hero = () => {
  const stats = [
    { value: '100%', label: 'Digital' },
    { value: 'FCFA', label: 'Monnaie locale' },
    { value: '24/7', label: 'Disponible' },
  ];

  const floatingCards = [
    {
      icon: Building2,
      title: '245 Biens',
      subtitle: 'Gérés',
      position: 'top-8 -left-4',
      delay: 0,
    },
    {
      icon: Smartphone,
      title: 'Mobile Money',
      subtitle: 'MTN • Moov',
      position: 'top-1/3 -right-8',
      delay: 0.2,
    },
    {
      icon: TrendingUp,
      title: '+85%',
      subtitle: 'Taux de paiement',
      position: 'bottom-12 -left-8',
      delay: 0.4,
    },
  ];

  return (
    <section 
      id="accueil" 
      className="min-h-screen pt-32 pb-20 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(37, 155, 36, 0.3) 0%, transparent 70%)',
          }}
        />
        <div 
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(255, 215, 0, 0.3) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="badge-benin mb-6"
            >
              🇧🇯 Conçu pour le Bénin
            </motion.div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
              Gérez votre patrimoine immobilier{' '}
              <span className="gradient-text">en toute simplicité</span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-base-content/70 mb-8 leading-relaxed">
              La première plateforme PropTech béninoise pour une gestion moderne et 
              automatisée de vos biens immobiliers. Paiements Mobile Money, contrats 
              digitaux, suivi en temps réel.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mb-8 py-6 border-y-2 border-primary-500/10">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex flex-col"
                >
                  <span className="text-3xl font-bold text-primary-500">{stat.value}</span>
                  <span className="text-sm text-base-content/60 uppercase tracking-wider">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/register" 
                className="btn-primary-gradient text-lg flex items-center gap-2"
              >
                Commencer gratuitement
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a 
                href="#demo" 
                className="btn-outline-primary flex items-center gap-2"
              >
                <Play className="w-5 h-5" />
                Voir la démo
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 flex items-center gap-4 text-sm text-base-content/60">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-500" />
                <span>Essai gratuit 14 jours</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-500" />
                <span>Sans engagement</span>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Hero Image with Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Main Image */}
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-3xl transform rotate-6" />
              <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden border border-white/50">
                <img 
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop"
                  alt="Dashboard Hope Gestion Immobilière"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Cards */}
              {floatingCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + card.delay }}
                  className={`absolute ${card.position} floating-delay-${index}`}
                >
                  <div className="glass-card p-4 flex items-center gap-3 shadow-large">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                      <card.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-base-content">{card.title}</div>
                      <div className="text-sm text-base-content/60">{card.subtitle}</div>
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
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-primary-500/30 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-primary-500 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
