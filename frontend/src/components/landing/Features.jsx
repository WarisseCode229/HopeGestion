import { motion } from 'framer-motion';
import { 
  Building2, 
  Smartphone, 
  Users, 
  FileText, 
  Wrench, 
  BarChart3,
  Check,
  Star
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Building2,
      title: 'Gestion des Biens',
      description: 'Centralisez tous vos biens immobiliers : appartements, villas, bureaux, magasins. Suivi complet avec photos, documents et historique.',
      items: ['Fiche détaillée par bien', 'Galerie photos', 'Suivi du statut'],
      popular: false,
    },
    {
      icon: Smartphone,
      title: 'Paiements Mobile Money',
      description: 'Acceptez les paiements via MTN Mobile Money et Moov Money en FCFA. Automatisation complète des quittances et rappels.',
      items: ['MTN & Moov Money', 'Paiements en FCFA', 'Quittances automatiques'],
      popular: true,
    },
    {
      icon: Users,
      title: 'Gestion Locataires',
      description: 'Base de données complète de vos locataires avec historique de paiements, documents et communications centralisées.',
      items: ['Profils détaillés', 'Historique complet', 'Documents numériques'],
      popular: false,
    },
    {
      icon: FileText,
      title: 'Contrats & Baux',
      description: 'Génération automatique de contrats de location conformes à la législation béninoise. Suivi des échéances et renouvellements.',
      items: ['Génération auto', 'Conforme législation', 'Alertes échéances'],
      popular: false,
    },
    {
      icon: Wrench,
      title: 'Tickets & Maintenance',
      description: 'Système de gestion des plaintes et interventions. Assignation automatique aux techniciens, suivi en temps réel.',
      items: ['Gestion des plaintes', 'Workflow automatisé', 'Notifications SMS'],
      popular: false,
    },
    {
      icon: BarChart3,
      title: 'Statistiques & Rapports',
      description: 'Dashboard intuitif avec KPIs essentiels : taux d\'occupation, revenus, impayés. Exportation des rapports en PDF.',
      items: ['Dashboard en temps réel', 'Graphiques visuels', 'Export PDF/Excel'],
      popular: false,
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="fonctionnalites" className="py-20 lg:py-32 bg-base-100">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-badge">
            <Star className="w-4 h-4 inline mr-2" />
            Fonctionnalités
          </span>
          <h2 className="section-title">
            Une solution complète pour{' '}
            <span className="gradient-text">tous vos besoins</span>
          </h2>
          <p className="section-description">
            Des outils professionnels adaptés au marché immobilier béninois
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className={`feature-card relative ${
                feature.popular 
                  ? 'border-2 border-primary-500 ring-4 ring-primary-500/10' 
                  : ''
              }`}
            >
              {feature.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Populaire
                  </span>
                </div>
              )}

              <div className="feature-icon">
                <feature.icon className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-base-content/70 mb-4 leading-relaxed">
                {feature.description}
              </p>

              <ul className="space-y-2">
                {feature.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
