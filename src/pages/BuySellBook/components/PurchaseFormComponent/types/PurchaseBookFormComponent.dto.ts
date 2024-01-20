import { IPurchaseBookActionReducer } from "@main/pages/BuySellBook/types/BuySellBook.dto";

export interface IFormPurchaseBook {
  id?: number;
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

export interface IPurchaseBookFormComponet{
  toggleDrawer: () => void
  isOpenDrawer: boolean
  idPeriod: number
  dispatchPurchase: (action : IPurchaseBookActionReducer) => void
  editPurchase: IFormPurchaseBook
}