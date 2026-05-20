import express from "express";
import morgan from "morgan";
import authRouter from "../routes/auth.routes.js";
import expenseRouter from "../routes/expense.routes.js";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use('/api/auth',authRouter);
app.use('/api/expense',expenseRouter);


export default app;