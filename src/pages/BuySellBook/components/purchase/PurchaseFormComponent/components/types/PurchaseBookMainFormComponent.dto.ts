import { AccordionEventKey } from 'react-bootstrap/esm/AccordionContext'
import { FieldErrors, FieldValues, UseFormRegister } from 'react-hook-form'
import { IValuesISLR } from '@main/utils/islrTable'

export interface PurchaseBookMainFormComponent<T extends FieldValues> {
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
}
