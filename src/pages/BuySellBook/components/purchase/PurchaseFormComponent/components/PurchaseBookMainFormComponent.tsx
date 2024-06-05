import Input from '@main/components/Input/Input'
import { getValueDateToForms } from '@main/utils/time'
import React, { ChangeEvent, useEffect, useMemo, useState } from 'react'
import { Accordion, Col, Form, Row } from 'react-bootstrap'
import { PurchaseBookMainFormComponentDto } from './types/PurchaseBookMainFormComponent.dto'
import { IFormPurchaseBook } from '../types/PurchaseBookFormComponent.dto'
import SelectInput from '@main/components/SelectInput/SelectInput'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'
import styles from '../css/PurchaseBookFormComponent.module.scss'
import {
  ISLR_TYPES,
  IValuesISLR,
  getTypeIslrConcept,
} from '@main/utils/islrTable'
import CustomSelectPicker from '@main/components/CustomSelectPicker/CustomSelectPicker'
import { ISelectOptions } from '@main/components/SelectInput/css/types/SelectInput.dto'
import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto'
import { useSelector } from 'react-redux'
import { AppState } from '@main/redux-store/appStore'

const PurchaseBookMainFormComponent: React.FC<
  PurchaseBookMainFormComponentDto<IFormPurchaseBook>
