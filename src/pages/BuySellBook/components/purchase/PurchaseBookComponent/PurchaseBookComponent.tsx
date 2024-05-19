import React, { useCallback, useEffect, useRef, useState } from 'react'
import LoadingComponent from '@main/components/Loading/LoadingComponent'
import buySellBookRoutes from '@main/api/routes/buySellBook.routes'
import {
  GENERAL_TOAST_ERROR_MESSAGE,
  displayToastErrorMessages,
  displayToastSuccessMessages,
} from '@main/utils/generalConfigsToast'
import { Col, Dropdown, DropdownButton, Row } from 'react-bootstrap'
import CustomButton from '@main/components/Buttons/Button'
import './css/PurchaseBookDesktopComponents.scss'
import { IPurchaseBookDesktopComponent } from './types/PurchaseBookComponent.dto'
import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import TablePurchasesBookComponent from '../TablePurchasesBookComponent/TablePurchasesBookComponent'
import { APPLY_FULL_CHANGE } from '@main/utils/constants'
import { PurchaseAccordionMobileBookComponent } from '../PurchaseAccordionMobileBookComponent/PurchaseAccordionMobileBookComponent'
import TablePurchaseBookTotal from './component/TablePurchaseBookTotal'
import { BUY_BOOK_ACTIONS } from '@main/pages/BuySellBook/reducer/buyBook.actions'
import {
  IDeleteRecordPurchaseBook,
  IPurchaseOperationsResult,
} from '@main/pages/BuySellBook/types/BuySellBook.dto'
import DrawerPurchaseBook from '../DrawerPurchasesBook/DrawerPurchaseBook'
import DrawerPurchaseFilterBook from '../DrawerPurchaseFilterBook/DrawerPurchaseFilterBook'
import ModalDelete from '@main/components/ModalDelete/ModalDelete'
import DrawerPurchaseNoteBook from '../DrawerPurchaseNoteBook/DrawerPurchaseNoteBook'
import TableNotesPurchaseBook from '../TableNotesPurchaseBook/TableNotesPurchaseBook'
import { EyeFill } from 'react-bootstrap-icons'
import ModalNotesMobile from '../ModalNotesMobile/ModalNotesMobile'
import { ValidationConfig } from '@main/utils/validateConfigurationsSettled'
import { useNavigate } from 'react-router-dom'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import {
  GetReducerBuySellBook,
  getTypeWord,
} from '@main/pages/BuySellBook/hooks/getReducer.hook'
import { useSelector } from 'react-redux'
import { ICompaniesStoreSlice } from '@main/redux-store/companiesSlice/companies.slice.dto'
import { AppState } from '@main/redux-store/appStore'

ChartJS.register(ArcElement, Tooltip, Legend)

