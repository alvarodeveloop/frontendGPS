import React, { useCallback, useEffect, useMemo, useState } from 'react'
import 'react-modern-drawer/dist/index.css'
import CustomDrawer from '@main/components/Drawer/CustomDrawer'
import { Col, Form, Row, Tab } from 'react-bootstrap'
import CustomButton from '@main/components/Buttons/Button'
import CustomTabs from '@main/components/Tabs/CustomTabs'
import { ICreditNotesForm } from '@main/components/FormCreditNotes/types/FormCreditNotes.dto'
import { IPurchaseBookFormComponet } from '../PurchaseFormComponent/types/PurchaseBookFormComponent.dto'
import {
  displayToastErrorMessages,
  displayToastSuccessMessages,
} from '@main/utils/generalConfigsToast'
import { AxiosError } from 'axios'
import { IErrorAxios } from '@main/common/errorAxios.dto'
import buySellBookRoutes from '@main/api/routes/buySellBook.routes'
import { BUY_BOOK_ACTIONS } from '@main/pages/BuySellBook/reducer/buyBook.actions'
import { IAlicuotas } from '@main/pages/Alicuota/models/Alicuota.dto'
import FormCreditNotes from '@main/components/FormCreditNotes/FormCreditNotes'

const DrawerPurchaseNoteBook: React.FC<
  Omit<IPurchaseBookFormComponet, 'editPurchase'>
> = ({
  toggleDrawer,
  isOpenDrawer,
  lastMonthRecords,
  dispatchPurchase,
  typeOperation,
}) => {
  const [tabs, setTabs] = useState<string>('nota_debito')
  const [keepOpenForm, setKeepFormOpen] = useState<number>(0)
  const [debitNotes, setDebitNotes] = useState<ICreditNotesForm[]>([])
  const [creditNotes, setCreditNotes] = useState<ICreditNotesForm[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const currentAlicuotas: IAlicuotas[] = useMemo(() => {
    const alicuotas = localStorage.getItem(
      import.meta.env.VITE_ALICUOTA_LOCALSTORAGE
    )
    if (alicuotas) {
      return JSON.parse(alicuotas)
    }

    return []
  }, [])

  const clearForm = () => {
    setDebitNotes([])
    setCreditNotes([])
    setTabs('nota_debito')
  }

  useEffect(() => {
    if (!isOpenDrawer) {
      clearForm()
    }
  }, [isOpenDrawer])

  /**
   * Funcion que controla el cambio de las tabs del formulario
   * @param { string | null } tabKey
   */
  const setTabsHandler = (tabKey: string | null) => {
    if (!tabKey) return
    setTabs(tabKey)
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
            igtf_percentage: 3,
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
      const applyFc = typeOperation === 1 ? setDebitNotes : setCreditNotes
      const notes = typeOperation === 1 ? debitNotes : creditNotes

      applyFc(notes.filter((_note, indexNote) => index !== indexNote))
    },
    [creditNotes, debitNotes]
  )

  const keepOpenFormHandler = () => {
    const value = keepOpenForm === 1 ? 0 : 1
    setKeepFormOpen(value)
  }

  const onSubmitHandler = async () => {
    try {
      setIsLoading((_prevState) => !_prevState)
      if (creditNotes.length === 0 && debitNotes.length === 0) {
        displayToastErrorMessages(
          'Debe ingresar al menos una nota para guardar el formulario'
        )
        setIsLoading(false)
        return
      }
      const notes = creditNotes.concat(debitNotes)
      await buySellBookRoutes.storeNotes(notes, typeOperation)
      clearForm()
      const plural = notes.length > 1 ? 's' : ''

      displayToastSuccessMessages(`Nota${plural} guarda${plural} con éxito`)
      dispatchPurchase({
        type: BUY_BOOK_ACTIONS.FETCH_PURCHASES,
        payload: {
          isOpenDrawerNotesPurchase: !!keepOpenForm,
        },
      })
    } catch (error) {
      displayToastErrorMessages(error as AxiosError<IErrorAxios>)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <CustomDrawer
      isOpen={isOpenDrawer}
      title="Registro de Notas"
      toggleDrawer={toggleDrawer}
    >
      {isOpenDrawer && (
        <>
          <CustomTabs
            activeKey={tabs}
            defaultActiveKey="nota_debito"
            onSelect={(k) => setTabsHandler(k)}
            fill
            className="mb-3"
            id="fill-tab-buySellBookPurchaseForm"
          >
            <Tab eventKey={'nota_debito'} title="Nota Debito">
              <FormCreditNotes
                creditNotes={debitNotes}
                onSubmitHandler={onSubmitNotesHandler}
                removeCreditNoteHandler={onSubmitRemoveNotesHandler}
                typeInvoice={1}
                lastMonthRecords={lastMonthRecords}
                typeOperation={typeOperation}
                alicuotas={currentAlicuotas}
                isSpecial={0}
              />
            </Tab>
            <Tab eventKey={'nota_credito'} title="Nota Credito">
              <FormCreditNotes
                creditNotes={creditNotes}
                onSubmitHandler={onSubmitNotesHandler}
                removeCreditNoteHandler={onSubmitRemoveNotesHandler}
                typeInvoice={0}
                lastMonthRecords={lastMonthRecords}
                typeOperation={typeOperation}
                alicuotas={currentAlicuotas}
                isSpecial={0}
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
                text="Guardar Notas"
                type="button"
                block
                isDisabled={isLoading}
                isLoading={isLoading}
                onClick={onSubmitHandler}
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
        </>
      )}
    </CustomDrawer>
  )
}

export default DrawerPurchaseNoteBook
