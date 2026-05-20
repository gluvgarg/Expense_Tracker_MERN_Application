import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import * as expenseController from "../controllers/expense.controller.js"


const expenseRouter = Router();


/**
 * POST api/expense/add-expense
 */
expenseRouter.post('/add',authMiddleware,expenseController.addExpense);

/**
 * GET api/expense/get-expense
 */
expenseRouter.get('/',authMiddleware,expenseController.getExpenses);

/**
 * DELETE api/expense/delete-expense
 */
expenseRouter.delete('/:id',authMiddleware,expenseController.deleteExpense);

export default expenseRouter;

