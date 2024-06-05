import React, { useCallback, useEffect, useMemo, useState, useRef } from 'react'
import {
  IFormPurchaseBook,
  IPurchaseBookFormComponet,
} from './types/PurchaseBookFormComponent.dto'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Col, Form, Row, Tab } from 'react-bootstrap'
import { getCurrentDate, getValueDateToForms } from '@main/utils/time'
import {
  CommonTypeTransactionsEnum,
  commonTypeTransactions,
} from '@main/utils/commonTypeTransactionsContaduria'
import CustomButton from '@main/components/Buttons/Button'
import {
  calculateIslrAmount,
  calculateTotalInvoices,
  formatNumbersWithDecimas,
  parseNumber,
} from '@main/utils/numbers'
import buySellBookRoutes from '@main/api/routes/buySellBook.routes'
import {
  GENERAL_TOAST_ERROR_MESSAGE,
  displayToastErrorMessages,
  displayToastInfoMessages,
  displayToastSuccessMessages,
} from '@main/utils/generalConfigsToast'
import { BUY_BOOK_ACTIONS } from '@main/pages/BuySellBook/reducer/buyBook.actions'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import PurchaseBookMainFormComponent from './components/PurchaseBookMainFormComponent'
import CustomTabs from '@main/components/Tabs/CustomTabs'
import providersRoutes from '@main/api/routes/providers.routes'
import { AccordionEventKey } from 'react-bootstrap/esm/AccordionContext'
import FormCreditNotes from '@main/components/FormCreditNotes/FormCreditNotes'
import { ICreditNotesForm } from '@main/components/FormCreditNotes/types/FormCreditNotes.dto'
import {
  addAmountToInvoiceByIncomeNote,
  addNotesAmountsToBase,
  checkIfThereIsNoteToUpdate,
  getTypeUpdateCreditNote,
  handleAmountsByBaseChanges,
  handleAmountsByTypeTransactionChange,
  removeAmountToInvoiceByOutcomingNote,
} from '@main/components/FormCreditNotes/utils/FormCreditNotes'
import { IValuesISLR, getTypeIslrConcept } from '@main/utils/islrTable'
import { IAlicuotas } from '@main/pages/Alicuota/models/Alicuota.dto'
import { getTypeWord } from '@main/pages/BuySellBook/hooks/getReducer.hook'

