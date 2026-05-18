const router = require('express').Router();
const {
  createEmployee,
  getEmployees,
  getEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployees,
} = require('../controllers/employeeController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/search', protect, searchEmployees);

router
  .route('/')
  .get(protect, getEmployees)
  .post(protect, adminOnly, createEmployee);

router
  .route('/:id')
  .get(protect, getEmployee)
  .put(protect, adminOnly, updateEmployee)
  .delete(protect, adminOnly, deleteEmployee);

module.exports = router;
