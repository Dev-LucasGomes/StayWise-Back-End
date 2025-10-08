import type { Request, Response } from 'express';
import ConsumptionModel from '../models/consumption.js';
import ReservationModel from '../models/reservation.js';
import ServiceModel from '../models/service.js';

const consumptionModel = new ConsumptionModel();
const reservationModel = new ReservationModel();
const serviceModel = new ServiceModel();

export default class ConsumptionController {

    /**
     * FP01 a FP05: Lança um novo consumo na conta de uma reserva.
     */
    async addConsumption(req: Request, res: Response) {
        try {
            const { id: id_reserva } = req.params;
            const { id_servico, quantidade } = req.body;
            const id_funcionario_lancamento = req.user?.id;

            if (!id_servico || !quantidade || !id_funcionario_lancamento) {
                return res.status(400).json({
                    success: false,
                    statusCode: 400,
                    body: {
                        text: "id_servico, quantidade e autenticação são obrigatórios."
                    }
                });
            }

            // Pré-condição: Verifica se a reserva está ativa
            const reservation = await reservationModel.findById(Number(id_reserva));
            if (reservation?.status_reserva !== 'Hospedado') {
                return res.status(409).json({
                    success: false,
                    statusCode: 409,
                    body: {
                        text: "Só é possível lançar consumos em reservas com status 'Hospedado'."
                    }
                });
            }

            // Busca o preço atual do serviço para registrar no consumo
            const service = await serviceModel.findById(id_servico);
            if (!service) {
                return res.status(404).json({
                    success: false,
                    statusCode: 404,
                    body: {
                        text: "Serviço não encontrado."
                    }
                });
            }

            const newConsumption = await consumptionModel.create({
                id_reserva: Number(id_reserva),
                id_servico,
                quantidade,
                preco_unitario_momento: service.preco,
                id_funcionario_lancamento
            });

            return res.status(201).json({
                message: "Consumo lançado com sucesso!", consumption: newConsumption
            });

        } catch (error) {
            console.error("Erro ao lançar consumo:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: {
                    text: "Erro interno no servidor."
                }
            });
        }
    }
}