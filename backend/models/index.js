const { sequelize } = require('../config/database');
const { DataTypes } = require('sequelize');

// ============================================
// USER MODEL
// ============================================
const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  role: {
    type: DataTypes.ENUM('admin', 'gestionnaire', 'agent', 'proprietaire', 'locataire'),
    defaultValue: 'gestionnaire'
  },
  avatar: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  lastLogin: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, { tableName: 'users' });

// ============================================
// AGENCY MODEL
// ============================================
const Agency = sequelize.define('Agency', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  ifu: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  city: {
    type: DataTypes.STRING(100),
    defaultValue: 'Cotonou'
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  logo: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  plan: {
    type: DataTypes.ENUM('starter', 'professional', 'enterprise'),
    defaultValue: 'starter'
  }
}, { tableName: 'agencies' });

// ============================================
// OWNER MODEL (Propriétaire)
// ============================================
const Owner = sequelize.define('Owner', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  idNumber: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  bankAccount: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, { tableName: 'owners' });

// ============================================
// PROPERTY MODEL (Bien immobilier)
// ============================================
const Property = sequelize.define('Property', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  type: {
    type: DataTypes.ENUM('apartment', 'villa', 'studio', 'office', 'shop', 'warehouse', 'land'),
    defaultValue: 'apartment'
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  city: {
    type: DataTypes.STRING(100),
    defaultValue: 'Cotonou'
  },
  neighborhood: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  rooms: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  },
  area: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true
  },
  rentPrice: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  depositAmount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('vacant', 'occupied', 'maintenance'),
    defaultValue: 'vacant'
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  amenities: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  images: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  latitude: {
    type: DataTypes.DECIMAL(10, 8),
    allowNull: true
  },
  longitude: {
    type: DataTypes.DECIMAL(11, 8),
    allowNull: true
  }
}, { tableName: 'properties' });

// ============================================
// TENANT MODEL (Locataire)
// ============================================
const Tenant = sequelize.define('Tenant', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  idNumber: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  occupation: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  emergencyContact: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  emergencyPhone: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  documents: {
    type: DataTypes.JSON,
    defaultValue: []
  }
}, { tableName: 'tenants' });

// ============================================
// CONTRACT MODEL (Contrat/Bail)
// ============================================
const Contract = sequelize.define('Contract', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  startDate: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  endDate: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  rentAmount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  depositAmount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: true
  },
  paymentDay: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  },
  status: {
    type: DataTypes.ENUM('active', 'expired', 'terminated', 'pending'),
    defaultValue: 'pending'
  },
  terms: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  documents: {
    type: DataTypes.JSON,
    defaultValue: []
  }
}, { tableName: 'contracts' });

// ============================================
// PAYMENT MODEL (Paiement)
// ============================================
const Payment = sequelize.define('Payment', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  amount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  paymentDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  dueDate: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  paymentMethod: {
    type: DataTypes.ENUM('momo', 'moov', 'cash', 'bank', 'other'),
    defaultValue: 'cash'
  },
  transactionRef: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('pending', 'paid', 'failed', 'refunded'),
    defaultValue: 'pending'
  },
  receiptNumber: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, { tableName: 'payments' });

// ============================================
// TICKET MODEL (Plainte/Demande)
// ============================================
const Ticket = sequelize.define('Ticket', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  ticketNumber: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  priority: {
    type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
    defaultValue: 'medium'
  },
  status: {
    type: DataTypes.ENUM('open', 'in_progress', 'resolved', 'closed'),
    defaultValue: 'open'
  },
  category: {
    type: DataTypes.ENUM('plumbing', 'electrical', 'hvac', 'structural', 'cleaning', 'security', 'other'),
    defaultValue: 'other'
  },
  images: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  assignedTo: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  resolvedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  resolution: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, { tableName: 'tickets' });

// ============================================
// ASSOCIATIONS
// ============================================

// User <-> Agency
User.belongsTo(Agency, { foreignKey: 'agencyId' });
Agency.hasMany(User, { foreignKey: 'agencyId' });

// Owner <-> Agency
Owner.belongsTo(Agency, { foreignKey: 'agencyId' });
Agency.hasMany(Owner, { foreignKey: 'agencyId' });

// Property <-> Agency
Property.belongsTo(Agency, { foreignKey: 'agencyId' });
Agency.hasMany(Property, { foreignKey: 'agencyId' });

// Property <-> Owner
Property.belongsTo(Owner, { foreignKey: 'ownerId' });
Owner.hasMany(Property, { foreignKey: 'ownerId' });

// Tenant <-> Agency
Tenant.belongsTo(Agency, { foreignKey: 'agencyId' });
Agency.hasMany(Tenant, { foreignKey: 'agencyId' });

// Contract <-> Property
Contract.belongsTo(Property, { foreignKey: 'propertyId' });
Property.hasMany(Contract, { foreignKey: 'propertyId' });

// Contract <-> Tenant
Contract.belongsTo(Tenant, { foreignKey: 'tenantId' });
Tenant.hasMany(Contract, { foreignKey: 'tenantId' });

// Payment <-> Contract
Payment.belongsTo(Contract, { foreignKey: 'contractId' });
Contract.hasMany(Payment, { foreignKey: 'contractId' });

// Payment <-> Tenant
Payment.belongsTo(Tenant, { foreignKey: 'tenantId' });
Tenant.hasMany(Payment, { foreignKey: 'tenantId' });

// Ticket <-> Property
Ticket.belongsTo(Property, { foreignKey: 'propertyId' });
Property.hasMany(Ticket, { foreignKey: 'propertyId' });

// Ticket <-> Tenant
Ticket.belongsTo(Tenant, { foreignKey: 'tenantId' });
Tenant.hasMany(Ticket, { foreignKey: 'tenantId' });

// Ticket <-> Agency
Ticket.belongsTo(Agency, { foreignKey: 'agencyId' });
Agency.hasMany(Ticket, { foreignKey: 'agencyId' });

module.exports = {
  sequelize,
  User,
  Agency,
  Owner,
  Property,
  Tenant,
  Contract,
  Payment,
  Ticket
};
