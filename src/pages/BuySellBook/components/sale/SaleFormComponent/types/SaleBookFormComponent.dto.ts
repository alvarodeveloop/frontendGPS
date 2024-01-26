import { ISaleBookActionReducer } from "@main/pages/BuySellBook/types/BuySellBook.dto";

export interface IFormSaleBook {
  id?: number;
  invoice_date: string;
  nro_rif: string;
  razon_social: string;
  nro_invoice_sale: string;
  nro_control: string;
  base: number;
  alicuota: number;
  tax_iva: number;
  total_sales_with_iva: number;
  exempt_sales: number;
  iva_retained_buyer: number;
  islr_retained_buyer: number;
  type_transaction: string;
}

export interface ISaleBookFormComponet{
  toggleDrawer: () => void
  isOpenDrawer: boolean
  idPeriod: number
  dispatchSale: (action : ISaleBookActionReducer) => void
  editSale: IFormSaleBook
}