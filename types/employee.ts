export interface IEmployee {
    id_funcionario?: number;
    id_perfil: number;      // Essencial para o cadastro
    nome: string;
    email: string;
    senha_hash: string;
    ativo?: boolean;
    data_criacao?: Date;
}