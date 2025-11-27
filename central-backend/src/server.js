import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./auth/authRoutes.js";
import userRouter from "./modules/users/userRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.use("/auth", authRouter);
app.use("/users", userRouter);

app.get("/", (req,res) => {
    res.json({ message: "API Rodando"});
});

const PORT = process.env.PORT;

app.listen(PORT, () =>{
    console.log(`Servidor rodando em ${PORT}`);
});