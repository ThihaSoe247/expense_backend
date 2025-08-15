const express = require("express");
const mongoose = require("mongoose");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const { cookie } = require("express-validator");
const expenseRoutes = require("./routes/expense-routes");
const userRoutes = require("./routes/user-routes");
const cors = require("cors");
require("dotenv").config();

const app = express();

// app.use(
//   cors({
//     origin: "http://localhost:5173",
//     credentials: true,
//   })
// );

app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);
app.use(morgan("dev"));
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URL)
  .then(() =>
    app.listen(process.env.PORT, () => console.log("Server started to run "))
  )
  .catch((err) => console.log(err));
app.use("/api", expenseRoutes);
app.use("/api/user", userRoutes);
