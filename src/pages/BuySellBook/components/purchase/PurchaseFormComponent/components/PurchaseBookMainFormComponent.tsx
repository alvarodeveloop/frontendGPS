import Input from '@main/components/Input/Input'
import { getValueDateToForms } from '@main/utils/time'
import React, { ChangeEvent, useEffect } from 'react'
import { Accordion, Col, Form, Row } from 'react-bootstrap'
import { PurchaseBookMainFormComponent } from './types/PurchaseBookMainFormComponent.dto'
import { IFormPurchaseBook } from '../types/PurchaseBookFormComponent.dto'
import SelectInput from '@main/components/SelectInput/SelectInput'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'
import styles from '../css/PurchaseBookFormComponent.module.scss'

const PurchaseBookMainFormComponent: React.FC<
  PurchaseBookMainFormComponent<IFormPurchaseBook>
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
}) => {
  const ivaRetainedSelectHandler = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value
    const parseValue: number = value ? +value : 0
    ivaRetainedHandler(parseValue)
  }

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      const amount = watchBaseIgtf ?? 0
      igtfAmountHandler(Number(amount))
    }, 500)

    return () => clearTimeout(delayDebounceFn)
  }, [watchBaseIgtf, igtfAmountHandler])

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
          Datos de la compra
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
                name="nro_invoice_purchase"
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
              <Input
                errors={errors}
                label="Alicuota"
                name="alicuota"
                required
                register={register}
                type="number"
                readonly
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
        </Accordion.Body>
      </Accordion.Item>
      {+watchIsSpecial === 1 && (
        <Accordion.Item className="accordionCompany" eventKey="2">
          <Accordion.Header className="headerCompanyAccordion">
            Retenciones
          </Accordion.Header>
          <Accordion.Body className="accordionCompanyBody">
            <Row>
              <Col xs={10} sm={6}>
                <SelectInput
                  errors={errors}
                  label="Porcentaje Retencion"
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
                  label="Comprobante de retención"
                  name="voucher"
                  register={register}
                  type="text"
                  required
                />
              </Col>
            </Row>
          </Accordion.Body>
        </Accordion.Item>
      )}
    </Accordion>
  )
}

export default PurchaseBookMainFormComponent
