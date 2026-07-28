const express = require('express');
const { getServices, getServiceById, createService, updateService, deleteService } = require('../controllers/serviceController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/', getServices);
router.get('/:id', getServiceById);
router.post('/', protect, authorize('merchant'), upload.array('images', 5), createService);
router.put('/:id', protect, authorize('merchant'), upload.array('images', 5), updateService);
router.delete('/:id', protect, authorize('merchant'), deleteService);

module.exports = router;
