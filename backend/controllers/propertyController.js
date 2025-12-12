const { Property, Owner, Contract, Tenant, Agency } = require('../models');
const { Op } = require('sequelize');

/**
 * Get all properties for agency
 * GET /api/properties
 */
const getProperties = async (req, res) => {
  try {
    const { status, type, search, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const where = { agencyId: req.user.agencyId };

    if (status) where.status = status;
    if (type) where.type = type;
    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { address: { [Op.iLike]: `%${search}%` } },
        { city: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const { count, rows: properties } = await Property.findAndCountAll({
      where,
      include: [
        { model: Owner, attributes: ['id', 'name', 'phone'] },
        { model: Contract, where: { status: 'active' }, required: false, include: [
          { model: Tenant, attributes: ['id', 'name', 'phone'] }
        ]}
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset
    });

    res.json({
      success: true,
      data: {
        properties,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('GetProperties error:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.', error: error.message });
  }
};

/**
 * Get single property
 * GET /api/properties/:id
 */
const getProperty = async (req, res) => {
  try {
    const property = await Property.findOne({
      where: { id: req.params.id, agencyId: req.user.agencyId },
      include: [
        { model: Owner },
        { model: Contract, include: [{ model: Tenant }] }
      ]
    });

    if (!property) {
      return res.status(404).json({ success: false, message: 'Bien non trouvé.' });
    }

    res.json({ success: true, data: property });
  } catch (error) {
    console.error('GetProperty error:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.' });
  }
};

/**
 * Create property
 * POST /api/properties
 */
const createProperty = async (req, res) => {
  try {
    const propertyData = {
      ...req.body,
      agencyId: req.user.agencyId
    };

    const property = await Property.create(propertyData);

    res.status(201).json({
      success: true,
      message: 'Bien créé avec succès.',
      data: property
    });
  } catch (error) {
    console.error('CreateProperty error:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de la création du bien.', error: error.message });
  }
};

/**
 * Update property
 * PUT /api/properties/:id
 */
const updateProperty = async (req, res) => {
  try {
    const property = await Property.findOne({
      where: { id: req.params.id, agencyId: req.user.agencyId }
    });

    if (!property) {
      return res.status(404).json({ success: false, message: 'Bien non trouvé.' });
    }

    await property.update(req.body);

    res.json({
      success: true,
      message: 'Bien mis à jour avec succès.',
      data: property
    });
  } catch (error) {
    console.error('UpdateProperty error:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de la mise à jour.' });
  }
};

/**
 * Delete property
 * DELETE /api/properties/:id
 */
const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findOne({
      where: { id: req.params.id, agencyId: req.user.agencyId }
    });

    if (!property) {
      return res.status(404).json({ success: false, message: 'Bien non trouvé.' });
    }

    // Check for active contracts
    const activeContracts = await Contract.count({
      where: { propertyId: property.id, status: 'active' }
    });

    if (activeContracts > 0) {
      return res.status(400).json({
        success: false,
        message: 'Impossible de supprimer un bien avec des contrats actifs.'
      });
    }

    await property.destroy();

    res.json({
      success: true,
      message: 'Bien supprimé avec succès.'
    });
  } catch (error) {
    console.error('DeleteProperty error:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de la suppression.' });
  }
};

/**
 * Get property stats
 * GET /api/properties/stats
 */
const getPropertyStats = async (req, res) => {
  try {
    const agencyId = req.user.agencyId;

    const [total, occupied, vacant, maintenance] = await Promise.all([
      Property.count({ where: { agencyId } }),
      Property.count({ where: { agencyId, status: 'occupied' } }),
      Property.count({ where: { agencyId, status: 'vacant' } }),
      Property.count({ where: { agencyId, status: 'maintenance' } })
    ]);

    const totalRent = await Property.sum('rentPrice', {
      where: { agencyId, status: 'occupied' }
    });

    res.json({
      success: true,
      data: {
        total,
        occupied,
        vacant,
        maintenance,
        occupancyRate: total > 0 ? Math.round((occupied / total) * 100) : 0,
        totalMonthlyRent: totalRent || 0
      }
    });
  } catch (error) {
    console.error('GetPropertyStats error:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.' });
  }
};

module.exports = {
  getProperties,
  getProperty,
  createProperty,
  updateProperty,
  deleteProperty,
  getPropertyStats
};
