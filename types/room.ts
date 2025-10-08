export interface IRoomType {
    id_tipo_quarto?: number;
    nome_tipo: string;
    descricao?: string;
    capacidade_padrao: number;
}

export interface IRoom {
    id_quarto?: number;
    id_tipo_quarto: number;
    numero_quarto: string;
    status?: string;
    tarifa_padrao: number;
}