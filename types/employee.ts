export interface IEmployee {
    id_funcionario?: number;
    id_perfil: number;      // Essencial para o cadastro
    nome: string;
    email: string;
    senha_hash: string;
    status?: string;
    data_criacao?: Date;
}