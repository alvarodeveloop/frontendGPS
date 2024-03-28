import {
  IIslrAmountCalculate,
  ISLR_TARIFAS_NO_ACUMULATIVAS,
  IValuesISLR,
} from './islrTable'

export interface ICalculateTotalInvoices {
  base: number
  excempt_base: number
  alicuouta: number
  igtf_base: number
  igtf_percentage: number
}

export interface IReturnCalculateTotalInvoices {
  base: number
  excempt_base: number
  igtfTotal: number
  total: number
  totalIva: number
}

/**
 * Funcion para formatear los montos a numeros con 2 decimales
 * @param {number} num
 * @returns {number}
 */
export const formatNumbersWithDecimas = (num: number) => {
  return Math.trunc(num * 100) / 100
}

/**
 * Funcion que calcula el total de una factura
 * @param {ICalculateTotalInvoices} params
 * @returns { IReturnCalculateTotalInvoices }
 */
export const calculateTotalInvoices = (
  params: ICalculateTotalInvoices
): IReturnCalculateTotalInvoices => {
  const { alicuouta, base, excempt_base, igtf_base, igtf_percentage } = params

  const totalIva = formatNumbersWithDecimas((base * alicuouta) / 100)
  let totalWithIva = formatNumbersWithDecimas(
    Number(base) + Number(totalIva) + Number(excempt_base)
  )

  const igtfAmount = formatNumbersWithDecimas(
    (igtf_base * igtf_percentage) / 100
  )
  totalWithIva += igtfAmount

  return {
    base,
    excempt_base,
    igtfTotal: igtfAmount,
    total: totalWithIva,
    totalIva,
  }
}

export const parseNumber = (number: string | number | undefined | null) => {
  if (!number) return 0
  return Number(number)
}

/**
 * Funcion para calcular el monto del islr
 * @param { IValuesISLR } value
 * @param { number }alicuota
 * @param { number }totalInvoice
 * @returns { IIslrAmountCalculate }
 */
export const calculateIslrAmount = (
  value: IValuesISLR,
  alicuota: number,
  totalInvoice: number
): IIslrAmountCalculate => {
  if (value.is_accumulated) {
    return calculateIslrAccumulated(value, alicuota, totalInvoice)
  } else {
    return calculateIslrNoAccumulated(value, alicuota, totalInvoice)
  }
}

const calculateIslrNoAccumulated = (
  value: IValuesISLR,
  alicuota: number,
  totalInvoice: number
) => {
  const islrBase = formatNumbersWithDecimas(totalInvoice / (alicuota / 100 + 1))
  const islrBaseFinal = formatNumbersWithDecimas((islrBase * value.base) / 100)
  let islrValue = formatNumbersWithDecimas(
    (islrBaseFinal * value.percentage) / 100
  )
  let islrSustrahend = 0
  if (
    value.paymentGreaterThan &&
    totalInvoice >= parseNumber(value.paymentGreaterThan)
  ) {
    islrValue = formatNumbersWithDecimas(islrValue - value.value_extra)
    islrSustrahend = value.value_extra
  }

  return {
    islrTotal: islrValue,
    islrSustrahend,
    islrPercentage: value.percentage,
    islrBase: value.base,
  }
}

const calculateIslrAccumulated = (
  value: IValuesISLR,
  alicuota: number,
  totalInvoice: number
) => {
  let islrPercentage = 0
  let islrSustrahend = 0
  if (totalInvoice <= ISLR_TARIFAS_NO_ACUMULATIVAS.lower.amount_payment) {
    islrPercentage = ISLR_TARIFAS_NO_ACUMULATIVAS.lower.tax_percentage
    islrSustrahend = ISLR_TARIFAS_NO_ACUMULATIVAS.lower.sustrahend
  } else if (
    totalInvoice > ISLR_TARIFAS_NO_ACUMULATIVAS.lower.amount_payment &&
    totalInvoice <= ISLR_TARIFAS_NO_ACUMULATIVAS.medium.amount_payment
  ) {
    islrPercentage = ISLR_TARIFAS_NO_ACUMULATIVAS.medium.tax_percentage
    islrSustrahend = ISLR_TARIFAS_NO_ACUMULATIVAS.medium.sustrahend
  } else {
    islrPercentage = ISLR_TARIFAS_NO_ACUMULATIVAS.high.tax_percentage
    islrSustrahend = ISLR_TARIFAS_NO_ACUMULATIVAS.high.sustrahend
  }
  const islrBase = formatNumbersWithDecimas(totalInvoice / (alicuota / 100 + 1))
  const islrBaseFinal = formatNumbersWithDecimas((islrBase * value.base) / 100)
  let islrValue = formatNumbersWithDecimas(
    (islrBaseFinal * islrPercentage) / 100
  )
  islrValue = formatNumbersWithDecimas(islrValue - islrSustrahend)

  return {
    islrTotal: islrValue,
    islrSustrahend,
    islrPercentage: islrPercentage,
    islrBase: value.base,
  }
}
