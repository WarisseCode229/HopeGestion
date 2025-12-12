# 🏠 Hope Gestion Immobilière

<div align="center">

![Hope Gestion Logo](https://img.shields.io/badge/Hope_Gestion-Immobilière-259B24?style=for-the-badge&logo=home&logoColor=white)

**La première plateforme PropTech béninoise pour une gestion moderne et automatisée de vos biens immobiliers.**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-4169E1?style=flat-square&logo=postgresql)](https://www.postgresql.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![DaisyUI](https://img.shields.io/badge/DaisyUI-4.0-5A0EF8?style=flat-square)](https://daisyui.com/)

</div>

---

## 📋 Table des matières

- [À propos](#-à-propos)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies](#-technologies)
- [Installation](#-installation)
- [Structure du projet](#-structure-du-projet)
- [API Documentation](#-api-documentation)
- [Captures d'écran](#-captures-décran)
- [Roadmap](#-roadmap)
- [Contribution](#-contribution)
- [Licence](#-licence)

---

## 🎯 À propos

**Hope Gestion Immobilière** est une plateforme SaaS (Software as a Service) conçue spécifiquement pour le marché immobilier béninois. Elle permet aux gestionnaires immobiliers, propriétaires et agences de digitaliser leur gestion locative avec des fonctionnalités adaptées au contexte local :

- 💳 **Paiements Mobile Money** (MTN Mobile Money, Moov Money)
- 🇧🇯 **Monnaie locale** (FCFA)
- 📄 **Documents conformes** à la législation béninoise
- 📱 **Interface responsive** adaptée aux utilisateurs mobiles

### Problèmes résolus

1. ✅ Gestion manuelle et dispersée des biens immobiliers
2. ✅ Difficultés de suivi des paiements et des impayés
3. ✅ Absence d'outils adaptés au marché béninois
4. ✅ Communication inefficace avec les locataires
5. ✅ Génération fastidieuse des documents (contrats, quittances)

---

## ✨ Fonctionnalités

### 🏢 Gestion des Biens
- Ajout et gestion de tous types de biens (appartements, villas, bureaux, magasins)
- Galerie photos et documents
- Géolocalisation des biens
- Suivi du statut (vacant, occupé, en maintenance)

### 👥 Gestion des Locataires
- Base de données complète des locataires
- Historique des paiements par locataire
- Communication via WhatsApp/SMS
- Documents numérisés

### 📝 Contrats & Baux
- Génération automatique de contrats
- Suivi des échéances de renouvellement
- Alertes avant expiration
- Conformité légale béninoise

### 💰 Gestion des Paiements
- Paiements Mobile Money (MTN, Moov)
- Génération automatique de quittances
- Suivi des impayés
- Rapports financiers

### 🎫 Tickets & Maintenance
- Gestion des plaintes et demandes
- Assignation aux techniciens
- Suivi en temps réel
- Notifications automatiques

### 📊 Tableau de bord
- KPIs en temps réel
- Graphiques interactifs
- Taux d'occupation
- Revenus et impayés

---

## 🛠 Technologies

### Frontend
| Technologie | Version | Description |
|-------------|---------|-------------|
| React | 18.x | Bibliothèque UI |
| Vite | 5.x | Build tool |
| TailwindCSS | 3.4.x | Framework CSS |
| DaisyUI | 4.x | Composants UI |
| React Router | 6.x | Routing |
| Framer Motion | 10.x | Animations |
| Chart.js | 4.x | Graphiques |
| Lucide React | - | Icônes |

### Backend
| Technologie | Version | Description |
|-------------|---------|-------------|
| Node.js | 18.x | Runtime |
| Express | 4.x | Framework web |
| PostgreSQL | 15.x | Base de données |
| Sequelize | 6.x | ORM |
| JWT | - | Authentification |
| bcryptjs | - | Cryptage |

---

## 🚀 Installation

### Prérequis

- Node.js 18+ installé
- PostgreSQL 15+ installé et configuré
- npm ou yarn

### 1. Cloner le projet

```bash
git clone https://github.com/votre-repo/hope-gestion-immo.git
cd hope-gestion-immo
```

### 2. Configuration de la base de données

```sql
-- Créer la base de données PostgreSQL
CREATE DATABASE hope_gestion_db;
CREATE USER hope_user WITH PASSWORD 'votre_mot_de_passe';
GRANT ALL PRIVILEGES ON DATABASE hope_gestion_db TO hope_user;
```

### 3. Configuration du Backend

```bash
cd backend

# Copier le fichier de configuration
cp .env.example .env

# Modifier les variables d'environnement
nano .env

# Installer les dépendances
npm install

# Démarrer le serveur
npm run dev
```

**Variables d'environnement (.env) :**

```env
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hope_gestion_db
DB_USER=postgres
DB_PASSWORD=votre_mot_de_passe
JWT_SECRET=votre_cle_secrete_jwt
FRONTEND_URL=http://localhost:5173
```

### 4. Configuration du Frontend

```bash
cd ../frontend

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

### 5. Accéder à l'application

- **Frontend** : http://localhost:5173
- **Backend API** : http://localhost:5000/api
- **Health Check** : http://localhost:5000/api/health

---

## 📁 Structure du projet

```
hope-gestion-immo/
├── frontend/                   # Application React
│   ├── public/
│   ├── src/
│   │   ├── assets/            # Images, fonts
│   │   ├── components/        # Composants réutilisables
│   │   │   ├── common/        # Boutons, inputs, etc.
│   │   │   ├── landing/       # Composants landing page
│   │   │   ├── auth/          # Composants authentification
│   │   │   ├── dashboard/     # Composants dashboard
│   │   │   └── layout/        # Layouts (sidebar, header)
│   │   ├── context/           # Context API (Auth)
│   │   ├── hooks/             # Custom hooks
│   │   ├── pages/             # Pages de l'application
│   │   │   ├── dashboard/     # Pages du dashboard
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── RegisterPage.jsx
│   │   ├── services/          # Appels API
│   │   ├── utils/             # Fonctions utilitaires
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── backend/                    # API Node.js
│   ├── config/
│   │   └── database.js        # Configuration PostgreSQL
│   ├── controllers/           # Logique métier
│   │   ├── authController.js
│   │   ├── propertyController.js
│   │   ├── tenantController.js
│   │   ├── paymentController.js
│   │   └── ticketController.js
│   ├── middleware/
│   │   └── auth.js            # JWT middleware
│   ├── models/
│   │   └── index.js           # Modèles Sequelize
│   ├── routes/
│   │   └── index.js           # Routes API
│   ├── services/              # Services métier
│   ├── utils/                 # Utilitaires
│   ├── server.js              # Point d'entrée
│   ├── .env.example
│   └── package.json
│
├── docs/                       # Documentation
└── README.md
```

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentification

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/auth/register` | Créer un compte |
| POST | `/auth/login` | Connexion |
| GET | `/auth/me` | Profil utilisateur |
| PUT | `/auth/profile` | Modifier profil |
| PUT | `/auth/password` | Changer mot de passe |

### Biens Immobiliers

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/properties` | Liste des biens |
| GET | `/properties/stats` | Statistiques |
| GET | `/properties/:id` | Détails d'un bien |
| POST | `/properties` | Créer un bien |
| PUT | `/properties/:id` | Modifier un bien |
| DELETE | `/properties/:id` | Supprimer un bien |

### Locataires

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/tenants` | Liste des locataires |
| GET | `/tenants/:id` | Détails d'un locataire |
| POST | `/tenants` | Créer un locataire |
| PUT | `/tenants/:id` | Modifier un locataire |
| DELETE | `/tenants/:id` | Supprimer un locataire |

### Paiements

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/payments` | Liste des paiements |
| GET | `/payments/stats` | Statistiques |
| GET | `/payments/chart` | Données graphique |
| POST | `/payments` | Enregistrer paiement |

### Tickets

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/tickets` | Liste des tickets |
| GET | `/tickets/stats` | Statistiques |
| GET | `/tickets/:id` | Détails d'un ticket |
| POST | `/tickets` | Créer un ticket |
| PUT | `/tickets/:id` | Modifier un ticket |
| DELETE | `/tickets/:id` | Supprimer un ticket |

### Exemple de requête

```javascript
// Connexion
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'password123'
  })
});

const data = await response.json();
// { success: true, data: { user: {...}, token: "..." } }
```

---

## 🎨 Palette de couleurs

Le design utilise les couleurs inspirées du drapeau béninois :

| Couleur | Hex | Usage |
|---------|-----|-------|
| 🟢 Vert (Primary) | `#259B24` | Actions principales |
| 🟡 Jaune (Secondary) | `#FFD700` | Accents |
| 🔴 Rouge (Accent) | `#E84118` | Alertes |
| ⚫ Texte | `#1a202c` | Texte principal |
| ⚪ Fond | `#ffffff` | Arrière-plan |

---

## 🗺 Roadmap

### Phase 1 - MVP (12 semaines) ✅
- [x] Architecture technique
- [x] Module Authentification
- [x] Module Biens
- [x] Module Locataires
- [x] Module Paiements
- [x] Module Tickets
- [x] Dashboard

### Phase 2 - Fonctionnalités avancées
- [ ] Intégration Mobile Money (API MTN/Moov)
- [ ] Génération PDF (contrats, quittances)
- [ ] Notifications WhatsApp automatiques
- [ ] Rapports financiers avancés

### Phase 3 - Expansion
- [ ] Application mobile (React Native)
- [ ] Multi-agences
- [ ] Marketplace services (maintenance, nettoyage)
- [ ] Intelligence artificielle (prédiction impayés)

---

## 👥 Rôles utilisateurs

| Rôle | Permissions |
|------|-------------|
| **Admin** | Accès complet, gestion utilisateurs |
| **Gestionnaire** | Gestion biens, locataires, paiements |
| **Agent** | Consultation, création tickets |
| **Propriétaire** | Vue de ses biens uniquement |
| **Locataire** | Accès limité (paiements, tickets) |

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Veuillez suivre ces étapes :

1. Forker le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commiter vos changements (`git commit -m 'Add AmazingFeature'`)
4. Pusher sur la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

---

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 📞 Contact

**Hope Gestion Immobilière**  
📧 contact@hopegestion.bj  
📱 +229 97 00 00 00  
📍 Cotonou, Bénin

---

<div align="center">

Fait avec ❤️ pour le Bénin 🇧🇯

</div>
