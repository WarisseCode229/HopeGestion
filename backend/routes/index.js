const express = require('express');
const router = express.Router();

// Import controllers
const authController = require('../controllers/authController');
const propertyController = require('../controllers/propertyController');
const tenantController = require('../controllers/tenantController');
const paymentController = require('../controllers/paymentController');
const ticketController = require('../controllers/ticketController');

// Import middleware
const { authenticate, authorize } = require('../middleware/auth');

// ============================================
// AUTH ROUTES
// ============================================
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.get('/auth/me', authenticate, authController.getMe);
router.put('/auth/profile', authenticate, authController.updateProfile);
router.put('/auth/password', authenticate, authController.changePassword);

// ============================================
// PROPERTY ROUTES
// ============================================
router.get('/properties', authenticate, propertyController.getProperties);
router.get('/properties/stats', authenticate, propertyController.getPropertyStats);
router.get('/properties/:id', authenticate, propertyController.getProperty);
router.post('/properties', authenticate, propertyController.createProperty);
router.put('/properties/:id', authenticate, propertyController.updateProperty);
router.delete('/properties/:id', authenticate, propertyController.deleteProperty);

// ============================================
// TENANT ROUTES
// ============================================
router.get('/tenants', authenticate, tenantController.getTenants);
router.get('/tenants/:id', authenticate, tenantController.getTenant);
router.post('/tenants', authenticate, tenantController.createTenant);
router.put('/tenants/:id', authenticate, tenantController.updateTenant);
router.delete('/tenants/:id', authenticate, tenantController.deleteTenant);

// ============================================
// PAYMENT ROUTES
// ============================================
router.get('/payments', authenticate, paymentController.getPayments);
router.get('/payments/stats', authenticate, paymentController.getPaymentStats);
router.get('/payments/chart', authenticate, paymentController.getRevenueChart);
router.post('/payments', authenticate, paymentController.createPayment);

// ============================================
// TICKET ROUTES
// ============================================
router.get('/tickets', authenticate, ticketController.getTickets);
router.get('/tickets/stats', authenticate, ticketController.getTicketStats);
router.get('/tickets/:id', authenticate, ticketController.getTicket);
router.post('/tickets', authenticate, ticketController.createTicket);
router.put('/tickets/:id', authenticate, ticketController.updateTicket);
router.delete('/tickets/:id', authenticate, ticketController.deleteTicket);

// ============================================
// HEALTH CHECK
// ============================================
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Hope Gestion API is running!',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

module.exports = router;
