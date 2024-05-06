import { AccordionEventKey } from 'react-bootstrap/esm/AccordionContext'
import { FieldErrors, FieldValues, UseFormRegister } from 'react-hook-form'
import { IValuesISLR } from '@main/utils/islrTable'
import { IAlicuotas } from '@main/pages/Alicuota/models/Alicuota.dto'

export interface PurchaseBookMainFormComponentDto<T extends FieldValues> {
  currentDate: Date
  register: UseFormRegister<T>
  errors: FieldErrors<T>
  readonlyProviderFields: boolean
  watchIsSpecial: number
  activeControlkey: string
  setActiveControlKeyHandler: (param: AccordionEventKey) => void
  ivaRetainedHandler: (percetage: number) => void
  watchBaseIgtf: number
  igtfAmountHandler: (amount: number) => void
  changeTypePaymentIslrHandler: () => void
  changeConceptPaymentIslrHandler: (value: IValuesISLR | undefined) => void
  alicuotas: IAlicuotas[]
  editISlR: {
    idEdit?: number
    islr_type_payment: string
    islr_concept: string
  }
  watchTypePaymentIslr: string
  isPurchase: boolean
  watchPercentageRetainedIva: number
}
