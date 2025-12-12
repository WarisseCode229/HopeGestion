import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, CreditCard, Download, Eye, MoreVertical, TrendingUp, TrendingDown, Calendar, Filter, Smartphone, Banknote } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const PaymentsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterMonth, setFilterMonth] = useState('all');

  const payments = [
    { id: 1, tenant: 'Kokou Mensah', property: 'Apt F3 - Fidjrossè', amount: 150000, date: '2024-12-10', method: 'momo', status: 'paid', receipt: 'REC-001' },
    { id: 2, tenant: 'Amina Dossou', property: 'Villa - Les Cocotiers', amount: 350000, date: '2024-12-09', method: 'moov', status: 'paid', receipt: 'REC-002' },
    { id: 3, tenant: 'Boris Agbo', property: 'Apt F2 - Akpakpa', amount: 85000, date: '2024-12-08', method: 'cash', status: 'pending', receipt: null },
    { id: 4, tenant: 'Marie Houngbo', property: 'Bureau B12 - Ganhi', amount: 175000, date: '2024-12-05', method: 'bank', status: 'overdue', receipt: null },
    { id: 5, tenant: 'Jean-Pierre Agbo', property: 'Duplex - Calavi', amount: 220000, date: '2024-12-03', method: 'momo', status: 'paid', receipt: 'REC-003' },
    { id: 6, tenant: 'Félicienne Sodji', property: 'Studio - Porto-Novo', amount: 65000, date: '2024-12-01', method: 'moov', status: 'paid', receipt: 'REC-004' },
  ];

  const chartData = {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
    datasets: [
      {
        label: 'Revenus (FCFA)',
        data: [1800000, 2100000, 1950000, 2300000, 2150000, 2400000, 2200000, 2450000, 2600000, 2300000, 2550000, 2450000],
        backgroundColor: '#259B24',
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { callback: (value) => (value / 1000000).toFixed(1) + 'M' },
      },
    },
  };

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.tenant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.property.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || payment.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    const styles = { paid: 'status-paid', pending: 'status-pending', overdue: 'status-overdue' };
    const labels = { paid: 'Payé', pending: 'En attente', overdue: 'Retard' };
    return <span className={`status-badge ${styles[status]}`}>{labels[status]}</span>;
  };

  const getMethodIcon = (method) => {
    const icons = { momo: '🟡 MTN', moov: '🔵 Moov', cash: '💵 Espèces', bank: '🏦 Virement' };
    return icons[method] || method;
  };

  const totalPaid = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
  const totalPending = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);
  const totalOverdue = payments.filter(p => p.status === 'overdue').reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-display font-bold">Gestion des Paiements</h1>
          <p className="text-base-content/60">Suivez les paiements et les encaissements</p>
        </div>
        <button className="btn btn-primary gap-2">
          <Plus className="w-5 h-5" />
          Enregistrer un paiement
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <div className="flex items-center justify-between mb-2">
            <CreditCard className="w-8 h-8 text-green-500" />
            <span className="text-green-500 text-sm flex items-center"><TrendingUp className="w-4 h-4 mr-1" />+12%</span>
          </div>
          <p className="text-2xl font-bold">{totalPaid.toLocaleString()}</p>
          <p className="text-sm text-base-content/60">FCFA Encaissés</p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-8 h-8 text-orange-500" />
          </div>
          <p className="text-2xl font-bold">{totalPending.toLocaleString()}</p>
          <p className="text-sm text-base-content/60">FCFA En attente</p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <div className="flex items-center justify-between mb-2">
            <TrendingDown className="w-8 h-8 text-red-500" />
          </div>
          <p className="text-2xl font-bold">{totalOverdue.toLocaleString()}</p>
          <p className="text-sm text-base-content/60">FCFA Impayés</p>
        </div>
        <div className="bg-base-100 rounded-xl p-4 border border-base-300/50">
          <div className="flex items-center justify-between mb-2">
            <Smartphone className="w-8 h-8 text-primary-500" />
          </div>
          <p className="text-2xl font-bold">{payments.filter(p => p.method === 'momo' || p.method === 'moov').length}</p>
          <p className="text-sm text-base-content/60">Via Mobile Money</p>
        </div>
      </div>

      <div className="bg-base-100 rounded-2xl p-6 shadow-soft border border-base-300/50">
        <h3 className="font-bold text-lg mb-4">Revenus Mensuels</h3>
        <div className="h-64">
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>

      <div className="bg-base-100 rounded-2xl p-4 shadow-soft border border-base-300/50">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
            <input
              type="text"
              placeholder="Rechercher un paiement..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="select select-bordered min-w-[150px]">
            <option value="all">Tous les statuts</option>
            <option value="paid">Payés</option>
            <option value="pending">En attente</option>
            <option value="overdue">Retard</option>
          </select>
        </div>
      </div>

      <div className="bg-base-100 rounded-2xl shadow-soft border border-base-300/50 overflow-hidden">
        <table className="table w-full">
          <thead>
            <tr>
              <th>Locataire</th>
              <th>Bien</th>
              <th>Montant</th>
              <th>Date</th>
              <th>Méthode</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map((payment) => (
              <tr key={payment.id} className="hover:bg-base-200/50">
                <td className="font-medium">{payment.tenant}</td>
                <td className="text-base-content/70">{payment.property}</td>
                <td className="font-semibold">{payment.amount.toLocaleString()} FCFA</td>
                <td>{new Date(payment.date).toLocaleDateString('fr-FR')}</td>
                <td>{getMethodIcon(payment.method)}</td>
                <td>{getStatusBadge(payment.status)}</td>
                <td>
                  <div className="flex items-center gap-2">
                    {payment.receipt && (
                      <button className="btn btn-ghost btn-sm btn-circle" title="Télécharger quittance">
                        <Download className="w-4 h-4" />
                      </button>
                    )}
                    <button className="btn btn-ghost btn-sm btn-circle" title="Voir détails">
                      <Eye className="w-4 h-4" />
                    </button>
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

export default PaymentsPage;
