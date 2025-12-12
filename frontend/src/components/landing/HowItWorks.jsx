import { motion } from 'framer-motion';
import { 
  UserPlus, 
  Building2, 
  Settings2, 
  Rocket,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      icon: UserPlus,
      title: 'Créez votre compte',
      description: 'Inscription rapide en moins de 2 minutes. Commencez avec un essai gratuit de 14 jours, sans carte bancaire.',
      features: ['Inscription gratuite', 'Sans engagement', 'Configuration guidée'],
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
    {
      number: '02',
      icon: Building2,
      title: 'Ajoutez vos biens',
      description: 'Importez facilement vos propriétés avec photos, documents et informations détaillées. Interface intuitive.',
      features: ['Import rapide', 'Photos illimitées', 'Documents joints'],
      color: 'from-primary-500 to-emerald-600',
      bgColor: 'bg-primary-50',
      borderColor: 'border-primary-200',
    },
    {
      number: '03',
      icon: Settings2,
      title: 'Configurez les paiements',
      description: 'Connectez MTN Mobile Money et Moov Money. Automatisez les rappels et la génération de quittances.',
      features: ['Mobile Money intégré', 'Rappels automatiques', 'Quittances PDF'],
      color: 'from-secondary-500 to-amber-500',
      bgColor: 'bg-secondary-50',
      borderColor: 'border-secondary-200',
    },
    {
      number: '04',
      icon: Rocket,
      title: 'Gérez en temps réel',
      description: 'Suivez vos revenus, gérez les tickets de maintenance et gardez un œil sur toute votre activité.',
      features: ['Dashboard temps réel', 'Statistiques détaillées', 'Alertes intelligentes'],
      color: 'from-violet-500 to-purple-600',
      bgColor: 'bg-violet-50',
      borderColor: 'border-violet-200',
    },
  ];

  return (
    <section id="comment-ca-marche" className="py-24 lg:py-32 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-pattern-dots opacity-30" />
      <div className="absolute top-20 right-0 w-72 h-72 bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-secondary-500/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="section-badge">
            <Sparkles className="w-4 h-4" />
            Comment ça marche
          </span>
          <h2 className="section-title">
            Démarrez en <span className="gradient-text">4 étapes simples</span>
          </h2>
          <p className="section-description mt-4">
            Une prise en main rapide et intuitive pour gérer vos biens immobiliers comme un pro.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="relative">
          {/* Connection Line (Desktop) */}
          <div className="hidden lg:block absolute top-32 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-blue-200 via-primary-200 via-secondary-200 to-violet-200" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative"
              >
                {/* Step Card */}
                <div className={`relative bg-white rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-xl transition-all duration-500 border-2 ${step.borderColor} group hover:-translate-y-2`}>
                  {/* Step Number Badge */}
                  <div className={`absolute -top-4 left-6 w-10 h-10 bg-gradient-to-r ${step.color} rounded-xl flex items-center justify-center shadow-lg text-white font-bold text-sm`}>
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className={`w-16 h-16 ${step.bgColor} rounded-2xl flex items-center justify-center mb-6 mt-4 group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className={`w-8 h-8 bg-gradient-to-r ${step.color} bg-clip-text text-transparent`} style={{
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
                    }} />
                    <step.icon className={`w-8 h-8 text-transparent bg-gradient-to-r ${step.color}`} strokeWidth={2} stroke="url(#gradient)" />
                  </div>

                  {/* Icon with gradient color fix */}
                  <div className={`w-16 h-16 ${step.bgColor} rounded-2xl flex items-center justify-center mb-6 mt-4 group-hover:scale-110 transition-transform duration-300 relative overflow-hidden`}>
                    <div className={`absolute inset-0 bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                    <step.icon className="w-8 h-8 text-slate-700" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">{step.description}</p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {step.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle2 className={`w-4 h-4 text-transparent bg-gradient-to-r ${step.color} rounded-full`} style={{
                          background: `linear-gradient(to right, ${step.color.includes('blue') ? '#3b82f6, #4f46e5' : step.color.includes('primary') ? '#259B24, #10b981' : step.color.includes('secondary') ? '#FFD700, #f59e0b' : '#8b5cf6, #a855f7'})`,
                          WebkitBackgroundClip: 'text',
                        }} />
                        <CheckCircle2 className="w-4 h-4 text-primary-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Arrow (Mobile/Tablet) */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <ArrowRight className="w-6 h-6 text-slate-300 rotate-90" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16 lg:mt-20"
        >
          <div className="bg-gradient-to-r from-primary-500 to-emerald-500 rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                Prêt à révolutionner votre gestion immobilière ?
              </h3>
              <p className="text-white/90 mb-8 max-w-xl mx-auto">
                Rejoignez des centaines de gestionnaires béninois qui ont déjà simplifié leur quotidien avec Hope Gestion.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link 
                  to="/register" 
                  className="inline-flex items-center gap-2 bg-white text-primary-600 font-bold px-8 py-4 rounded-xl hover:bg-slate-50 transition-colors shadow-lg"
                >
                  Commencer gratuitement
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a 
                  href="#demo" 
                  className="inline-flex items-center gap-2 bg-white/20 backdrop-blur text-white font-bold px-8 py-4 rounded-xl hover:bg-white/30 transition-colors border border-white/30"
                >
                  Voir une démo
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
