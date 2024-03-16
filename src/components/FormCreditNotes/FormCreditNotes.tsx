/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from 'react-hook-form'
import {
  ICreditNotesForm,
  IFormCreditNotesComponent,
} from './types/FormCreditNotes.dto'
import { Col, Row } from 'react-bootstrap'
import Input from '../Input/Input'
import CustomButton from '../Buttons/Button'
import CustomTable from '../Table/Table'
import React, {
  ChangeEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { PencilFill, Trash } from 'react-bootstrap-icons'
import { displayToastErrorMessages } from '@main/utils/generalConfigsToast'
import CustomSelectPicker from '../CustomSelectPicker/CustomSelectPicker'
import { ISelectOptions } from '../SelectInput/css/types/SelectInput.dto'
import {
  calculateTotalInvoices,
  formatNumbersWithDecimas,
} from '@main/utils/numbers'
import SelectInput from '../SelectInput/SelectInput'
import RenderExpansibleBottonPurchaseBook from '@main/pages/BuySellBook/components/purchase/PurchaseBookComponent/component/RenderExpansibleBottonTable'
import { RowExpansiblePurchaseBookComponent } from '@main/pages/BuySellBook/components/purchase/PurchaseBookComponent/component/RowExpansiblePurchaseBookComponent'
import IgtfFieldsCreditNotes from './components/IgtfFieldsCreditNotes'

const FormCreditNotes: React.FC<IFormCreditNotesComponent> = ({
  creditNotes,
  onSubmitHandler,
  removeCreditNoteHandler,
  typeInvoice,
  lastMonthRecords,
  isSpecial,
  isPurchase,
  itsJustCurrently,
}) => {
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

  const {
    register,
    formState: { errors, isValid },
    getValues,
    setValue,
    reset,
    trigger,
    watch,
  } = useForm<ICreditNotesForm>({
    mode: 'onBlur',
    defaultValues: {
      base: 0,
      base_excenta: 0,
      alicuota: 16,
    },
  })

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
      setValue('alicuota', 16)
      if (itsJustCurrently) {
        setValue('id_invoice_affected', 'Actual')
      }
    }, 500)
  }, [setValue, itsJustCurrently])

  const watchBase = watch('base')
  const watchBaseExcenta = watch('base_excenta')
  const watchBaseIgtf = watch('igtf_base')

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
      alicuota: 16,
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
    (value: number) => {
      const excempt_base = getValues('base_excenta')
      const igtf_base = getValues('igtf_base')
      const formatExcemptBase = excempt_base ?? 0

      const amountCalculates = calculateTotalInvoices({
        alicuouta: 16,
        base: value,
        excempt_base: formatExcemptBase,
        igtf_base,
        igtf_percentage: 3,
      })

      if (isSpecial) {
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
    [setValue, getValues, isSpecial]
  )

  /**
   * Funcion para calcular el total de la nota
   * tomando en cuenta el iva
   * @param { number } value
   * @memberof useEffect
   */
  const calculateTotalExcemptIva = useCallback(
    (value: number | undefined) => {
      const base = getValues('base')
      const igtf_base = getValues('igtf_base')

      const excemptFormat = value ?? 0

      const amountCalculates = calculateTotalInvoices({
        alicuouta: 16,
        base,
        excempt_base: excemptFormat,
        igtf_base,
        igtf_percentage: 3,
      })

      setValue('total', amountCalculates.total)
    },
    [setValue, getValues]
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
      calculateTotalWithIva(watchBase)
    }, 500)

    return () => clearTimeout(delayDebounceFn)
  }, [watchBase, calculateTotalWithIva])

  /**
   * Use effect para calcular el total de luego de cambiar la base excenta
   */
  useEffect(() => {
    if (!shouldCalculateExcemptBase.current) {
      shouldCalculateExcemptBase.current = true
      return
    }
    const delayDebounceFn = setTimeout(() => {
      calculateTotalExcemptIva(watchBaseExcenta)
    }, 500)

    return () => clearTimeout(delayDebounceFn)
  }, [watchBaseExcenta, calculateTotalExcemptIva])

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
  const editCreditNote = (data: ICreditNotesForm, index: number) => {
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
    setIndexCreditNote(index)

    if (!itsJustCurrently) {
      const searchParam =
        data.id_invoice_affected === '0' ? 'Actual' : data.id_invoice_affected
      setDefaultSearchParam(searchParam)
    }
  }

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
   * Funcion que setea el id de la factura afectada por la nota
   * @param { string } field
   * @param { string | number} value
   */
  const setValuesSelectPickerHandler = useCallback(
    (field: string, value: string | number) => {
      setValue(field as keyof ICreditNotesForm, value)
      trigger('id_invoice_affected')
    },
    [setValue, trigger]
  )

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
      const excempt_base = getValues('base_excenta')
      const base = getValues('base')

      const amountCalculates = calculateTotalInvoices({
        alicuouta: 16,
        base,
        excempt_base: excempt_base ?? 0,
        igtf_base: value,
        igtf_percentage: 3,
      })
      setValue('igtf_total', amountCalculates.igtfTotal)
      setValue('total', amountCalculates.total)
    },
    [setValue, getValues]
  )

  /**
   * Funcion que construye el arreglo de facturas para seleccionar cual sera la afectada
   */
  const optionInvoices: ISelectOptions[] = useMemo(() => {
    let records: ISelectOptions[] = []
    if (!itsJustCurrently) {
      records = lastMonthRecords.map((record) => ({
        title: record.invoice,
        value: record.id,
      }))
    }
    records.unshift({
      title: 'Actual',
      value: 0,
    })

    return records
  }, [lastMonthRecords, itsJustCurrently])

  /**
   * Funcion para desplegar el campo de id factura afectada, dependiendo del tipo de formulario que sea
   * Si es formulario de compras o ventas despliega el input
   * Si es formulario de notas despliega el selectPicker
   */
  const DisplayIdInvoiceAffectedField = useMemo(() => {
    if (itsJustCurrently) {
      return (
        <Input
          type="text"
          readonly
          register={register}
          errors={errors}
          label="Nro Factura Afectada"
          name="id_invoice_affected"
        />
      )
    } else {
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
    }
  }, [
    setValuesSelectPickerHandler,
    itsJustCurrently,
    defaultSearchParam,
    errors,
    optionInvoices,
    register,
  ])

  return (
    <>
      <Row className="justify-content-center">
        <Col xs={10} sm={6}>
          <Input
            errors={errors}
            label={typeInvoice === 1 ? 'Nota de debito' : 'Nota de Credito'}
            name="credit_note"
            required
            register={register}
            type="text"
          />
        </Col>
        <Col xs={10} sm={6}>
          {DisplayIdInvoiceAffectedField}
        </Col>
      </Row>
      <Row>
        <Col xs={10} sm={6}>
          <Input
            errors={errors}
            label="Base"
            name="base"
            register={register}
            type="number"
            step="0.01"
          />
        </Col>
        <Col xs={10} sm={6}>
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
        <Col xs={10} sm={6}>
          <Input
            errors={errors}
            label="Alicuota"
            name="alicuota"
            register={register}
            type="number"
            readonly
          />
        </Col>
        <Col xs={10} sm={6}>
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
        <Col xs={10} sm={6}>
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
      {+isSpecial === 1 && (
        <>
          <Row>
            <Col xs={10} sm={6}>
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
                required
              />
            </Col>
            <Col xs={10} sm={6}>
              <Input
                errors={errors}
                label="Iva Retenido"
                name="retained_iva"
                register={register}
                type="number"
                readonly
                step="0.01"
                required
              />
            </Col>
          </Row>
          <Row>
            <Col xs={10} sm={6}>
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
      )}
      <IgtfFieldsCreditNotes
        errors={errors}
        igtfAmountHandler={igtfAmountHandler}
        isPurchase={isPurchase}
        register={register}
        isSpecial={isSpecial}
        watchBaseIgtf={watchBaseIgtf}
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
      <CustomTable
        theads={['Nota Credito', 'Nro Factura Afectada', 'Base', 'Total', '']}
      >
        {creditNotes.map((creditNote, index: number) => (
          <React.Fragment key={`${creditNote.credit_note}-${typeInvoice}`}>
            <tr>
              <td className="tdFlex">
                <RenderExpansibleBottonPurchaseBook
                  index={index}
                  isOpen={expandedRows.includes(index)}
                  toggleRow={toggleRow}
                />
                <b>{creditNote.credit_note}</b>
              </td>
              <td>{creditNote.id_invoice_affected}</td>
              <td>{creditNote.base}</td>
              <td>{creditNote.total}</td>
              <td>
                <CustomButton
                  type="button"
                  color="secondary"
                  className=""
                  text={<PencilFill />}
                  onClick={() => editCreditNote(creditNote, index)}
                  size="sm"
                />
                <CustomButton
                  type="button"
                  color="red"
                  className="actionButtonsTable"
                  text={<Trash />}
                  onClick={() => customRemoveCreditNote(index)}
                  size="sm"
                />
              </td>
            </tr>
            <RowExpansiblePurchaseBookComponent
              expanded={expandedRows.includes(index)}
            >
              <td className="trExpansibleStyle" colSpan={2}>
                <b>Iva:</b> {creditNote.alicuota}% - {creditNote.tax_iva}
              </td>
              <td className="trExpansibleStyle" colSpan={2}>
                <b>Base Excenta:</b> {creditNote.base_excenta}
              </td>
              <td className="trExpansibleStyle" colSpan={1}></td>
            </RowExpansiblePurchaseBookComponent>
            {!!isSpecial && (
              <RowExpansiblePurchaseBookComponent
                expanded={expandedRows.includes(index)}
              >
                <td className="trExpansibleStyle" colSpan={2}>
                  <b>Iva Retenido: </b>
                  {creditNote.percentage_retained_iva}% -{' '}
                  {creditNote.retained_iva}
                </td>
                <td className="trExpansibleStyle" colSpan={3}></td>
              </RowExpansiblePurchaseBookComponent>
            )}
          </React.Fragment>
        ))}
      </CustomTable>
    </>
  )
}

export default FormCreditNotes
