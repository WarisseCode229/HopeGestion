import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, FileText, Calendar, Download, Eye, Edit2, Trash2, MoreVertical, AlertCircle, CheckCircle2, Clock } from 'lucide-react';

const ContractsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const contracts = [
    { id: 1, tenant: 'Kokou Mensah', property: 'Appartement F3 - Fidjrossè', startDate: '2024-01-15', endDate: '2025-01-14', rent: 150000, deposit: 300000, status: 'active' },
    { id: 2, tenant: 'Amina Dossou', property: 'Villa Luxe - Les Cocotiers', startDate: '2023-06-01', endDate: '2024-05-31', rent: 350000, deposit: 700000, status: 'expiring' },
    { id: 3, tenant: 'Boris Agbo', property: 'Appartement F2 - Akpakpa', startDate: '2024-03-01', endDate: '2025-02-28', rent: 85000, deposit: 170000, status: 'active' },
    { id: 4, tenant: 'Marie Houngbo', property: 'Bureau B12 - Ganhi', startDate: '2023-09-15', endDate: '2024-09-14', rent: 175000, deposit: 350000, status: 'expired' },
    { id: 5, tenant: 'Jean-Pierre Agbo', property: 'Duplex Familial - Calavi', startDate: '2024-02-01', endDate: '2025-01-31', rent: 220000, deposit: 440000, status: 'active' },
  ];

  const filteredContracts = contracts.filter(contract => {
    const matchesSearch = contract.tenant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.property.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || contract.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-700',
      expiring: 'bg-orange-100 text-orange-700',
      expired: 'bg-red-100 text-red-700',
    };
    const labels = { active: 'Actif', expiring: 'Expire bientôt', expired: 'Expiré' };
    const icons = { active: CheckCircle2, expiring: Clock, expired: AlertCircle };
    const Icon = icons[status];
    return (
      <span className={`status-badge ${styles[status]} flex items-center gap-1`}>
        <Icon className="w-3 h-3" />
        {labels[status]}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-display font-bold">Contrats & Baux</h1>
          <p className="text-base-content/60">Gérez vos contrats de location</p>
        </div>
        <button className="btn btn-primary gap-2">
          <Plus className="w-5 h-5" />
          Nouveau contrat
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Total Contrats</p>
          <p className="text-2xl font-bold">{contracts.length}</p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Actifs</p>
          <p className="text-2xl font-bold text-green-600">{contracts.filter(c => c.status === 'active').length}</p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Expirent bientôt</p>
          <p className="text-2xl font-bold text-orange-600">{contracts.filter(c => c.status === 'expiring').length}</p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Expirés</p>
          <p className="text-2xl font-bold text-red-600">{contracts.filter(c => c.status === 'expired').length}</p>
        </div>
      </div>

      <div className="bg-base-100 rounded-2xl p-4 shadow-soft border border-base-300/50">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
            <input
              type="text"
              placeholder="Rechercher un contrat..."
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
            <option value="expiring">Expirent bientôt</option>
            <option value="expired">Expirés</option>
          </select>
        </div>
      </div>

      <div className="bg-base-100 rounded-2xl shadow-soft border border-base-300/50 overflow-hidden">
        <table className="table w-full">
          <thead>
            <tr>
              <th>Locataire</th>
              <th>Bien</th>
              <th>Période</th>
              <th>Loyer</th>
              <th>Caution</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredContracts.map((contract) => (
              <tr key={contract.id} className="hover:bg-base-200/50">
                <td className="font-medium">{contract.tenant}</td>
                <td className="text-base-content/70">{contract.property}</td>
                <td>
                  <div className="flex items-center gap-1 text-sm">
                    <Calendar className="w-4 h-4 text-base-content/40" />
                    {new Date(contract.startDate).toLocaleDateString('fr-FR')} - {new Date(contract.endDate).toLocaleDateString('fr-FR')}
                  </div>
                </td>
                <td className="font-semibold">{contract.rent.toLocaleString()} FCFA</td>
                <td>{contract.deposit.toLocaleString()} FCFA</td>
                <td>{getStatusBadge(contract.status)}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <button className="btn btn-ghost btn-sm btn-circle" title="Télécharger PDF">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="btn btn-ghost btn-sm btn-circle" title="Voir">
                      <Eye className="w-4 h-4" />
                    </button>
                    <div className="dropdown dropdown-end">
                      <button className="btn btn-ghost btn-sm btn-circle">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                      <ul className="dropdown-content menu p-2 shadow-lg bg-base-100 rounded-xl w-40">
                        <li><a><Edit2 className="w-4 h-4" /> Modifier</a></li>
                        <li><a><FileText className="w-4 h-4" /> Renouveler</a></li>
                        <li><a className="text-error"><Trash2 className="w-4 h-4" /> Résilier</a></li>
                      </ul>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContractsPage;
