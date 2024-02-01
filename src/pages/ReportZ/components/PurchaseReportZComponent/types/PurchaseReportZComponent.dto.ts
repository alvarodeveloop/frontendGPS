export interface ICustomFiltersPurchaseReportZ{
    fromDate: string;
    limit: number;
    nroControl: string;
    nroInvoice: number | null;
    offset: number;
    toDate: string;
    isFullFetched: number;
    type_transaction: string;
}

export interface IDeleteRecordPurchaseReportZ{
    id: number;
    nroInvoice: string;
}

export interface IFormPurchaseReportZ{
    id?: number,
    invoice_date: string;
    nro_rif: string;
    razon_social : string;
    invoice_nro_purchase: string;
    nro_control_purchase: string;
    type_transaction: string;
    total: number;
    excempt_amount: number;
    base: number;
    alicuota: number;
    tax_iva: number;
}

export interface IInitalReducerPurchaseReportZ{
    isLoading: boolean;
    purchases: Required<IFormPurchaseReportZ>[];
    isOpenDrawePurchase: boolean;
    isOpenDrawerFilterPurchase: boolean;
    shouldFetchPurchases: boolean;
    editPurchaseRecord: IFormPurchaseReportZ;
    customFilters: ICustomFiltersPurchaseReportZ;
    totalPurchases: number;
    graphicResults?: {
        total_iva: 0,
        total_base: 0,
        total_without_iva: 0
    },
    deleteRecord: IDeleteRecordPurchaseReportZ
}

export interface IPurchaseReportZComponent{
    idPeriod: number;
}

export interface IGetPurchaseReportZResult{
  purchases: Required<IFormPurchaseReportZ>[],
  total?: number
}