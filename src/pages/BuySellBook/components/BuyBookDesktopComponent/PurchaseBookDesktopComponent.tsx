import CustomTable from "@main/components/Table/Table"
import { useCallback, useEffect} from "react"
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

const theadOrdinaryTable = ['#','Fecha - tipo','empresa','Factura','Base - Compra sin Credito','Iva','Total','']

const PurchaseBookDesktopComponent: React.FC<IPurchaseBookDesktopComponent> = ({
    dispatchPurchase,
    idPeriod,
    state,
    toggleDrawer
}) => {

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
                    <tr className="" key={`${purchase.nro_invoice_purchase}-purchase-${index}`}>
                        <td>
                            <p><b>Orden:</b> {index + 1}</p>
                        </td>
                        <td>
                            <p className="mb-0"><b>Fecha:</b></p> 
                            <p className="mt-0">{purchase.invoice_date}</p>
                            <p><b>Tipo:</b> {purchase.type_transaction}</p>  
                        </td>
                        <td>
                            <p className="mb-0"><b>Razon social:</b></p>
                            <p className="mt-0">{purchase.razon_social}</p>
                            <p><b>Rif:</b> {purchase.nro_rif}</p>
                        </td>
                        <td>
                            <p className="mb-0"><b>Nro Factura:</b></p>
                            <p className="mt-0">{purchase.nro_invoice_purchase}</p>
                            <p><b>Nro Control:</b> {purchase.nro_control}</p>
                        </td>
                        <td>
                            <p className="mb-0"><b>Base:</b></p>
                            <p className="mt-0">{purchase.base}</p>
                            <p><b>Sin Credito Iva:</b> {purchase.purchases_without_credits_right}</p>
                        </td>
                        <td>
                            <p className="mb-0"><b>Alicuota:</b></p>
                            <p className="mt-0">{purchase.alicuota}%</p>
                            <p><b>Iva:</b> {purchase.tax_iva}</p>
                        </td>
                        <td>
                            <p><b>Total:</b></p>
                            <p>{purchase.total_purchases_with_iva}</p>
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
                                        onClick={() => {}}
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
                ))}
            </CustomTable>
        </>
    )
}

export default PurchaseBookDesktopComponent