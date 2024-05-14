import { formatNumbersWithDecimas } from '@main/utils/numbers'
import {
  ICreditNotesData,
  ICreditNotesForm,
  IExistNoteToUpdate,
  IcalculateDiffAmountNoteResult,
} from '../types/FormCreditNotes.dto'
import { CommonTypeTransactionsEnum } from '@main/utils/commonTypeTransactionsContaduria'
const actualIdInvoice = 'Actual'

/**
 * Funcion para saber cual es la diff de la nota de credito o debito
 * con respecto al cambio que sufrio
 *
 * @param { ICreditNotesForm } incomeNote
 * @param { ICreditNotesForm } currentNote
 * @returns { number } 0 no sufrio cambios | 1 por cambios de la base
 */
export const getTypeUpdateCreditNote = (
  incomeNote: ICreditNotesForm,
  currentNote: ICreditNotesForm
) => {
  if (incomeNote.type_transaction !== currentNote.type_transaction) {
    return 2
  }

  if (
    Number(incomeNote.base) !== Number(currentNote.base) ||
    Number(incomeNote.base_excenta) !== Number(currentNote.base_excenta)
  )
    return 1

  return 0
}

/**
 * Funcion que calcula el ajuste del monto de la factura en base al cambio en el monto
 * de la nota que sufrio en el proceso de modificacion
 *
 * @param { ICreditNotesData } incomeNote
 * @param { ICreditNotesData } currentNote
 * @param { boolean } isCredit
 * @param { number } exceptAmount
 * @param { number } currentBase
 * @returns { IcalculateDiffAmountNoteResult }
 */
export const calculateDiffAmountNoteByUpdate = (
  incomeNote: ICreditNotesData,
  currentNote: ICreditNotesData,
  isCredit: boolean,
  exceptAmount: number,
  currentBase: number
): IcalculateDiffAmountNoteResult => {
  const diffBase = Number(currentNote.base) - Number(incomeNote.base)
  const diffExcemptBase =
    Number(currentNote.base_excenta) - Number(incomeNote.base_excenta)

  if (isCredit) {
    if (diffBase < 0) currentBase -= diffBase * -1
    if (diffBase > 0) currentBase += diffBase
    if (diffExcemptBase < 0) exceptAmount -= diffExcemptBase * -1
    if (diffExcemptBase > 0) exceptAmount += diffExcemptBase
  } else {
    if (diffBase < 0) currentBase += diffBase * -1
    if (diffBase > 0) currentBase -= diffBase
    if (diffExcemptBase < 0) exceptAmount += diffExcemptBase * -1
    if (diffExcemptBase > 0) exceptAmount -= diffExcemptBase
  }

  return {
    currentBase,
    exceptAmount,
  }
}

/**
 * Funcion para remover a la factura el monto de la nota que se esta eliminando
 * @param { ICreditNotesData }incomeNote
 * @param { boolean } isCredit
 * @param { number } exceptAmount
 * @param { number } currentBase
 * @returns { IcalculateDiffAmountNoteResult }
 */
export const removeAmountToInvoiceByOutcomingNote = (
  outcomeNote: ICreditNotesData,
  isCredit: boolean,
  exceptAmount: number,
  currentBase: number
): IcalculateDiffAmountNoteResult => {
  if (isCredit) {
    currentBase += formatNumbersWithDecimas(outcomeNote.base)
    exceptAmount += formatNumbersWithDecimas(
      outcomeNote.base_excenta ? outcomeNote.base_excenta : 0
    )
  } else {
    currentBase -= +outcomeNote.base
    exceptAmount -= Number(outcomeNote.base_excenta)
  }
  return {
    currentBase,
    exceptAmount,
  }
}

/**
 * Funcion para sumar a la factura el monto de la nota que se esta agregando
 * @param { ICreditNotesData }incomeNote
 * @param { boolean } isCredit
 * @param { number } exceptAmount
 * @param { number } currentBase
 * @returns { IcalculateDiffAmountNoteResult }
 */
export const addAmountToInvoiceByIncomeNote = (
  incomeNote: ICreditNotesData,
  isCredit: boolean,
  exceptAmount: number,
  currentBase: number
): IcalculateDiffAmountNoteResult => {
  if (isCredit) {
    currentBase -= +incomeNote.base
    exceptAmount -= Number(incomeNote.base_excenta)
  } else {
    currentBase += +incomeNote.base
    exceptAmount += Number(incomeNote.base_excenta)
  }
  return {
    currentBase,
    exceptAmount,
  }
}

/**
 * Funcion que calcula el ajuste del monto de la factura en base al cambio en el monto
 * de la nota que sufrio en el proceso de modificacion
 *
 * @param { ICreditNotesData } incomeNote
 * @param { ICreditNotesData } currentNote
 * @param { boolean } isCredit
 * @param { number } exceptAmount
 * @param { number } currentBase
 * @returns { IcalculateDiffAmountNoteResult }
 */
