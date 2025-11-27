import prisma from "../database/client.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

class AuthService{
    async register(name, email, cpf, password, confirmPassword){

        if (password !== confirmPassword){
            throw new Error("As senhas não coincidem");
        }

        const emailExists = await prisma.user.findUnique({
            where: { email: email }
        });

        if (emailExists){
            throw new Error("Erro! Verifique seu e-mail e senha.");
        }

        const cpfExists = await prisma.user.findUnique({
            where: { cpf: cpf }
        })

        if (cpfExists){
            throw new Error("Erro! Verifique seu e-mail e senha.");
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        const newUser = await prisma.user.create({
            data:{
                name,
                email,
                cpf,
                password: hashPassword
            }
        });

        const { password: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    async login(email, password){

        const userExists = await prisma.user.findUnique({
            where: { email: email }
        })

        if(!userExists){
            throw new Error("Erro! Verifique seu e-mail e senha.");
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if(!isPasswordCorrect){
            throw new Error("Erro! Verifique seu e-mail e senha.");
        }

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        return {
            user: { id: user.id, name: user.name, email: user.email, role: user.role },
            token
        }
    }
}

export default new AuthService();