const PurchaseBookFormComponent: React.FC<IPurchaseBookFormComponet> = ({
  toggleDrawer,
  isOpenDrawer,
  dispatchPurchase,
  editPurchase,
  lastMonthRecords,
  typeOperation,
}) => {
  // Se usa para saber si el campo tipoContribuyente fue llenado mediante el fetch del provider
  // y mandar en el formulario de guardar la factura el valor de tipoContribuyente
  const isSpecialProviderFetched = useRef(0)

  // Variables para comparar el estado viejo de las notas con los cambios nuevos que puedan tener
  const currentDebitNotes = useRef<ICreditNotesForm[]>([])
  const currentCreditNotes = useRef<ICreditNotesForm[]>([])

  // variables para saber si se debe ejecutar el useEffect del calculo de las bases y total igtf
  const shouldExecuteUseEffectBase = useRef<boolean>(false)
  const shouldExecuteUseEffectIGTF = useRef<boolean>(false)

  //Variables para prevenir el calculo de las bases con las notas cuando se carga el formulario
  //para los casos de  editar y la busqueda del proveedor cuando el rif cambie
  const shouldExecuteEffectsByEdit = useRef<boolean>(true)

  // Variables que tiene el estado viejo de las bases y se comparan con los cambios nuevos que lleguen
  const prevBaseRef = useRef<number>(0)
  const prevBaseExcemptRef = useRef<number>(0)

  const [tabs, setTabs] = useState<string>('main')
  const [activeKey, setActiveKey] = useState<string>('0')
  const [readonlyProviderFields, setReadonlyProviderFields] =
    useState<boolean>(false)
  const [keepOpenForm, setKeepFormOpen] = useState<number>(0)
  const [debitNotes, setDebitNotes] = useState<ICreditNotesForm[]>([])
  const [creditNotes, setCreditNotes] = useState<ICreditNotesForm[]>([])

  const currentDate = useMemo(() => {
    return getCurrentDate()
  }, [])

  const mainWord = useMemo(() => {
    return getTypeWord(typeOperation)
  }, [typeOperation])

  const currentAlicuotas: IAlicuotas[] = useMemo(() => {
    const alicuotas = localStorage.getItem(
      import.meta.env.VITE_ALICUOTA_LOCALSTORAGE
    )
    if (alicuotas) {
      return JSON.parse(alicuotas)
    }

    return []
  }, [])

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    watch,
    setValue,
    getValues,
    setFocus,
    reset,
  } = useForm<IFormPurchaseBook>({
    mode: 'onBlur',
    defaultValues: {
      invoice_date: getValueDateToForms(currentDate),
      type_transaction: commonTypeTransactions[0],
      alicuota: currentAlicuotas[0].alicuota,
      excempt_amount: 0,
      islr_payment_concept: '',
      islr_is_accumulated: 0,
    },
  })

  const watchRif = watch('nro_rif')
  const watchIsSpecial = watch('is_special_provider')
  const watchBase = watch('base')
  const watchAlicuota = watch('alicuota')
  const watchBaseExcempt = watch('excempt_amount')
  const watchBaseIgtf = watch('igtf_base')
  const watchTypePaymentIslr = watch('islr_type_payment')
  const alcaldiaTaxPercentage = watch('alcaldia_tax_percentage')

  const cleanForm = () => {
    reset({
      address_provider: '',
      alicuota: currentAlicuotas[0].alicuota,
      base: 0,
      excempt_amount: 0,
      igtf_base: 0,
      igtf_total: 0,
      invoice_date: getValueDateToForms(currentDate),
      is_special_provider: 0,
      isRegisteredProvider: false,
      iva_retained_amount: 0,
      iva_retained_percentage: 0,
      nro_control: '',
      nro_invoice: '',
      nro_rif: '',
      phone_provider: '',
      razon_social: '',
      tax_iva: 0,
      total: 0,
      type_transaction: '',
      voucher: '',
      islr_base_percentage: 0,
      islr_is_accumulated: 0,
      islr_payment_concept: '',
      islr_sustrahend_amount: 0,
      islr_tax_percentage: 0,
      islr_total: 0,
      islr_type_payment: '',
      islr_voucher: '',
      islr_seniat_code: '',
      alcaldia_tax_percentage: 0,
      alcaldia_tax_total: 0,
      id: 0,
    })
    unableTriggerEffects()
    setTabs('main')
    setActiveKey('0')
    setDebitNotes([])
    setCreditNotes([])
    setReadonlyProviderFields(false)
    currentCreditNotes.current = []
    currentDebitNotes.current = []
    localStorage.removeItem(import.meta.env.VITE_ISLR_LOCALSTORAGE)
    if (keepOpenForm) {
      setTimeout(() => {
        setFocus('nro_rif')
      }, 200)
    }
  }

  /**
   * Funcion para que ningun useEffect de calculo de bases o notas se ejecute
   */
  const unableTriggerEffects = () => {
    shouldExecuteUseEffectBase.current = false
    shouldExecuteUseEffectIGTF.current = false
    shouldExecuteEffectsByEdit.current = false
  }

  /**
   * Funcion manejar los cambios en las notas de credito o debito (updates)
   * @param { ICreditNotesData[] } currentNotes Variable que contiene las notas de credito | debito ya mutadas
   * @param { React.MutableRefObject<ICreditNotesData[]> } currentRefNotes Variable que contiene las notas de credito | debito que aun no se han mutado
   * @param { number } currentBase Valor de la base actualmente
   * @param { boolean } isCredit Variable para saber si las operacion matematicas son del tipo de credito o debito
   * @memberof handleDiffNotesChanges
   */
  const handleUpdateNotesChanges = useCallback(
    (
      currentNotes: ICreditNotesForm[],
      currentRefNotes: React.MutableRefObject<ICreditNotesForm[]>,
      currentBase: number,
      isCredit: boolean,
      excemptBase: number
    ) => {
      const { incomeChange, indexSelected } = checkIfThereIsNoteToUpdate(
        currentNotes,
        currentRefNotes
      )

      const outputResult = {
        currentBase,
        exceptAmount: excemptBase,
      }

      if (incomeChange.length > 0) {
        const currentNote = currentRefNotes.current[indexSelected]
        const typeChange = getTypeUpdateCreditNote(incomeChange[0], currentNote)
        if (typeChange === 1) {
          const exceptAmount = parseNumber(getValues('excempt_amount'))
          const currentChanges = handleAmountsByBaseChanges(
            incomeChange[0],
            currentNote,
            isCredit,
            exceptAmount,
            currentBase
          )
          outputResult.currentBase = currentChanges.currentBase
          outputResult.exceptAmount = currentChanges.exceptAmount
        } else if (typeChange === 2) {
          const exceptAmount = parseNumber(getValues('excempt_amount'))
          const currentChanges = handleAmountsByTypeTransactionChange(
            incomeChange[0],
            isCredit,
            exceptAmount,
            currentBase
          )
          outputResult.currentBase = currentChanges.currentBase
          outputResult.exceptAmount = currentChanges.exceptAmount
        }
      }
      return outputResult
    },
    [getValues]
  )

  /**
   * Funcion para obtener la nota de credito que es nueva o fue removida
   * @param { ICreditNotesForm[] } currentNotes
   * @param { React.MutableRefObject<ICreditNotesData[]> }currentRefNotes
   * @returns { ICreditNotesForm[] }
   * @memberof handleDiffNotesChanges
   */
  const getIncomeChange = (
    currentNotes: ICreditNotesForm[],
    currentRefNotes: React.MutableRefObject<ICreditNotesForm[]>,
    isDelete: boolean
  ) => {
    if (!isDelete) {
      return currentNotes.filter(
        (currentNote) =>
          !currentRefNotes.current.some(
            (currentRefNote) =>
              currentNote.credit_note === currentRefNote.credit_note
          )
      )
    }

    return currentRefNotes.current.filter(
      (currentRefNote) =>
        !currentNotes.some(
          (currentNote) =>
            currentNote.credit_note === currentRefNote.credit_note
        )
    )
  }

  /**
   * Funcion manejar los cambios en las notas de credito o debito (Insert | Deletes)
   * @param { ICreditNotesData[] } currentNotes Variable que contiene las notas de credito | debito que ya sufrieron los cambios
   * @param { React.MutableRefObject<ICreditNotesData[]> } currentRefNotes Variable que contiene las notas de credito | debito que aun no se han mutado
   * @param { boolean } isCredit Variable para saber si las operacion matematicas son del tipo de credito o debito
   * @param { number } currentBase Valor de la base de la factura actualmente
   * @param { number } currentBase Valor de la base excenta de la factura actualmente
   * @memberof setCurrentBaseByNotes
   */

  const handleDiffNotesChanges = useCallback(
    (
      currentNotes: ICreditNotesForm[],
      currentRefNotes: React.MutableRefObject<ICreditNotesForm[]>,
      isCredit: boolean,
      currentBase: number,
      excemptBase: number
    ) => {
      const outputResult = {
        currentBase,
        exceptAmount: excemptBase,
      }

      if (currentNotes.length > currentRefNotes.current.length) {
        const incomeChange = getIncomeChange(
          currentNotes,
          currentRefNotes,
          false
        )

        if (
          incomeChange[0].type_transaction ===
          CommonTypeTransactionsEnum.anulada
        ) {
          return outputResult
        }

        const exceptAmount = parseNumber(getValues('excempt_amount'))
        const result = addAmountToInvoiceByIncomeNote(
          incomeChange[0],
          isCredit,
          exceptAmount,
          currentBase
        )

        outputResult.currentBase = result.currentBase
        outputResult.exceptAmount = result.exceptAmount
      } else if (currentNotes.length < currentRefNotes.current.length) {
        const incomeChange = getIncomeChange(
          currentNotes,
          currentRefNotes,
          true
        )

        if (
          incomeChange[0].type_transaction ===
          CommonTypeTransactionsEnum.anulada
        ) {
          return outputResult
        }

        const exceptAmount = parseNumber(getValues('excempt_amount'))

        const outComeResult = removeAmountToInvoiceByOutcomingNote(
          incomeChange[0],
          isCredit,
          exceptAmount,
          currentBase
        )
        outputResult.currentBase = outComeResult.currentBase
        outputResult.exceptAmount = outComeResult.exceptAmount
      } else {
        const updateResultNote = handleUpdateNotesChanges(
          currentNotes,
          currentRefNotes,
          currentBase,
          isCredit,
          excemptBase
        )
        outputResult.currentBase = updateResultNote.currentBase
        outputResult.exceptAmount = updateResultNote.exceptAmount
      }

      return outputResult
    },
    [getValues, handleUpdateNotesChanges]
  )

  /**
   * Funcion que orquesta los cambios en la base de acuerdo a los cambios que sufran
   * las notas de debito | credito
   *
   * En el caso que las notas no tengan cambios , al final se le agrega a las bases el monto de notas
   * que esten registradas ya que quiere decir que la funcion esta ejecutandose porque las bases de la factura
   * cambiaron y no las notas
   *
   * @param { number } currentBase base actual de factura
   * @param { number } excemptBase base excenta actual de factura
   * @param { ICreditNotesForm[] } creditNotes
   * @param { ICreditNotesForm[] } debitNotes
   * @memberof useEffect
   */
  const setCurrentBaseByNotes = useCallback(
    (
      currentBase: number,
      excemptBase: number,
      creditNotes: ICreditNotesForm[],
      debitNotes: ICreditNotesForm[]
    ) => {
      const outputResult = {
        currentBase,
        excemptAmount: excemptBase,
      }
      if (shouldExecuteEffectsByEdit.current) {
        const outComingCreditResult = handleDiffNotesChanges(
          creditNotes,
          currentCreditNotes,
          true,
          currentBase,
          excemptBase
        )
        const outComingFinalResult = handleDiffNotesChanges(
          debitNotes,
          currentDebitNotes,
          false,
          outComingCreditResult.currentBase,
          outComingCreditResult.exceptAmount
        )

        currentCreditNotes.current = creditNotes
        currentDebitNotes.current = debitNotes
        if (
          outComingFinalResult.currentBase === currentBase &&
          currentBase !== prevBaseRef.current &&
          (creditNotes.length > 0 || debitNotes.length > 0)
        ) {
          outComingFinalResult.currentBase = addNotesAmountsToBase(
            currentBase,
            excemptBase,
            creditNotes,
            debitNotes,
            false
          )
        }

        if (
          outComingFinalResult.exceptAmount === excemptBase &&
          excemptBase !== prevBaseExcemptRef.current &&
          (creditNotes.length > 0 || debitNotes.length > 0)
        ) {
          outComingFinalResult.exceptAmount = addNotesAmountsToBase(
            currentBase,
            excemptBase,
            creditNotes,
            debitNotes,
            true
          )
        }

        outputResult.currentBase = formatNumbersWithDecimas(
          outComingFinalResult.currentBase
        )
        outputResult.excemptAmount = formatNumbersWithDecimas(
          outComingFinalResult.exceptAmount
        )
      }

      return outputResult
    },
    [handleDiffNotesChanges]
  )

  /**
   * Funcion para calcular el total de la factura tomando en cuenta el iva
   * @param { number } value
   * @memberof setCurrentBaseByNotes|setTotalIvaByExcemptPurchases|changeBaseHandler
   */
  const calculateTotalWithIva = useCallback(
    (
      base: number,
      excemptBase: number,
      creditNotes: ICreditNotesForm[],
      debitNotes: ICreditNotesForm[],
      alicuota: number
    ) => {
      const baseIgtf = parseNumber(getValues('igtf_base'))

      const amountWithNotesCalculated = setCurrentBaseByNotes(
        base,
        excemptBase,
        creditNotes,
        debitNotes
      )

      debugger
      const amountCalculates = calculateTotalInvoices({
        alicuouta: alicuota,
        base: amountWithNotesCalculated.currentBase,
        excempt_base: amountWithNotesCalculated.excemptAmount,
        igtf_base: baseIgtf,
        igtf_percentage: import.meta.env.VITE_IGTF_PERCENTAGE,
      })
      debugger
      setValue('tax_iva', amountCalculates.totalIva)
      setValue('total', amountCalculates.total)
      setValue('igtf_total', amountCalculates.igtfTotal)

      const isSpecialContributor = parseNumber(getValues('is_special_provider'))

      if (isSpecialContributor === 1) {
        const percentage_retained = parseNumber(
          getValues('iva_retained_percentage')
        )
        if (percentage_retained > 0) {
          const totalIvaRetained = formatNumbersWithDecimas(
            (amountCalculates.totalIva * percentage_retained) / 100
          )
          setValue('iva_retained_amount', totalIvaRetained)
        }
      }

      const isExistIslrTax = localStorage.getItem(
        import.meta.env.VITE_ISLR_LOCALSTORAGE
      )
      if (isExistIslrTax) {
        const islrTaxParsed: IValuesISLR = JSON.parse(isExistIslrTax)
        const result = calculateIslrAmount(
          islrTaxParsed,
          alicuota,
          amountCalculates.total,
          amountWithNotesCalculated.currentBase
        )
        setValue('islr_base_percentage', result.islrBase)
        setValue('islr_sustrahend_amount', result.islrSustrahend)
        setValue('islr_tax_percentage', result.islrPercentage)
        setValue('islr_total', result.islrTotal)
      }

      if (base !== amountWithNotesCalculated.currentBase) {
        debugger
        setValue('base', amountWithNotesCalculated.currentBase)
        shouldExecuteUseEffectBase.current = false
      }

      if (excemptBase !== amountWithNotesCalculated.excemptAmount) {
        setValue('excempt_amount', amountWithNotesCalculated.excemptAmount)
        shouldExecuteUseEffectBase.current = false
      }

      if (!shouldExecuteEffectsByEdit.current) {
        shouldExecuteEffectsByEdit.current = true
      }

      prevBaseExcemptRef.current = amountWithNotesCalculated.excemptAmount
      prevBaseRef.current = amountWithNotesCalculated.currentBase
    },
    [setValue, getValues, setCurrentBaseByNotes]
  )

  /**
   * Funcion para buscar las notas de una factura y ademas carga el formulario para la edicion
   * @param { IFormPurchaseBook } dataToEdit
   * @returns { Promise<void> }
   * @memberof useEffect
   */
  const editInvoiceHandler = useCallback(
    async (dataToEdit: IFormPurchaseBook) => {
      try {
        if (dataToEdit.id && dataToEdit.id > 0) {
          unableTriggerEffects()

          const result = await buySellBookRoutes.fetchNotesByInvoice(
            dataToEdit.id
          )

          setValue('alicuota', dataToEdit.alicuota)
          setValue('base', dataToEdit.base)
          setValue('invoice_date', getValueDateToForms(dataToEdit.invoice_date))
          setValue('nro_control', dataToEdit.nro_control)
          setValue('nro_invoice', dataToEdit.nro_invoice)
          setValue('nro_rif', dataToEdit.nro_rif)
          setValue('excempt_amount', dataToEdit.excempt_amount)
          setValue('razon_social', dataToEdit.razon_social)
          setValue('tax_iva', dataToEdit.tax_iva)
          setValue('total', dataToEdit.total)
          setValue('igtf_base', dataToEdit.igtf_base)
          setValue('igtf_total', dataToEdit.igtf_total)
          setValue('iva_retained_amount', dataToEdit.iva_retained_amount)
          setValue(
            'iva_retained_percentage',
            dataToEdit.iva_retained_percentage
          )
          setValue('voucher', dataToEdit.voucher)
          setValue('address_provider', dataToEdit.address_provider)
          setValue('phone_provider', dataToEdit.phone_provider)
          setValue('is_special_provider', dataToEdit.is_special_provider)
          setValue('islr_base_percentage', dataToEdit.islr_base_percentage)
          setValue('islr_is_accumulated', dataToEdit.islr_is_accumulated)
          setValue('islr_payment_concept', dataToEdit.islr_payment_concept)
          setValue('islr_sustrahend_amount', dataToEdit.islr_sustrahend_amount)
          setValue('islr_tax_percentage', dataToEdit.islr_tax_percentage)
          setValue('islr_total', dataToEdit.islr_total)
          setValue('islr_type_payment', dataToEdit.islr_type_payment)
          setValue('islr_voucher', dataToEdit.islr_voucher)
          setValue(
            'alcaldia_tax_percentage',
            dataToEdit.alcaldia_tax_percentage
          )
          setValue('alcaldia_tax_total', dataToEdit.alcaldia_tax_total)

          setTimeout(() => {
            if (dataToEdit.iva_retained_amount > 0) {
              setValue('iva_retained_amount', dataToEdit.iva_retained_amount)
              setValue(
                'iva_retained_percentage',
                dataToEdit.iva_retained_percentage
              )
              setValue('voucher', dataToEdit.voucher)
            }
          }, 500)

          const creditNotes = result.data.filter(
            (note) => note.typeInvoice === 0
          )
          const debitNotes = result.data.filter(
            (note) => note.typeInvoice === 1
          )

          setCreditNotes(creditNotes)
          setDebitNotes(debitNotes)
          setReadonlyProviderFields(true)

          if (dataToEdit.islr_payment_concept) {
            const concepts = getTypeIslrConcept(dataToEdit.islr_type_payment)
            const concept = concepts.find(
              (concept1) => concept1.title === dataToEdit.islr_payment_concept
            )
            if (concept)
              localStorage.setItem(
                import.meta.env.VITE_ISLR_LOCALSTORAGE,
                JSON.stringify(concept)
              )
          }

          currentCreditNotes.current = creditNotes
          currentDebitNotes.current = debitNotes

          shouldExecuteEffectsByEdit.current = false
        }
      } catch (error) {
        displayToastErrorMessages(
          'Ha ocurrido un error buscando las notas, contacte con soporte si el problema persiste'
        )
        dispatchPurchase({
          type: BUY_BOOK_ACTIONS.OPEN_DRAWER_PURCHASE,
        })
      }
    },
    [dispatchPurchase, setValue]
  )

  /**
   * Funcion para buscar los datos del proveedor de la factura
   * @param { string } rifValue
   * @memberof useEffect
   */
  const onChangeRifHandler = useCallback(
    async (rifValue: string) => {
      try {
        const result = await providersRoutes.findOneProvider(rifValue)
        if (result.data) {
          const { data } = result
          const valueSpecial = !data.is_special ? 0 : 1
          setValue('razon_social', data.razon_social)
          setValue('phone_provider', data.phone)
          setValue('address_provider', data.address)
          setValue('is_special_provider', valueSpecial)

          isSpecialProviderFetched.current = valueSpecial
          setReadonlyProviderFields(true)
          setActiveKey('1')
          setTimeout(() => {
            setFocus('invoice_date')
          }, 200)
        } else {
          setReadonlyProviderFields(false)
          setValue('razon_social', '')
          setValue('phone_provider', '')
          setValue('address_provider', '')
          setValue('is_special_provider', 0)
          isSpecialProviderFetched.current = 0
          displayToastInfoMessages(
            'No se encuentra registrado el proveedor, complete los campos'
          )
          setFocus('razon_social')
        }
      } catch (error) {
        displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE)
        setReadonlyProviderFields(false)
        isSpecialProviderFetched.current = 0
      }
    },
    [setValue, setFocus]
  )

  /**
   * Funcion para limpiar el iva retenido si el contribuyente no es especial
   * @memberof useEffect
   */
  const cleanRetainedTaxes = useCallback(() => {
    setValue('iva_retained_amount', 0)
    setValue('iva_retained_percentage', 0)
    setValue('voucher', '')

    setDebitNotes((prevNotes) => {
      return prevNotes.map((note) => {
        note.retained_iva = 0
        note.percentage_retained_iva = 0
        note.voucher = ''
        return note
      })
    })

    setCreditNotes((prevNotes) => {
      return prevNotes.map((note) => {
        note.retained_iva = 0
        note.percentage_retained_iva = 0
        note.voucher = ''
        return note
      })
    })
  }, [setValue])

  const onChangeAlcaldiaPercentageHandler = useCallback(
    (paramTax: number) => {
      const totalInvoice = parseNumber(getValues('total'))
      const totalTaxAlcaldia = formatNumbersWithDecimas(
        (totalInvoice * parseNumber(paramTax)) / 100
      )

      setValue('alcaldia_tax_total', totalTaxAlcaldia)
    },
    [setValue, getValues]
  )
  /**
   * useEffect trigger de la funcion que limpia el iva retenido si el contribuyente no es especial
   */
  useEffect(() => {
    if (+watchIsSpecial === 0) {
      cleanRetainedTaxes()
    }
  }, [watchIsSpecial, cleanRetainedTaxes])

  /**
   * useEffect que reacciona a los cambios del input del rif
   */
  useEffect(() => {
    if (!shouldExecuteEffectsByEdit.current) {
      return () => {}
    }
    if (watchRif) {
      const delayDebounceFn = setTimeout(() => {
        if (watchRif.length !== 10) {
          displayToastInfoMessages('Debe colocar un rif de 10 caracteres')
        } else {
          onChangeRifHandler(watchRif)
        }
      }, 1500)

      return () => clearTimeout(delayDebounceFn)
    } else {
      setReadonlyProviderFields(false)
    }
  }, [watchRif, onChangeRifHandler])

  /**
   * useEffect para estar a la escucha del campo de tax de alcaldias
   */
  useEffect(() => {
    if (!shouldExecuteEffectsByEdit.current) {
      return () => {}
    }

    const delayDebounceFn = setTimeout(() => {
      onChangeAlcaldiaPercentageHandler(alcaldiaTaxPercentage)
    }, 1500)

    return () => clearTimeout(delayDebounceFn)
  }, [alcaldiaTaxPercentage, onChangeAlcaldiaPercentageHandler])

  /**
   * useEffect que reacciona al evento de abrir o cerrar el drawer
   */
  useEffect(() => {
    if (isOpenDrawer) {
      localStorage.removeItem(import.meta.env.VITE_ISLR_LOCALSTORAGE)
      editInvoiceHandler(editPurchase)
      setTimeout(() => {
        setFocus('nro_rif')
      }, 200)
    }
  }, [isOpenDrawer, editPurchase, editInvoiceHandler, setFocus])

  /**
   * useEffect para calcular el total en base al cambio de la base de la factura
   */
  useEffect(() => {
    if (!shouldExecuteUseEffectBase.current) {
      shouldExecuteUseEffectBase.current = true
      return
    }

    const delayDebounceFn = setTimeout(() => {
      const formatBase = watchBase ? Number(watchBase) : 0
      const formatExcemptBase = watchBaseExcempt ? Number(watchBaseExcempt) : 0
      const formatAlicuota = watchAlicuota ? Number(watchAlicuota) : 0
      calculateTotalWithIva(
        formatBase,
        Number(formatExcemptBase),
        creditNotes,
        debitNotes,
        formatAlicuota
      )
    }, 500)

    return () => clearTimeout(delayDebounceFn)
  }, [
    watchBase,
    watchBaseExcempt,
    calculateTotalWithIva,
    debitNotes,
    creditNotes,
    watchAlicuota,
  ])

  /**
   * Funcion para parsear de string a numbers los datos que se enviaran al backend
   * @param { IFormPurchaseBook } data
   * @returns { IFormPurchaseBook }
   * @memberof onSubmit
   */
  const parseOnSubmitData = (
    data: IFormPurchaseBook
  ): IFormPurchaseBook & {
    igtf_percentage: number
    creditNote: ICreditNotesForm[]
    debitNote: ICreditNotesForm[]
  } => {
    return {
      ...data,
      alicuota: Number(data.alicuota),
      base: Number(data.base),
      excempt_amount: Number(data.excempt_amount ?? 0),
      tax_iva: Number(data.tax_iva),
      total: Number(data.total),
      igtf_base: Number(data.igtf_base ?? 0),
      igtf_total: Number(data.igtf_total ?? 0),
      iva_retained_amount: Number(data.iva_retained_amount),
      iva_retained_percentage: Number(data.iva_retained_percentage),
      isRegisteredProvider: readonlyProviderFields,
      is_special_provider: Number(data.is_special_provider),
      islr_base_percentage: Number(data.islr_base_percentage),
      islr_sustrahend_amount: Number(data.islr_sustrahend_amount),
      islr_tax_percentage: Number(data.islr_tax_percentage),
      islr_total: Number(data.islr_total),
      islr_is_accumulated: Number(data.islr_is_accumulated),
      igtf_percentage: Number(import.meta.env.VITE_IGTF_PERCENTAGE),
      alcaldia_tax_percentage: parseNumber(data.alcaldia_tax_percentage),
      alcaldia_tax_total: parseNumber(data.alcaldia_tax_total),
      creditNote: creditNotes,
      debitNote: debitNotes,
    }
  }

  /**
   * Funcion para validar que todos los campos del islr esten completados
   */
  const validateIslrFieldsSubmit = (data: IFormPurchaseBook) => {
    let validate = true
    if (
      data.islr_type_payment &&
      (!data.islr_payment_concept || !data.islr_voucher)
    ) {
      validate = false
    }

    return validate
  }

  /**
   * Funcion que maneja el evento submit del formulario de compras
   * @param { IFormPurchaseBook } data
   */
  const onSubmit: SubmitHandler<IFormPurchaseBook> = async (data) => {
    try {
      if (!validateIslrFieldsSubmit(data)) {
        displayToastErrorMessages('Debe completar el concepto de pago del islr')
        return
      }

      data = parseOnSubmitData(data)
      const isUpdate = !!(editPurchase.id && editPurchase.id > 0)
      let word = typeOperation !== 2 ? 'guardada' : 'guardado'

      if (isUpdate) {
        word = 'modificada'
        await buySellBookRoutes.updateInvoice(Number(editPurchase.id), data)
      } else {
        await buySellBookRoutes.storeInvoice(data, typeOperation)
      }

      const singularPhrase = mainWord.substring(0, mainWord.length - 1)
      displayToastSuccessMessages(`${singularPhrase} ${word} con éxito`)
      dispatchPurchase({
        type: BUY_BOOK_ACTIONS.FETCH_PURCHASES,
        payload: {
          isOpenDrawePurchase: !!keepOpenForm,
        },
      })

      if (keepOpenForm === 1) {
        cleanForm()
      }
    } catch (error) {
      displayToastErrorMessages(error as AxiosError<IErrorAxios>)
    }
  }

  /**
   * Funcion que controla el cambio de las tabs del formulario
   * @param { string | null } tabKey
   */
  const setTabsHandler = (tabKey: string | null) => {
    if (!tabKey) return
    shouldExecuteUseEffectBase.current = false
    setTabs(tabKey)
  }

  /**
   * Funcion que controla el accordion del tabs de la compra
   * @param { AccordionEventKey } value
   */
  const setActiveControlHandler = (value: AccordionEventKey) => {
    if (!value) return
    if (value !== '1') {
      shouldExecuteUseEffectBase.current = false
    } else {
      shouldExecuteUseEffectBase.current = true
    }
    setActiveKey(value.toString())
  }

  /**
   * Funcion que controla el evento submit del fomulario de las notas de credito | debito
   * @param { ICreditNotesForm } creditNote variable que contiene la nota de credito agregada o modificada
   * @param { boolean } isEdit
   * @param { number | undefined } index variable que contiene el index de la nota que se va a modificar
   */
  const onSubmitNotesHandler = useCallback(
    (creditNote: ICreditNotesForm, isEdit: boolean, index?: number) => {
      const applyFc =
        creditNote.typeInvoice === 1 ? setDebitNotes : setCreditNotes

      shouldExecuteUseEffectBase.current = true

      if (!isEdit) {
        applyFc((preveNotes) => [
          ...preveNotes,
          {
            credit_note: creditNote.credit_note,
            id_invoice_affected: creditNote.id_invoice_affected,
            base: creditNote.base,
            typeInvoice: creditNote.typeInvoice,
            base_excenta: creditNote.base_excenta,
            alicuota: creditNote.alicuota,
            percentage_retained_iva: creditNote.percentage_retained_iva,
            retained_iva: creditNote.retained_iva,
            tax_iva: creditNote.tax_iva,
            total: creditNote.total,
            voucher: creditNote.voucher,
            igtf_total: creditNote.igtf_total,
            igtf_base: creditNote.igtf_base,
            igtf_percentage: import.meta.env.VITE_IGTF_PERCENTAGE,
            type_transaction: creditNote.type_transaction,
            invoice_date: creditNote.invoice_date,
            nro_control: creditNote.nro_control,
          },
        ])
      } else {
        applyFc((currentNotes) => {
          return currentNotes.map((curentNote, currentIndex: number) => {
            if (index !== undefined && currentIndex === index) {
              return creditNote
            }

            return curentNote
          })
        })
      }
    },
    []
  )

  /**
   * Funcion para remover una nota de credito o debito
   * @param { number } index index de la nota que se va a eliminar
   * @param { number } typeOperation indica si la nota es de credito | debito
   */
  const onSubmitRemoveNotesHandler = useCallback(
    (index: number, typeOperation?: number) => {
      shouldExecuteUseEffectBase.current = true

      const applyFc = typeOperation === 1 ? setDebitNotes : setCreditNotes
      const notes = typeOperation === 1 ? debitNotes : creditNotes

      applyFc(notes.filter((_note, indexNote) => index !== indexNote))
    },
    [creditNotes, debitNotes]
  )

  /**
   * Funcion para calcular el monto de retencion de iva cuando el select de porcetaje de retecion de iva cambie
   * @param { number } percentage
   */
  const ivaRetainedHandler = (percentage: number) => {
    if (percentage > 0) {
      const percentageRetained = Number(percentage)
      const currentIva = parseNumber(getValues('tax_iva'))
      const totalRetained = (Number(currentIva) * percentageRetained) / 100
      setValue('iva_retained_amount', formatNumbersWithDecimas(totalRetained))
    } else {
      setValue('iva_retained_amount', 0)
    }
  }

  /**
   * Funcion que calcula el impuesto del igtf luego de cambiar la base del mismo
   * @param { number } value
   * @returns { void }
   * @memberof PurchaseBookMainFormComponent
   */
  const igtfAmountHandler = useCallback(
    (value: number) => {
      if (!shouldExecuteUseEffectIGTF.current) {
        shouldExecuteUseEffectIGTF.current = true
        return
      }
      const excempt_base = parseNumber(getValues('excempt_amount'))
      const alicuota = parseNumber(getValues('alicuota'))
      const base = parseNumber(getValues('base'))

      const amountCalculates = calculateTotalInvoices({
        alicuouta: alicuota,
        base,
        excempt_base: excempt_base ?? 0,
        igtf_base: value,
        igtf_percentage: import.meta.env.VITE_IGTF_PERCENTAGE,
      })
      setValue('igtf_total', amountCalculates.igtfTotal)
      setValue('total', amountCalculates.total)
    },
    [setValue, getValues]
  )

  const keepOpenFormHandler = () => {
    const value = keepOpenForm === 1 ? 0 : 1
    setKeepFormOpen(value)
  }

  /**
   * Funcion para manejar cuando cambie el tipo de pago del islr
   */
  const changeTypePaymentIslrHandler = useCallback(() => {
    setValue('islr_base_percentage', 0)
    setValue('islr_is_accumulated', 0)
    setValue('islr_sustrahend_amount', 0)
    setValue('islr_tax_percentage', 0)
    setValue('islr_total', 0)
    setValue('islr_payment_concept', '')
    setValue('islr_seniat_code', '')
    localStorage.removeItem(import.meta.env.VITE_ISLR_LOCALSTORAGE)
  }, [setValue])

  /**
   * Funcion para manejar cuando cambie el concepto de pago del islr
   * @param { IValuesISLR | undefined } value
   * @returns { void }
   */
  const changeConceptPaymentIslrHandler = useCallback(
    (value: IValuesISLR | undefined) => {
      if (!value) {
        changeTypePaymentIslrHandler()
      } else {
        const result = calculateIslrAmount(
          value,
          parseNumber(getValues('alicuota')),
          parseNumber(getValues('total')),
          parseNumber(getValues('base'))
        )
        setValue('islr_base_percentage', result.islrBase)
        setValue('islr_sustrahend_amount', result.islrSustrahend)
        setValue('islr_tax_percentage', result.islrPercentage)
        setValue('islr_total', result.islrTotal)
        setValue('islr_payment_concept', value.title)
        setValue('islr_seniat_code', value.seniatCode ?? '')
        localStorage.setItem(
          import.meta.env.VITE_ISLR_LOCALSTORAGE,
          JSON.stringify(value)
        )
      }
    },
    [setValue, getValues, changeTypePaymentIslrHandler]
  )

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <CustomTabs
        activeKey={tabs}
        defaultActiveKey="main"
        onSelect={(k) => setTabsHandler(k)}
        fill
        className="mb-3"
        id="fill-tab-buySellBookPurchaseForm"
      >
        <Tab eventKey={'main'} title={mainWord}>
          <PurchaseBookMainFormComponent
            setActiveControlKeyHandler={setActiveControlHandler}
            currentDate={currentDate}
            activeControlkey={activeKey}
            errors={errors}
            register={register}
            readonlyProviderFields={readonlyProviderFields}
            watchIsSpecial={watchIsSpecial}
            ivaRetainedHandler={ivaRetainedHandler}
            igtfAmountHandler={igtfAmountHandler}
            watchBaseIgtf={watchBaseIgtf}
            changeConceptPaymentIslrHandler={changeConceptPaymentIslrHandler}
            changeTypePaymentIslrHandler={changeTypePaymentIslrHandler}
            alicuotas={currentAlicuotas}
            editISlR={{
              idEdit: editPurchase.id,
              islr_type_payment: editPurchase.islr_type_payment,
              islr_concept: editPurchase.islr_payment_concept,
            }}
            watchTypePaymentIslr={watchTypePaymentIslr}
            typeOperation={typeOperation}
          />
        </Tab>
        <Tab eventKey={'nota_debito'} title="Nota Debito">
          <FormCreditNotes
            isSpecial={watchIsSpecial}
            creditNotes={debitNotes}
            onSubmitHandler={onSubmitNotesHandler}
            removeCreditNoteHandler={onSubmitRemoveNotesHandler}
            typeInvoice={1}
            lastMonthRecords={lastMonthRecords}
            typeOperation={typeOperation}
            itsJustCurrently
            alicuotas={currentAlicuotas}
          />
        </Tab>
        <Tab eventKey={'nota_credito'} title="Nota Credito">
          <FormCreditNotes
            isSpecial={watchIsSpecial}
            creditNotes={creditNotes}
            onSubmitHandler={onSubmitNotesHandler}
            removeCreditNoteHandler={onSubmitRemoveNotesHandler}
            typeInvoice={0}
            lastMonthRecords={lastMonthRecords}
            typeOperation={typeOperation}
            itsJustCurrently
            alicuotas={currentAlicuotas}
          />
        </Tab>
      </CustomTabs>
      <Row className="mt-4">
        <Col>
          <Form.Check // prettier-ignore
            type={'checkbox'}
            id={`check-closeDrawer`}
            label={`Mantener el formulario abierto`}
            checked={keepOpenForm === 1}
            onChange={keepOpenFormHandler}
          />
        </Col>
      </Row>
      <Row className="justify-content-center mt-4">
        <Col xs={10} lg={6}>
          <CustomButton
            color="main"
            text={`Guardar ${mainWord}`}
            type="submit"
            block
            isDisabled={!isValid || isSubmitting}
            isLoading={isValid && isSubmitting}
          />
        </Col>
        <Col xs={10} lg={6} className="mt-2 mt-lg-0">
          <CustomButton
            color="secondary"
            text="Cancelar"
            type="button"
            block
            onClick={toggleDrawer}
          />
        </Col>
      </Row>
    </form>
  )
}

export default PurchaseBookFormComponent
