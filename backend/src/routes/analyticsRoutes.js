const express = require('express');
const router = express.Router();
const AnalyticsController = require('../controllers/AnalyticsController');
const authenticateUser = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');

// Chỉ MANAGER và ADMIN được xem dự báo và báo cáo tổng quát
router.get('/forecast/:sku', authenticateUser, authorizeRoles('MANAGER', 'ADMIN'), AnalyticsController.runDemandForecast);
router.get('/summary', authenticateUser, authorizeRoles('MANAGER', 'ADMIN'), AnalyticsController.getDashboardSummary);
router.get('/low-stock', authenticateUser, authorizeRoles('MANAGER', 'ADMIN'), AnalyticsController.getLowStockList);
router.get('/category-stock',authenticateUser, AnalyticsController.getCategoryInventory);
router.get('/top-category-sales',authenticateUser, AnalyticsController.getTopCategorySales);
router.get('/top-selling-products', authenticateUser, AnalyticsController.getTopSellingProducts);
router.get( '/inventory-aging', authenticateUser,AnalyticsController.getInventoryAging);
router.get('/top-customers',authenticateUser,authorizeRoles('ADMIN', 'MANAGER'),AnalyticsController.getTopCustomers);
router.get('/quarterly-growth',authenticateUser,authorizeRoles('ADMIN', 'MANAGER'),AnalyticsController.getQuarterlyGrowth);

module.exports = router;