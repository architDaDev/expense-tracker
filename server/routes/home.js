import express from 'express';
import expenseController from '../controllers/expenseController.js'
import { authMiddleware } from '../middlewares/authMiddleware.js';


const router = express.Router();

router.use(authMiddleware)

router.get('/', expenseController.findAllExpenses)
router.post('/', expenseController.createExpense)
router.put('/:id', expenseController.updateExpense)
router.delete('/:id', expenseController.deleteExpense)

export default router; 