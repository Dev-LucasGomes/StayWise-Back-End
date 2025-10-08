import sql from "../database/postgres.js";
import type { IService } from "../types/service.js";

export default class ServiceModel {
    async create(service: IService) {
        const { nome_servico, descricao, preco } = service;
        const [newService] = await sql<IService[]>`
            INSERT INTO Servicos_Adicionais (nome_servico, descricao, preco)
            VALUES (${nome_servico}, ${descricao ?? null}, ${preco})
            RETURNING *
        `;
        return newService;
    }

    async findAll() {
        return await sql<IService[]>`SELECT * FROM Servicos_Adicionais ORDER BY nome_servico ASC`;
    }

    async findById(id: number) {
        const [service] = await sql<IService[]>`SELECT * FROM Servicos_Adicionais WHERE id_servico = ${id}`;
        return service;
    }
}