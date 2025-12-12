import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Star, Zap, Crown } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: '15 000',
      period: '/mois',
      description: 'Parfait pour démarrer',
      icon: Zap,
      features: [
        "Jusqu'à 5 biens",
        '10 locataires max',
        'Paiements Mobile Money',
        'Génération quittances',
        'Support email',
      ],
      cta: 'Commencer',
      popular: false,
      href: '/register?plan=starter',
    },
    {
      name: 'Professionnel',
      price: '35 000',
      period: '/mois',
      description: 'Le plus populaire',
      icon: Star,
      features: [
        "Jusqu'à 25 biens",
        'Locataires illimités',
        'Tous modes de paiement',
        'Gestion tickets',
        'Rapports avancés',
        'Support prioritaire',
      ],
      cta: 'Commencer',
      popular: true,
      href: '/register?plan=pro',
    },
    {
      name: 'Entreprise',
      price: 'Sur mesure',
      period: '',
      description: 'Solutions personnalisées',
      icon: Crown,
      features: [
        'Biens illimités',
        'Multi-gestionnaires',
        'API personnalisée',
        'Formation équipe',
        'Support dédié 24/7',
        'Serveur dédié',
      ],
      cta: 'Nous contacter',
      popular: false,
      href: '#contact',
    },
  ];

  return (
    <section id="tarifs" className="py-20 lg:py-32 bg-base-100">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-badge">Tarifs</span>
          <h2 className="section-title">
            Choisissez le plan{' '}
            <span className="gradient-text">adapté à vos besoins</span>
          </h2>
          <p className="section-description">
            Des prix transparents en FCFA, sans frais cachés
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-base-100 rounded-3xl p-8 border-2 transition-all duration-300 hover:shadow-xl ${
                plan.popular
                  ? 'border-primary-500 shadow-large scale-105'
                  : 'border-base-200 hover:border-primary-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    Recommandé
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600' 
                    : 'bg-primary-50'
                }`}>
                  <plan.icon className={`w-7 h-7 ${plan.popular ? 'text-white' : 'text-primary-500'}`} />
                </div>
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-base-content/60">{plan.description}</p>
              </div>

              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-base-content/60">FCFA{plan.period}</span>
                  )}
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 ${
                      plan.popular ? 'text-primary-500' : 'text-primary-400'
                    }`} />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={plan.href}
                className={`block w-full text-center py-3.5 rounded-xl font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-lg hover:-translate-y-0.5'
                    : 'bg-base-200 text-base-content hover:bg-primary-500 hover:text-white'
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Trust Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-sm text-base-content/60">
            💳 Paiement sécurisé • 🔄 Annulation à tout moment • 📞 Support disponible
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
