const { Payment, Contract, Tenant, Property } = require('../models');
const { Op, fn, col, literal } = require('sequelize');

/**
 * Get all payments
 * GET /api/payments
 */
const getPayments = async (req, res) => {
  try {
    const { status, method, startDate, endDate, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};

    if (status) where.status = status;
    if (method) where.paymentMethod = method;
    if (startDate && endDate) {
      where.paymentDate = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const { count, rows: payments } = await Payment.findAndCountAll({
      where,
      include: [
        { model: Tenant, attributes: ['id', 'name', 'phone'] },
        { 
          model: Contract, 
          include: [{ model: Property, attributes: ['id', 'name', 'address'] }]
        }
      ],
      order: [['paymentDate', 'DESC']],
      limit: parseInt(limit),
      offset
    });

    res.json({
      success: true,
      data: {
        payments,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('GetPayments error:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.', error: error.message });
  }
};

/**
 * Create payment
 * POST /api/payments
 */
const createPayment = async (req, res) => {
  try {
    const { contractId, amount, paymentMethod, transactionRef, notes } = req.body;

    // Verify contract
    const contract = await Contract.findByPk(contractId, {
      include: [{ model: Tenant }]
    });

    if (!contract) {
      return res.status(404).json({ success: false, message: 'Contrat non trouvé.' });
    }

    // Generate receipt number
    const receiptNumber = `REC-${Date.now().toString(36).toUpperCase()}`;

    const payment = await Payment.create({
      contractId,
      tenantId: contract.tenantId,
      amount,
      paymentMethod: paymentMethod || 'cash',
      transactionRef,
      status: 'paid',
      receiptNumber,
      notes,
      paymentDate: new Date()
    });

    res.status(201).json({
      success: true,
      message: 'Paiement enregistré avec succès.',
      data: payment
    });
  } catch (error) {
    console.error('CreatePayment error:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de l\'enregistrement.', error: error.message });
  }
};

/**
 * Get payment stats
 * GET /api/payments/stats
 */
const getPaymentStats = async (req, res) => {
  try {
    const currentMonth = new Date();
    const startOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
    const endOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);

    const [totalPaid, totalPending, totalOverdue, monthlyRevenue] = await Promise.all([
      Payment.sum('amount', { where: { status: 'paid' } }),
      Payment.sum('amount', { where: { status: 'pending' } }),
      Payment.sum('amount', { 
        where: { 
          status: 'pending',
          dueDate: { [Op.lt]: new Date() }
        } 
      }),
      Payment.sum('amount', {
        where: {
          status: 'paid',
          paymentDate: { [Op.between]: [startOfMonth, endOfMonth] }
        }
      })
    ]);

    // Payment by method
    const byMethod = await Payment.findAll({
      attributes: [
        'paymentMethod',
        [fn('SUM', col('amount')), 'total'],
        [fn('COUNT', col('id')), 'count']
      ],
      where: { status: 'paid' },
      group: ['paymentMethod']
    });

    res.json({
      success: true,
      data: {
        totalPaid: totalPaid || 0,
        totalPending: totalPending || 0,
        totalOverdue: totalOverdue || 0,
        monthlyRevenue: monthlyRevenue || 0,
        byMethod
      }
    });
  } catch (error) {
    console.error('GetPaymentStats error:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.' });
  }
};

/**
 * Get monthly revenue chart data
 * GET /api/payments/chart
 */
const getRevenueChart = async (req, res) => {
  try {
    const year = req.query.year || new Date().getFullYear();
    
    const monthlyData = [];
    
    for (let month = 0; month < 12; month++) {
      const startDate = new Date(year, month, 1);
      const endDate = new Date(year, month + 1, 0);
      
      const revenue = await Payment.sum('amount', {
        where: {
          status: 'paid',
          paymentDate: { [Op.between]: [startDate, endDate] }
        }
      });
      
      monthlyData.push({
        month: month + 1,
        revenue: revenue || 0
      });
    }

    res.json({
      success: true,
      data: monthlyData
    });
  } catch (error) {
    console.error('GetRevenueChart error:', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.' });
  }
};

module.exports = {
  getPayments,
  createPayment,
  getPaymentStats,
  getRevenueChart
};
