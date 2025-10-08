import type { Request, Response } from 'express';
import RoomModel from '../models/room.js';
import type { text } from 'stream/consumers';

const roomModel = new RoomModel();

export default class RoomController {

    // --- CONTROLLERS PARA QUARTOS ---

    async createRoom(req: Request, res: Response) {
        try {
            const { id_tipo_quarto, numero_quarto, tarifa_padrao } = req.body;

            // Validação de campos obrigatórios
            if (!id_tipo_quarto || !numero_quarto || !tarifa_padrao) {
                return res.status(400).json({
                    success: false,
                    statusCode: 400,
                    body: {
                        text: "Todos os campos são obrigatorios"
                    }
                });
            }

            // Fluxo de Exceção FE4.1: Verifica se o número do quarto já existe
            const existingRoom = await roomModel.findByNumber(numero_quarto);
            if (existingRoom) {
                return res.status(409).json({
                    success: false,
                    statusCode: 409,
                    body: {
                        text: "O numero do quarto informado ja existe"
                    }
                });
            }

            const newRoom = await roomModel.create({ id_tipo_quarto, numero_quarto, tarifa_padrao });
            return res.status(201).json({
                success: true,
                statusCode: 201,
                body: {
                    text: "Quarto cadastrado com sucesso!"
                }
            });

        } catch (error) {
            console.error("Erro ao criar quarto:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: {
                    text: "Erro interno do servidor."
                }
            });
        }
    }

    async getAllRooms(req: Request, res: Response) {
        try {
            const rooms = await roomModel.findAll();
            return res.status(200).json({
                success: true,
                statusCode: 200,
                body: {
                    rooms
                }
            });
        } catch (error) {
            console.error("Erro ao listar quartos:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: {
                    text: "Erro interno do servidor!"
                }
            });
        }
    }

    async updateRoom(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { id_tipo_quarto, numero_quarto, tarifa_padrao } = req.body;

            const updatedRoom = await roomModel.update(Number(id), { id_tipo_quarto, numero_quarto, tarifa_padrao });
            if (!updatedRoom) {
                return res.status(404).json({
                    success: false,
                    statusCode: 404,
                    body: {
                        text: "Quarto não encontrado!"
                    }
                });
            }
            return res.status(200).json({
                success: true,
                statusCode: 200,
                body: {
                    text: "Quarto atualizado com sucesso!", room: updatedRoom 
                }
            });

        } catch (error) {
            console.error("Erro ao atualizar quarto:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: {
                    text: "Erro interno do servidor"
                }
            });
        }
    }

    // --- CONTROLLERS PARA TIPOS DE QUARTO ---

    async createRoomType(req: Request, res: Response) {
        try {
            const { nome_tipo, descricao, capacidade_padrao } = req.body;

            if (!nome_tipo || !capacidade_padrao) {
                return res.status(400).json({
                    success: false,
                    statusCode: 400,
                    body: {
                        text: "Nome do tipo e capacidade são obrigatórios."
                    }
                });
            }

            const newType = await roomModel.createType({ nome_tipo, descricao, capacidade_padrao });
            return res.status(201).json({
                success: true,
                statusCode: 201,
                body: {
                    text: "Tipo de quarto criado com sucesso!", roomType: newType
                }
            });

        } catch (error) {
            console.error("Erro ao criar tipo de quarto:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: {
                    text: "Erro interno do servidor."
                }
            });
        }
    }

    async getAllRoomTypes(req: Request, res: Response) {
        try {
            const roomTypes = await roomModel.findAllTypes();
            return res.status(200).json({
                success: true,
                statusCode: 200,
                body: {
                    roomTypes
                }
            });
        } catch (error) {
            console.error("Erro ao listar tipos de quarto:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: {
                    text: "Erro interno do servidor"
                }
            });
        }
    }
}