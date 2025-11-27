import authService from "./authServices.js";

class AuthController {
    async register(req,res){
        const { name, email, cpf, password, confirmPassword } = req.body;

        if(password !== confirmPassword){
            return res.status(400).json({ message: "Verifique seu e-mail e senha" });
        }

        try {
            const user = await authService.register(name, email, cpf, password);
            return res.status(201).json(user);

        } catch (error) {
            return res.status(400).json({ error: error.message })
        }
    }

    async login(req,res){
        const { email, password } = req.body;

        try {
            const result = await authService.login(email,password);
            return res.json(result);
        } catch (error) {
            return res.status(401).json({ error: error.message })
        }
    }
}

export default new AuthController();