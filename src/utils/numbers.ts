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
