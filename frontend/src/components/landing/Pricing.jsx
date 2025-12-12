import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Star, Zap, Crown, ArrowRight, Sparkles, Shield, Clock } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: '15 000',
      period: '/mois',
      description: 'Parfait pour démarrer',
      icon: Zap,
      gradient: 'from-blue-500 to-indigo-600',
      bgGradient: 'from-blue-50 to-indigo-50',
      features: [
        { text: "Jusqu'à 5 biens", included: true },
        { text: '10 locataires max', included: true },
        { text: 'Paiements Mobile Money', included: true },
        { text: 'Génération quittances', included: true },
        { text: 'Support email', included: true },
        { text: 'Rapports avancés', included: false },
        { text: 'Multi-gestionnaires', included: false },
      ],
      cta: 'Commencer',
      popular: false,
      href: '/register?plan=starter',
    },
    {
      name: 'Professionnel',
      price: '35 000',
      period: '/mois',
      description: 'Le choix des pros',
      icon: Star,
      gradient: 'from-primary-500 to-emerald-600',
      bgGradient: 'from-primary-50 to-emerald-50',
      features: [
        { text: "Jusqu'à 25 biens", included: true },
        { text: 'Locataires illimités', included: true },
        { text: 'Tous modes de paiement', included: true },
        { text: 'Gestion tickets', included: true },
        { text: 'Rapports avancés', included: true },
        { text: 'Support prioritaire', included: true },
        { text: 'Multi-gestionnaires', included: false },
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
      gradient: 'from-amber-500 to-orange-600',
      bgGradient: 'from-amber-50 to-orange-50',
      features: [
        { text: 'Biens illimités', included: true },
        { text: 'Multi-gestionnaires', included: true },
        { text: 'API personnalisée', included: true },
        { text: 'Formation équipe', included: true },
        { text: 'Support dédié 24/7', included: true },
        { text: 'Serveur dédié', included: true },
        { text: 'SLA garanti', included: true },
      ],
      cta: 'Nous contacter',
      popular: false,
      href: '#contact',
    },
  ];

  const benefits = [
    { icon: Shield, text: 'Paiement sécurisé' },
    { icon: Clock, text: 'Annulation à tout moment' },
    { icon: Sparkles, text: 'Essai gratuit 14 jours' },
  ];

  return (
    <section id="tarifs" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-pattern-grid opacity-30" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary-500/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-badge">
            <Sparkles className="w-4 h-4" />
            Tarification
          </span>
          <h2 className="section-title">
            Des prix <span className="gradient-text">transparents</span> en FCFA
          </h2>
          <p className="section-description mt-4">
            Choisissez le plan adapté à vos besoins. Sans frais cachés, sans surprise.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className={`relative group ${plan.popular ? 'z-10' : ''}`}
            >
              <div className={`relative h-full bg-white rounded-3xl p-6 lg:p-8 border-2 transition-all duration-500 ${
                plan.popular
                  ? 'border-primary-500 shadow-2xl shadow-primary-500/20 scale-105'
                  : 'border-slate-200 hover:border-primary-300 hover:shadow-xl'
              }`}>
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5, type: "spring" }}
                      className="bg-gradient-to-r from-primary-500 via-primary-600 to-emerald-500 text-white text-sm font-bold px-6 py-2 rounded-full shadow-lg flex items-center gap-2"
                    >
                      <Star className="w-4 h-4 fill-current" />
                      Recommandé
                    </motion.span>
                  </div>
                )}

                {/* Plan Icon & Header */}
                <div className="text-center mb-8">
                  <div className={`w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-r ${plan.gradient} flex items-center justify-center shadow-lg`}>
                    <plan.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">{plan.name}</h3>
                  <p className="text-slate-500 text-sm">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="text-center mb-8 pb-8 border-b border-slate-100">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className={`text-4xl lg:text-5xl font-extrabold ${plan.popular ? 'text-primary-600' : 'text-slate-800'}`}>
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-slate-500 font-medium ml-1">
                        FCFA{plan.period}
                      </span>
                    )}
                  </div>
                  {plan.name !== 'Entreprise' && (
                    <p className="text-sm text-slate-400 mt-2">Facturé mensuellement</p>
                  )}
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        feature.included 
                          ? `bg-gradient-to-r ${plan.gradient}` 
                          : 'bg-slate-200'
                      }`}>
                        <Check className={`w-3 h-3 ${feature.included ? 'text-white' : 'text-slate-400'}`} />
                      </span>
                      <span className={`text-sm ${feature.included ? 'text-slate-700' : 'text-slate-400'}`}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link
                  to={plan.href}
                  className={`flex items-center justify-center gap-2 w-full py-4 rounded-xl font-bold text-base transition-all duration-300 group/btn ${
                    plan.popular
                      ? 'bg-gradient-to-r from-primary-500 to-emerald-500 text-white hover:shadow-lg hover:shadow-primary-500/30 hover:-translate-y-0.5'
                      : 'bg-slate-100 text-slate-700 hover:bg-primary-500 hover:text-white'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center items-center gap-8 mt-16"
        >
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-2 text-slate-600">
              <benefit.icon className="w-5 h-5 text-primary-500" />
              <span className="font-medium">{benefit.text}</span>
            </div>
          ))}
        </motion.div>

        {/* FAQ Teaser */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16 p-8 bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl"
        >
          <h3 className="text-xl font-bold text-slate-800 mb-2">Vous avez des questions ?</h3>
          <p className="text-slate-600 mb-4">Notre équipe est là pour vous aider à choisir le meilleur plan.</p>
          <a href="#contact" className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700">
            Contactez-nous
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
