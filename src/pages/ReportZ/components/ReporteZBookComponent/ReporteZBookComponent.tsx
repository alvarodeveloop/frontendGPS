import React, { useCallback, useEffect, useRef, useState } from 'react'
import LoadingComponent from '@main/components/Loading/LoadingComponent'
import {
  GENERAL_TOAST_ERROR_MESSAGE,
  displayToastErrorMessages,
  displayToastSuccessMessages,
} from '@main/utils/generalConfigsToast'
import { Col, Dropdown, DropdownButton, Row } from 'react-bootstrap'
import CustomButton from '@main/components/Buttons/Button'
import './css/ReporteZBookDesktopComponents.scss'
import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { APPLY_FULL_CHANGE } from '@main/utils/constants'
import TableReporteZBookTotal from './component/TableReporteZBookTotal'
import ModalDelete from '@main/components/ModalDelete/ModalDelete'
import { EyeFill } from 'react-bootstrap-icons'
import { ValidationConfig } from '@main/utils/validateConfigurationsSettled'
import { useNavigate } from 'react-router-dom'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import { IReporteZBookDesktopComponent } from './types/ReporteZBookComponent.dto'
import TableReporteZBookComponent from '../TableReporteZBookComponent/TableReporteZBookComponent'
import DrawerReporteZFilterBook from '../DrawerReporteZFilterBook/DrawerReporteZFilterBook'
import { GetReducerReporteZ } from '../../hook/getReporteZReducer.hook'
import { REPORT_Z_ACTIONS } from '../../reducers/reporteZ.actions'
import {
  IDeleteRecordReporteZBook,
  IReporteZOperationsResult,
} from '../../types/ReporteZ.dto'
import TableNotesReporteZBook from '../TableNotesReporteZBook/TableNotesReporteZBook'
import { ReporteZAccordionMobileBookComponent } from '../ReporteZAccordionMobileBookComponent/ReporteZAccordionMobileBookComponent'
import ModalNotesReporteZMobile from '../ModalNotesReporteZMobile/ModalNotesReporteZMobile'
import DrawerReporteZBook from '../DrawerReporteZBook/DrawerReporteZBook'
import DrawerReporteZNoteBook from '../DrawerReporteZNoteBook/DrawerReporteZNoteBook'
import reporteZRoutes from '@main/api/routes/reporteZ.routes'

ChartJS.register(ArcElement, Tooltip, Legend)

