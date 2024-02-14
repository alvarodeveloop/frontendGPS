import { IPurchaseReportZActionReducer } from "@main/pages/ReportZ/reducers/purchaseReportZ.reducer";

export interface ICustomFiltersPurchaseReportZ{
    fromDate: string;
    limit: number;
    nroControl: string;
    nroInvoice: number | null;
    offset: number;
    toDate: string;
    isFullFetched: number;
    type_transaction: string;
    razon_social: string;
    nro_rif: string;
}

export interface IDeleteRecordPurchaseReportZ{
    id: number;
}

export interface IFormPurchaseReportZ{
    id?: number,
    invoice_date: string;
    nro_rif: string;
    razon_social : string;
    invoice_nro_purchase: number | null;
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
    graphicResults: {
        total_iva: number | undefined,
        total_base: number | undefined,
        total_without_iva: number | undefined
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

export interface ITablePurchaseReportZTotalComponent{
    state: IInitalReducerPurchaseReportZ
}

export interface ITablePurchaseReportZComponent{
    state: IInitalReducerPurchaseReportZ;
    editPurchase: (param : IFormPurchaseReportZ) => void; 
    deletePurchaseHandler: (record: number) => void
}

export interface IDrawerPurchaseReportZ{
    isOpen: boolean;
    toggleDrawer: () => void
    dispatchPurchase:  (value: IPurchaseReportZActionReducer) => void;
    editPurchase: IFormPurchaseReportZ
}

export interface IPurchaseReportZFormComponet{
  toggleDrawer: () => void
  isOpenDrawer: boolean
  dispatchPurchase: (action : IPurchaseReportZActionReducer) => void
  editPurchase: IFormPurchaseReportZ
}

export interface IDrawerPurchaseReportZFilter{
    toggleDrawer: () => void;
    state: IInitalReducerPurchaseReportZ;
    dispatchPurchase: (action : IPurchaseReportZActionReducer) => void
}

export interface IDrawerPurchaseReportZFilterForm{
    fromDate: string;
    toDate: string;
    nroControl: string;
    nroInvoice: number | null;
    type_transaction: string;
    razon_social: string;
    nro_rif: string;
}