import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Building, Bell, Lock, CreditCard, Palette, Globe, Mail, Phone, Camera, Save, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

const SettingsPage = () => {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);

  const tabs = [
    { id: 'profile', label: 'Profil', icon: User },
    { id: 'agency', label: 'Agence', icon: Building },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Sécurité', icon: Lock },
    { id: 'billing', label: 'Facturation', icon: CreditCard },
  ];

  const handleSave = () => {
    toast.success('Paramètres sauvegardés avec succès');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-display font-bold">Paramètres</h1>
        <p className="text-base-content/60">Gérez les paramètres de votre compte et de votre agence</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64 shrink-0">
          <div className="bg-base-100 rounded-2xl p-4 shadow-soft border border-base-300/50">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                    activeTab === tab.id
                      ? 'bg-primary-500 text-white'
                      : 'hover:bg-base-200 text-base-content/70'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="bg-base-100 rounded-2xl p-6 shadow-soft border border-base-300/50">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h2 className="text-xl font-bold">Informations du profil</h2>
                
                {/* Avatar */}
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-3xl">
                      {user?.name?.charAt(0) || 'U'}
                    </div>
                    <button className="absolute bottom-0 right-0 w-8 h-8 bg-base-100 border border-base-300 rounded-full flex items-center justify-center hover:bg-base-200">
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{user?.name || 'Utilisateur'}</h3>
                    <p className="text-base-content/60">{user?.role || 'Gestionnaire'}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Nom complet</label>
                    <input type="text" className="input-field" defaultValue={user?.name} />
                  </div>
                  <div>
                    <label className="input-label">Email</label>
                    <input type="email" className="input-field" defaultValue={user?.email} />
                  </div>
                  <div>
                    <label className="input-label">Téléphone</label>
                    <input type="tel" className="input-field" placeholder="+229 97 00 00 00" />
                  </div>
                  <div>
                    <label className="input-label">Rôle</label>
                    <select className="select select-bordered w-full">
                      <option>Gestionnaire</option>
                      <option>Administrateur</option>
                      <option>Agent</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button onClick={handleSave} className="btn btn-primary gap-2">
                    <Save className="w-4 h-4" />
                    Sauvegarder
                  </button>
                </div>
              </motion.div>
            )}

            {/* Agency Tab */}
            {activeTab === 'agency' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h2 className="text-xl font-bold">Informations de l'agence</h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Nom de l'agence</label>
                    <input type="text" className="input-field" defaultValue={user?.agency || 'Mon Agence'} />
                  </div>
                  <div>
                    <label className="input-label">Numéro IFU</label>
                    <input type="text" className="input-field" placeholder="0000000000000" />
                  </div>
                  <div>
                    <label className="input-label">Adresse</label>
                    <input type="text" className="input-field" placeholder="Adresse complète" />
                  </div>
                  <div>
                    <label className="input-label">Ville</label>
                    <input type="text" className="input-field" placeholder="Cotonou" />
                  </div>
                  <div>
                    <label className="input-label">Téléphone agence</label>
                    <input type="tel" className="input-field" placeholder="+229 21 00 00 00" />
                  </div>
                  <div>
                    <label className="input-label">Email agence</label>
                    <input type="email" className="input-field" placeholder="contact@agence.bj" />
                  </div>
                </div>

                <div>
                  <label className="input-label">Description</label>
                  <textarea className="textarea textarea-bordered w-full" rows={3} placeholder="Description de votre agence..."></textarea>
                </div>

                <div className="flex justify-end">
                  <button onClick={handleSave} className="btn btn-primary gap-2">
                    <Save className="w-4 h-4" />
                    Sauvegarder
                  </button>
                </div>
              </motion.div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h2 className="text-xl font-bold">Préférences de notifications</h2>
                
                <div className="space-y-4">
                  {[
                    { id: 'payment', label: 'Nouveaux paiements', desc: 'Recevoir une notification pour chaque paiement reçu' },
                    { id: 'ticket', label: 'Nouveaux tickets', desc: 'Être notifié des nouvelles demandes d\'intervention' },
                    { id: 'contract', label: 'Expiration de contrats', desc: 'Alertes 30 jours avant expiration des baux' },
                    { id: 'overdue', label: 'Paiements en retard', desc: 'Notifications pour les loyers impayés' },
                  ].map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-base-200/50 rounded-xl">
                      <div>
                        <p className="font-medium">{item.label}</p>
                        <p className="text-sm text-base-content/60">{item.desc}</p>
                      </div>
                      <input type="checkbox" className="toggle toggle-primary" defaultChecked />
                    </div>
                  ))}
                </div>

                <h3 className="font-bold text-lg pt-4">Canaux de notification</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-base-200/50 rounded-xl">
                    <Mail className="w-5 h-5 text-primary-500" />
                    <span>Email</span>
                    <input type="checkbox" className="toggle toggle-primary ml-auto" defaultChecked />
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-base-200/50 rounded-xl">
                    <Phone className="w-5 h-5 text-primary-500" />
                    <span>SMS</span>
                    <input type="checkbox" className="toggle toggle-primary ml-auto" />
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-base-200/50 rounded-xl">
                    <Globe className="w-5 h-5 text-primary-500" />
                    <span>WhatsApp</span>
                    <input type="checkbox" className="toggle toggle-primary ml-auto" defaultChecked />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button onClick={handleSave} className="btn btn-primary gap-2">
                    <Save className="w-4 h-4" />
                    Sauvegarder
                  </button>
                </div>
              </motion.div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h2 className="text-xl font-bold">Sécurité du compte</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="input-label">Mot de passe actuel</label>
                    <div className="relative">
                      <input type={showPassword ? 'text' : 'password'} className="input-field pr-10" />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/40"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="input-label">Nouveau mot de passe</label>
                    <input type="password" className="input-field" />
                  </div>
                  <div>
                    <label className="input-label">Confirmer le mot de passe</label>
                    <input type="password" className="input-field" />
                  </div>
                </div>

                <div className="p-4 bg-base-200/50 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Authentification à deux facteurs</p>
                      <p className="text-sm text-base-content/60">Ajoutez une couche de sécurité supplémentaire</p>
                    </div>
                    <button className="btn btn-outline btn-sm">Activer</button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button onClick={handleSave} className="btn btn-primary gap-2">
                    <Save className="w-4 h-4" />
                    Mettre à jour
                  </button>
                </div>
              </motion.div>
            )}

            {/* Billing Tab */}
            {activeTab === 'billing' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h2 className="text-xl font-bold">Facturation et abonnement</h2>
                
                <div className="p-6 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl text-white">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm opacity-80">Plan actuel</span>
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm">Professionnel</span>
                  </div>
                  <div className="text-3xl font-bold mb-2">35 000 FCFA/mois</div>
                  <p className="text-sm opacity-80">Prochain paiement le 1er janvier 2026</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 border border-base-300 rounded-xl">
                    <h4 className="font-bold mb-2">Utilisation</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Biens</span>
                        <span>24 / 25</span>
                      </div>
                      <div className="w-full bg-base-200 rounded-full h-2">
                        <div className="bg-primary-500 h-2 rounded-full" style={{ width: '96%' }}></div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 border border-base-300 rounded-xl">
                    <h4 className="font-bold mb-2">Stockage</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Documents</span>
                        <span>2.3 GB / 5 GB</span>
                      </div>
                      <div className="w-full bg-base-200 rounded-full h-2">
                        <div className="bg-primary-500 h-2 rounded-full" style={{ width: '46%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button className="btn btn-outline">Télécharger les factures</button>
                  <button className="btn btn-primary">Changer de plan</button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
