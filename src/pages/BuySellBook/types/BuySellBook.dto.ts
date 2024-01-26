import { IFormPurchaseBook } from "../components/PurchaseFormComponent/types/PurchaseBookFormComponent.dto";
import { BUY_BOOK_ACTIONS } from "../reducer/buyBook.actions";

export type MainTabsBuySellBook = 'compras' | 'ventas';


export interface GetPurchaseOperationsResult{
  purchases: IPurchaseOperationsResult[],
  total?: number
}
export interface IPurchaseOperationsResult {
  id: number;
  invoice_date: string;
  nro_rif: string;
  razon_social: string;
  nro_invoice_purchase: string;
  nro_control: string;
  base: number;
  alicuota: number;
  tax_iva: number;
  total_purchases_with_iva: number;
  purchases_without_credits_right: number;
  type_transaction: string;
}

export interface ICustomFiltersPurchaseBook{
  offset: number;
  limit: number;
  nroInvoice: string;
  nroControl: string;
  fromDate: string;
  toDate: string;
  isFullFetched: number;
  type_transaction: string;
}

export interface ITotalSUmPurchaseBook{
  total_without_iva: number;
  total_base: number;
  total_iva: number;
}

export interface IDeleteRecordPurchaseBook{
  id: number;
  nroInvoice: string;
}

export interface IInitalReducerPurchaseBook{
    purchases: IPurchaseOperationsResult[];
    isLoading: boolean;
    isOpenDrawePurchase: boolean;
    shouldFetchPurchases: boolean;
    editPurchaseRecord: IFormPurchaseBook;
    customFilters: ICustomFiltersPurchaseBook;
    totalPurchases: number;
    graphicResults : ITotalSUmPurchaseBook
    isOpenDrawerFilterPurchase: boolean
    deleteRecord: IDeleteRecordPurchaseBook
}

export interface IPurchaseBookActionReducer {
    type: BUY_BOOK_ACTIONS;
    payload?: Partial<IInitalReducerPurchaseBook>;
}