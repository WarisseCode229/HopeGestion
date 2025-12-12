import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Kokou Agbeko',
      role: 'Propriétaire à Cotonou',
      avatar: 'K',
      content: "Hope Gestion Immobilière a transformé ma gestion locative. Les paiements Mobile Money sont un vrai plus pour mes locataires au Bénin. Je recommande vivement !",
      rating: 5,
    },
    {
      name: 'Amina Dossou',
      role: 'Gestionnaire Immobilier',
      avatar: 'A',
      content: "Enfin une solution adaptée au marché béninois ! La génération automatique des contrats nous fait gagner un temps précieux. L'interface est très intuitive.",
      rating: 5,
    },
    {
      name: 'Boris Houngbédji',
      role: 'Agent Immobilier à Porto-Novo',
      avatar: 'B',
      content: "Le système de tickets pour les réparations est génial. Je peux suivre toutes les interventions depuis mon téléphone. Mes clients sont ravis du suivi.",
      rating: 5,
    },
  ];

  return (
    <section id="temoignages" className="py-20 lg:py-32 bg-gradient-to-b from-base-100 to-base-200/50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-badge">Témoignages</span>
          <h2 className="section-title">
            Ce que disent nos{' '}
            <span className="gradient-text">utilisateurs</span>
          </h2>
          <p className="section-description">
            Découvrez les retours de professionnels qui utilisent Hope Gestion au quotidien
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-base-100 rounded-3xl p-8 shadow-soft hover:shadow-large transition-all duration-300 border border-base-200"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary-500/20 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-secondary-500 fill-secondary-500" />
                ))}
              </div>

              {/* Content */}
              <p className="text-base-content/80 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold">{testimonial.name}</div>
                  <div className="text-sm text-base-content/60">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl p-8 lg:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">500+</div>
              <div className="text-white/80">Biens gérés</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">200+</div>
              <div className="text-white/80">Utilisateurs actifs</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">98%</div>
              <div className="text-white/80">Satisfaction client</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">24/7</div>
              <div className="text-white/80">Support disponible</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
