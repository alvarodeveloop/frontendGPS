export interface ITotalGraphicResults{
    total_base: number;
    total_iva: number;
    total_without_iva: number;   
}

export interface IProviderResult{
    rif: string;
    razon_social: string;
    address: string;
    phone: string;
    is_special: boolean;
}