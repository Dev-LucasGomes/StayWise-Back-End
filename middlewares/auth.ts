// Crie um novo arquivo: middlewares/auth.ts

import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// Estenda a interface Request do Express para incluir a propriedade 'user'
declare global {
    namespace Express {
        interface Request {
            user?: {
                id: number;
                profileId: number;
            };
        }
    }
}

// Chave secreta para assinar o token. Mova para seu arquivo .env no futuro!
const JWT_SECRET = process.env.JWT_SECRET || 'seu-segredo-super-secreto';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false, statusCode: 401,
            body: { text: "Acesso negado. Nenhum token fornecido." }
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token!, JWT_SECRET) as unknown as { id: number; profileId: number };
        req.user = decoded; // Adiciona os dados do usuário (id, profileId) à requisição
        next(); // Continua para a próxima função (o controller)
    } catch (error) {
        return res.status(401).json({
            success: false, statusCode: 401,
            body: { text: "Token inválido ou expirado." }
        });
    }
};