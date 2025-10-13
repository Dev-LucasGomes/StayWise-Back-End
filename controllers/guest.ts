import type { Request, Response } from 'express';
import GuestModel from '../models/guest.js';

const guestModel = new GuestModel();

export default class GuestController {
    async create(req: Request, res: Response) {
        try {
            const { nome_completo, email, documento, telefone, data_nascimento } = req.body;

            // Validação de campos obrigatórios
            if (!nome_completo || !email || !documento) {
                return res.status(400).json({
                    success: false,
                    statusCode: 400,
                    body: {
                        text: "Todos os campos são obrigatórios."
                    }
                });
            }

            // Verifica se o e-mail já existe
            const existingGuest = await guestModel.findByEmail(email);
            if (existingGuest) {
                return res.status(409).json({
                    success: false,
                    statusCode: 409,
                    body: {
                        text: "O email informado ja esta em uso"
                    }
                });
            }

            const newGuest = await guestModel.create(req.body);
            res.status(201).json({ message: "Hóspede cadastrado com sucesso!", guest: newGuest });
        } catch (error) {
            console.error("Erro ao criar hóspede:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: {
                    text: "Erro interno no servidor ao criar hóspede."
                }
            });
        }
    }

    async getAll(req: Request, res: Response) {
        try {
            const guests = await guestModel.findAll();
            res.status(200).json(guests);
        } catch (error) {
            console.error("Erro ao listar hóspedes:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: {
                    text: "Erro interno no servidor ao listar hóspedes."
                }
            });
        }
    }
}