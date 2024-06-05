import React, { useMemo } from 'react'
import 'react-modern-drawer/dist/index.css'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Col, Row } from 'react-bootstrap'
import Input from '@main/components/Input/Input'
import { getCurrentDate, getValueDateToForms } from '@main/utils/time'
import CustomButton from '@main/components/Buttons/Button'
import { commonTypeTransactions } from '@main/utils/commonTypeTransactionsContaduria'
import SelectInput from '@main/components/SelectInput/SelectInput'
import {
  IDrawerReporteZFilterBook,
  IDrawerReporteZFilterFormBook,
} from './types/DrawerReporteZFilterBook.dto'
import { REPORT_Z_ACTIONS } from '../../reducers/reporteZ.actions'

const DrawerReporteZFilterBook: React.FC<IDrawerReporteZFilterBook> = ({
  state,
  toggleDrawer,
  dispatchInvoice,
  typeOperation,
}) => {
  const currentDate = useMemo(() => {
    return getCurrentDate()
  }, [])

  const mainWord = useMemo(() => {
    if (typeOperation === 0) return 'Compras'
    if (typeOperation === 1) return 'Ventas'
    return 'Gastos'
  }, [typeOperation])

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    reset,
  } = useForm<IDrawerReporteZFilterFormBook>({
    mode: 'onBlur',
    defaultValues: {
      fromDate: state.customFilters.fromDate,
      begin_invoice_number: state.customFilters.begin_invoice_number,
      until_invoice_number: state.customFilters.until_invoice_number,
      rif_provider: state.customFilters.rif_provider,
      toDate: state.customFilters.toDate,
      type_transaction: state.customFilters.type_transaction,
    },
  })

  const onSubmitHandler: SubmitHandler<IDrawerReporteZFilterFormBook> = async (
    data
  ) => {
    dispatchInvoice({
      type: REPORT_Z_ACTIONS.APPLY_FILTER_PURCHASE,
      payload: {
        customFilters: {
          ...state.customFilters,
          fromDate: data.fromDate,
          begin_invoice_number: data.begin_invoice_number,
          rif_provider: data.rif_provider,
          until_invoice_number: data.until_invoice_number,
          toDate: data.toDate,
          type_transaction: data.type_transaction,
        },
      },
    })
  }

  const customToggleDrawer = () => {
    reset()
    dispatchInvoice({
      type: REPORT_Z_ACTIONS.CLEAR_DRAWER_FILTER_PURCHASE,
    })
  }

  return (
    <CustomDrawer
      isOpen={state.isOpenDrawerFilterReporteZ}
      title={`Filtro de ${mainWord}`}
      toggleDrawer={toggleDrawer}
    >
      <form onSubmit={handleSubmit(onSubmitHandler)}>
        <Row className="">
          <Col xs={12} md={6} lg={6}>
            <Input
              errors={errors}
              label="Fecha desde"
              name="fromDate"
              register={register}
              type="date"
              max={getValueDateToForms(currentDate)}
            />
          </Col>
          <Col xs={12} md={6} lg={6}>
            <Input
              errors={errors}
              label="Fecha hasta"
              name="toDate"
              register={register}
              type="date"
              max={getValueDateToForms(currentDate)}
            />
          </Col>
        </Row>
        <Row className="">
          <Col xs={12} md={6} lg={6}>
            <Input
              errors={errors}
              label="Desde Nro Facturas"
              name="begin_invoice_number"
              register={register}
              type="number"
            />
          </Col>
          <Col xs={12} md={6} lg={6}>
            <Input
              errors={errors}
              label="Hasta Nro Facturas"
              name="until_invoice_number"
              register={register}
              type="number"
            />
          </Col>
        </Row>
        <Row>
          <Col xs={12} md={6} lg={6}>
            <SelectInput
              errors={errors}
              register={register}
              label="Tipo Transacción"
              name="type_transaction"
              options={commonTypeTransactions.map((type) => ({
                title: type,
                value: type,
              }))}
            />
          </Col>
          <Col xs={12} md={6} lg={6}>
            <Input
              errors={errors}
              label="Rif del Proveedor"
              name="rif_provider"
              register={register}
              type="text"
              minLength={3}
            />
          </Col>
        </Row>
        <Row>
          <Col xs={10} lg={6}>
            <CustomButton
              color="main"
              text="Aplicar Filtros"
              type="submit"
              block
              isDisabled={!isValid || isSubmitting}
              isLoading={isValid && isSubmitting}
            />
          </Col>
          <Col xs={10} lg={6} className="mt-2 mt-lg-0">
            <CustomButton
              color="secondary"
              text="Borrar filtros"
              type="button"
              block
              onClick={customToggleDrawer}
            />
          </Col>
        </Row>
      </form>
    </CustomDrawer>
  )
}

export default DrawerReporteZFilterBook
