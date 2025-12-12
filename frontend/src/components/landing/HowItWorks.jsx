import { motion } from 'framer-motion';
import { UserPlus, Building, Zap, ArrowRight } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      icon: UserPlus,
      title: 'Créez votre compte',
      description: 'Inscription gratuite en moins de 2 minutes. Choisissez votre plan selon vos besoins.',
    },
    {
      number: '02',
      icon: Building,
      title: 'Ajoutez vos biens',
      description: 'Enregistrez vos propriétés, locataires et contrats de location en quelques clics.',
    },
    {
      number: '03',
      icon: Zap,
      title: 'Gérez en automatique',
      description: 'Laissez la plateforme automatiser vos paiements, documents et notifications.',
    },
  ];

  return (
    <section id="comment-ca-marche" className="py-20 lg:py-32 bg-gradient-to-b from-base-200/50 to-base-100">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-badge">Comment ça marche</span>
          <h2 className="section-title">
            Démarrez en{' '}
            <span className="gradient-text">3 étapes simples</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-1/2 w-full">
                  <div className="flex items-center justify-center">
                    <ArrowRight className="w-8 h-8 text-primary-500/30" />
                  </div>
                </div>
              )}

              <div className="text-center">
                {/* Step Number */}
                <div className="relative inline-block mb-6">
                  <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary-50 to-primary-100 rounded-3xl flex items-center justify-center relative">
                    <step.icon className="w-12 h-12 text-primary-500" />
                    <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {step.number}
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-base-content/70 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
