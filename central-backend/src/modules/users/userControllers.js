import prisma from "../../database/client.js";

class UsersControllers {
    async getProfile(req,res){
        try {
            
            const userId = req.user.id;

            const user = await prisma.user.findUnique({
                where: { id: userId },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    cpf: true,
                    role: true,
                    createdAt: true
                }
            });
            
            if (!user){
                return res.status(404).json({ message: "Usuário não encontrado" });
            }

            return res.json(user);

        } catch (error) {
            return res.status(500).json({ error: "Erro ao buscar perfil do usuário" });            
        }
    }
}

export default new UsersControllers();