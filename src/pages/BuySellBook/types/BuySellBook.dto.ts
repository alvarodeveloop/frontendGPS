import { IFormPurchaseBook } from "../components/PurchaseFormComponent/types/PurchaseBookFormComponent.dto";
import { BUY_BOOK_ACTIONS } from "../reducer/buyBook.actions";

export type MainTabsBuySellBook = 'compras' | 'ventas';

export interface GetPurchaseOperationsResult {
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

export interface IInitalReducerPurchaseBook{
    purchases: GetPurchaseOperationsResult[];
    isLoading: boolean;
    isOpenDrawePurchase: boolean;
    shouldFetchPurchases: boolean;
    editPurchaseRecord: IFormPurchaseBook
}

export interface IPurchaseBookActionReducer {
    type: BUY_BOOK_ACTIONS;
    payload?: Partial<IInitalReducerPurchaseBook>;
}