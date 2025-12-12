import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Ticket, AlertTriangle, CheckCircle2, Clock, User, Building2, Calendar, MessageSquare, X, Send } from 'lucide-react';

const TicketsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const tickets = [
    { id: 'TK-001', title: 'Fuite d\'eau salle de bain', description: 'Une fuite importante sous le lavabo de la salle de bain principale.', tenant: 'Kokou Mensah', property: 'Apt F3 - Fidjrossè', priority: 'high', status: 'open', createdAt: '2024-12-10', assignee: 'Technicien A' },
    { id: 'TK-002', title: 'Panne électrique cuisine', description: 'Les prises de la cuisine ne fonctionnent plus depuis hier.', tenant: 'Amina Dossou', property: 'Villa - Les Cocotiers', priority: 'high', status: 'in_progress', createdAt: '2024-12-09', assignee: 'Électricien B' },
    { id: 'TK-003', title: 'Serrure porte entrée défectueuse', description: 'La serrure de la porte d\'entrée est difficile à ouvrir.', tenant: 'Boris Agbo', property: 'Apt F2 - Akpakpa', priority: 'medium', status: 'resolved', createdAt: '2024-12-05', assignee: 'Serrurier C' },
    { id: 'TK-004', title: 'Climatisation en panne', description: 'Le climatiseur du salon ne refroidit plus.', tenant: 'Marie Houngbo', property: 'Bureau B12 - Ganhi', priority: 'medium', status: 'open', createdAt: '2024-12-08', assignee: null },
    { id: 'TK-005', title: 'Peinture écaillée chambre', description: 'La peinture s\'écaille sur un mur de la chambre principale.', tenant: 'Jean-Pierre Agbo', property: 'Duplex - Calavi', priority: 'low', status: 'open', createdAt: '2024-12-07', assignee: null },
  ];

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.tenant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || ticket.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || ticket.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getStatusBadge = (status) => {
    const config = {
      open: { class: 'bg-blue-100 text-blue-700', label: 'Ouvert', icon: AlertTriangle },
      in_progress: { class: 'bg-orange-100 text-orange-700', label: 'En cours', icon: Clock },
      resolved: { class: 'bg-green-100 text-green-700', label: 'Résolu', icon: CheckCircle2 },
    };
    const { class: className, label, icon: Icon } = config[status];
    return <span className={`status-badge ${className} flex items-center gap-1`}><Icon className="w-3 h-3" />{label}</span>;
  };

  const getPriorityBadge = (priority) => {
    const config = {
      high: { class: 'bg-red-100 text-red-700', label: 'Urgent' },
      medium: { class: 'bg-orange-100 text-orange-700', label: 'Normal' },
      low: { class: 'bg-gray-100 text-gray-700', label: 'Faible' },
    };
    return <span className={`status-badge ${config[priority].class}`}>{config[priority].label}</span>;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-display font-bold">Gestion des Tickets</h1>
          <p className="text-base-content/60">Suivez les demandes et interventions</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn btn-primary gap-2">
          <Plus className="w-5 h-5" />
          Nouveau ticket
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Total Tickets</p>
          <p className="text-2xl font-bold">{tickets.length}</p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Ouverts</p>
          <p className="text-2xl font-bold text-blue-600">{tickets.filter(t => t.status === 'open').length}</p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">En cours</p>
          <p className="text-2xl font-bold text-orange-600">{tickets.filter(t => t.status === 'in_progress').length}</p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <p className="text-sm text-base-content/60">Résolus</p>
          <p className="text-2xl font-bold text-green-600">{tickets.filter(t => t.status === 'resolved').length}</p>
        </div>
      </div>

      <div className="bg-base-100 rounded-2xl p-4 shadow-soft border border-base-300/50">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
            <input type="text" placeholder="Rechercher un ticket..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input-field pl-10" />
          </div>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="select select-bordered">
            <option value="all">Tous les statuts</option>
            <option value="open">Ouverts</option>
            <option value="in_progress">En cours</option>
            <option value="resolved">Résolus</option>
          </select>
          <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className="select select-bordered">
            <option value="all">Toutes priorités</option>
            <option value="high">Urgent</option>
            <option value="medium">Normal</option>
            <option value="low">Faible</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTickets.map((ticket) => (
          <motion.div key={ticket.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-base-100 rounded-2xl p-6 shadow-soft border border-base-300/50 card-hover">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs text-base-content/60 font-mono">{ticket.id}</span>
                <h3 className="font-bold text-lg mt-1">{ticket.title}</h3>
              </div>
              <div className="flex flex-col gap-2 items-end">
                {getPriorityBadge(ticket.priority)}
                {getStatusBadge(ticket.status)}
              </div>
            </div>

            <p className="text-sm text-base-content/70 mb-4 line-clamp-2">{ticket.description}</p>

            <div className="space-y-2 text-sm mb-4">
              <div className="flex items-center gap-2 text-base-content/70">
                <User className="w-4 h-4" />
                <span>{ticket.tenant}</span>
              </div>
              <div className="flex items-center gap-2 text-base-content/70">
                <Building2 className="w-4 h-4" />
                <span>{ticket.property}</span>
              </div>
              <div className="flex items-center gap-2 text-base-content/70">
                <Calendar className="w-4 h-4" />
                <span>{new Date(ticket.createdAt).toLocaleDateString('fr-FR')}</span>
              </div>
            </div>

            {ticket.assignee && (
              <div className="p-2 bg-primary-50 rounded-lg text-sm mb-4">
                <span className="text-base-content/60">Assigné à:</span> <span className="font-medium">{ticket.assignee}</span>
              </div>
            )}

            <div className="flex gap-2 pt-3 border-t border-base-200">
              <button className="btn btn-sm btn-outline flex-1">Voir détails</button>
              {ticket.status !== 'resolved' && (
                <button className="btn btn-sm btn-primary flex-1">
                  {ticket.status === 'open' ? 'Assigner' : 'Mettre à jour'}
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showAddModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowAddModal(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-base-100 rounded-2xl w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
              <div className="p-6 border-b border-base-200 flex items-center justify-between">
                <h2 className="text-xl font-bold">Nouveau ticket</h2>
                <button onClick={() => setShowAddModal(false)} className="btn btn-ghost btn-circle"><X className="w-5 h-5" /></button>
              </div>
              <form className="p-6 space-y-4">
                <div>
                  <label className="input-label">Titre</label>
                  <input type="text" className="input-field" placeholder="Ex: Fuite d'eau" />
                </div>
                <div>
                  <label className="input-label">Description</label>
                  <textarea className="textarea textarea-bordered w-full" rows={3} placeholder="Décrivez le problème..."></textarea>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Locataire</label>
                    <select className="select select-bordered w-full">
                      <option>Sélectionner...</option>
                      <option>Kokou Mensah</option>
                      <option>Amina Dossou</option>
                    </select>
                  </div>
                  <div>
                    <label className="input-label">Priorité</label>
                    <select className="select select-bordered w-full">
                      <option value="low">Faible</option>
                      <option value="medium">Normal</option>
                      <option value="high">Urgent</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-ghost">Annuler</button>
                  <button type="submit" className="btn btn-primary gap-2"><Send className="w-4 h-4" />Créer le ticket</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TicketsPage;
