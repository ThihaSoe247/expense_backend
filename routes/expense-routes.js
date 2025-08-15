const express = require("express");
const auth = require("../helpers/auth-middleware");

const router = express.Router();
const ExpenseController = require("../controller/expense-controller");
router.post("/add", auth, ExpenseController.addExpense);
router.get("/", auth, ExpenseController.getExpenses);

module.exports = router;
