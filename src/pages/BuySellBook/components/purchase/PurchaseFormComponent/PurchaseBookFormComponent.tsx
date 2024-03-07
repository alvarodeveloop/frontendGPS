import React, { useCallback, useEffect, useMemo, useState, useRef } from 'react'
import {
  IFormPurchaseBook,
  IPurchaseBookFormComponet,
} from './types/PurchaseBookFormComponent.dto'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Col, Row, Tab } from 'react-bootstrap'
import { getCurrentDate, getValueDateToForms } from '@main/utils/time'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'
import CustomButton from '@main/components/Buttons/Button'
import {
  calculateTotalInvoices,
  formatNumbersWithDecimas,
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
import {
  ICreditNotesData,
  ICreditNotesForm,
} from '@main/components/FormCreditNotes/types/FormCreditNotes.dto'
import {
  addAmountToInvoiceByIncomeNote,
  addNotesAmountsToBase,
  calculateDiffAmountNoteByUpdate,
  checkIfThereIsNoteToUpdate,
  checkIsNotCurrentInvoiceOfIncomeChange,
  getTypeUpdateCreditNote,
  handleAmountsNoteByIdInvoiceChange,
  removeAmountToInvoiceByOutcomingNote,
} from '@main/components/FormCreditNotes/utils/FormCreditNotes'

const PurchaseBookFormComponent: React.FC<IPurchaseBookFormComponet> = ({
  toggleDrawer,
  isOpenDrawer,
  dispatchPurchase,
  editPurchase,
  lastMonthRecords,
}) => {
  // Se usa para saber si el campo tipoContribuyente fue llenado mediante el fetch del provider
  // y mandar en el formulario de guardar la factura el valor de tipoContribuyente
  const isSpecialProviderFetched = useRef(0)

  // Variables para comparar el estado viejo de las notas con los cambios nuevos que puedan tener
  const currentDebitNotes = useRef<ICreditNotesForm[]>([])
  const currentCreditNotes = useRef<ICreditNotesForm[]>([])

  // variable para saber si se debe ejecutar la funcion de calcular el total
  // por cambios de la base excenta
  const shouldCalculateTotalByExcempt = useRef<boolean>(true)

  // variable para saber si el cambio de las bases es ejecutado por los input del form o por
  // el cambio de las notas
  const isByInputBaseChange = useRef<boolean>(true)

  // variables para saber si se debe ejecutar el useEffect del calculo de las bases, notas y total igtf
  const shouldExecuteUseEffectBase = useRef<boolean>(false)
  const shouldExecuteUseEffectBaseExcenta = useRef<boolean>(false)
  const shouldExecuteUseEffectCreditNote = useRef<boolean>(true)
  const shouldExecuteUseEffectDebitNote = useRef<boolean>(true)
  const shouldExecuteUseEffectIGTF = useRef<boolean>(false)

  const [tabs, setTabs] = useState<string>('main')
  const [activeKey, setActiveKey] = useState<string>('0')
  const [readonlyProviderFields, setReadonlyProviderFields] =
    useState<boolean>(false)
  const [debitNotes, setDebitNotes] = useState<ICreditNotesForm[]>([])
  const [creditNotes, setCreditNotes] = useState<ICreditNotesForm[]>([])

  const currentDate = useMemo(() => {
    return getCurrentDate()
  }, [])

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    reset,
    watch,
    setValue,
    getValues,
    setFocus,
  } = useForm<IFormPurchaseBook>({
    mode: 'onBlur',
    defaultValues: {
      invoice_date: getValueDateToForms(currentDate),
      type_transaction: commonTypeTransactions[0],
      alicuota: 16,
      excempt_amount: 0,
    },
  })

  const watchRif = watch('nro_rif')
  const watchIsSpecial = watch('is_special_provider')
  const watchBase = watch('base')
  const watchBaseExcempt = watch('excempt_amount')

  /**
   * Funcion para que ningun useEffect de calculo de bases o notas se ejecute
   */
  const unableTriggerEffects = () => {
    shouldExecuteUseEffectBase.current = false
    shouldExecuteUseEffectBaseExcenta.current = false
    shouldExecuteUseEffectCreditNote.current = false
    shouldExecuteUseEffectDebitNote.current = false
    shouldExecuteUseEffectIGTF.current = false
  }
  /**
   * Funcion para calcular el total del registro
   * tomando en cuenta el iva
   * @param { number } value
   * @memberof setCurrentBaseByNotes|setTotalIvaByExcemptPurchases|changeBaseHandler
   */
  const calculateTotalWithIva = useCallback(
    (value: number) => {
      const totalPurchaseWithoutIva = +getValues('excempt_amount')
      let valueAmoutWithNotes = 0
      if (isByInputBaseChange.current) {
        valueAmoutWithNotes = addNotesAmountsToBase(
          Number(value),
          totalPurchaseWithoutIva,
          creditNotes,
          debitNotes,
          false
        )
      } else {
        valueAmoutWithNotes = value
      }

      const igtfBase = +getValues('igtf_base')

      const amountCalculates = calculateTotalInvoices({
        alicuouta: 16,
        base: valueAmoutWithNotes,
        excempt_base: totalPurchaseWithoutIva,
        igtf_base: igtfBase,
        igtf_percentage: 3,
      })

      debugger

      setValue('tax_iva', amountCalculates.totalIva)
      setValue('total', amountCalculates.total)
      setValue('igtf_total', amountCalculates.igtfTotal)

      const isSpecialContributor = +getValues('is_special_provider')
      if (isSpecialContributor === 1) {
        debugger
        const percentage_retained = getValues('iva_retained_percentage')
        if (percentage_retained > 0) {
          const totalIvaRetained = formatNumbersWithDecimas(
            (amountCalculates.totalIva * percentage_retained) / 100
          )
          setValue('iva_retained_amount', totalIvaRetained)
        }
      }

      if (isByInputBaseChange.current) {
        debugger
        shouldExecuteUseEffectBase.current = false
        setValue('base', valueAmoutWithNotes)
      } else {
        debugger
        isByInputBaseChange.current = true
      }
    },
    [setValue, getValues, creditNotes, debitNotes]
  )

  /**
   * Funcion que calcula el total de la factura tomando en cuenta la base excenta
   * y esta binded al input de base excenta
   * @param { ChangeEvent<HTMLInputElement> } event
   */
  const setTotalIvaByExcemptPurchases = useCallback(
    (amount: number | undefined) => {
      const value = amount ?? 0
      if (value) {
        if (!shouldCalculateTotalByExcempt.current) {
          shouldCalculateTotalByExcempt.current = true
          return
        }

        let totalAmountWithNotes = 0
        if (isByInputBaseChange.current) {
          totalAmountWithNotes = addNotesAmountsToBase(
            0,
            Number(value),
            creditNotes,
            debitNotes,
            true
          )
        } else {
          totalAmountWithNotes = value
        }

        debugger
        const totalBase = +getValues('base')
        const totalIva = formatNumbersWithDecimas((totalBase * 16) / 100)
        const totalWithIva = formatNumbersWithDecimas(
          Number(totalBase) + Number(totalIva) + Number(totalAmountWithNotes)
        )
        setValue('total', totalWithIva)
        if (isByInputBaseChange.current) {
          debugger
          shouldExecuteUseEffectBaseExcenta.current = false
          setValue('excempt_amount', totalAmountWithNotes)
        } else {
          debugger
          isByInputBaseChange.current = true
        }
      } else {
        if (!shouldCalculateTotalByExcempt.current) {
          debugger
          shouldCalculateTotalByExcempt.current = true
          return
        } else {
          debugger
          calculateTotalWithIva(getValues('base'))
        }
      }
    },
    [calculateTotalWithIva, getValues, setValue, creditNotes, debitNotes]
  )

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
      currentNotes: ICreditNotesData[],
      currentRefNotes: React.MutableRefObject<ICreditNotesData[]>,
      currentBase: number,
      isCredit: boolean
    ) => {
      const { incomeChange, indexSelected } = checkIfThereIsNoteToUpdate(
        currentNotes,
        currentRefNotes
      )

      const outputResult = {
        currentBase,
        exceptAmount: 0,
      }

      if (incomeChange.length > 0) {
        const currentNote = currentRefNotes.current[indexSelected]
        const typeChange = getTypeUpdateCreditNote(incomeChange[0], currentNote)

        if (currentNote && typeChange === 2) {
          const exceptAmount = +getValues('excempt_amount')
          const currentChanges = calculateDiffAmountNoteByUpdate(
            incomeChange[0],
            currentNote,
            isCredit,
            exceptAmount,
            currentBase
          )
          outputResult.currentBase = currentChanges.currentBase
          outputResult.exceptAmount = currentChanges.exceptAmount
        } else if (currentNote && typeChange === 1) {
          const exceptAmount = +getValues('excempt_amount')
          const currentChanges = handleAmountsNoteByIdInvoiceChange(
            incomeChange[0],
            currentNote,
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
   * Funcion manejar los cambios en las notas de credito o debito (Insert | Deletes)
   * @param { ICreditNotesData[] } currentNotes Variable que contiene las notas de credito | debito que ya sufrieron los cambios
   * @param { React.MutableRefObject<ICreditNotesData[]> } currentRefNotes Variable que contiene las notas de credito | debito que aun no se han mutado
   * @param { boolean } isCredit Variable para saber si las operacion matematicas son del tipo de credito o debito
   * @param { number } currentBase Valor de la base actualmente
   * @memberof setCurrentBaseByNotes
   */

  const handleDiffNotesChanges = useCallback(
    (
      currentNotes: ICreditNotesData[],
      currentRefNotes: React.MutableRefObject<ICreditNotesData[]>,
      isCredit: boolean,
      currentBase: number
    ) => {
      const outputResult = {
        currentBase,
        exceptAmount: 0,
      }

      if (currentNotes.length > currentRefNotes.current.length) {
        let incomeChange: ICreditNotesData[] | undefined = undefined
        incomeChange = currentNotes.filter(
          (currentNote) =>
            !currentRefNotes.current.some(
              (currentNote2) =>
                currentNote.credit_note === currentNote2.credit_note
            )
        )

        if (checkIsNotCurrentInvoiceOfIncomeChange(incomeChange))
          return outputResult

        const exceptAmount = +getValues('excempt_amount')
        const result = addAmountToInvoiceByIncomeNote(
          incomeChange[0],
          isCredit,
          exceptAmount,
          currentBase
        )

        outputResult.currentBase = result.currentBase
        outputResult.exceptAmount = result.exceptAmount
      } else if (currentNotes.length < currentRefNotes.current.length) {
        let incomeChange: ICreditNotesData[] | undefined = undefined
        incomeChange = currentRefNotes.current.filter(
          (currentNote) =>
            !currentNotes.some(
              (currentNote2) =>
                currentNote.credit_note === currentNote2.credit_note
            )
        )
        if (checkIsNotCurrentInvoiceOfIncomeChange(incomeChange))
          return outputResult

        const exceptAmount = +getValues('excempt_amount')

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
          isCredit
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
   * @param { number } currentBase base actual de factura
   * @param { boolean } isCredit si el cambio en las notas es de credito o debito
   * @memberof useEffect
   */
  const setCurrentBaseByNotes = useCallback(
    (
      currentBase: number,
      isCredit: boolean,
      currentNotes: ICreditNotesForm[]
    ) => {
      const currentRefNotes = isCredit ? currentCreditNotes : currentDebitNotes
      const exceptAmount = +getValues('excempt_amount')
      const outComingResult = handleDiffNotesChanges(
        currentNotes,
        currentRefNotes,
        isCredit,
        currentBase
      )

      if (isCredit) currentCreditNotes.current = currentNotes
      if (!isCredit) currentDebitNotes.current = currentNotes
      debugger
      if (outComingResult.currentBase !== currentBase) {
        debugger
        isByInputBaseChange.current = false
        shouldCalculateTotalByExcempt.current = false

        setValue('base', outComingResult.currentBase)
        setValue('excempt_amount', outComingResult.exceptAmount)
        return
      }

      if (outComingResult.exceptAmount !== exceptAmount) {
        debugger
        isByInputBaseChange.current = false

        setValue('excempt_amount', outComingResult.exceptAmount)
      }
    },
    [setValue, getValues, handleDiffNotesChanges]
  )

  /**
   * Funcion para actualizar los valores en el formulario con los datos a editar
   * @param { IFormPurchaseBook } dataToEdit
   * @memberof useEffect
   */
  const setDataEdit = useCallback(
    (dataToEdit: IFormPurchaseBook) => {
      if (dataToEdit.id && dataToEdit.id > 0) {
        unableTriggerEffects()

        setValue('alicuota', dataToEdit.alicuota)
        setValue('base', dataToEdit.base)
        setValue('invoice_date', getValueDateToForms(dataToEdit.invoice_date))
        setValue('nro_control', dataToEdit.nro_control)
        setValue('nro_invoice_purchase', dataToEdit.nro_invoice_purchase)
        setValue('nro_rif', dataToEdit.nro_rif)
        setValue('excempt_amount', dataToEdit.excempt_amount)
        setValue('razon_social', dataToEdit.razon_social)
        setValue('tax_iva', dataToEdit.tax_iva)
        setValue('total', dataToEdit.total)
        setValue('type_transaction', dataToEdit.type_transaction)
      }
    },
    [setValue]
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
        }
      } catch (error) {
        displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE)
        setReadonlyProviderFields(false)
        isSpecialProviderFetched.current = 0
      }
    },
    [setValue]
  )

  /**
   * Funcion para limpiar el iva retenido si el contribuyente no es especial
   * @memberof useEffect
   */
  const cleanRetainedTaxes = useCallback(() => {
    setValue('iva_retained_amount', 0)
    setValue('iva_retained_percentage', 0)
    setValue('voucher', '')

    setCreditNotes((prevNotes) =>
      prevNotes.map((note) => {
        note.retained_iva = 0
        note.percentage_retained_iva = 0
        note.voucher = ''
        return note
      })
    )

    setDebitNotes((prevNotes) =>
      prevNotes.map((note) => {
        note.retained_iva = 0
        note.percentage_retained_iva = 0
        note.voucher = ''
        return note
      })
    )
    debugger
    shouldExecuteUseEffectCreditNote.current = false
    shouldExecuteUseEffectDebitNote.current = false
  }, [setValue])

  /**
   * useEffect trigger de la funcion que limpia el iva retenido si el contribuyente no es especial
   */
  useEffect(() => {
    if (+watchIsSpecial === 0) {
      cleanRetainedTaxes()
    }
  }, [watchIsSpecial, cleanRetainedTaxes])

  /**
   * useEffect que reacciona a los cambios de las notas de credito
   */
  useEffect(() => {
    if (creditNotes.length === 0 && currentCreditNotes.current.length === 0)
      return

    debugger
    if (!shouldExecuteUseEffectCreditNote.current) {
      shouldExecuteUseEffectBase.current = true
      return () => {}
    }
    const currentBase = +getValues('base')
    setCurrentBaseByNotes(currentBase, true, creditNotes)
  }, [creditNotes, setCurrentBaseByNotes, getValues])

  /**
   * useEffect que reacciona a los cambios de las notas de debito
   */
  useEffect(() => {
    if (debitNotes.length === 0 && currentDebitNotes.current.length === 0)
      return
    debugger
    if (!shouldExecuteUseEffectDebitNote.current) {
      shouldExecuteUseEffectBase.current = true
      return () => {}
    }
    const currentBase = +getValues('base')
    setCurrentBaseByNotes(currentBase, false, debitNotes)
  }, [debitNotes, setCurrentBaseByNotes, getValues])

  /**
   * useEffect que reacciona a los cambios del input del rif
   */
  useEffect(() => {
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
   * useEffect que reacciona al evento de abrir o cerrar el drawer
   */
  useEffect(() => {
    if (!isOpenDrawer) {
      reset()
      setTabs('main')
      setActiveKey('0')
    } else {
      setDataEdit(editPurchase)
      setTimeout(() => {
        setFocus('nro_rif')
      }, 200)
    }
  }, [isOpenDrawer, reset, editPurchase, setValue, setDataEdit, setFocus])

  /**
   * useEffect para calcular el total en base al cambio de la base de la factura
   */
  useEffect(() => {
    if (!shouldExecuteUseEffectBase.current) {
      shouldExecuteUseEffectBase.current = true
      return () => {}
    }
    const delayDebounceFn = setTimeout(() => {
      calculateTotalWithIva(watchBase ?? 0)
    }, 500)

    return () => clearTimeout(delayDebounceFn)
  }, [watchBase, calculateTotalWithIva])

  /**
   * useEffect para calcular el total en base al cambio de la base excenta de la factura
   */
  useEffect(() => {
    if (!shouldExecuteUseEffectBase.current) {
      shouldExecuteUseEffectBaseExcenta.current = true
      return () => {}
    }
    const delayDebounceFn = setTimeout(() => {
      setTotalIvaByExcemptPurchases(watchBaseExcempt)
    }, 500)

    return () => clearTimeout(delayDebounceFn)
  }, [watchBaseExcempt, setTotalIvaByExcemptPurchases])

  /**
   * Funcion que maneja el evento submit del formulario de compras
   * @param { IFormPurchaseBook } data
   */
  const onSubmit: SubmitHandler<IFormPurchaseBook> = async (data) => {
    try {
      data.alicuota = data.alicuota ?? 16
      data.base = Number(data.base)
      data.excempt_amount = Number(data.excempt_amount ?? 0)
      data.tax_iva = Number(data.tax_iva)
      data.total = Number(data.total)
      const isUpdate = !!(editPurchase.id && editPurchase.id > 0)
      data.isRegisteredProvider = readonlyProviderFields
      data.is_special_provider = readonlyProviderFields
        ? isSpecialProviderFetched.current
        : Number(data.is_special_provider)
      if (isUpdate) {
        await buySellBookRoutes.updatePurchase(Number(editPurchase.id), data)
      } else {
        await buySellBookRoutes.storePurchase(data)
      }

      displayToastSuccessMessages('Compra guardada con éxito')
      dispatchPurchase({
        type: BUY_BOOK_ACTIONS.FETCH_PURCHASES,
      })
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
    shouldExecuteUseEffectBase.current = false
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
      let applyFc = setCreditNotes
      if (creditNote.typeInvoice === 1) {
        applyFc = setDebitNotes
        debugger
        shouldExecuteUseEffectDebitNote.current = true
      } else {
        debugger
        shouldExecuteUseEffectCreditNote.current = true
      }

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
      const currentIva = getValues('tax_iva')
      const totalRetained = (Number(currentIva) * percentageRetained) / 100
      setValue('iva_retained_amount', formatNumbersWithDecimas(totalRetained))
    } else {
      setValue('iva_retained_amount', 0)
    }
  }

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
        <Tab eventKey={'main'} title="Compra">
          <PurchaseBookMainFormComponent
            setActiveControlKeyHandler={setActiveControlHandler}
            currentDate={currentDate}
            activeControlkey={activeKey}
            errors={errors}
            register={register}
            readonlyProviderFields={readonlyProviderFields}
            watchIsSpecial={watchIsSpecial}
            ivaRetainedHandler={ivaRetainedHandler}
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
            isPurchase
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
            isPurchase
          />
        </Tab>
      </CustomTabs>
      <Row className="justify-content-center mt-4">
        <Col xs={10} lg={6}>
          <CustomButton
            color="main"
            text="Guardar Compra"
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