const ReporteZBookComponent: React.FC<IReporteZBookDesktopComponent> = ({
  idPeriod,
  typeOperation,
}) => {
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false)
  const [displayNotes, setDisplayNotes] = useState<boolean>(false)
  const [state, dispatch] = GetReducerReporteZ(typeOperation)

  const [changeByPagination, setChangeByPagination] = useState<boolean>(false)
  const navigate = useNavigate()
  const idPeriodRef = useRef(idPeriod)
  const word = typeOperation === 0 ? 'Compras' : 'Ventas'

  const fetchData = useCallback(
    async (typeOperationParam: number) => {
      try {
        const result = await reporteZRoutes.getInvoices(
          state.customFilters,
          typeOperationParam
        )

        let totalSumGraphics = undefined
        if (state.customFilters.isFullFetched) {
          totalSumGraphics = await reporteZRoutes.getSumTotalInvoices(
            state.customFilters,
            typeOperationParam
          )
        }

        setChangeByPagination((prevState) => !prevState)

        dispatch({
          type: REPORT_Z_ACTIONS.FETCHED_PURCHASES,
          payload: {
            isLoading: false,
            data: result.data.results,
            shouldFetchData: false,
            totalReporteZ: result.data.total,
            graphicResults: totalSumGraphics?.data,
          },
        })
      } catch (error) {
        displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE)
      } finally {
        localStorage.removeItem(APPLY_FULL_CHANGE)
      }
    },
    [dispatch, state.customFilters, setChangeByPagination]
  )

  useEffect(() => {
    const isConfigValidated = ValidationConfig()
    if (state.shouldFetchData && isConfigValidated) {
      fetchData(typeOperation)
    } else if (!isConfigValidated) {
      displayToastErrorMessages(
        'Debe completar el registro de empresas o cargar las alicuotas'
      )
      navigate('/internal')
    }
  }, [state.shouldFetchData, fetchData, navigate, typeOperation])

  useEffect(() => {
    if (idPeriod !== idPeriodRef.current) {
      dispatch({
        type: REPORT_Z_ACTIONS.FETCH_PURCHASES,
      })
      idPeriodRef.current = idPeriod
    }
  }, [dispatch, idPeriod])

  const handleChangePagination = (offset: number) => {
    dispatch({
      type: REPORT_Z_ACTIONS.FETCH_PURCHASES_BY_PAGINATION,
      payload: {
        customFilters: {
          ...state.customFilters,
          offset,
        },
      },
    })
  }

  const displayModalDeleteHandler = () => {
    setIsOpenModal(!isOpenModal)
  }

  const deleteInvoiceHandler = (param: IDeleteRecordReporteZBook) => {
    dispatch({
      type: REPORT_Z_ACTIONS.DELETE_PURCHASE_RECORD,
      payload: {
        deleteRecord: param,
      },
    })

    displayModalDeleteHandler()
  }

  const deletePurchaseActionHandler = async (id: number) => {
    try {
      await reporteZRoutes.deletePurchase(id)
      const word = typeOperation === 0 ? 'Compra' : 'Venta'
      displayToastSuccessMessages(`${word} anulada con éxito`)
      displayModalDeleteHandler()
      dispatch({
        type: REPORT_Z_ACTIONS.FETCH_PURCHASES,
      })
    } catch (error) {
      displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE)
    }
  }

  const toggleDrawer = useCallback(() => {
    dispatch({
      type: REPORT_Z_ACTIONS.OPEN_DRAWER_PURCHASE,
    })
  }, [dispatch])

  const toggleDrawerFilter = useCallback(() => {
    dispatch({
      type: REPORT_Z_ACTIONS.OPEN_DRAWER_FILTER_PURCHASE,
    })
  }, [dispatch])

  const editInvoice = useCallback(
    (purchaseEdit: IReporteZOperationsResult) => {
      dispatch({
        type: REPORT_Z_ACTIONS.EDIT_PURCHASE,
        payload: {
          editReporteZRecord: {
            alicuota: purchaseEdit.alicuota,
            quantity_invoices: purchaseEdit.quantity_invoices,
            address_provider: purchaseEdit.address,
            is_special_provider: Number(purchaseEdit.is_special),
            phone_provider: purchaseEdit.phone,
            base: purchaseEdit.base,
            invoice_date: purchaseEdit.invoice_date,
            nro_rif: purchaseEdit.rif_provider,
            excempt_amount: purchaseEdit.excempt_amount,
            razon_social: purchaseEdit.razon_social,
            tax_iva: purchaseEdit.tax_iva,
            total: purchaseEdit.total,
            type_transaction: purchaseEdit.type_transaction,
            iva_retained_amount: purchaseEdit.iva_retained_amount,
            iva_retained_percentage: purchaseEdit.iva_retained_percentage,
            igtf_base: purchaseEdit.igtf_base,
            igtf_total: purchaseEdit.igtf_total,
            voucher: purchaseEdit.voucher,
            islr_base_percentage: purchaseEdit.islr_base_percentage,
            islr_is_accumulated: purchaseEdit.islr_is_accumulated,
            islr_payment_concept: purchaseEdit.islr_payment_concept,
            islr_sustrahend_amount: purchaseEdit.islr_sustrahend_amount,
            islr_tax_percentage: purchaseEdit.islr_tax_percentage,
            islr_total: purchaseEdit.islr_total,
            islr_type_payment: purchaseEdit.islr_type_payment,
            id: purchaseEdit.id,
            islr_voucher: purchaseEdit.islr_voucher,
          },
        },
      })
    },
    [dispatch]
  )

  const toggleDrawerNotes = () => {
    dispatch({
      type: REPORT_Z_ACTIONS.OPEN_DRAWER_NOTES,
    })
  }

  const toggleTableHandler = () => {
    setDisplayNotes(!displayNotes)
  }

  const displayModallNotesHandler = (idInvoice: number) => {
    dispatch({
      type: REPORT_Z_ACTIONS.IS_OPEN_MODAL_NOTES,
      payload: {
        modalNotes: {
          idInvoice,
          isOpen: false,
        },
      },
    })
  }

  /**
   * Funcion para descargar los comprobantes de rentencion de iva o islr
   * @param { number } id
   * @param { string } nroInvoice
   * @param { boolean } isIva
   * @returns { Promise<void> }
   */
  const downloadVoucherRetainedPdf = async (
    id: number,
    nroInvoice: string,
    isIva: boolean
  ) => {
    try {
      // const getFunction = isIva
      //   ? reporteZRoutes.downloadRetainedIvaPdf
      //   : reporteZRoutes.downloadRetainedIslrPdf
      // const pdfBuffer = await getFunction(id)

      // const namePdf = isIva
      //   ? 'iva_retencion_factura_'
      //   : 'islr_retencion_factura_'

      // const linkSource = `data:application/pdf;base64,${pdfBuffer.data}`
      // const downloadLink = document.createElement('a')
      // const fileName = `${namePdf}${nroInvoice}.pdf`
      // downloadLink.href = linkSource
      // downloadLink.download = fileName
      // downloadLink.click()
      // downloadLink.remove()
      console.log(id, nroInvoice, isIva)
    } catch (error) {
      displayToastErrorMessages(error as AxiosError<IErrorAxios>)
    }
  }

  /**
   * Funcion para descargar el comprobante de rentencion de iva de una nota
   *  @param { number } id
   * @param { string } creditNote
   * @returns { Promise<void> }
   */
  const downloadVoucherRetainedPdfByNote = async (
    id: number,
    creditNote: string
  ) => {
    try {
      // const pdfBuffer = await reporteZRoutes.downloadRetainedIvaPdfByNote(id)

      // const namePdf = 'iva_retencion_nota_'

      // const linkSource = `data:application/pdf;base64,${pdfBuffer.data}`
      // const downloadLink = document.createElement('a')
      // const fileName = `${namePdf}${creditNote}.pdf`
      // downloadLink.href = linkSource
      // downloadLink.download = fileName
      // downloadLink.click()
      // downloadLink.remove()
      console.log(id, creditNote)
    } catch (error) {
      displayToastErrorMessages(error as AxiosError<IErrorAxios>)
    }
  }

  return (
    <>
      {state.isLoading && <LoadingComponent />}
      <Row className="justify-content-between mt-4 align-items-center g-0">
        <TableReporteZBookTotal state={state} typeOperation={typeOperation} />
        <Col
          xl={3}
          className="graphicDoughnutContainer d-none d-xl-flex justify-content-center"
        >
          <Doughnut
            data={{
              labels: [
                `${word.toUpperCase()} INTERNAS NO GRAVADAS`,
                `${word.toUpperCase()} CON ALICUOTA GENERAL`,
                'TOTAL IVA',
              ],
              datasets: [
                {
                  label: 'Total: ',
                  data: [
                    state.graphicResults.total_without_iva,
                    state.graphicResults.total_base,
                    state.graphicResults.total_iva,
                  ],
                  backgroundColor: ['#fed7aa', '#14b8a6', '#374151'],
                  borderWidth: 1,
                },
              ],
            }}
          />
        </Col>
        <Col md={4} lg={3} className="mt-4">
          <DropdownButton
            id="dropdown-basic-button"
            className="dropdownActionButton"
            title="Crear Factura"
          >
            <Dropdown.Item onClick={toggleDrawer}>{word}</Dropdown.Item>
            <Dropdown.Item onClick={toggleDrawerNotes}>
              Nota Deb / Cred
            </Dropdown.Item>
          </DropdownButton>
          <CustomButton
            size="sm"
            color="secondary"
            text="Aplicar Filtros"
            className="mt-2"
            type="button"
            block
            onClick={toggleDrawerFilter}
          />
        </Col>
      </Row>
      <br />
      <Row className="d-none d-lg-flex">
        <Col lg={3} md={4}>
          <CustomButton
            type="button"
            color="secondary"
            text={
              <span className="seeNotesButtonText">
                {!displayNotes ? 'Ver Notas' : 'Ver Facturas'}
                <EyeFill id="eyeIcon" />
              </span>
            }
            block
            onClick={toggleTableHandler}
          />
        </Col>
      </Row>
      {!displayNotes ? (
        <TableReporteZBookComponent
          editInvoice={editInvoice}
          state={state}
          deleteInvoiceHandler={deleteInvoiceHandler}
          changeByPagination={changeByPagination}
          handleChangePagination={handleChangePagination}
          downloadVoucherRetainedPdf={downloadVoucherRetainedPdf}
        />
      ) : (
        <TableNotesReporteZBook
          customFilters={state.customFilters}
          downloadVoucherRetainedPdfByNote={downloadVoucherRetainedPdfByNote}
          typeOperation={typeOperation}
        />
      )}
      <ReporteZAccordionMobileBookComponent
        editInvoice={editInvoice}
        state={state}
        deleteInvoiceHandler={deleteInvoiceHandler}
        handleChangePagination={handleChangePagination}
        openModalNotesHandler={displayModallNotesHandler}
      />
      <ModalNotesReporteZMobile
        modalNotes={state.modalNotes}
        onCloseModal={displayModallNotesHandler}
        downloadVoucherRetainedPdfByNote={downloadVoucherRetainedPdfByNote}
      />

      <ModalDelete
        onCloseModal={displayModalDeleteHandler}
        idDelete={state.deleteRecord.id}
        title={`Eliminar ${word}`}
        deleteFunction={deletePurchaseActionHandler}
        isOpenModal={isOpenModal}
      />
      <DrawerReporteZBook
        toggleDrawer={toggleDrawer}
        isOpen={state.isOpenDrawerReporteZ}
        dispatchInvoice={dispatch}
        editInvoice={state.editReporteZRecord}
        typeOperation={typeOperation}
      />
      <DrawerReporteZNoteBook
        toggleDrawer={toggleDrawerNotes}
        isOpenDrawer={state.isOpenDrawerNotesReporteZ}
        dispatchInvoice={dispatch}
        typeOperation={typeOperation}
      />
      <DrawerReporteZFilterBook
        toggleDrawer={toggleDrawerFilter}
        dispatchInvoice={dispatch}
        state={state}
      />
    </>
  )
}

export default ReporteZBookComponent
