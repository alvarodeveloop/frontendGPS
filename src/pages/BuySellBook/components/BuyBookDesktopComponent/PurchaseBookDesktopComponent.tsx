import CustomTable from "@main/components/Table/Table"
import React, { useCallback, useEffect, useState} from "react"
import LoadingComponent from "@main/components/Loading/LoadingComponent"
import buySellBookRoutes from "@main/api/routes/buySellBook.routes"
import { displayToastErrorMessages } from "@main/utils/generalConfigsToast"
import { BUY_BOOK_ACTIONS } from "../../reducer/buyBook.actions"
import { Col, Row } from "react-bootstrap"
import CustomButton from "@main/components/Buttons/Button"
import { CartPlus, PencilFill, XCircle } from "react-bootstrap-icons"
import { RenderTooltip } from "@main/utils/tooltip"
import './css/PurchaseBookDesktopComponents.scss'
import { IPurchaseBookDesktopComponent } from "./types/PurchaseBookDesktopComponent.dto"
import { RowExpansiblePurchaseBookComponent } from "./component/RowExpansiblePurchaseBookComponent"
import RenderExpansibleBottonPurchaseBook from "./component/RenderExpansibleBottonTable"
import { getValueDateToDisplay } from "@main/utils/time"

const theadOrdinaryTable = ['#','Fecha','Tipo','empresa','Factura','Nro Orden','Base','Iva','Total','']

const PurchaseBookDesktopComponent: React.FC<IPurchaseBookDesktopComponent> = ({
    dispatchPurchase,
    idPeriod,
    state,
    toggleDrawer,
    editPurchase
}) => {
    
    const [expandedRows, setExpandedRows] = useState<number[]>([]);
    const fetchData = useCallback(async (idPeriod: number) => {
        try {
            const result = await buySellBookRoutes.getPurchases(idPeriod);
            dispatchPurchase({
                type: BUY_BOOK_ACTIONS.FETCHED_PURCHASES,
                payload: {
                    isLoading: false,
                    purchases: result.data,
                    shouldFetchPurchases: false
                }
            })
        } catch (error) {
            displayToastErrorMessages('Ha ocurrido un error buscando las compras, contacte con el administrador');
        }
    },[dispatchPurchase]);

    useEffect(() => {
        fetchData(idPeriod);
    },[idPeriod, fetchData])

    useEffect(() => {
        if(state.shouldFetchPurchases){
            fetchData(idPeriod);
        }
    },[state.shouldFetchPurchases, fetchData,idPeriod])


  const toggleRow = (index: number) => {
    const isRowExpanded = expandedRows.includes(index);
    const newExpandedRows = isRowExpanded
      ? expandedRows.filter((rowIndex) => rowIndex !== index)
      : [...expandedRows, index];

    setExpandedRows(newExpandedRows);
  };

    return (
        <>
            {state.isLoading && <LoadingComponent />}
            <Row className='justify-content-between mt-4'>
                <Col md={{
                        span: 4,
                        offset: 7    
                    }} 
                    className='mt-4'
                >
                    <CustomButton
                        size="sm"
                        color='main'
                        text={<span>Crear nueva compra <CartPlus /></span>}
                        type='button'
                        block
                        onClick={toggleDrawer} 
                    />
                </Col>
            </Row>
            <br/>
            <CustomTable
                theads={theadOrdinaryTable}
            >
                {state.purchases.map((purchase, index: number) => (
                    <React.Fragment>
                        <tr className="" key={`${purchase.nro_invoice_purchase}-purchase-${index}`}>
                            <td className="tdFlex">
                                <b>{index + 1}</b>
                                {purchase.purchases_without_credits_right > 0 && (
                                    <RenderExpansibleBottonPurchaseBook 
                                        index={index}
                                        isOpen={expandedRows.includes(index)}
                                        toggleRow={toggleRow}
                                    />
                                )}
                            </td>
                            <td>
                                {getValueDateToDisplay(purchase.invoice_date)}
                            </td>
                            <td>
                                {purchase.type_transaction}
                            </td>
                            <td>
                                {purchase.razon_social} - {purchase.nro_rif} 
                            </td>
                            <td>
                                {purchase.nro_invoice_purchase}
                            </td>
                            <td>
                                {purchase.nro_control}
                            </td>
                            <td>
                                {purchase.base}
                            </td>
                            <td>
                                {purchase.tax_iva} - {purchase.alicuota}%
                            </td>
                            <td>
                                {purchase.total_purchases_with_iva}
                            </td>
                            <td className="">
                                <RenderTooltip
                                    position='top' 
                                    message='Editar'
                                    trigger={['hover','focus']}
                                >
                                    <CustomButton
                                        type='button'
                                        color='secondary'
                                        text={<PencilFill />}
                                        onClick={() => editPurchase(purchase)}
                                    />
                                </RenderTooltip>
                                <RenderTooltip 
                                    position='top' 
                                    message='Eliminar'
                                    trigger={['hover','focus']}
                                >
                                    <CustomButton
                                        type='button'
                                        color='red'
                                        className='actionButtonsTable'
                                        text={<XCircle />}
                                        onClick={() => {}}
                                    />
                                </RenderTooltip>
                            </td>
                        </tr>
                        <RowExpansiblePurchaseBookComponent
                            expanded={expandedRows.includes(index)}
                        >
                            <td className="trExpansibleStyle"></td>
                            <td className="trExpansibleStyle">Compras Excentas de Iva: <b>{purchase.purchases_without_credits_right}</b></td>
                            <td colSpan={7} className="trExpansibleStyle"></td>
                        </RowExpansiblePurchaseBookComponent>
                    </React.Fragment>
                ))}
            </CustomTable>
        </>
    )
}

export default PurchaseBookDesktopComponent