export const handleAmountsByBaseChanges = (
  incomeNote: ICreditNotesData,
  currentNote: ICreditNotesData,
  isCredit: boolean,
  exceptAmount: number,
  currentBase: number
): IcalculateDiffAmountNoteResult => {
  const baseDiff = Number(incomeNote.base) - Number(currentNote.base)
  const baseExcemptDiff =
    Number(incomeNote.base_excenta) - Number(currentNote.base_excenta)

  if (isCredit) {
    currentBase -= baseDiff
    exceptAmount -= baseExcemptDiff
  } else {
    currentBase += baseDiff
    exceptAmount += baseExcemptDiff
  }

  return {
    currentBase,
    exceptAmount,
  }
}

/**
 * Funcion que calcula el ajuste del monto de la factura en base al cambio en el tipo de transaction
 * de la nota que sufrio en el proceso de modificacion
 *
 * @param { ICreditNotesData } incomeNote
 * @param { ICreditNotesData } currentNote
 * @param { boolean } isCredit
 * @param { number } exceptAmount
 * @param { number } currentBase
 * @returns { IcalculateDiffAmountNoteResult }
 */
export const handleAmountsByTypeTransactionChange = (
  incomeNote: ICreditNotesForm,
  isCredit: boolean,
  exceptAmount: number,
  currentBase: number
): IcalculateDiffAmountNoteResult => {
  const parseBase = Number(incomeNote.base)
  const parseBaseExcempt = Number(incomeNote.base_excenta)

  if (incomeNote.type_transaction === CommonTypeTransactionsEnum.habilitada) {
    if (isCredit) {
      currentBase -= parseBase
      exceptAmount -= parseBaseExcempt
    } else {
      currentBase += parseBase
      exceptAmount += parseBaseExcempt
    }
  } else {
    if (isCredit) {
      currentBase += parseBase
      exceptAmount += parseBaseExcempt
    } else {
      currentBase -= parseBase
      exceptAmount -= parseBaseExcempt
    }
  }

  return {
    currentBase,
    exceptAmount,
  }
}

/**
 * Funcion para saber si la nota que se esta agregando | eliminado | modificando
 * es de la factura actual o no
 * @param { ICreditNotesData[] } incomeChange
 * @returns { boolean }
 */
export const checkIsNotCurrentInvoiceOfIncomeChange = (
  incomeChange: ICreditNotesData[]
) => {
  if (
    incomeChange.length &&
    incomeChange[0].id_invoice_affected !== actualIdInvoice
  )
    return true
  return false
}

/**
 * Funcion para saber si existe alguna nota para modificar
 * @param { ICreditNotesData[] } currentNotes
 * @param { React.MutableRefObject<ICreditNotesData[]> }currentRefNotes
 * @returns
 */
export const checkIfThereIsNoteToUpdate = (
  currentNotes: ICreditNotesForm[],
  currentRefNotes: React.MutableRefObject<ICreditNotesForm[]>
): IExistNoteToUpdate => {
  let incomeChange: ICreditNotesForm[] = []
  let indexSelected: number = 0
  currentNotes.forEach((currentNote, index) => {
    if (
      Number(currentRefNotes.current[index].base) !==
        Number(currentNote.base) ||
      Number(currentRefNotes.current[index].base_excenta) !==
        Number(currentNote.base_excenta) ||
      currentRefNotes.current[index].type_transaction !==
        currentNote.type_transaction
    ) {
      incomeChange = [currentNote]
      indexSelected = index
    }
  })

  return {
    incomeChange,
    indexSelected,
  }
}

export const addNotesAmountsToBase = (
  base: number,
  baseExcempt: number | undefined,
  creditNotes: ICreditNotesForm[],
  debitNotes: ICreditNotesForm[],
  isExcempt: boolean
) => {
  const field = isExcempt ? 'base_excenta' : 'base'
  let totalCreditNoteAmout = 0
  let totalDebitNoteAmout = 0
  let totalBase = isExcempt ? baseExcempt ?? 0 : base
  creditNotes.forEach((creditNote) => {
    totalCreditNoteAmout += creditNote[field] ?? 0
  })

  debitNotes.forEach((creditNote) => {
    totalDebitNoteAmout += creditNote[field] ?? 0
  })

  totalBase += totalDebitNoteAmout
  totalBase -= totalCreditNoteAmout

  return formatNumbersWithDecimas(totalBase)
}

export const getIsSpecialValue = (
  isSpecial: number | undefined,
  isSpecialControlled: number
) => {
  if (isSpecial === undefined) return isSpecialControlled
  return isSpecial
}
