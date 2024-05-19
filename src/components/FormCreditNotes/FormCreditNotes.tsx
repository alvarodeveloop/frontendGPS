/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from 'react-hook-form'
import {
  ICreditNotesForm,
  IFormCreditNotesComponent,
} from './types/FormCreditNotes.dto'
import { Col, Row } from 'react-bootstrap'
import Input from '../Input/Input'
import CustomButton from '../Buttons/Button'
import React, {
  ChangeEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast'
import {
  calculateTotalInvoices,
  formatNumbersWithDecimas,
  parseNumber,
} from '@main/utils/numbers'
import SelectInput from '../SelectInput/SelectInput'
import IgtfFieldsCreditNotes from './components/IgtfFieldsCreditNotes'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'
import TableCreditNotes from './components/TableCreditNotes'
import { ISelectOptions } from '../SelectInput/css/types/SelectInput.dto'
import { getCurrentDate, getValueDateToForms } from '@main/utils/time'
import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto'
import { useSelector } from 'react-redux'
import { AppState } from '@main/redux-store/appStore'
import CustomSelectPicker from '../CustomSelectPicker/CustomSelectPicker'
import { getIsSpecialValue } from './utils/FormCreditNotes'

const FormCreditNotes: React.FC<IFormCreditNotesComponent> = ({
  creditNotes,
  onSubmitHandler,
  removeCreditNoteHandler,
  typeInvoice,
  isSpecial,
  typeOperation,
  itsJustCurrently,
  alicuotas,
  isReportZ,
  lastMonthRecords,
}) => {
  const companySelector: ICompaniesStoreSlice = useSelector(
    (state: AppState) => state.companyReducer
  )

  /**
   * Variables para controlar la ejecucion de los useEffect de calculo de totales
   */
  const shouldCalculateBase = useRef<boolean>(false)
  const shouldCalculateExcemptBase = useRef<boolean>(false)
  const shouldCalculateIgtfTotal = useRef<boolean>(false)

  const [indexCreditNote, setIndexCreditNote] = useState<number | undefined>(
    undefined
  )
  const [defaultSearchParam, setDefaultSearchParam] = useState<string | null>(
    null
  )
  const [expandedRows, setExpandedRows] = useState<number[]>([])

  const [isSpecialControlled, setIsSpecialControlled] = useState<number>(0)

  const currentDate = useMemo(() => {
    return getCurrentDate()
  }, [])

  const {
    register,
    formState: { errors, isValid },
    getValues,
    setValue,
    reset,
    watch,
    setFocus,
    trigger,
  } = useForm<ICreditNotesForm>({
    mode: 'onBlur',
    defaultValues: {
      base: 0,
      base_excenta: 0,
      igtf_base: 0,
      igtf_total: 0,
      alicuota: alicuotas[0].alicuota,
    },
  })

  /**
   * Memo para crear las opciones del select picker de las facturas
   */
  const optionInvoices: ISelectOptions[] = useMemo(() => {
    let records: ISelectOptions[] = []
    records = lastMonthRecords.map((record) => ({
      title: record.invoice,
      value: `${record.id}`,
    }))
    records.unshift({
      title: '',
      value: 0,
    })
    return records
  }, [lastMonthRecords])

  /**
   * Funcion para inhabilitar los calculos de los totales a traves de los useEffects
   */
  const disableCalculateTotales = () => {
    shouldCalculateExcemptBase.current = false
    shouldCalculateBase.current = false
    shouldCalculateIgtfTotal.current = false
  }

  /**
   * UseEffect para setear la alicuota al inicio del componente
   */
  useEffect(() => {
    setTimeout(() => {
      setValue('alicuota', alicuotas[0].alicuota)
      if (itsJustCurrently) {
        setValue('id_invoice_affected', 'Actual')
      }
    }, 500)
  }, [setValue, itsJustCurrently, alicuotas])

  const watchBase = watch('base')
  const watchBaseExcenta = watch('base_excenta')
  const watchBaseIgtf = watch('igtf_base')
  const watchAlicuota = watch('alicuota')

  /**
   * Funcion para resetear el formulario de guardar o cancelar una edicion
   */
  const cleanForm = () => {
    disableCalculateTotales()

    reset({
      credit_note: '',
      id_invoice_affected: itsJustCurrently ? 'Actual' : '',
      base: 0,
      base_excenta: 0,
      typeInvoice,
      percentage_retained_iva: 0,
      igtf_total: 0,
      igtf_base: 0,
      retained_iva: 0,
      tax_iva: 0,
      total: 0,
      voucher: '',
      alicuota: alicuotas[0].alicuota,
      invoice_date: '',
      nro_control: '',
    })
  }

  /**
   * Funcion para desplegar las celdas ocultas de la tabla
   * @param { number } index
   */
  const toggleRow = (index: number) => {
    const isRowExpanded = expandedRows.includes(index)
    const newExpandedRows = isRowExpanded
      ? expandedRows.filter((rowIndex) => rowIndex !== index)
      : [...expandedRows, index]

    setExpandedRows(newExpandedRows)
  }

  /**
   * Funcion para calcular el total de la nota
   * tomando en cuenta el iva
   * @param { number } value
   * @memberof useEffect
   */
  const calculateTotalWithIva = useCallback(
    (base: number, excempt_base: number, alicuota: number) => {
      const igtf_base = getValues('igtf_base')

      const amountCalculates = calculateTotalInvoices({
        alicuouta: alicuota,
        base,
        excempt_base: excempt_base,
        igtf_base,
        igtf_percentage: import.meta.env.VITE_IGTF_PERCENTAGE,
      })

      if (getIsSpecialValue(isSpecial, isSpecialControlled)) {
        const percentage_retained = getValues('percentage_retained_iva')
        if (percentage_retained > 0) {
          const totalIvaRetained = formatNumbersWithDecimas(
            (amountCalculates.totalIva * percentage_retained) / 100
          )
          setValue('retained_iva', totalIvaRetained)
        }
      }

      setValue('tax_iva', amountCalculates.totalIva)
      setValue('total', amountCalculates.total)
    },
    [setValue, getValues, isSpecial, isSpecialControlled]
  )

  /**
   * useEffect para calcular el total en base al cambio de la base de la nota
   */
  useEffect(() => {
    if (!shouldCalculateBase.current) {
      shouldCalculateBase.current = true
      return
    }
    const delayDebounceFn = setTimeout(() => {
      const parseBase = Number(watchBase)
      const parseExcemptBase = watchBaseExcenta ? Number(watchBaseExcenta) : 0
      const parseAlicuota = watchAlicuota ? Number(watchAlicuota) : 0
      calculateTotalWithIva(parseBase, parseExcemptBase, parseAlicuota)
    }, 500)

    return () => clearTimeout(delayDebounceFn)
  }, [watchBase, watchBaseExcenta, watchAlicuota, calculateTotalWithIva])

  /**
   * Funcion que maneja el evento submit del formulario de notas
   * @returns
   */
  const onSubmit = async () => {
    const id_invoice_affected = getValues('id_invoice_affected')
    if (id_invoice_affected === '') {
      displayToastErrorMessages('Debe seleccionar el id de una factura')
      return
    }

    const credit_note = getValues('credit_note')
    const base = Number(getValues('base'))
    const base_excenta = Number(getValues('base_excenta'))
    const alicuota = Number(getValues('alicuota'))
    const tax_iva = Number(getValues('tax_iva'))
    const retained_iva = Number(getValues('retained_iva'))
    const voucher = getValues('voucher')
    const igtf_total = Number(getValues('igtf_total'))
    const igtf_base = Number(getValues('igtf_base'))
    const percentage_retained_iva = Number(getValues('percentage_retained_iva'))
    const total = Number(getValues('total'))
    const type_transaction = getValues('type_transaction')
    const invoice_date = getValues('invoice_date')
    const nro_control = getValues('nro_control')
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    setIndexCreditNote(undefined)

    const paramDefault = defaultSearchParam === null ? '' : null
    setDefaultSearchParam(paramDefault)

    const isEdit = indexCreditNote !== undefined

    onSubmitHandler(
      {
        credit_note,
        id_invoice_affected,
        base: formatNumbersWithDecimas(Number(base)),
        base_excenta: formatNumbersWithDecimas(Number(base_excenta)),
        typeInvoice,
        alicuota,
        igtf_total,
        igtf_base,
        retained_iva,
        tax_iva,
        voucher,
        percentage_retained_iva,
        total,
        type_transaction,
        invoice_date,
        nro_control,
      },
      isEdit,
      indexCreditNote
    )

    cleanForm()
  }

  /**
   * Funcion que setea los valores en el formuario de la nota que se quiere editar
   * @param { ICreditNotesForm } data
   * @param { number } index
   */
  const editCreditNote = useCallback(
    (data: ICreditNotesForm, index: number) => {
      disableCalculateTotales()

      setValue('credit_note', data.credit_note)
      setValue('id_invoice_affected', data.id_invoice_affected)
      setValue('base', data.base)
      setValue('base_excenta', data.base_excenta)
      setValue('tax_iva', data.tax_iva)
      setValue('percentage_retained_iva', data.percentage_retained_iva)
      setValue('retained_iva', data.retained_iva)
      setValue('total', data.total)
      setValue('voucher', data.voucher)
      setValue('igtf_base', data.igtf_base)
      setValue('igtf_total', data.igtf_total)
      setValue('igtf_percentage', data.igtf_percentage)
      setValue('type_transaction', data.type_transaction)
      setValue('invoice_date', data.invoice_date)
      setValue('nro_control', data.nro_control)
      setIndexCreditNote(index)
      setFocus('credit_note')
    },
    [setValue, setFocus]
  )

  /**
   * Funcion para cancelar la edicion de una nota
   */
  const cancelEditCreditNote = () => {
    cleanForm()
    setDefaultSearchParam('')
    setIndexCreditNote(undefined)
  }

  /**
   * Funcion para remover una nota
   * @param { number } index index de la nota en el arreglo de notas
   */
  const customRemoveCreditNote = (index: number) => {
    removeCreditNoteHandler(index, typeInvoice)
  }

  /**
   * Funcion para calcular el monto de retencion de iva cuando el select de porcetaje de retecion de iva cambie
   * @param { ChangeEvent<HTMLSelectElement> } event
   */
  const ivaRetainedHandler = (event: ChangeEvent<HTMLSelectElement>) => {
    if (event.target.value) {
      const percentageRetained = Number(event.target.value)
      const currentIva = getValues('tax_iva')
      const totalRetained = (Number(currentIva) * percentageRetained) / 100
      setValue('retained_iva', formatNumbersWithDecimas(totalRetained))
    } else {
      setValue('retained_iva', 0)
    }
  }

  const igtfAmountHandler = useCallback(
    (value: number) => {
      if (!shouldCalculateIgtfTotal.current) {
        shouldCalculateIgtfTotal.current = true
        return
      }
      const excempt_base = parseNumber(getValues('base_excenta'))
      const base = parseNumber(getValues('base'))
      const alicuota = parseNumber(getValues('alicuota'))

      const amountCalculates = calculateTotalInvoices({
        alicuouta: alicuota,
        base,
        excempt_base,
        igtf_base: value,
        igtf_percentage: import.meta.env.VITE_IGTF_PERCENTAGE,
      })
      setValue('igtf_total', amountCalculates.igtfTotal)
      setValue('total', amountCalculates.total)
    },
    [setValue, getValues]
  )

  const selectAlicuotas: ISelectOptions[] = useMemo(() => {
    return alicuotas.map((alicuota) => ({
      value: alicuota.alicuota,
      title: `${alicuota.alicuota}%`,
    }))
  }, [alicuotas])

  /**
   * Funcion que setea el id de la factura afectada por la nota
   * @param { string } field
   * @param { string | number} value
   */
  const setValuesSelectPickerHandler = useCallback(
    (field: string, value: string | number) => {
      if (value.toString() === '0' || value.toString() === '') {
        setValue(field as keyof ICreditNotesForm, '')
        setIsSpecialControlled(0)
        trigger('id_invoice_affected')
      } else {
        const invoiceRecord = lastMonthRecords.find(
          (invoice) => invoice.invoice === value
        )
        setValue(field as keyof ICreditNotesForm, value)

        setIsSpecialControlled(invoiceRecord?.is_special === true ? 1 : 0)
        trigger('id_invoice_affected')
      }
    },
    [setValue, trigger, lastMonthRecords]
  )

  const displayRetainedPercentageFields = () => {
    if (
      (getIsSpecialValue(isSpecial, isSpecialControlled) === 1 &&
        typeOperation === 1) ||
      (isReportZ && getIsSpecialValue(isSpecial, isSpecialControlled) === 1) ||
      (typeOperation === 0 && companySelector.currentCompany.is_special) ||
      (typeOperation === 2 && companySelector.currentCompany.is_special)
    ) {
      return (
        <>
          <Row>
            <Col xs={12} sm={6}>
              <SelectInput
                errors={errors}
                label="Porcentaje Retencion"
                name="percentage_retained_iva"
                onChange={ivaRetainedHandler}
                options={[
                  {
                    title: '75%',
                    value: 75,
                  },
                  {
                    title: '100%',
                    value: 100,
                  },
                ]}
                register={register}
                required={!isReportZ}
              />
            </Col>
            <Col xs={12} sm={6}>
              <Input
                errors={errors}
                label="Iva Retenido"
                name="retained_iva"
                register={register}
                type="number"
                readonly
                step="0.01"
                required={!isReportZ}
              />
            </Col>
          </Row>
          <Row>
            <Col xs={12} sm={6}>
              <Input
                errors={errors}
                label="Comprobante de retención"
                name="voucher"
                register={register}
                type="text"
                required
              />
            </Col>
          </Row>
        </>
      )
    }

    return <></>
  }

  const renderIdInvoiceAffectedField = () => {
    if (lastMonthRecords.length > 0 && !itsJustCurrently) {
      return (
        <CustomSelectPicker
          options={optionInvoices}
          required
          label="Nro Factura Afectada"
          name="id_invoice_affected"
          setValuesSelectPickerHandler={setValuesSelectPickerHandler}
          defaultSearchParam={defaultSearchParam}
        />
      )
    } else {
      return (
        <Input
          type="text"
          readonly={!isReportZ}
          register={register}
          errors={errors}
          label="Nro Factura Afectada"
          name="id_invoice_affected"
          required
        />
      )
    }
  }

  return (
    <>
      <Row className="justify-content-center">
        <Col xs={12} md={6} lg={6}>
          <Input
            errors={errors}
            label="Fecha Factura"
            name="invoice_date"
            required
            register={register}
            type="date"
            max={getValueDateToForms(currentDate)}
          />
        </Col>
        <Col xs={12} sm={6}>
          <Input
            errors={errors}
            label={typeInvoice === 1 ? 'Nota de debito' : 'Nota de Credito'}
            name="credit_note"
            required
            register={register}
            type="text"
          />
        </Col>
      </Row>
      <Row className="justify-content-center">
        <Col xs={12} sm={6}>
          <Input
            errors={errors}
            label="Nro Control"
            name="nro_control"
            required
            register={register}
            type="text"
          />
        </Col>
        <Col xs={12} sm={6}>
          {renderIdInvoiceAffectedField()}
        </Col>
      </Row>
      <Row>
        <Col xs={12} md={6} lg={6}>
          <SelectInput
            errors={errors}
            register={register}
            label="Tipo Transacción"
            name="type_transaction"
            required
            options={commonTypeTransactions.map((type) => ({
              title: type,
              value: type,
            }))}
          />
        </Col>
      </Row>
      <Row>
        <Col xs={12} sm={6}>
          <Input
            errors={errors}
            label="Base"
            name="base"
            register={register}
            type="number"
            step="0.01"
          />
        </Col>
        <Col xs={12} sm={6}>
          <Input
            errors={errors}
            label="Base Excenta"
            name="base_excenta"
            register={register}
            type="number"
            step="0.01"
          />
        </Col>
      </Row>
      <Row>
        <Col xs={12} sm={6}>
          <SelectInput
            errors={errors}
            label="Alicuota"
            name="alicuota"
            register={register}
            options={selectAlicuotas}
          />
        </Col>
        <Col xs={12} sm={6}>
          <Input
            errors={errors}
            label="Impuesto Iva"
            name="tax_iva"
            register={register}
            type="number"
            step="0.01"
            readonly
            required
          />
        </Col>
      </Row>
      <Row>
        <Col xs={12} sm={6}>
          <Input
            errors={errors}
            label="Total"
            name="total"
            register={register}
            type="number"
            required
            step="0.01"
            readonly
          />
        </Col>
      </Row>
      {displayRetainedPercentageFields()}
      <IgtfFieldsCreditNotes
        errors={errors}
        igtfAmountHandler={igtfAmountHandler}
        typeOperation={typeOperation}
        register={register}
        watchBaseIgtf={watchBaseIgtf}
        companySlice={companySelector}
      />
      <Row className="justify-content-center mt-2 mb-2">
        <Col xs={10} md={6} lg={3}>
          <CustomButton
            type="button"
            color="secondary"
            text={indexCreditNote !== undefined ? 'Modificar' : 'Agregar'}
            block
            isDisabled={!isValid}
            onClick={onSubmit}
          />
        </Col>
        {indexCreditNote !== undefined && (
          <Col xs={10} sm={6} lg={3}>
            <CustomButton
              type="button"
              block
              color="red"
              text={'Cancelar'}
              onClick={cancelEditCreditNote}
            />
          </Col>
        )}
      </Row>
      <TableCreditNotes
        creditNotes={creditNotes}
        customRemoveCreditNote={customRemoveCreditNote}
        editCreditNote={editCreditNote}
        expandedRows={expandedRows}
        isSpecial={isSpecial}
        toggleRow={toggleRow}
        typeInvoice={typeInvoice}
      />
    </>
  )
}

export default FormCreditNotes
