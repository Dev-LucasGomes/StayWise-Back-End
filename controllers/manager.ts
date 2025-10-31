import type { Request, Response } from "express"
import bcrypt from 'bcrypt';
import ManagerModel from "../models/crud_manager.js";


const employeeModel = new ManagerModel();
const SALT_ROUNDS = 10; // Fator de custo para o hash da senha

export default class ManagerController {

    /**
     * Fluxo Principal – Cadastrar novo usuário (FP01 a FP06)
     */
    public async create(req: Request, res: Response) {
        try {
            const { nome, email, senha, id_perfil } = req.body;

            // Validação de campos obrigatórios (FE4.2)
            if (!nome || !email || !senha || !id_perfil) {
                return res.status(400).json({
                    success: false,
                    statusCode: 400,
                    body: {
                        text: "Todos os campos são obrigatorios"
                    }
                });
            }

            // Verifica se o e-mail já existe (FE4.1)
            const existingEmployee = await employeeModel.findByEmail(email);
            if (existingEmployee) {
                return res.status(409).json({
                    success: false,
                    statusCode: 409,
                    body: {
                        text: "O email informado ja esta em uso"
                    }
                });
            }

            // Criptografa a senha antes de salvar
            const senha_hash = await bcrypt.hash(senha, SALT_ROUNDS);

            const newEmployee = await employeeModel.create({ nome, email, senha_hash, id_perfil });

            return res.status(201).json({
                success: true,
                statusCode: 201,
                body: {
                    text: "Usuario cadastrado com sucesso!", employee: newEmployee
                }
            });

        } catch (error) {
            console.error("Erro ao criar funcionário:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: {
                    text: "Erro interno do servidor"
                }
            });
        }
    }

    /**
     * Lista todos os usuários
     */
    public async getAll(req: Request, res: Response) {
        try {
            const employees = await employeeModel.findAll();
            return res.status(200).json({
                success: true,
                statusCode: 200,
                body: {
                    employees
                }
            });
        } catch (error) {
            console.error("Erro ao listar funcionários:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: {
                    text: "Erro interno do servidor"
                }
            });
        }
    }
    public async getEmployeeById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const employee = await employeeModel.findById(id!);

            if (!employee) {
                return res.status(404).json({
                    success: false,
                    text: 'Funcionário não encontrado.'
                });
            }
            return res.status(200).json({
                success: true,
                body: { employee }
            });

        } catch (error) {
            console.error('Erro ao buscar funcionário por ID:', error);
            return res.status(500).json({
                success: false,
                text: 'Erro interno no servidor.'
            });
        }
    };

    /**
     * Fluxo Alternativo – Editar usuário existente (FA4.1)
     */
    public async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { nome, email, id_perfil } = req.body;

            if (!nome || !email || !id_perfil) {
                return res.status(400).json({
                    success: false,
                    statusCode: 400,
                    body: {
                        text: "Os campos nome, email e id_perfil são obrigatórios."
                    }
                });
            }

            const updatedEmployee = await employeeModel.update(Number(id), { nome, email, id_perfil });

            if (!updatedEmployee) {
                return res.status(404).json({
                    success: false,
                    statusCode: 404,
                    body: {
                        text: "Funcionário não encontrado."
                    }
                });
            }

            return res.status(200).json({
                success: true,
                statusCode: 200,
                body: {
                    text: "Usuário atualizado com sucesso!"
                }
            });

        } catch (error) {
            console.error("Erro ao atualizar funcionário:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: {
                    text: "Erro interno do servidor."
                }
            });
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
                return res.status(404).json({
                    success: false,
                    statusCode: 404,
                    body: {
                        text: "Funcionário não encontrado."
                    }
                });
            }

            return res.status(200).json({
                success: true,
                statusCode: 200,
                body: {
                    text: "Usuario desativado com sucesso!"
                }
            });

        } catch (error) {
            console.error("Erro ao desativar funcionário:", error);
            return res.status(500).json({
                success: false,
                statusCode: 500,
                body: {
                    text: "Erro interno do servidor"
                }
            });
        }
    }
}