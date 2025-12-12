import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Mail, Phone } from 'lucide-react';

const CTA = () => {
  return (
    <section id="contact" className="py-20 lg:py-32 bg-base-100">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700 rounded-3xl p-8 lg:p-16 text-center text-white mb-16"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl lg:text-5xl font-display font-bold mb-6">
              Prêt à moderniser votre gestion immobilière ?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Rejoignez les centaines de propriétaires et gestionnaires qui font confiance à Hope Gestion Immobilière
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-white text-primary-600 font-semibold px-8 py-4 rounded-xl hover:bg-white/90 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Commencer gratuitement
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#demo"
                className="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-all duration-300"
              >
                Demander une démo
              </a>
            </div>
          </div>
        </motion.div>

        {/* Contact Info */}
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center p-6"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-primary-50 rounded-2xl flex items-center justify-center">
              <Phone className="w-8 h-8 text-primary-500" />
            </div>
            <h3 className="font-bold text-lg mb-2">Téléphone</h3>
            <p className="text-base-content/70">+229 97 00 00 00</p>
            <p className="text-sm text-base-content/50 mt-1">Lun - Ven, 8h - 18h</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center p-6"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-primary-50 rounded-2xl flex items-center justify-center">
              <Mail className="w-8 h-8 text-primary-500" />
            </div>
            <h3 className="font-bold text-lg mb-2">Email</h3>
            <p className="text-base-content/70">contact@hopegestion.bj</p>
            <p className="text-sm text-base-content/50 mt-1">Réponse sous 24h</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center p-6"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-primary-50 rounded-2xl flex items-center justify-center">
              <MessageCircle className="w-8 h-8 text-primary-500" />
            </div>
            <h3 className="font-bold text-lg mb-2">WhatsApp</h3>
            <p className="text-base-content/70">+229 97 00 00 00</p>
            <p className="text-sm text-base-content/50 mt-1">Support instantané</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
