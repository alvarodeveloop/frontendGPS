import { ILastMonthRecords } from '@main/pages/BuySellBook/types/BuySellBook.dto'
import { FieldErrors, UseFormRegister } from 'react-hook-form'

export interface ICreditNotesData {
  credit_note: string
  id_invoice_affected: string
  base: number
  base_excenta?: number
  typeInvoice: number
}

export interface ICreditNotesForm {
  credit_note: string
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
}

export interface ICreditNotesDisplay extends ICreditNotesForm {
  nro_invoice: string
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
  isPurchase?: boolean
  itsJustCurrently?: boolean
}

export interface IcalculateDiffAmountNoteResult {
  currentBase: number
  exceptAmount: number
}

export interface IExistNoteToUpdate {
  incomeChange: ICreditNotesData[]
  indexSelected: number
}

export interface IIgtfFieldsCreditNotes<T extends ICreditNotesForm> {
  register: UseFormRegister<T>
  isPurchase?: boolean
  errors: FieldErrors<T>
  igtfAmountHandler: (value: number) => void
  isSpecial: number
  watchBaseIgtf: number
}
