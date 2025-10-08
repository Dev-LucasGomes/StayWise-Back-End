import sql from "../database/postgres.js";
import type { IEmployee } from "../types/employee.js";
import EmployeeModel from "./employee_model.js";

export default class ManagerModel extends EmployeeModel {
    /**
     * Cria um novo funcionário no banco de dados.
     */
    public async create(employee: Omit<IEmployee, 'id_funcionario' | 'ativo' | 'data_criacao'>) {

        const { nome, email, senha_hash, id_perfil } = employee;

        const [newEmployee] = await sql<IEmployee[]>`
            INSERT INTO Funcionarios (nome, email, senha_hash, id_perfil)
            -- CORREÇÃO: Variáveis com letras minúsculas na query
            VALUES (${nome}, ${email}, ${senha_hash}, ${id_perfil})
            RETURNING id_funcionario, nome, email
        `;
        return newEmployee;
    }

    /**
     * Atualiza os dados de um funcionário existente.
     */
    public async update(id: number, employee: Pick<IEmployee, 'nome' | 'email' | 'id_perfil'>) {

        const { nome, email, id_perfil } = employee;

        const [updatedEmployee] = await sql<IEmployee[]>`
            UPDATE Funcionarios
            -- CORREÇÃO: Variáveis com letras minúsculas na query
            SET nome = ${nome}, email = ${email}, id_perfil = ${id_perfil}
            WHERE id_funcionario = ${id}
            RETURNING id_funcionario, nome, email
        `;
        return updatedEmployee;
    }

    /**
     * Desativa a conta de um funcionário (soft delete).
     */
    public async deactivate(id: number) {
        const [deactivatedEmployee] = await sql`
            UPDATE Funcionarios
            SET ativo = false
            WHERE id_funcionario = ${id}
            RETURNING id_funcionario, nome, ativo
        `;
        return deactivatedEmployee;
    }
}