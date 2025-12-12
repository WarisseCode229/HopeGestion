import { motion } from 'framer-motion';
import { Star, Quote, MapPin, Building2, Sparkles } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Kokou Mensah',
      role: 'Gestionnaire Immobilier',
      location: 'Cotonou',
      company: 'Mensah Immobilier',
      avatar: 'KM',
      rating: 5,
      text: "Hope Gestion a complètement transformé ma façon de gérer mes 15 biens. Les paiements Mobile Money me font gagner un temps précieux. Plus de course pour récupérer les loyers !",
      highlight: 'Gain de temps considérable',
      color: 'from-primary-500 to-emerald-500',
    },
    {
      name: 'Amina Dossou',
      role: 'Propriétaire',
      location: 'Abomey-Calavi',
      company: '8 appartements',
      avatar: 'AD',
      rating: 5,
      text: "Enfin une solution adaptée au contexte béninois ! Les quittances automatiques en FCFA et les rappels SMS ont réduit mes impayés de 60%. Je recommande vivement.",
      highlight: '-60% d\'impayés',
      color: 'from-secondary-500 to-amber-500',
    },
    {
      name: 'Boris Agbo',
      role: 'Directeur Agence',
      location: 'Porto-Novo',
      company: 'Agbo & Fils Immobilier',
      avatar: 'BA',
      rating: 5,
      text: "Le dashboard et les statistiques nous permettent de prendre des décisions éclairées. Notre équipe de 5 personnes gère maintenant 50+ biens sans stress.",
      highlight: 'Gestion simplifiée',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      name: 'Marie Houngbo',
      role: 'Investisseuse',
      location: 'Parakou',
      company: '12 propriétés',
      avatar: 'MH',
      rating: 5,
      text: "J'habite à l'étranger et grâce à Hope Gestion, je peux suivre tous mes biens au Bénin en temps réel. Les notifications et rapports sont excellents.",
      highlight: 'Gestion à distance',
      color: 'from-violet-500 to-purple-600',
    },
  ];

  const stats = [
    { value: '500+', label: 'Biens gérés' },
    { value: '98%', label: 'Satisfaction client' },
    { value: '2M+', label: 'FCFA traités/mois' },
    { value: '24h', label: 'Support réponse' },
  ];

  return (
    <section id="temoignages" className="py-24 lg:py-32 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-pattern-dots opacity-20" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-500/5 rounded-full blur-3xl translate-x-1/2" />
      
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
            Témoignages
          </span>
          <h2 className="section-title">
            Ils nous font <span className="gradient-text">confiance</span>
          </h2>
          <p className="section-description mt-4">
            Découvrez ce que nos utilisateurs disent de leur expérience avec Hope Gestion.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-soft border border-slate-100">
              <div className="text-3xl lg:text-4xl font-extrabold text-primary-500 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="relative bg-white rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-xl transition-all duration-500 border border-slate-100 h-full">
                {/* Quote Icon */}
                <div className="absolute -top-3 -left-3">
                  <div className={`w-10 h-10 bg-gradient-to-r ${testimonial.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <Quote className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Highlight Badge */}
                <div className="flex justify-end mb-4">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r ${testimonial.color} text-white`}>
                    {testimonial.highlight}
                  </span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary-500 text-secondary-500" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-slate-600 leading-relaxed mb-6 text-base lg:text-lg">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                  <div className={`w-14 h-14 bg-gradient-to-r ${testimonial.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800">{testimonial.name}</h4>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {testimonial.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Building2 className="w-3 h-3" />
                        {testimonial.company}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-slate-500 mb-4">
            Rejoignez notre communauté grandissante de gestionnaires satisfaits
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="flex -space-x-3">
              {['KM', 'AD', 'BA', 'MH', '+'].map((avatar, i) => (
                <div key={i} className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 border-white ${
                  avatar === '+' 
                    ? 'bg-slate-200 text-slate-600' 
                    : 'bg-gradient-to-r from-primary-500 to-emerald-500 text-white'
                }`}>
                  {avatar === '+' ? '+50' : avatar}
                </div>
              ))}
            </div>
            <span className="text-sm text-slate-600 ml-2">utilisateurs actifs</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
