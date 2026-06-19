const express = require('express');
const { listServices, createService, updateService, deleteService } = require('../controllers/serviceController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(auth);
router.get('/', listServices);
router.post('/', authorize('ADMIN', 'PROVIDER'), createService);
router.put('/:id', authorize('ADMIN', 'PROVIDER'), updateService);
router.delete('/:id', authorize('ADMIN', 'PROVIDER'), deleteService);

module.exports = router;
