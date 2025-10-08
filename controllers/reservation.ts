import type { Request, Response } from 'express';
import ReservationModel from '../models/reservation.js';
import RoomModel from '../models/room.js'; // Importe o RoomModel

const reservationModel = new ReservationModel();
const roomModel = new RoomModel(); // Crie uma instância do RoomModel

const calculateNights = (checkin: Date, checkout: Date): number => {
    const timeDiff = new Date(checkout).getTime() - new Date(checkin).getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
};

export default class ReservationController {

    async create(req: Request, res: Response) {
        try {
            const { id_hospede, id_quarto, data_checkin, data_checkout } = req.body;
            const id_funcionario_registro = req.user?.id;
            if (!id_funcionario_registro) {
                return res.status(401).json({ success: false, statusCode: 401, body: { text: "Usuário não autenticado." } });
            }

            if (!id_hospede || !id_quarto || !data_checkin || !data_checkout) {
                return res.status(400).json({
                    success: false,
                    statusCode: 400,
                    body: { text: "Os campos id_hospede, id_quarto, data_checkin e data_checkout são obrigatórios." }
                });
            }

            const isUnavailable = await reservationModel.checkAvailability(id_quarto, data_checkin, data_checkout);
            if (isUnavailable) {
                return res.status(409).json({
                    success: false,
                    statusCode: 409,
                    body: { text: "O quarto selecionado não está disponível para o período completo." }
                });
            }

            const roomRate = await reservationModel.getRoomRate(id_quarto);
            const nights = calculateNights(data_checkin, data_checkout);
            const valor_total_diarias = roomRate * nights;

            const newReservation = await reservationModel.create({
                id_hospede, id_quarto, data_checkin, data_checkout, id_funcionario_registro, valor_total_diarias
            });

            res.status(201).json({ message: "Reserva criada com sucesso!", reservation: newReservation });
        } catch (error) {
            console.error("Erro ao criar reserva:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: { text: "Erro interno no servidor ao criar reserva." }
            });
        }
    }

    async getAll(req: Request, res: Response) {
        try {
            const reservations = await reservationModel.findAll();
            res.status(200).json(reservations);
        } catch (error) {
            console.error("Erro ao listar reservas:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: { text: "Erro interno no servidor ao listar reservas." }
            });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { id_hospede, id_quarto, data_checkin, data_checkout } = req.body;

            const isUnavailable = await reservationModel.checkAvailability(id_quarto, data_checkin, data_checkout, Number(id));
            if (isUnavailable) {
                return res.status(409).json({
                    success: false,
                    statusCode: 409,
                    body: { text: "O quarto selecionado não está disponível para o período completo." }
                });
            }

            const roomRate = await reservationModel.getRoomRate(id_quarto);
            const nights = calculateNights(data_checkin, data_checkout);
            const valor_total_diarias = roomRate * nights;

            const updated = await reservationModel.update(Number(id), { id_hospede, id_quarto, data_checkin, data_checkout, valor_total_diarias });
            if (!updated) {
                return res.status(404).json({
                    success: false,
                    statusCode: 404,
                    body: { text: "Reserva não encontrada." }
                });
            }
            res.status(200).json({ message: "Reserva atualizada com sucesso!", reservation: updated });
        } catch (error) {
            console.error("Erro ao atualizar reserva:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: { text: "Erro interno no servidor ao atualizar reserva." }
            });
        }
    }

    async cancel(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const cancelled = await reservationModel.cancel(Number(id));
            if (!cancelled) {
                return res.status(404).json({
                    success: false,
                    statusCode: 404,
                    body: { text: "Reserva não encontrada." }
                });
            }
            res.status(200).json({ message: "Reserva cancelada com sucesso!" });
        } catch (error) {
            console.error("Erro ao cancelar reserva:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: { text: "Erro interno no servidor ao cancelar reserva." }
            });
        }
    }

    // --- MÉTODOS ADICIONADOS PARA UC-005 (CHECK-IN / CHECK-OUT) ---

    async checkIn(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const reservation = await reservationModel.findById(Number(id));

            if (!reservation) {
                return res.status(404).json({
                    success: false, statusCode: 404,
                    body: { text: "Reserva não encontrada." }
                });
            }

            if (reservation.status_reserva !== 'Confirmada') {
                return res.status(409).json({
                    success: false, statusCode: 409,
                    body: { text: "Check-in permitido apenas para reservas com status 'Confirmada'." }
                });
            }

            await reservationModel.updateStatus(Number(id), 'Hospedado');
            await roomModel.updateStatus(reservation.id_quarto, 'Ocupado');

            return res.status(200).json({ message: "Check-in realizado com sucesso!" });

        } catch (error) {
            console.error("Erro ao realizar check-in:", error);
            return res.status(500).json({
                success: false, statusCode: 500,
                body: { text: "Erro interno no servidor ao realizar check-in." }
            });
        }
    }

    async checkOut(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const reservation = await reservationModel.findById(Number(id));

            if (!reservation) {
                return res.status(404).json({
                    success: false, statusCode: 404,
                    body: { text: "Reserva não encontrada." }
                });
            }

            if (reservation.status_reserva !== 'Hospedado') {
                return res.status(409).json({
                    success: false, statusCode: 409,
                    body: { text: "Check-out permitido apenas para reservas com status 'Hospedado'." }
                });
            }

            const hasCharges = await reservationModel.hasPendingCharges(Number(id));
            if (hasCharges) {
                return res.status(402).json({
                    success: false, statusCode: 402,
                    body: { text: "Existem débitos pendentes. É necessário quitar a conta para realizar o check-out." }
                });
            }

            await reservationModel.updateStatus(Number(id), 'Finalizada');
            await roomModel.updateStatus(reservation.id_quarto, 'Necessita Limpeza');

            return res.status(200).json({ message: "Check-out realizado com sucesso!" });

        } catch (error) {
            console.error("Erro ao realizar check-out:", error);
            return res.status(500).json({
                success: false, statusCode: 500,
                body: { text: "Erro interno no servidor ao realizar check-out." }
            });
        }
    }
}