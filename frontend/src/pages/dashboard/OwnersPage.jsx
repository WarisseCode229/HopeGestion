import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Phone, Mail, Building2, MoreVertical, Eye, Edit2, Trash2, MessageCircle } from 'lucide-react';

const OwnersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const owners = [
    { id: 1, name: 'Germain Ahouannou', email: 'g.ahouannou@email.com', phone: '+229 97 11 22 33', properties: 5, totalRent: 850000, avatar: 'G' },
    { id: 2, name: 'Clarisse Dossou-Yovo', email: 'c.dossou@email.com', phone: '+229 96 44 55 66', properties: 3, totalRent: 520000, avatar: 'C' },
    { id: 3, name: 'Mathieu Houessou', email: 'm.houessou@email.com', phone: '+229 95 77 88 99', properties: 8, totalRent: 1250000, avatar: 'M' },
    { id: 4, name: 'Solange Tchibozo', email: 's.tchibozo@email.com', phone: '+229 94 00 11 22', properties: 2, totalRent: 280000, avatar: 'S' },
  ];

  const filteredOwners = owners.filter(owner =>
    owner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    owner.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-display font-bold">Gestion des Propriétaires</h1>
          <p className="text-base-content/60">Gérez vos propriétaires partenaires</p>
        </div>
        <button className="btn btn-primary gap-2">
          <Plus className="w-5 h-5" />
          Ajouter un propriétaire
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Total Propriétaires</p>
          <p className="text-2xl font-bold">{owners.length}</p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Biens gérés</p>
          <p className="text-2xl font-bold text-primary-500">{owners.reduce((sum, o) => sum + o.properties, 0)}</p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Revenus totaux</p>
          <p className="text-2xl font-bold text-green-600">{owners.reduce((sum, o) => sum + o.totalRent, 0).toLocaleString()} FCFA</p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Moyenne/Propriétaire</p>
          <p className="text-2xl font-bold">{Math.round(owners.reduce((sum, o) => sum + o.properties, 0) / owners.length)} biens</p>
        </div>
      </div>

      <div className="bg-base-100 rounded-2xl p-4 shadow-soft border border-base-300/50">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
          <input
            type="text"
            placeholder="Rechercher un propriétaire..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10 max-w-md"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOwners.map((owner) => (
          <motion.div
            key={owner.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-base-100 rounded-2xl p-6 shadow-soft border border-base-300/50 card-hover"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {owner.avatar}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{owner.name}</h3>
                  <span className="text-sm text-base-content/60">Propriétaire</span>
                </div>
              </div>
              <div className="dropdown dropdown-end">
                <button className="btn btn-ghost btn-sm btn-circle">
                  <MoreVertical className="w-4 h-4" />
                </button>
                <ul className="dropdown-content menu p-2 shadow-lg bg-base-100 rounded-xl w-40">
                  <li><a><Eye className="w-4 h-4" /> Voir</a></li>
                  <li><a><Edit2 className="w-4 h-4" /> Modifier</a></li>
                  <li><a className="text-error"><Trash2 className="w-4 h-4" /> Supprimer</a></li>
                </ul>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-base-content/70">
                <Mail className="w-4 h-4" />
                <span>{owner.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-base-content/70">
                <Phone className="w-4 h-4" />
                <span>{owner.phone}</span>
              </div>
            </div>

            <div className="p-3 bg-base-200/50 rounded-xl mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-primary-500" />
                  <span className="font-medium">{owner.properties} biens</span>
                </div>
                <span className="font-semibold text-primary-500">{owner.totalRent.toLocaleString()} FCFA/mois</span>
              </div>
            </div>

            <div className="flex gap-2 pt-3 border-t border-base-200">
              <button className="btn btn-sm btn-outline flex-1 gap-1">
                <Phone className="w-4 h-4" />
                Appeler
              </button>
              <button className="btn btn-sm btn-primary flex-1 gap-1">
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default OwnersPage;
