const { Tenant, Contract, Property, Payment } = require('../models');
const { Op } = require('sequelize');

/**
 * Get all tenants for agency
 * GET /api/tenants
 */
const getTenants = async (req, res) => {
  try {
    const { search, status, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const where = { agencyId: req.user.agencyId };

    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } },
        { phone: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const { count, rows: tenants } = await Tenant.findAndCountAll({
      where,
      include: [{
        model: Contract,
        where: status === 'active' ? { status: 'active' } : {},
        required: status === 'active',
        include: [{ model: Property, attributes: ['id', 'name', 'address'] }]
      }],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset
    });

    res.json({
      success: true,
      data: {
        tenants,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('GetTenants error:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.', error: error.message });
  }
};

/**
 * Get single tenant
 * GET /api/tenants/:id
 */
const getTenant = async (req, res) => {
  try {
    const tenant = await Tenant.findOne({
      where: { id: req.params.id, agencyId: req.user.agencyId },
      include: [
        { model: Contract, include: [{ model: Property }] },
        { model: Payment, order: [['paymentDate', 'DESC']], limit: 10 }
      ]
    });

    if (!tenant) {
      return res.status(404).json({ success: false, message: 'Locataire non trouvé.' });
    }

    res.json({ success: true, data: tenant });
  } catch (error) {
    console.error('GetTenant error:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.' });
  }
};

/**
 * Create tenant
 * POST /api/tenants
 */
const createTenant = async (req, res) => {
  try {
    const tenantData = {
      ...req.body,
      agencyId: req.user.agencyId
    };

    const tenant = await Tenant.create(tenantData);

    res.status(201).json({
      success: true,
      message: 'Locataire créé avec succès.',
      data: tenant
    });
  } catch (error) {
    console.error('CreateTenant error:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de la création.', error: error.message });
  }
};

/**
 * Update tenant
 * PUT /api/tenants/:id
 */
const updateTenant = async (req, res) => {
  try {
    const tenant = await Tenant.findOne({
      where: { id: req.params.id, agencyId: req.user.agencyId }
    });

    if (!tenant) {
      return res.status(404).json({ success: false, message: 'Locataire non trouvé.' });
    }

    await tenant.update(req.body);

    res.json({
      success: true,
      message: 'Locataire mis à jour avec succès.',
      data: tenant
    });
  } catch (error) {
    console.error('UpdateTenant error:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de la mise à jour.' });
  }
};

/**
 * Delete tenant
 * DELETE /api/tenants/:id
 */
const deleteTenant = async (req, res) => {
  try {
    const tenant = await Tenant.findOne({
      where: { id: req.params.id, agencyId: req.user.agencyId }
    });

    if (!tenant) {
      return res.status(404).json({ success: false, message: 'Locataire non trouvé.' });
    }

    const activeContracts = await Contract.count({
      where: { tenantId: tenant.id, status: 'active' }
    });

    if (activeContracts > 0) {
      return res.status(400).json({
        success: false,
        message: 'Impossible de supprimer un locataire avec des contrats actifs.'
      });
    }

    await tenant.destroy();

    res.json({
      success: true,
      message: 'Locataire supprimé avec succès.'
    });
  } catch (error) {
    console.error('DeleteTenant error:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de la suppression.' });
  }
};

module.exports = {
  getTenants,
  getTenant,
  createTenant,
  updateTenant,
  deleteTenant
};
