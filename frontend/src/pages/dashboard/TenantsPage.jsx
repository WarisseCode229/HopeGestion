import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Users, 
  Phone, 
  Mail, 
  MapPin, 
  Edit2, 
  Trash2, 
  Eye,
  MoreVertical,
  X,
  Building2,
  Calendar,
  CreditCard,
  FileText,
  MessageCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

const TenantsPage = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const [tenants] = useState([
    {
      id: 1,
      name: 'Kokou Mensah',
      email: 'kokou.mensah@email.com',
      phone: '+229 97 12 34 56',
      property: 'Appartement F3 - Fidjrossè',
      rentAmount: 150000,
      startDate: '2024-01-15',
      status: 'active',
      paymentStatus: 'paid',
      avatar: 'K',
    },
    {
      id: 2,
      name: 'Amina Dossou',
      email: 'amina.dossou@email.com',
      phone: '+229 96 78 90 12',
      property: 'Villa Luxe - Les Cocotiers',
      rentAmount: 350000,
      startDate: '2023-06-01',
      status: 'active',
      paymentStatus: 'paid',
      avatar: 'A',
    },
    {
      id: 3,
      name: 'Boris Agbo',
      email: 'boris.agbo@email.com',
      phone: '+229 95 45 67 89',
      property: 'Appartement F2 - Akpakpa',
      rentAmount: 85000,
      startDate: '2024-03-01',
      status: 'active',
      paymentStatus: 'pending',
      avatar: 'B',
    },
    {
      id: 4,
      name: 'Marie Houngbo',
      email: 'marie.houngbo@email.com',
      phone: '+229 94 32 10 98',
      property: 'Bureau B12 - Ganhi',
      rentAmount: 175000,
      startDate: '2023-09-15',
      status: 'active',
      paymentStatus: 'overdue',
      avatar: 'M',
    },
    {
      id: 5,
      name: 'Jean-Pierre Agbo',
      email: 'jp.agbo@email.com',
      phone: '+229 97 65 43 21',
      property: 'Duplex Familial - Calavi',
      rentAmount: 220000,
      startDate: '2024-02-01',
      status: 'active',
      paymentStatus: 'paid',
      avatar: 'J',
    },
    {
      id: 6,
      name: 'Félicienne Sodji',
      email: 'f.sodji@email.com',
      phone: '+229 96 11 22 33',
      property: 'Aucun',
      rentAmount: 0,
      startDate: null,
      status: 'inactive',
      paymentStatus: null,
      avatar: 'F',
    },
  ]);

  const filteredTenants = tenants.filter(tenant => {
    const matchesSearch = tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tenant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tenant.property.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || tenant.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getPaymentStatusBadge = (status) => {
    const styles = {
      paid: 'status-paid',
      pending: 'status-pending',
      overdue: 'status-overdue',
    };
    const labels = {
      paid: 'À jour',
      pending: 'En attente',
      overdue: 'Retard',
    };
    if (!status) return null;
    return <span className={`status-badge ${styles[status]}`}>{labels[status]}</span>;
  };

  const getStatusBadge = (status) => {
    if (status === 'active') {
      return <span className="status-badge status-occupied">Actif</span>;
    }
    return <span className="status-badge bg-gray-100 text-gray-700">Inactif</span>;
  };

  const handleDelete = (id) => {
    toast.success('Locataire supprimé avec succès');
  };

  const handleContact = (type, tenant) => {
    if (type === 'phone') {
      window.open(`tel:${tenant.phone}`);
    } else if (type === 'email') {
      window.open(`mailto:${tenant.email}`);
    } else if (type === 'whatsapp') {
      window.open(`https://wa.me/${tenant.phone.replace(/\s/g, '')}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-display font-bold">Gestion des Locataires</h1>
          <p className="text-base-content/60">Gérez vos locataires et leurs informations</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary gap-2"
        >
          <Plus className="w-5 h-5" />
          Ajouter un locataire
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Total Locataires</p>
          <p className="text-2xl font-bold">{tenants.length}</p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Actifs</p>
          <p className="text-2xl font-bold text-primary-500">
            {tenants.filter(t => t.status === 'active').length}
          </p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">À jour</p>
          <p className="text-2xl font-bold text-green-600">
            {tenants.filter(t => t.paymentStatus === 'paid').length}
          </p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">En retard</p>
          <p className="text-2xl font-bold text-red-600">
            {tenants.filter(t => t.paymentStatus === 'overdue').length}
          </p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-base-100 rounded-2xl p-4 shadow-soft border border-base-300/50">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
            <input
              type="text"
              placeholder="Rechercher un locataire..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="select select-bordered min-w-[150px]"
          >
            <option value="all">Tous les statuts</option>
            <option value="active">Actifs</option>
            <option value="inactive">Inactifs</option>
          </select>
        </div>
      </div>

      {/* Tenants List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTenants.map((tenant) => (
          <motion.div
            key={tenant.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-base-100 rounded-2xl p-6 shadow-soft border border-base-300/50 card-hover"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {tenant.avatar}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{tenant.name}</h3>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(tenant.status)}
                    {getPaymentStatusBadge(tenant.paymentStatus)}
                  </div>
                </div>
              </div>
              <div className="dropdown dropdown-end">
                <button className="btn btn-ghost btn-sm btn-circle">
                  <MoreVertical className="w-4 h-4" />
                </button>
                <ul className="dropdown-content menu p-2 shadow-lg bg-base-100 rounded-xl w-40">
                  <li><a><Eye className="w-4 h-4" /> Voir</a></li>
                  <li><a><Edit2 className="w-4 h-4" /> Modifier</a></li>
                  <li><a><FileText className="w-4 h-4" /> Contrat</a></li>
                  <li><a className="text-error" onClick={() => handleDelete(tenant.id)}><Trash2 className="w-4 h-4" /> Supprimer</a></li>
                </ul>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-base-content/70">
                <Mail className="w-4 h-4" />
                <span>{tenant.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-base-content/70">
                <Phone className="w-4 h-4" />
                <span>{tenant.phone}</span>
              </div>
            </div>

            {/* Property Info */}
            {tenant.property !== 'Aucun' && (
              <div className="p-3 bg-base-200/50 rounded-xl mb-4">
                <div className="flex items-center gap-2 text-sm mb-1">
                  <Building2 className="w-4 h-4 text-primary-500" />
                  <span className="font-medium">{tenant.property}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-base-content/60">
                    <Calendar className="w-3 h-3" />
                    <span>Depuis {new Date(tenant.startDate).toLocaleDateString('fr-FR')}</span>
                  </div>
                  <div className="flex items-center gap-1 font-semibold text-primary-500">
                    <CreditCard className="w-3 h-3" />
                    <span>{tenant.rentAmount.toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-2 pt-3 border-t border-base-200">
              <button 
                onClick={() => handleContact('phone', tenant)}
                className="btn btn-sm btn-outline flex-1 gap-1"
              >
                <Phone className="w-4 h-4" />
                Appeler
              </button>
              <button 
                onClick={() => handleContact('whatsapp', tenant)}
                className="btn btn-sm btn-primary flex-1 gap-1"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Tenant Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-base-100 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-base-200 flex items-center justify-between">
                <h2 className="text-xl font-bold">Ajouter un nouveau locataire</h2>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="btn btn-ghost btn-circle"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form className="p-6 space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Nom complet</label>
                    <input type="text" className="input-field" placeholder="Ex: Jean Koffi" />
                  </div>
                  <div>
                    <label className="input-label">Email</label>
                    <input type="email" className="input-field" placeholder="email@exemple.com" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Téléphone</label>
                    <input type="tel" className="input-field" placeholder="+229 97 00 00 00" />
                  </div>
                  <div>
                    <label className="input-label">Pièce d'identité</label>
                    <input type="text" className="input-field" placeholder="Numéro CIP/Passeport" />
                  </div>
                </div>

                <div>
                  <label className="input-label">Adresse personnelle</label>
                  <input type="text" className="input-field" placeholder="Adresse complète" />
                </div>

                <div>
                  <label className="input-label">Bien à louer (optionnel)</label>
                  <select className="select select-bordered w-full">
                    <option value="">Sélectionner un bien...</option>
                    <option value="1">Studio Étudiant - Akpakpa</option>
                    <option value="2">Magasin Centre-ville</option>
                  </select>
                </div>

                <div>
                  <label className="input-label">Notes</label>
                  <textarea className="textarea textarea-bordered w-full" rows={3} placeholder="Notes additionnelles..."></textarea>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <button 
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="btn btn-ghost"
                  >
                    Annuler
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Enregistrer
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TenantsPage;
