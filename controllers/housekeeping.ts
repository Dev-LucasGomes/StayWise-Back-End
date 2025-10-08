import type { Request, Response } from 'express';
import RoomModel from '../models/room.js';

const roomModel = new RoomModel();

export default class HousekeepingController {

    /**
     * FP02: Exibe a lista de quartos relevantes para a governança.
     */
    async getHousekeepingList(req: Request, res: Response) {
        try {
            // Reutilizamos o método findAll, o front-end pode filtrar se necessário
            const allRooms = await roomModel.findAll(); 
            return res.status(200).json(allRooms);
        } catch (error) {
            console.error("Erro ao listar quartos para governança:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: { text: "Erro interno no servidor." }
            });
        }
    }

    /**
     * FP04: Altera o status de um quarto para "Disponível".
     */
    async updateRoomToAvailable(req: Request, res: Response) {
        try {
            const { id } = req.params;

            const room = await roomModel.findById(Number(id));
            if (!room) {
                return res.status(404).json({
                    success: false,
                    statusCode: 404,
                    body: { text: "Quarto não encontrado." }
                });
            }

            // Pré-condição: Verifica se o quarto está com status 'Necessita Limpeza'
            if (room.status !== 'Necessita Limpeza') {
                return res.status(409).json({ // 409 Conflict
                    success: false,
                    statusCode: 409,
                    body: { text: `Ação não permitida. O quarto está com status '${room.status}'.` }
                });
            }

            // RN004: Altera o status para "Disponível"
            await roomModel.updateStatus(Number(id), 'Disponível');

            return res.status(200).json({ message: "Status do quarto atualizado para Disponível." });

        } catch (error) {
            console.error("Erro ao atualizar status do quarto:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: { text: "Erro interno no servidor." }
            });
        }
    }
}