import { motion } from 'framer-motion';
import { 
  Building2, 
  Smartphone, 
  Users, 
  FileText, 
  Wrench, 
  BarChart3,
  Check,
  Star,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Building2,
      title: 'Gestion des Biens',
      description: 'Centralisez tous vos biens immobiliers : appartements, villas, bureaux, magasins. Suivi complet avec photos, documents et historique.',
      items: ['Fiche détaillée par bien', 'Galerie photos HD', 'Suivi du statut en temps réel', 'Historique complet'],
      popular: false,
      color: 'primary',
      gradient: 'from-primary-500 to-primary-600',
      bgGradient: 'from-primary-50 to-emerald-50',
    },
    {
      icon: Smartphone,
      title: 'Paiements Mobile Money',
      description: 'Acceptez les paiements via MTN Mobile Money et Moov Money en FCFA. Automatisation complète des quittances et rappels.',
      items: ['MTN & Moov Money intégrés', 'Paiements sécurisés en FCFA', 'Quittances automatiques', 'Rappels SMS automatisés'],
      popular: true,
      color: 'secondary',
      gradient: 'from-secondary-500 to-amber-500',
      bgGradient: 'from-secondary-50 to-amber-50',
    },
    {
      icon: Users,
      title: 'Gestion Locataires',
      description: 'Base de données complète de vos locataires avec historique de paiements, documents et communications centralisées.',
      items: ['Profils détaillés', 'Historique de paiements', 'Documents numériques', 'Portail locataire'],
      popular: false,
      color: 'accent',
      gradient: 'from-blue-500 to-indigo-600',
      bgGradient: 'from-blue-50 to-indigo-50',
    },
    {
      icon: FileText,
      title: 'Contrats & Baux',
      description: 'Génération automatique de contrats de location conformes à la législation béninoise. Suivi des échéances et renouvellements.',
      items: ['Génération automatique', 'Conforme législation Bénin', 'Alertes échéances', 'Signature électronique'],
      popular: false,
      color: 'primary',
      gradient: 'from-violet-500 to-purple-600',
      bgGradient: 'from-violet-50 to-purple-50',
    },
    {
      icon: Wrench,
      title: 'Tickets & Maintenance',
      description: 'Système de gestion des plaintes et interventions. Assignation automatique aux techniciens, suivi en temps réel.',
      items: ['Gestion des plaintes', 'Workflow automatisé', 'Notifications en temps réel', 'Suivi des interventions'],
      popular: false,
      color: 'accent',
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-50 to-red-50',
    },
    {
      icon: BarChart3,
      title: 'Statistiques & Rapports',
      description: 'Dashboard intuitif avec KPIs essentiels : taux d\'occupation, revenus, impayés. Exportation des rapports en PDF/Excel.',
      items: ['Dashboard temps réel', 'Graphiques interactifs', 'Export PDF/Excel', 'Rapports personnalisés'],
      popular: false,
      color: 'primary',
      gradient: 'from-teal-500 to-cyan-600',
      bgGradient: 'from-teal-50 to-cyan-50',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
  };

  return (
    <section id="fonctionnalites" className="py-24 lg:py-32 bg-gradient-section relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-pattern-dots opacity-30" />
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-slate-100/50 to-transparent" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="section-badge">
            <Sparkles className="w-4 h-4" />
            Fonctionnalités
          </span>
          <h2 className="section-title">
            Une solution complète pour{' '}
            <span className="gradient-text">tous vos besoins</span>
          </h2>
          <p className="section-description mt-4">
            Des outils professionnels adaptés au marché immobilier béninois, conçus pour simplifier votre quotidien.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className={`group relative bg-white rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-xl transition-all duration-500 border-2 ${
                feature.popular 
                  ? 'border-primary-500 ring-4 ring-primary-500/10' 
                  : 'border-slate-100 hover:border-primary-200'
              }`}
            >
              {/* Popular Badge */}
              {feature.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                  <span className="bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    Le plus populaire
                  </span>
                </div>
              )}

              {/* Background gradient on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl lg:text-2xl font-bold mb-3 text-slate-800 group-hover:text-slate-900">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 mb-5 leading-relaxed text-sm lg:text-base">
                  {feature.description}
                </p>

                {/* Features List */}
                <ul className="space-y-3 mb-6">
                  {feature.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <span className={`w-5 h-5 rounded-full bg-gradient-to-r ${feature.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <Check className="w-3 h-3 text-white" />
                      </span>
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Learn More Link */}
                <a href="#" className={`inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 group/link`}>
                  En savoir plus 
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-slate-600 mb-6">
            Vous avez des besoins spécifiques ?
          </p>
          <a 
            href="#contact" 
            className="inline-flex items-center gap-2 btn-outline-primary"
          >
            Contactez-nous
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
