import type { Request, Response } from "express"
import EmployeeModel from '../models/crud_manager.js';
import bcrypt from 'bcrypt';

const employeeModel = new EmployeeModel ();
const SALT_ROUNDS = 10; // Fator de custo para o hash da senha

export default class EmployeeController {

    /**
     * Fluxo Principal – Cadastrar novo usuário (FP01 a FP06)
     */
    public async create(req: Request, res: Response) {
        try {
            const { nome, email, senha, id_perfil } = req.body;

            // Validação de campos obrigatórios (FE4.2)
            if (!nome || !email || !senha || !id_perfil) {
                return res.status(400).json({ message: "Todos os campos são obrigatórios." });
            }

            // Verifica se o e-mail já existe (FE4.1)
            const existingEmployee = await employeeModel.findByEmail(email);
            if (existingEmployee) {
                return res.status(409).json({ message: "O e-mail informado já está em uso." });
            }

            // Criptografa a senha antes de salvar
            const senha_hash = await bcrypt.hash(senha, SALT_ROUNDS);

            const newEmployee = await employeeModel.create({ nome, email, senha_hash, id_perfil });
            
            return res.status(201).json({ message: "Usuário cadastrado com sucesso!", employee: newEmployee });

        } catch (error) {
            console.error("Erro ao criar funcionário:", error);
            return res.status(500).json({ message: "Erro interno no servidor." });
        }
    }

    /**
     * Lista todos os usuários
     */
    public async getAll(req: Request, res: Response) {
        try {
            const employees = await employeeModel.findAll();
            return res.status(200).json(employees);
        } catch (error) {
            console.error("Erro ao listar funcionários:", error);
            return res.status(500).json({ message: "Erro interno no servidor." });
        }
    }

    /**
     * Fluxo Alternativo – Editar usuário existente (FA4.1)
     */
    public async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { nome, email, id_perfil } = req.body;

            if (!nome || !email || !id_perfil) {
                return res.status(400).json({ message: "Os campos nome, email e id_perfil são obrigatórios." });
            }

            const updatedEmployee = await employeeModel.update(Number(id), { nome, email, id_perfil });

            if (!updatedEmployee) {
                return res.status(404).json({ message: "Funcionário não encontrado." });
            }

            return res.status(200).json({ message: "Usuário atualizado com sucesso!", employee: updatedEmployee });

        } catch (error) {
            console.error("Erro ao atualizar funcionário:", error);
            return res.status(500).json({ message: "Erro interno no servidor." });
        }
    }

    /**
     * Fluxo Alternativo – Desativar usuário existente (FA4.2)
     */
    public async deactivate(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const deactivatedEmployee = await employeeModel.deactivate(Number(id));

            if (!deactivatedEmployee) {
                return res.status(404).json({ message: "Funcionário não encontrado." });
            }

            return res.status(200).json({ message: "Usuário desativado com sucesso!" });

        } catch (error) {
            console.error("Erro ao desativar funcionário:", error);
            return res.status(500).json({ message: "Erro interno no servidor." });
        }
    }
}