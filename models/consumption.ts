import sql from "../database/postgres.js";

export default class ConsumptionModel {
    async create(consumption: { id_reserva: number, id_servico: number, quantidade: number, preco_unitario_momento: number, id_funcionario_lancamento: number }) {
        const { id_reserva, id_servico, quantidade, preco_unitario_momento, id_funcionario_lancamento } = consumption;
        const [newConsumption] = await sql`
            INSERT INTO Consumos (id_reserva, id_servico, quantidade, preco_unitario_momento, id_funcionario_lancamento)
            VALUES (${id_reserva}, ${id_servico}, ${quantidade}, ${preco_unitario_momento}, ${id_funcionario_lancamento})
            RETURNING *
        `;
        return newConsumption;
    }
}