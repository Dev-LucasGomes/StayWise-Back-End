export interface IGuest {
    id_hospede?: number;
    nome_completo: string;
    email?: string;
    telefone?: string;
    documento?: string;
    data_nascimento?: Date;
    data_cadastro?: Date;
}