/* eslint-disable @typescript-eslint/no-explicit-any */
import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto'

export interface IRetainedIvaNotePdf {
  body: INoteIvaRetainedPdf
  typeOperation: number
  companySelector: ICompaniesStoreSlice
}

export interface IBodyTableIvaRetainedNotePdf {
  body: INoteIvaRetainedPdf
  styles: any
}

export interface IHeaderTableIvaRetainedNotePdf {
  styles: any
}

export interface IRetainedIvaNoteInformationPdf {
  firstTitle: string
  firstContent: string
  secondTitle: string
  secontContent: string
  isPeriodoFiscal?: boolean
  companySelector: ICompaniesStoreSlice
}

export interface ITitleHeaderTableRetainedIvaNotePdf {
  styles: any
}

export interface ITotalTdTableIvaRetainedNotePdf {
  styles: any
  body: INoteIvaRetainedPdf
}

export interface INoteIvaRetainedPdf {
  credit_note: string
  base: number
  base_excenta: number
  nro_control: string
  alicuota: number
  tax_iva: number
  retained_iva: number
  percentage_retained_iva: number
  voucher: string
  total: number
  type_transaction: string
  typeInvoice: number
  invoice_date: string
  rif_provider: string
  nro_invoice: string
  razon_social: string
  address: string
}
