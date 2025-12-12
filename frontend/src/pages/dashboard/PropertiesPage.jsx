import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  Building2, 
  MapPin, 
  Edit2, 
  Trash2, 
  Eye,
  MoreVertical,
  Grid,
  List,
  X,
  Upload,
  Home,
  Store,
  Briefcase
} from 'lucide-react';
import toast from 'react-hot-toast';

const PropertiesPage = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Sample properties data
  const [properties] = useState([
    {
      id: 1,
      name: 'Appartement F3 Moderne',
      type: 'apartment',
      address: 'Quartier Fidjrossè, Cotonou',
      price: 150000,
      status: 'occupied',
      tenant: 'Kokou Mensah',
      rooms: 3,
      area: 85,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
    },
    {
      id: 2,
      name: 'Villa Luxe avec Piscine',
      type: 'villa',
      address: 'Les Cocotiers, Cotonou',
      price: 350000,
      status: 'occupied',
      tenant: 'Amina Dossou',
      rooms: 5,
      area: 250,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=300&fit=crop',
    },
    {
      id: 3,
      name: 'Studio Étudiant',
      type: 'studio',
      address: 'Akpakpa, Cotonou',
      price: 45000,
      status: 'vacant',
      tenant: null,
      rooms: 1,
      area: 25,
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop',
    },
    {
      id: 4,
      name: 'Bureau Commercial',
      type: 'office',
      address: 'Ganhi, Cotonou',
      price: 200000,
      status: 'occupied',
      tenant: 'SARL Tech Solutions',
      rooms: 4,
      area: 120,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop',
    },
    {
      id: 5,
      name: 'Magasin Centre-ville',
      type: 'shop',
      address: 'Avenue Steinmetz, Cotonou',
      price: 175000,
      status: 'vacant',
      tenant: null,
      rooms: 1,
      area: 60,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
    },
    {
      id: 6,
      name: 'Duplex Familial',
      type: 'apartment',
      address: 'Calavi, Abomey-Calavi',
      price: 220000,
      status: 'occupied',
      tenant: 'Jean-Pierre Agbo',
      rooms: 4,
      area: 150,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
    },
  ]);

  const propertyTypes = [
    { value: 'apartment', label: 'Appartement', icon: Building2 },
    { value: 'villa', label: 'Villa', icon: Home },
    { value: 'studio', label: 'Studio', icon: Building2 },
    { value: 'office', label: 'Bureau', icon: Briefcase },
    { value: 'shop', label: 'Magasin', icon: Store },
  ];

  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || property.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getTypeLabel = (type) => {
    const found = propertyTypes.find(t => t.value === type);
    return found ? found.label : type;
  };

  const getStatusBadge = (status) => {
    if (status === 'occupied') {
      return <span className="status-badge status-occupied">Occupé</span>;
    }
    return <span className="status-badge status-vacant">Vacant</span>;
  };

  const handleDelete = (id) => {
    toast.success('Bien supprimé avec succès');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-display font-bold">Gestion des Biens</h1>
          <p className="text-base-content/60">Gérez votre portefeuille immobilier</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary gap-2"
        >
          <Plus className="w-5 h-5" />
          Ajouter un bien
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-base-100 rounded-2xl p-4 shadow-soft border border-base-300/50">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
            <input
              type="text"
              placeholder="Rechercher un bien..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>

          {/* Filter by Status */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="select select-bordered min-w-[150px]"
          >
            <option value="all">Tous les statuts</option>
            <option value="occupied">Occupés</option>
            <option value="vacant">Vacants</option>
          </select>

          {/* View Toggle */}
          <div className="flex items-center gap-2 bg-base-200 rounded-xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-base-100 shadow' : ''}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-base-100 shadow' : ''}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Total Biens</p>
          <p className="text-2xl font-bold">{properties.length}</p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Occupés</p>
          <p className="text-2xl font-bold text-primary-500">
            {properties.filter(p => p.status === 'occupied').length}
          </p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Vacants</p>
          <p className="text-2xl font-bold text-secondary-500">
            {properties.filter(p => p.status === 'vacant').length}
          </p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Revenus Mensuels</p>
          <p className="text-2xl font-bold text-green-600">
            {properties.filter(p => p.status === 'occupied').reduce((sum, p) => sum + p.price, 0).toLocaleString()} FCFA
          </p>
        </div>
      </div>

      {/* Properties Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-base-100 rounded-2xl overflow-hidden shadow-soft border border-base-300/50 card-hover"
            >
              {/* Image */}
              <div className="relative h-48">
                <img 
                  src={property.image} 
                  alt={property.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  {getStatusBadge(property.status)}
                </div>
                <div className="absolute top-3 right-3">
                  <div className="dropdown dropdown-end">
                    <button className="btn btn-circle btn-sm bg-white/90 border-0 hover:bg-white">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    <ul className="dropdown-content menu p-2 shadow-lg bg-base-100 rounded-xl w-40">
                      <li><a><Eye className="w-4 h-4" /> Voir</a></li>
                      <li><a><Edit2 className="w-4 h-4" /> Modifier</a></li>
                      <li><a className="text-error" onClick={() => handleDelete(property.id)}><Trash2 className="w-4 h-4" /> Supprimer</a></li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-lg">{property.name}</h3>
                  <span className="text-xs bg-base-200 px-2 py-1 rounded-full">
                    {getTypeLabel(property.type)}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-base-content/60 mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{property.address}</span>
                </div>

                <div className="flex items-center gap-4 text-sm text-base-content/60 mb-4">
                  <span>{property.rooms} pièces</span>
                  <span>•</span>
                  <span>{property.area} m²</span>
                </div>

                {property.tenant && (
                  <div className="text-sm mb-4 p-2 bg-primary-50 rounded-lg">
                    <span className="text-base-content/60">Locataire:</span>{' '}
                    <span className="font-medium">{property.tenant}</span>
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-base-200">
                  <div>
                    <span className="text-2xl font-bold text-primary-500">
                      {property.price.toLocaleString()}
                    </span>
                    <span className="text-sm text-base-content/60"> FCFA/mois</span>
                  </div>
                  <button className="btn btn-primary btn-sm">Détails</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-base-100 rounded-2xl shadow-soft border border-base-300/50 overflow-hidden">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Bien</th>
                <th>Type</th>
                <th>Adresse</th>
                <th>Locataire</th>
                <th>Prix</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProperties.map((property) => (
                <tr key={property.id} className="hover:bg-base-200/50">
                  <td>
                    <div className="flex items-center gap-3">
                      <img src={property.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                      <span className="font-medium">{property.name}</span>
                    </div>
                  </td>
                  <td>{getTypeLabel(property.type)}</td>
                  <td className="text-base-content/70">{property.address}</td>
                  <td>{property.tenant || '-'}</td>
                  <td className="font-semibold">{property.price.toLocaleString()} FCFA</td>
                  <td>{getStatusBadge(property.status)}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button className="btn btn-ghost btn-sm btn-circle">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="btn btn-ghost btn-sm btn-circle">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(property.id)}
                        className="btn btn-ghost btn-sm btn-circle text-error"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Property Modal */}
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
                <h2 className="text-xl font-bold">Ajouter un nouveau bien</h2>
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
                    <label className="input-label">Nom du bien</label>
                    <input type="text" className="input-field" placeholder="Ex: Appartement F3 Moderne" />
                  </div>
                  <div>
                    <label className="input-label">Type de bien</label>
                    <select className="select select-bordered w-full">
                      {propertyTypes.map(type => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="input-label">Adresse complète</label>
                  <input type="text" className="input-field" placeholder="Quartier, Ville" />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="input-label">Nombre de pièces</label>
                    <input type="number" className="input-field" placeholder="3" />
                  </div>
                  <div>
                    <label className="input-label">Surface (m²)</label>
                    <input type="number" className="input-field" placeholder="85" />
                  </div>
                  <div>
                    <label className="input-label">Loyer mensuel (FCFA)</label>
                    <input type="number" className="input-field" placeholder="150000" />
                  </div>
                </div>

                <div>
                  <label className="input-label">Description</label>
                  <textarea className="textarea textarea-bordered w-full" rows={3} placeholder="Description du bien..."></textarea>
                </div>

                <div>
                  <label className="input-label">Photos du bien</label>
                  <div className="border-2 border-dashed border-base-300 rounded-xl p-8 text-center hover:border-primary-500 transition-colors cursor-pointer">
                    <Upload className="w-10 h-10 mx-auto mb-2 text-base-content/40" />
                    <p className="text-base-content/60">Glissez vos images ici ou cliquez pour parcourir</p>
                    <p className="text-xs text-base-content/40 mt-1">PNG, JPG jusqu'à 10MB</p>
                  </div>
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
                    Enregistrer le bien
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

export default PropertiesPage;
