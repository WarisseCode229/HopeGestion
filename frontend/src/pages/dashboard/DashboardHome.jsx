import { motion } from 'framer-motion';
import { 
  Building2, 
  Users, 
  CreditCard, 
  TrendingUp,
  TrendingDown,
  ArrowRight,
  FileText,
  AlertCircle,
  CheckCircle2,
  Clock,
  Calendar,
  MoreVertical
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const DashboardHome = () => {
  // Stats Data
  const stats = [
    {
      label: 'Total Biens',
      value: '24',
      change: '+3',
      changeType: 'increase',
      icon: Building2,
      color: 'primary',
    },
    {
      label: 'Locataires Actifs',
      value: '42',
      change: '+5',
      changeType: 'increase',
      icon: Users,
      color: 'secondary',
    },
    {
      label: 'Revenus du Mois',
      value: '2,450,000',
      suffix: 'FCFA',
      change: '+12%',
      changeType: 'increase',
      icon: CreditCard,
      color: 'success',
    },
    {
      label: 'Impayés',
      value: '385,000',
      suffix: 'FCFA',
      change: '-8%',
      changeType: 'decrease',
      icon: AlertCircle,
      color: 'error',
    },
  ];

  // Revenue Chart Data
  const revenueChartData = {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
    datasets: [
      {
        label: 'Revenus',
        data: [1800000, 2100000, 1950000, 2300000, 2150000, 2400000, 2200000, 2450000, 2600000, 2300000, 2550000, 2450000],
        borderColor: '#259B24',
        backgroundColor: 'rgba(37, 155, 36, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const revenueChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => (value / 1000000).toFixed(1) + 'M',
        },
      },
    },
  };

  // Occupancy Chart Data
  const occupancyChartData = {
    labels: ['Occupés', 'Vacants'],
    datasets: [
      {
        data: [18, 6],
        backgroundColor: ['#259B24', '#edf2f7'],
        borderWidth: 0,
      },
    ],
  };

  const occupancyChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
    cutout: '70%',
  };

  // Recent Payments
  const recentPayments = [
    { tenant: 'Kokou Mensah', property: 'Apt 101 - Cotonou', amount: '150,000', status: 'paid', date: 'Aujourd\'hui' },
    { tenant: 'Amina Dossou', property: 'Villa Fidjrossè', amount: '250,000', status: 'paid', date: 'Hier' },
    { tenant: 'Boris Agbo', property: 'Apt 205 - Akpakpa', amount: '85,000', status: 'pending', date: '10 Dec' },
    { tenant: 'Marie Houngbo', property: 'Bureau B12', amount: '175,000', status: 'overdue', date: '05 Dec' },
    { tenant: 'Jean Koffi', property: 'Apt 302 - Calavi', amount: '120,000', status: 'paid', date: '03 Dec' },
  ];

  // Recent Tickets
  const recentTickets = [
    { id: 'TK-001', title: 'Fuite d\'eau salle de bain', property: 'Apt 101', priority: 'high', status: 'open' },
    { id: 'TK-002', title: 'Panne électrique', property: 'Villa Fidjrossè', priority: 'medium', status: 'in_progress' },
    { id: 'TK-003', title: 'Serrure porte entrée', property: 'Apt 205', priority: 'low', status: 'resolved' },
  ];

  // Upcoming Events
  const upcomingEvents = [
    { type: 'contract', title: 'Fin de bail - Apt 101', date: '15 Dec 2025' },
    { type: 'payment', title: 'Loyer dû - Villa Fidjrossè', date: '01 Jan 2026' },
    { type: 'inspection', title: 'État des lieux - Apt 302', date: '20 Dec 2025' },
  ];

  const getStatusBadge = (status) => {
    const styles = {
      paid: 'status-paid',
      pending: 'status-pending',
      overdue: 'status-overdue',
      open: 'bg-blue-100 text-blue-700',
      in_progress: 'bg-orange-100 text-orange-700',
      resolved: 'bg-green-100 text-green-700',
    };
    const labels = {
      paid: 'Payé',
      pending: 'En attente',
      overdue: 'Retard',
      open: 'Ouvert',
      in_progress: 'En cours',
      resolved: 'Résolu',
    };
    return <span className={`status-badge ${styles[status]}`}>{labels[status]}</span>;
  };

  const getPriorityBadge = (priority) => {
    const styles = {
      high: 'bg-red-100 text-red-700',
      medium: 'bg-orange-100 text-orange-700',
      low: 'bg-gray-100 text-gray-700',
    };
    const labels = { high: 'Urgent', medium: 'Normal', low: 'Faible' };
    return <span className={`status-badge ${styles[priority]}`}>{labels[priority]}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-display font-bold">Tableau de bord</h1>
          <p className="text-base-content/60">Vue d'ensemble de votre activité</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="select select-bordered select-sm">
            <option>Ce mois</option>
            <option>Cette semaine</option>
            <option>Cette année</option>
          </select>
          <button className="btn btn-primary btn-sm gap-2">
            <FileText className="w-4 h-4" />
            Exporter
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="stat-card"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                stat.color === 'primary' ? 'bg-primary-100 text-primary-600' :
                stat.color === 'secondary' ? 'bg-secondary-100 text-secondary-600' :
                stat.color === 'success' ? 'bg-green-100 text-green-600' :
                'bg-red-100 text-red-600'
              }`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-sm ${
                stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.changeType === 'increase' ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span>{stat.change}</span>
              </div>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="flex items-center justify-between">
              <span className="stat-label">{stat.label}</span>
              {stat.suffix && <span className="text-xs text-base-content/60">{stat.suffix}</span>}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-base-100 rounded-2xl p-6 shadow-soft border border-base-300/50">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-lg">Revenus Mensuels</h3>
              <p className="text-sm text-base-content/60">Évolution sur l'année</p>
            </div>
            <button className="btn btn-ghost btn-sm">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
          <div className="h-72">
            <Line data={revenueChartData} options={revenueChartOptions} />
          </div>
        </div>

        {/* Occupancy Chart */}
        <div className="bg-base-100 rounded-2xl p-6 shadow-soft border border-base-300/50">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-lg">Taux d'Occupation</h3>
              <p className="text-sm text-base-content/60">Biens loués vs vacants</p>
            </div>
          </div>
          <div className="h-56 relative">
            <Doughnut data={occupancyChartData} options={occupancyChartOptions} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="text-3xl font-bold text-primary-500">75%</div>
              <div className="text-sm text-base-content/60">Occupés</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Payments */}
        <div className="lg:col-span-2 bg-base-100 rounded-2xl p-6 shadow-soft border border-base-300/50">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-lg">Paiements Récents</h3>
              <p className="text-sm text-base-content/60">Dernières transactions</p>
            </div>
            <a href="/dashboard/paiements" className="text-primary-500 text-sm font-medium hover:underline flex items-center gap-1">
              Voir tout <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr className="text-xs text-base-content/60 uppercase">
                  <th>Locataire</th>
                  <th>Bien</th>
                  <th>Montant</th>
                  <th>Statut</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentPayments.map((payment, index) => (
                  <tr key={index} className="hover:bg-base-200/50">
                    <td className="font-medium">{payment.tenant}</td>
                    <td className="text-base-content/70">{payment.property}</td>
                    <td className="font-semibold">{payment.amount} FCFA</td>
                    <td>{getStatusBadge(payment.status)}</td>
                    <td className="text-base-content/60">{payment.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar - Tickets & Events */}
        <div className="space-y-6">
          {/* Recent Tickets */}
          <div className="bg-base-100 rounded-2xl p-6 shadow-soft border border-base-300/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">Tickets Récents</h3>
              <a href="/dashboard/tickets" className="text-primary-500 text-sm font-medium hover:underline">
                Voir tout
              </a>
            </div>
            <div className="space-y-3">
              {recentTickets.map((ticket) => (
                <div key={ticket.id} className="p-3 bg-base-200/50 rounded-xl">
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-xs text-base-content/60">{ticket.id}</span>
                    {getPriorityBadge(ticket.priority)}
                  </div>
                  <p className="font-medium text-sm mb-1">{ticket.title}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-base-content/60">{ticket.property}</span>
                    {getStatusBadge(ticket.status)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-base-100 rounded-2xl p-6 shadow-soft border border-base-300/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">À venir</h3>
              <Calendar className="w-5 h-5 text-base-content/60" />
            </div>
            <div className="space-y-3">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    event.type === 'contract' ? 'bg-blue-500' :
                    event.type === 'payment' ? 'bg-green-500' : 'bg-orange-500'
                  }`} />
                  <div>
                    <p className="text-sm font-medium">{event.title}</p>
                    <p className="text-xs text-base-content/60">{event.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
