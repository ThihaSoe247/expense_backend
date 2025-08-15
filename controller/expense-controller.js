const Expense = require("../model/Expense");
const dayjs = require("dayjs");

const ExpenseController = {
  addExpense: async (req, res) => {
    try {
      const { title, amount, category, date } = req.body;

      const newExpense = new Expense({
        userId: req.user._id,
        title,
        amount,
        category,
        date: date ? new Date(date) : new Date(),
      });

      await newExpense.save();
      return res.status(201).json({ expense: newExpense });
    } catch (error) {
      console.log(error);
      return res.status(400).json({ error: "Failed to add expense" });
    }
  },

  getExpenses: async (req, res) => {
    try {
      const { date } = req.query;
      let query = { userId: req.user._id };

      if (date) {
        const startOfDay = dayjs(date).startOf("day").toDate();
        const endOfDay = dayjs(date).endOf("day").toDate();

        query.date = {
          $gte: startOfDay,
          $lte: endOfDay,
        };
      }

      const expenses = await Expense.find(query).sort({
        date: -1,
      });

      const formattedExpenses = expenses.map((exp) => ({
        ...exp._doc,
        date: dayjs(exp.date).format("YYYY-MM-DD"),
      }));

      return res.status(200).json({ expenses: formattedExpenses });
    } catch (error) {
      return res.status(500).json({ error: "Failed to fetch expenses" });
    }
  },
};

module.exports = ExpenseController;
