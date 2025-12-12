const { Ticket, Property, Tenant } = require('../models');
const { Op } = require('sequelize');

/**
 * Get all tickets for agency
 * GET /api/tickets
 */
const getTickets = async (req, res) => {
  try {
    const { status, priority, search, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const where = { agencyId: req.user.agencyId };

    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { ticketNumber: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const { count, rows: tickets } = await Ticket.findAndCountAll({
      where,
      include: [
        { model: Property, attributes: ['id', 'name', 'address'] },
        { model: Tenant, attributes: ['id', 'name', 'phone'] }
      ],
      order: [
        ['priority', 'DESC'],
        ['createdAt', 'DESC']
      ],
      limit: parseInt(limit),
      offset
    });

    res.json({
      success: true,
      data: {
        tickets,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('GetTickets error:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.', error: error.message });
  }
};

/**
 * Get single ticket
 * GET /api/tickets/:id
 */
const getTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findOne({
      where: { id: req.params.id, agencyId: req.user.agencyId },
      include: [
        { model: Property },
        { model: Tenant }
      ]
    });

    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Ticket non trouvé.' });
    }

    res.json({ success: true, data: ticket });
  } catch (error) {
    console.error('GetTicket error:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.' });
  }
};

/**
 * Create ticket
 * POST /api/tickets
 */
const createTicket = async (req, res) => {
  try {
    // Generate ticket number
    const count = await Ticket.count({ where: { agencyId: req.user.agencyId } });
    const ticketNumber = `TK-${String(count + 1).padStart(4, '0')}`;

    const ticketData = {
      ...req.body,
      ticketNumber,
      agencyId: req.user.agencyId
    };

    const ticket = await Ticket.create(ticketData);

    res.status(201).json({
      success: true,
      message: 'Ticket créé avec succès.',
      data: ticket
    });
  } catch (error) {
    console.error('CreateTicket error:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de la création.', error: error.message });
  }
};

/**
 * Update ticket
 * PUT /api/tickets/:id
 */
const updateTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findOne({
      where: { id: req.params.id, agencyId: req.user.agencyId }
    });

    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Ticket non trouvé.' });
    }

    // If status changed to resolved, set resolvedAt
    if (req.body.status === 'resolved' && ticket.status !== 'resolved') {
      req.body.resolvedAt = new Date();
    }

    await ticket.update(req.body);

    res.json({
      success: true,
      message: 'Ticket mis à jour avec succès.',
      data: ticket
    });
  } catch (error) {
    console.error('UpdateTicket error:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de la mise à jour.' });
  }
};

/**
 * Delete ticket
 * DELETE /api/tickets/:id
 */
const deleteTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findOne({
      where: { id: req.params.id, agencyId: req.user.agencyId }
    });

    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Ticket non trouvé.' });
    }

    await ticket.destroy();

    res.json({
      success: true,
      message: 'Ticket supprimé avec succès.'
    });
  } catch (error) {
    console.error('DeleteTicket error:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de la suppression.' });
  }
};

/**
 * Get ticket stats
 * GET /api/tickets/stats
 */
const getTicketStats = async (req, res) => {
  try {
    const agencyId = req.user.agencyId;

    const [total, open, inProgress, resolved] = await Promise.all([
      Ticket.count({ where: { agencyId } }),
      Ticket.count({ where: { agencyId, status: 'open' } }),
      Ticket.count({ where: { agencyId, status: 'in_progress' } }),
      Ticket.count({ where: { agencyId, status: 'resolved' } })
    ]);

    const urgent = await Ticket.count({
      where: { agencyId, priority: 'high', status: { [Op.ne]: 'resolved' } }
    });

    res.json({
      success: true,
      data: {
        total,
        open,
        inProgress,
        resolved,
        urgent
      }
    });
  } catch (error) {
    console.error('GetTicketStats error:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.' });
  }
};

module.exports = {
  getTickets,
  getTicket,
  createTicket,
  updateTicket,
  deleteTicket,
  getTicketStats
};
