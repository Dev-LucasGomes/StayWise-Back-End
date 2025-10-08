import sql from "../database/postgres.js";
import type { IRoom, IRoomType } from "../types/room.js";

export default class RoomModel {

    // --- MÉTODOS PARA QUARTOS ---

    async create(room: IRoom) {
        const { id_tipo_quarto, numero_quarto, tarifa_padrao } = room;
        const [newRoom] = await sql<IRoom[]>`
            INSERT INTO quartos (id_tipo_quarto, numero_quarto, tarifa_padrao, status)
            VALUES (${id_tipo_quarto}, ${numero_quarto}, ${tarifa_padrao}, 'Disponível')
            RETURNING *
        `;
        return newRoom;
    }

    async findAll() {
        const rooms = await sql`
            SELECT q.id_quarto, q.numero_quarto, q.status, q.tarifa_padrao, tq.nome_tipo
            FROM quartos q
            INNER JOIN Tipos_Quarto tq ON q.id_tipo_quarto = tq.id_tipo_quarto
            ORDER BY q.numero_quarto ASC
        `;
        return rooms;
    }

    async findByNumber(numero_quarto: string) {
        const [room] = await sql<IRoom[]>`
            SELECT * FROM quartos WHERE numero_quarto = ${numero_quarto}
        `;
        return room;
    }
    async findById(id: number) {
        const [room] = await sql<IRoom[]>`
            SELECT * FROM Quartos WHERE id_quarto = ${id}
        `;
        return room;
    }
    async update(id: number, room: Pick<IRoom, 'id_tipo_quarto' | 'numero_quarto' | 'tarifa_padrao'>) {
        const { id_tipo_quarto, numero_quarto, tarifa_padrao } = room;
        const [updatedRoom] = await sql<IRoom[]>`
            UPDATE quartos
            SET id_tipo_quarto = ${id_tipo_quarto}, numero_quarto = ${numero_quarto}, tarifa_padrao = ${tarifa_padrao}
            WHERE id_quarto = ${id}
            RETURNING *
        `;
        return updatedRoom;
    }

    /**
     * Altera o status de um quarto específico (ex: Ocupado, Necessita Limpeza).
     */
    async updateStatus(id: number, status: string) {
        const [updatedRoom] = await sql`
            UPDATE quartos
            SET status = ${status}
            WHERE id_quarto = ${id}
            RETURNING id_quarto, numero_quarto, status
        `;
        return updatedRoom;
    }


    // --- MÉTODOS PARA TIPOS DE QUARTO (Fluxo Alternativo FA4.1) ---

    async createType(roomType: IRoomType) {
        const { nome_tipo, descricao = null, capacidade_padrao } = roomType;
        const [newType] = await sql<IRoomType[]>`
            INSERT INTO Tipos_Quarto (nome_tipo, descricao, capacidade_padrao)
            VALUES (${nome_tipo}, ${descricao}, ${capacidade_padrao})
            RETURNING *
        `;
        return newType;
    }

    async findAllTypes() {
        return await sql<IRoomType[]>`SELECT * FROM Tipos_Quarto ORDER BY nome_tipo ASC`;
    }

    async updateType(id: number, roomType: IRoomType) {
        const { nome_tipo, descricao = null, capacidade_padrao } = roomType;
        const [updatedType] = await sql<IRoomType[]>`
            UPDATE Tipos_Quarto
            SET nome_tipo = ${nome_tipo},
                descricao = ${descricao},
                capacidade_padrao = ${capacidade_padrao}
            WHERE id_tipo_quarto = ${id}
            RETURNING *
        `;
        return updatedType;
    }
}
