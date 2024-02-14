import { ICreditNotesData } from "@main/components/FormCreditNotes/types/FormCreditNotes.dto";
import { ISaleReportZActionReducer } from "@main/pages/ReportZ/reducers/saleReportZ.reducer";

export interface ICustomFiltersSaleReportZ{
    fromDate: string;
    limit: number;
    nroControl: string;
    nroInvoice: number | undefined;
    offset: number;
    toDate: string;
    isFullFetched: number;
    type_transaction: string;
    begin_invoice_number: number | undefined;
    until_invoice_number: number | undefined;

}

export interface IDeleteRecordSaleReportZ{
    id: number;
}


export interface IFormSaleReportZ{
    id?: number,
    invoice_date: string;
    invoice_nro: number;
    razon_social : string;
    creditNote: ICreditNotesData[];
    type_transaction: string;
    total: number;
    excempt_amount: number;
    base: number;
    alicuota: number;
    tax_iva: number;
    iva_retained_buyer: number;
}

export interface ISaleResultReportZ{
    id: number
    invoice_date: string
    razon_social: string
    begin_invoice_number: number
    until_invoice_number: number
    invoice_nro: number
    report_nro: number
    creditNotes: ICreditNotesData[] 
    type_transaction: string
    total: number
    excempt_amount: number
    base: number;
    alicuota: number
    tax_iva: number
    iva_retained_buyer: number
}

export interface IInitalReducerSaleReportZ{
    isLoading: boolean;
    sales: Required<ISaleResultReportZ>[];
    isOpenDraweSale: boolean;
    isOpenDrawerFilterSale: boolean;
    shouldFetchSales: boolean;
    editSaleRecord: IFormSaleReportZ;
    customFilters: ICustomFiltersSaleReportZ;
    totalSales: number;
    creditNotesDisplay: ICreditNotesData[] ,
    graphicResults: {
        total_iva: number | undefined,
        total_base: number | undefined,
        total_without_iva: number | undefined 
    },
    deleteRecord: IDeleteRecordSaleReportZ
}

export interface ISaleReportZComponent{
    idPeriod: number;
}

export interface IGetSaleReportZResult{
  sales: Required<ISaleResultReportZ>[],
  total?: number
}

export interface ITableSaleReportZTotalComponent{
    state: IInitalReducerSaleReportZ
}

export interface ITableSaleReportZComponent{
    state: IInitalReducerSaleReportZ;
    editSale: (param : ISaleResultReportZ) => void; 
    deleteSaleHandler: (record: number) => void;
    dispatchSale:  (value: ISaleReportZActionReducer) => void;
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
    nroInvoice: number | undefined;
    type_transaction: string;
    begin_invoice_number: number | undefined,
    until_invoice_number: number | undefined
}