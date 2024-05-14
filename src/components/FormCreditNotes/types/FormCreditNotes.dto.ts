import { IAlicuotas } from '@main/pages/Alicuota/models/Alicuota.dto'
import { ILastMonthRecords } from '@main/pages/BuySellBook/types/BuySellBook.dto'
import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto'
import { FieldErrors, UseFormRegister } from 'react-hook-form'

export interface ICreditNotesData {
  credit_note: string
  id_invoice_affected: string
  base: number
  base_excenta?: number
  typeInvoice: number
}

export interface ICreditNotesForm {
  invoice_date: string
  credit_note: string
  nro_control: string
  id_invoice_affected: string
  typeInvoice: number
  base: number
  base_excenta: number
  alicuota: number
  tax_iva: number
  retained_iva: number
  percentage_retained_iva: number
  voucher: string
  igtf_base: number
  igtf_total: number
  igtf_percentage?: number
  total: number
  type_transaction: string
}

export interface ICreditNotesDisplay extends ICreditNotesForm {
  nro_invoice: string
  id: number
}

export interface IFormCreditNotesComponent {
  creditNotes: ICreditNotesForm[]
  onSubmitHandler: (
    param: ICreditNotesForm,
    isEdit: boolean,
    index?: number
  ) => void
  removeCreditNoteHandler: (param: number, typeOperation?: number) => void
  typeInvoice: number //0 credito | 1 debito
  isSpecial: number //0 ordinario | 1 especial
  lastMonthRecords: ILastMonthRecords[]
  typeOperation?: number
  itsJustCurrently?: boolean
  alicuotas: IAlicuotas[]
  isReportZ?: boolean
}

export interface IcalculateDiffAmountNoteResult {
  currentBase: number
  exceptAmount: number
}

export interface IExistNoteToUpdate {
  incomeChange: ICreditNotesForm[]
  indexSelected: number
}

export interface IIgtfFieldsCreditNotes<T extends ICreditNotesForm> {
  register: UseFormRegister<T>
  typeOperation?: number
  errors: FieldErrors<T>
  igtfAmountHandler: (value: number) => void
  watchBaseIgtf: number
  companySlice: ICompaniesStoreSlice
}

export interface ITableCreditNotes {
  creditNotes: ICreditNotesForm[]
  typeInvoice: number
  toggleRow: (row: number) => void
  isSpecial: number
  editCreditNote: (note: ICreditNotesForm, index: number) => void
  customRemoveCreditNote: (index: number) => void
  expandedRows: number[]
}
