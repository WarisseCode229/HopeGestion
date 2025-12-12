import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { 
  Home, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight,
  User,
  Building,
  Phone,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const registerSchema = z.object({
  name: z.string().min(2, 'Nom minimum 2 caractères'),
  email: z.string().email('Email invalide'),
  phone: z.string().min(8, 'Numéro de téléphone invalide'),
  agency: z.string().min(2, 'Nom de l\'agence requis'),
  password: z.string().min(6, 'Mot de passe minimum 6 caractères'),
  confirmPassword: z.string(),
  terms: z.boolean().refine(val => val === true, 'Vous devez accepter les conditions'),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
});

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { register: registerUser } = useAuth();

  const selectedPlan = searchParams.get('plan') || 'starter';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const result = await registerUser({
        name: data.name,
        email: data.email,
        phone: data.phone,
        agency: data.agency,
        plan: selectedPlan,
      });
      if (result.success) {
        toast.success('Compte créé avec succès !');
        navigate('/dashboard');
      } else {
        toast.error(result.error || 'Erreur lors de la création du compte');
      }
    } catch (error) {
      toast.error('Une erreur est survenue');
    } finally {
      setIsLoading(false);
    }
  };

  const benefits = [
    'Essai gratuit de 14 jours',
    'Aucune carte de crédit requise',
    'Annulation à tout moment',
    'Support en français',
    'Paiements Mobile Money',
    'Données sécurisées',
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-base-100">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                <Home className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="font-display font-bold text-xl gradient-text">Hope Gestion</span>
                <span className="block text-sm text-base-content/60">Immobilière</span>
              </div>
            </Link>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-display font-bold mb-2">Créer un compte</h2>
            <p className="text-base-content/60">
              Commencez à gérer vos biens immobiliers
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name Field */}
            <div>
              <label className="input-label">Nom complet</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
                <input
                  type="text"
                  placeholder="Jean Koffi"
                  className={`input-field pl-12 ${errors.name ? 'border-error' : ''}`}
                  {...register('name')}
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-sm text-error">{errors.name.message}</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label className="input-label">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
                <input
                  type="email"
                  placeholder="votre@email.com"
                  className={`input-field pl-12 ${errors.email ? 'border-error' : ''}`}
                  {...register('email')}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-error">{errors.email.message}</p>
              )}
            </div>

            {/* Phone Field */}
            <div>
              <label className="input-label">Téléphone</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
                <input
                  type="tel"
                  placeholder="+229 97 00 00 00"
                  className={`input-field pl-12 ${errors.phone ? 'border-error' : ''}`}
                  {...register('phone')}
                />
              </div>
              {errors.phone && (
                <p className="mt-1 text-sm text-error">{errors.phone.message}</p>
              )}
            </div>

            {/* Agency Field */}
            <div>
              <label className="input-label">Nom de l'agence</label>
              <div className="relative">
                <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
                <input
                  type="text"
                  placeholder="Mon Agence Immobilière"
                  className={`input-field pl-12 ${errors.agency ? 'border-error' : ''}`}
                  {...register('agency')}
                />
              </div>
              {errors.agency && (
                <p className="mt-1 text-sm text-error">{errors.agency.message}</p>
              )}
            </div>

            {/* Password Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="input-label">Mot de passe</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••"
                    className={`input-field pl-12 pr-10 ${errors.password ? 'border-error' : ''}`}
                    {...register('password')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/40"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-error">{errors.password.message}</p>
                )}
              </div>

              <div>
                <label className="input-label">Confirmer</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="••••••"
                    className={`input-field pl-12 pr-10 ${errors.confirmPassword ? 'border-error' : ''}`}
                    {...register('confirmPassword')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/40"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-sm text-error">{errors.confirmPassword.message}</p>
                )}
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3">
              <input 
                type="checkbox" 
                id="terms" 
                className={`checkbox checkbox-primary checkbox-sm mt-1 ${errors.terms ? 'checkbox-error' : ''}`}
                {...register('terms')}
              />
              <label htmlFor="terms" className="text-sm text-base-content/70">
                J'accepte les{' '}
                <a href="#" className="text-primary-500 hover:underline">conditions d'utilisation</a>
                {' '}et la{' '}
                <a href="#" className="text-primary-500 hover:underline">politique de confidentialité</a>
              </label>
            </div>
            {errors.terms && (
              <p className="text-sm text-error">{errors.terms.message}</p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary-gradient flex items-center justify-center gap-2 py-4"
            >
              {isLoading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                <>
                  Créer mon compte
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Sign In Link */}
          <p className="text-center mt-6 text-base-content/60">
            Déjà un compte ?{' '}
            <Link to="/login" className="text-primary-500 font-semibold hover:underline">
              Se connecter
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Right Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-64 h-64 bg-white rounded-full" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-white rounded-full" />
        </div>

        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
              <Home className="w-7 h-7" />
            </div>
            <div>
              <span className="font-display font-bold text-xl">Hope Gestion</span>
              <span className="block text-sm text-white/80">Immobilière</span>
            </div>
          </Link>

          {/* Main Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4">
                Rejoignez la communauté Hope Gestion
              </h1>
              <p className="text-lg text-white/80">
                Des centaines de gestionnaires immobiliers au Bénin nous font confiance.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              {benefits.map((benefit) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-secondary-400" />
                  <span className="text-white/90">{benefit}</span>
                </motion.div>
              ))}
            </div>

            {/* Selected Plan */}
            {selectedPlan && (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <p className="text-sm text-white/70 mb-2">Plan sélectionné</p>
                <p className="text-2xl font-bold capitalize">{selectedPlan}</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <p className="text-sm text-white/60">
            🇧🇯 Conçu pour le marché béninois
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
