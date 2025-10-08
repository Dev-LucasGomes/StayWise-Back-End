import sql from "../database/postgres.js"
import type { IEmployee } from "../types/employee.js";

export default abstract class EmployeeModel {
    /**
     * Lista todos os funcionários e seus perfis.
     */
    public async findAll() {
        const employees = await sql`
            SELECT f.id_funcionario, f.nome, f.email, f.ativo, p.nome_perfil
            FROM Funcionarios f
            INNER JOIN Perfis p ON f.id_perfil = p.id_perfil
            ORDER BY f.nome ASC
        `;
        return employees;
    }

    /**
     * Encontra um funcionário específico pelo email.
     */
    public async findByEmail(email: string) {
        const [employee] = await sql<IEmployee[]>`
            SELECT * FROM Funcionarios WHERE email = ${email}
        `;
        return employee;
    }
}