const PurchaseBookComponent: React.FC<IPurchaseBookDesktopComponent> = ({
  idPeriod,
  typeOperation,
}) => {
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false)
  const [displayNotes, setDisplayNotes] = useState<boolean>(false)
  const [state, dispatch] = GetReducerBuySellBook(typeOperation)

  const [changeByPagination, setChangeByPagination] = useState<boolean>(false)
  const navigate = useNavigate()
  const idPeriodRef = useRef(idPeriod)
  const word = getTypeWord(typeOperation)

  const companySelector: ICompaniesStoreSlice = useSelector(
    (state: AppState) => state.companyReducer
  )

  const fetchData = useCallback(
    async (typeOperation: number) => {
      try {
        const result = await buySellBookRoutes.getInvoices(
          state.customFilters,
          typeOperation
        )

        let totalSumGraphics = undefined
        let lastMonthRecords = undefined
        if (state.customFilters.isFullFetched) {
          const fetchPromises = await Promise.all([
            buySellBookRoutes.getSumTotalInvoice(
              state.customFilters,
              typeOperation
            ),
            buySellBookRoutes.getLastMonthRecords(typeOperation),
          ])
          totalSumGraphics = fetchPromises[0].data
          lastMonthRecords = fetchPromises[1].data
        }

        setChangeByPagination((prevState) => !prevState)

        dispatch({
          type: BUY_BOOK_ACTIONS.FETCHED_PURCHASES,
          payload: {
            isLoading: false,
            purchases: result.data.results,
            shouldFetchPurchases: false,
            totalPurchases: result.data.total,
            graphicResults: totalSumGraphics,
            lastMonthRecords,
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
    if (state.shouldFetchPurchases && isConfigValidated) {
      fetchData(typeOperation)
    } else if (!isConfigValidated) {
      displayToastErrorMessages(
        'Debe completar el registro de empresas o cargar las alicuotas'
      )
      navigate('/internal')
    }
  }, [state.shouldFetchPurchases, fetchData, navigate, typeOperation])

  useEffect(() => {
    if (idPeriod !== idPeriodRef.current) {
      dispatch({
        type: BUY_BOOK_ACTIONS.FETCH_PURCHASES,
      })
      idPeriodRef.current = idPeriod
    }
  }, [dispatch, idPeriod])

  const handleChangePagination = (offset: number) => {
    dispatch({
      type: BUY_BOOK_ACTIONS.FETCH_PURCHASES_BY_PAGINATION,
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

  const deletePurchaseHandler = (param: IDeleteRecordPurchaseBook) => {
    dispatch({
      type: BUY_BOOK_ACTIONS.DELETE_PURCHASE_RECORD,
      payload: {
        deleteRecord: param,
      },
    })

    displayModalDeleteHandler()
  }

  const deletePurchaseActionHandler = async (id: number) => {
    try {
      await buySellBookRoutes.deleteInvoice(id)
      displayToastSuccessMessages(`Factura anulada con éxito`)
      displayModalDeleteHandler()
      dispatch({
        type: BUY_BOOK_ACTIONS.FETCH_PURCHASES,
      })
    } catch (error) {
      displayToastErrorMessages(GENERAL_TOAST_ERROR_MESSAGE)
    }
  }

  const toggleDrawer = useCallback(() => {
    dispatch({
      type: BUY_BOOK_ACTIONS.OPEN_DRAWER_PURCHASE,
    })
  }, [])

  const toggleDrawerFilter = useCallback(() => {
    dispatch({
      type: BUY_BOOK_ACTIONS.OPEN_DRAWER_FILTER_PURCHASE,
    })
  }, [])

  const editPurchase = useCallback(
    (purchaseEdit: IPurchaseOperationsResult) => {
      dispatch({
        type: BUY_BOOK_ACTIONS.EDIT_PURCHASE,
        payload: {
          editPurchaseRecord: {
            alicuota: purchaseEdit.alicuota,
            address_provider: purchaseEdit.address,
            is_special_provider: Number(purchaseEdit.is_special),
            phone_provider: purchaseEdit.phone,
            base: purchaseEdit.base,
            invoice_date: purchaseEdit.invoice_date,
            nro_control: purchaseEdit.nro_control,
            nro_invoice: purchaseEdit.nro_invoice,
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
      type: BUY_BOOK_ACTIONS.OPEN_DRAWER_NOTES_PURCHASE,
    })
  }

  const toggleTableHandler = () => {
    setDisplayNotes(!displayNotes)
  }

  const displayModallNotesHandler = (idInvoice: number) => {
    dispatch({
      type: BUY_BOOK_ACTIONS.IS_OPEN_MODAL_NOTES,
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
      const getFunction = isIva
        ? buySellBookRoutes.downloadRetainedIvaPdf
        : buySellBookRoutes.downloadRetainedIslrPdf
      const pdfBuffer = await getFunction(id)

      const namePdf = isIva
        ? 'iva_retencion_factura_'
        : 'islr_retencion_factura_'

      const linkSource = `data:application/pdf;base64,${pdfBuffer.data}`
      const downloadLink = document.createElement('a')
      const fileName = `${namePdf}${nroInvoice}.pdf`
      downloadLink.href = linkSource
      downloadLink.download = fileName
      downloadLink.click()
      downloadLink.remove()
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
      const pdfBuffer = await buySellBookRoutes.downloadRetainedIvaPdfByNote(id)

      const namePdf = 'iva_retencion_nota_'

      const linkSource = `data:application/pdf;base64,${pdfBuffer.data}`
      const downloadLink = document.createElement('a')
      const fileName = `${namePdf}${creditNote}.pdf`
      downloadLink.href = linkSource
      downloadLink.download = fileName
      downloadLink.click()
      downloadLink.remove()
    } catch (error) {
      displayToastErrorMessages(error as AxiosError<IErrorAxios>)
    }
  }

  return (
    <>
      {state.isLoading && <LoadingComponent />}
      <Row className="justify-content-between mt-4 align-items-center g-0">
        <TablePurchaseBookTotal state={state} typeOperation={typeOperation} />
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
        <TablePurchasesBookComponent
          editPurchase={editPurchase}
          state={state}
          deletePurchaseHandler={deletePurchaseHandler}
          changeByPagination={changeByPagination}
          handleChangePagination={handleChangePagination}
          downloadVoucherRetainedPdf={downloadVoucherRetainedPdf}
          typeOperation={typeOperation}
          companySelector={companySelector}
        />
      ) : (
        <TableNotesPurchaseBook
          customFilters={state.customFilters}
          downloadVoucherRetainedPdfByNote={downloadVoucherRetainedPdfByNote}
          typeOperation={typeOperation}
        />
      )}
      <PurchaseAccordionMobileBookComponent
        editPurchase={editPurchase}
        state={state}
        deletePurchaseHandler={deletePurchaseHandler}
        handleChangePagination={handleChangePagination}
        openModalNotesHandler={displayModallNotesHandler}
      />
      <ModalNotesMobile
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
      <DrawerPurchaseBook
        toggleDrawer={toggleDrawer}
        isOpen={state.isOpenDrawePurchase}
        dispatchPurchase={dispatch}
        editPurchase={state.editPurchaseRecord}
        lastMonthRecords={state.lastMonthRecords}
        typeOperation={typeOperation}
      />
      <DrawerPurchaseNoteBook
        toggleDrawer={toggleDrawerNotes}
        isOpenDrawer={state.isOpenDrawerNotesPurchase}
        lastMonthRecords={state.lastMonthRecords}
        dispatchPurchase={dispatch}
        typeOperation={typeOperation}
      />
      <DrawerPurchaseFilterBook
        toggleDrawer={toggleDrawerFilter}
        dispatchPurchase={dispatch}
        state={state}
      />
    </>
  )
}

export default PurchaseBookComponent