> = ({
  currentDate,
  errors,
  register,
  readonlyProviderFields,
  watchIsSpecial,
  activeControlkey,
  setActiveControlKeyHandler,
  ivaRetainedHandler,
  watchBaseIgtf,
  igtfAmountHandler,
  changeConceptPaymentIslrHandler,
  changeTypePaymentIslrHandler,
  alicuotas,
  editISlR,
  watchTypePaymentIslr,
  typeOperation,
}) => {
  const [islrConcepts, setIslrConcepts] = useState<IValuesISLR[]>([])
  const [defaultSearch, setDefaultSearch] = useState<string>('')
  const companySelector: ICompaniesStoreSlice = useSelector(
    (state: AppState) => state.companyReducer
  )

  /**
   * useEffect para cargar los datos del islr cuando se esta editando una factura
   */
  useEffect(() => {
    if (
      editISlR.idEdit &&
      editISlR.idEdit > 0 &&
      editISlR.islr_type_payment !== ''
    ) {
      const concepts = getTypeIslrConcept(editISlR.islr_type_payment)
      setIslrConcepts(concepts)
      setDefaultSearch(editISlR.islr_concept)
    }
  }, [editISlR])

  /**
   * Funcion para calcular el iva retenido luego de haber seleccionado la alicuota de retencion
   * @returns { void }
   */
  const ivaRetainedSelectHandler = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value
    const parseValue: number = value ? +value : 0
    ivaRetainedHandler(parseValue)
  }

  /**
   * Use effect para disparar el calculo de los montos luego de haber cambiado el valor del igtf
   */
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      const amount = watchBaseIgtf ?? 0
      igtfAmountHandler(Number(amount))
    }, 500)

    return () => clearTimeout(delayDebounceFn)
  }, [watchBaseIgtf, igtfAmountHandler])

  /**
   * Funcion para calcular el islr luego de haber seleccionado el tipo de concepto con el que se trabajara
   * @param { string } _field
   * @param { string | number } value
   * @returns { void }
   */
  const islrConceptSelectHandler = (_field: string, value: string | number) => {
    if (value.toString() === '0' || value.toString() === '') {
      changeConceptPaymentIslrHandler(undefined)
    } else {
      const invoiceRecord = islrConcepts.find(
        (islrConcept) => islrConcept.title === value
      )
      changeConceptPaymentIslrHandler(invoiceRecord)
    }
  }

  /**
   * Funcion para crear el arreglo de alicuotas de la retencion de iva
   * @returns { ISelectOptions[] }
   */
  const selectAlicuotas: ISelectOptions[] = useMemo(() => {
    return alicuotas.map((alicuota) => ({
      value: alicuota.alicuota,
      title: `${alicuota.alicuota}%`,
    }))
  }, [alicuotas])

  /**
   * Funcion para escoger los conceptos del islr cuando el tipo de pago del islr cambie
   * @param { ChangeEvent<HTMLSelectElement> } event
   */
  const typePaymentIsrlHandler = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value
    const concepts = getTypeIslrConcept(value)
    setIslrConcepts(concepts)
    setDefaultSearch('')
    changeTypePaymentIslrHandler()
  }

  /**
   * Funcion para renderizar el campo que indica si el proveedor de la factura es ordinario o especial
   * @returns { JSX.Element }
   */
  const renderIsSpecialInput = () => {
    if (!readonlyProviderFields) {
      return (
        <Row>
          <Col xs={6} md={3} className="text-center">
            <Form.Check // prettier-ignore
              type={'radio'}
              id={`contribuyente-radio-especial`}
              label={`Especial`}
              checked={+watchIsSpecial === 1}
              {...register('is_special_provider', {
                required: true,
              })}
              value={1}
            />
          </Col>
          <Col xs={6} md={3} className="text-center">
            <Form.Check // prettier-ignore
              type={'radio'}
              id={`contribuyente-radio-ordinario`}
              label={`Ordinario`}
              checked={+watchIsSpecial === 0}
              {...register('is_special_provider', {
                required: true,
                disabled: readonlyProviderFields,
              })}
              value={0}
            />
          </Col>
        </Row>
      )
    }

    return (
      <Row>
        <Col xs={12} sm={6} className="text-center">
          <p className={styles.badgeTypeContributorValue}>
            {watchIsSpecial === 1 && 'Especial'}
            {watchIsSpecial === 0 && 'Ordinario'}
          </p>
        </Col>
      </Row>
    )
  }

  /**
   * Funcion para renderizar los campos de retencion de iva
   * @returns { JSX.Element }
   */
  const renderIvaRetainedFields = () => {
    if (
      (typeOperation === 0 && companySelector.currentCompany.is_special) ||
      (typeOperation === 2 && companySelector.currentCompany.is_special) ||
      (typeOperation === 1 && +watchIsSpecial === 1)
    ) {
      return (
        <>
          <Row>
            <Col xs={10} sm={6}>
              <SelectInput
                errors={errors}
                label="Porcentaje Retencion Iva"
                name="iva_retained_percentage"
                onChange={ivaRetainedSelectHandler}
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
                name="iva_retained_amount"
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
                label="Comprobante de retención Iva"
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

  /**
   * Funcion para renderizar los campos del igtf
   * @returns { JSX.Element }
   */
  const renderIgtfFields = () => {
    if (typeOperation === 1 && companySelector.currentCompany.is_special) {
      return (
        <Row className="">
          <Col xs={12} md={6} lg={6}>
            <Input
              errors={errors}
              label="IGTF base (Monto en bss)"
              name="igtf_base"
              register={register}
              type="number"
              step="0.01"
            />
          </Col>
          <Col xs={12} md={6} lg={6}>
            <Input
              errors={errors}
              label="IGTF total"
              name="igtf_total"
              register={register}
              type="number"
              step="0.01"
              readonly
            />
          </Col>
        </Row>
      )
    }

    return <></>
  }

  const renderBodyAccordionName = () => {
    if (typeOperation === 0) return 'Datos de la Compra'
    if (typeOperation === 1) return 'Datos de la Venta'
    if (typeOperation === 2) return 'Datos de los Gastos'
  }

  return (
    <Accordion
      defaultActiveKey="0"
      activeKey={activeControlkey}
      onSelect={(value) => setActiveControlKeyHandler(value)}
    >
      <Accordion.Item className="accordionCompany" eventKey="0">
        <Accordion.Header className="headerCompanyAccordion">
          Datos del proveedor
        </Accordion.Header>
        <Accordion.Body className="accordionCompanyBody">
          <Row className="">
            <Col xs={12} md={6} lg={6}>
              <Input
                errors={errors}
                label="Rif"
                name="nro_rif"
                minLength={10}
                maxLength={10}
                required
                register={register}
                type="text"
              />
            </Col>
            <Col xs={12} md={6} lg={6}>
              <Input
                errors={errors}
                label="Razon Social"
                name="razon_social"
                required
                readonly={readonlyProviderFields}
                register={register}
                type="text"
              />
            </Col>
          </Row>
          <Row className="">
            <Col xs={12} md={6} lg={6}>
              <Input
                errors={errors}
                label="Telefono"
                name="phone_provider"
                maxLength={11}
                required
                readonly={readonlyProviderFields}
                register={register}
                type="text"
              />
            </Col>
            <Col xs={12} md={6} lg={6}>
              <Input
                errors={errors}
                label="Dirección"
                name="address_provider"
                required
                readonly={readonlyProviderFields}
                register={register}
                type="text"
              />
            </Col>
          </Row>
          <Row>
            <Col xs={12} md={6}>
              <p className="text-center">Tipo de Contribuyente</p>
            </Col>
          </Row>
          {renderIsSpecialInput()}
        </Accordion.Body>
      </Accordion.Item>
      <Accordion.Item className="accordionCompany" eventKey="1">
        <Accordion.Header className="headerCompanyAccordion">
          {renderBodyAccordionName()}
        </Accordion.Header>
        <Accordion.Body className="accordionCompanyBody">
          <Row className="">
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
          </Row>
          <Row>
            <Col xs={12} md={6} lg={6}>
              <Input
                errors={errors}
                label="Nro Factura"
                name="nro_invoice"
                maxLength={20}
                required
                register={register}
                type="text"
              />
            </Col>
          </Row>
          <Row className="">
            <Col xs={12} md={6} lg={6}>
              <Input
                errors={errors}
                label="Nro Control"
                name="nro_control"
                required
                register={register}
                type="text"
                maxLength={11}
              />
            </Col>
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
          <Row className="">
            <Col xs={12} md={6} lg={6}>
              <Input
                errors={errors}
                label="Base"
                name="base"
                required
                register={register}
                type="number"
                min={0}
                step="0.01"
              />
            </Col>
            <Col xs={12} md={6} lg={6}>
              <Input
                errors={errors}
                label="Compras Excentas"
                name="excempt_amount"
                step="0.01"
                register={register}
                type="number"
                min={0}
                required
              />
            </Col>
          </Row>
          <Row className="">
            <Col xs={12} md={6} lg={6}>
              <SelectInput
                errors={errors}
                label="Alicuota"
                name="alicuota"
                required
                register={register}
                options={selectAlicuotas}
              />
            </Col>
            <Col xs={12} md={6} lg={6}>
              <Input
                errors={errors}
                label="Impuesto Iva"
                name="tax_iva"
                required
                register={register}
                type="number"
                readonly
                step="0.01"
              />
            </Col>
          </Row>
          <Row className="">
            <Col xs={12} md={6} lg={6}>
              <Input
                errors={errors}
                label="Total"
                name="total"
                required
                register={register}
                type="number"
                readonly
              />
            </Col>
          </Row>
          {renderIgtfFields()}
        </Accordion.Body>
      </Accordion.Item>
      <Accordion.Item className="accordionCompany" eventKey="2">
        <Accordion.Header className="headerCompanyAccordion">
          Retenciones
        </Accordion.Header>
        <Accordion.Body className="accordionCompanyBody">
          {renderIvaRetainedFields()}
          <Row>
            <Col xs={10} sm={6}>
              <SelectInput
                errors={errors}
                label="Tipo de Pago ISLR"
                name="islr_type_payment"
                onChange={typePaymentIsrlHandler}
                options={Object.keys(ISLR_TYPES).map((key) => ({
                  title: key,
                  value: key,
                }))}
                register={register}
              />
            </Col>
            <Col xs={10} sm={6}>
              <CustomSelectPicker
                label="Concepto de pagos (islr)"
                name="iva_retained_amount"
                defaultSearchParam={defaultSearch}
                options={islrConcepts.map((concept) => ({
                  title: concept.title,
                  value: concept.title,
                }))}
                setValuesSelectPickerHandler={islrConceptSelectHandler}
              />
            </Col>
          </Row>
          <Row>
            <Col xs={10} sm={6}>
              <Input
                label="Nro Comprobante ISLR"
                name="islr_voucher"
                type="text"
                errors={errors}
                register={register}
                required={watchTypePaymentIslr === '' ? false : true}
              />
            </Col>
          </Row>
          <Row>
            <Col xs={10} sm={6}>
              <Input
                errors={errors}
                label="Porcentaje de la base imponible"
                name="islr_base_percentage"
                register={register}
                type="text"
                readonly
              />
            </Col>
            <Col xs={10} sm={6}>
              <Input
                errors={errors}
                label="Tarifa Isrl"
                name="islr_tax_percentage"
                register={register}
                type="text"
                readonly
              />
            </Col>
          </Row>
          <Row>
            <Col xs={10} sm={6}>
              <Input
                errors={errors}
                label="Sustraendo Islr"
                name="islr_sustrahend_amount"
                register={register}
                type="text"
                readonly
              />
            </Col>
            <Col xs={10} sm={6}>
              <Input
                errors={errors}
                label="Total Isrl"
                name="islr_total"
                register={register}
                type="text"
                readonly
              />
            </Col>
          </Row>
          <Row>
            <Col xs={10} sm={6}>
              <Input
                errors={errors}
                label="Alcaldia Porcentaje"
                name="alcaldia_tax_percentage"
                register={register}
                type="number"
              />
            </Col>
            <Col xs={10} sm={6}>
              <Input
                errors={errors}
                label="Alcaldia Total"
                name="alcaldia_tax_total"
                register={register}
                type="text"
                readonly
              />
            </Col>
          </Row>
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
  )
}

export default PurchaseBookMainFormComponent
