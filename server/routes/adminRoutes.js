const express = require('express');
const {
  getDashboardStats,
  getAllUsers,
  deleteUser,
  getAllMerchants,
  approveMerchant,
  getAllOrders,
  deleteReview,
  getCategories,
  createCategory,
  deleteCategory,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect, authorize('admin'));

router.get('/analytics', getDashboardStats);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.get('/merchants', getAllMerchants);
router.put('/merchants/:id/approve', approveMerchant);
router.get('/orders', getAllOrders);
router.delete('/reviews/:id', deleteReview);
router.route('/categories').get(getCategories).post(createCategory);
router.delete('/categories/:id', deleteCategory);

module.exports = router;
