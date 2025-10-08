// Em /types/reservation.ts

export interface IReservation {
    id_reserva?: number;
    id_hospede: number;
    id_quarto: number;
    id_funcionario_registro: number; // ID do recepcionista logado
    data_checkin: Date;
    data_checkout: Date;
    status_reserva?: 'Confirmada' | 'Hospedado' | 'Finalizada' | 'Cancelada';
    valor_total_diarias: number;
    data_criacao?: Date;
}