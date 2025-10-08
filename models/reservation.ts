import sql from "../database/postgres.js";
import type { IReservation } from "../types/reservation.js";

export default class ReservationModel {

    /**
     * RN001 / FE4.1: Verifica se já existe uma reserva conflitante para o quarto e período.
     * @param excludeReservationId - Usado ao editar uma reserva, para não conflitar com ela mesma.
     */
    async checkAvailability(roomId: number, checkin: Date, checkout: Date, excludeReservationId?: number) {
        const query = sql`
            SELECT id_reserva FROM reservas
            WHERE id_quarto = ${roomId}
            AND status_reserva NOT IN ('Finalizada', 'Cancelada')
            AND (
                (data_checkin < ${checkout} AND data_checkout > ${checkin})
            )
            ${excludeReservationId ? sql`AND id_reserva != ${excludeReservationId}` : sql``}
        `;
        const conflictingReservations = await query;
        return conflictingReservations.length > 0;
    }

    async create(reservation: IReservation) {
        const { id_hospede, id_quarto, id_funcionario_registro, data_checkin, data_checkout, valor_total_diarias } = reservation;
        const [newReservation] = await sql<IReservation[]>`
            INSERT INTO reservas (id_hospede, id_quarto, id_funcionario_registro, data_checkin, data_checkout, valor_total_diarias, status_reserva)
            VALUES (${id_hospede}, ${id_quarto}, ${id_funcionario_registro}, ${data_checkin}, ${data_checkout}, ${valor_total_diarias}, 'Confirmada')
            RETURNING *
        `;
        return newReservation;
    }
    
    async findAll() {
        return await sql`
            SELECT r.*, h.nome_completo, q.numero_quarto
            FROM reservas r
            JOIN hospedes h ON r.id_hospede = h.id_hospede
            JOIN Quartos q ON r.id_quarto = q.id_quarto
            ORDER BY r.data_checkin ASC
        `;
    }

    async update(id: number, reservation: Pick<IReservation, 'id_hospede' | 'id_quarto' | 'data_checkin' | 'data_checkout' | 'valor_total_diarias'>) {
        const { id_hospede, id_quarto, data_checkin, data_checkout, valor_total_diarias } = reservation;
        const [updated] = await sql<IReservation[]>`
            UPDATE reservas SET
            id_hospede = ${id_hospede},
            id_quarto = ${id_quarto},
            data_checkin = ${data_checkin},
            data_checkout = ${data_checkout},
            valor_total_diarias = ${valor_total_diarias}
            WHERE id_reserva = ${id}
            RETURNING *
        `;
        return updated;
    }
    
    /**
     * FA4.2: Cancela uma reserva alterando seu status.
     */
    async cancel(id: number) {
        const [cancelled] = await sql<IReservation[]>`
            UPDATE reservas
            SET status_reserva = 'Cancelada'
            WHERE id_reserva = ${id}
            RETURNING *
        `;
        return cancelled;
    }

    // Helper para buscar a tarifa de um quarto
    async getRoomRate(roomId: number): Promise<number> {
        const [room] = await sql<{ tarifa_padrao: number }[]>`
            SELECT tarifa_padrao FROM Quartos WHERE id_quarto = ${roomId}
        `;
        return room?.tarifa_padrao || 0;
    }

    // --- MÉTODOS ADICIONADOS PARA UC-005 (CHECK-IN / CHECK-OUT) ---

    /**
     * Busca uma reserva única pelo seu ID.
     */
    async findById(id: number) {
        const [reservation] = await sql<IReservation[]>`
            SELECT * FROM reservas WHERE id_reserva = ${id}
        `;
        return reservation;
    }

    /**
     * Altera o status de uma reserva (ex: Hospedado, Finalizada).
     */
    async updateStatus(id: number, status: string) {
        const [updatedReservation] = await sql<IReservation[]>`
            UPDATE reservas
            SET status_reserva = ${status}
            WHERE id_reserva = ${id}
            RETURNING id_reserva, status_reserva
        `;
        return updatedReservation;
    }

    /**
     * RN003: Verifica se existem débitos pendentes (consumos) para uma reserva.
     */
    async hasPendingCharges(id: number): Promise<boolean> {
        const result = await sql`
            SELECT COUNT(*) FROM Consumos WHERE id_reserva = ${id}
        `;
        // O operador '?.' só tenta acessar '.count' se result[0] não for nulo/undefined
        return Number(result[0]?.count) > 0;
    }
}