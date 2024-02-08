import { ISaleReportZActionReducer } from "@main/pages/ReportZ/reducers/saleReportZ.reducer";

export interface ICustomFiltersSaleReportZ{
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

export interface IDeleteRecordSaleReportZ{
    id: number;
}

export interface IFormSaleReportZ{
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

export interface IInitalReducerSaleReportZ{
    isLoading: boolean;
    purchases: Required<IFormSaleReportZ>[];
    isOpenDraweSale: boolean;
    isOpenDrawerFilterSale: boolean;
    shouldFetchSales: boolean;
    editSaleRecord: IFormSaleReportZ;
    customFilters: ICustomFiltersSaleReportZ;
    totalSales: number;
    graphicResults: {
        total_iva: number,
        total_base: number,
        total_without_iva: number
    },
    deleteRecord: IDeleteRecordSaleReportZ
}

export interface ISaleReportZComponent{
    idPeriod: number;
}

export interface IGetSaleReportZResult{
  purchases: Required<IFormSaleReportZ>[],
  total?: number
}

export interface ITableSaleReportZTotalComponent{
    state: IInitalReducerSaleReportZ
}

export interface ITableSaleReportZComponent{
    state: IInitalReducerSaleReportZ;
    editSale: (param : IFormSaleReportZ) => void; 
    deleteSaleHandler: (record: number) => void
}

export interface IDrawerSaleReportZ{
    isOpen: boolean;
    toggleDrawer: () => void
    dispatchSale:  (value: ISaleReportZActionReducer) => void;
    editSale: IFormSaleReportZ
}

export interface ISaleReportZFormComponet{
  toggleDrawer: () => void
  isOpenDrawer: boolean
  dispatchSale: (action : ISaleReportZActionReducer) => void
  editSale: IFormSaleReportZ
}

export interface IDrawerSaleReportZFilter{
    toggleDrawer: () => void;
    state: IInitalReducerSaleReportZ;
    dispatchSale: (action : ISaleReportZActionReducer) => void
}

export interface IDrawerSaleReportZFilterForm{
    fromDate: string;
    toDate: string;
    nroControl: string;
    nroInvoice: number | null;
    type_transaction: string;
    razon_social: string;
    nro_rif: string;
}