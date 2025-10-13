import sql from "../database/postgres.js";
import type { IGuest } from "../types/guest.js";

export default class GuestModel {
    async create(guest: IGuest) {
        const { nome_completo, email, telefone, documento } = guest;

        const [newGuest] = await sql<IGuest[]>`
            INSERT INTO hospedes (nome_completo, email, telefone, documento)
            VALUES (
                ${nome_completo},
                ${email},
                ${telefone ?? null},
                ${documento}
            )
            RETURNING *
        `;
        return newGuest;
    }

    async findAll() {
        return await sql<IGuest[]>`SELECT * FROM hospedes ORDER BY nome_completo ASC`;
    }

    /**
     * Encontra um hóspede específico pelo email.
     */
    public async findByEmail(email: string) {
        const [guest] = await sql<IGuest[]>`
            SELECT * FROM hospedes WHERE email = ${email}
        `;
        return guest;
    }
}