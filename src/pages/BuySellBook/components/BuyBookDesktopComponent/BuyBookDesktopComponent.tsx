import CustomTable from "@main/components/Table/Table"
import { useEffect, useReducer } from "react"
import { BookPurchaseReducer, BookPurchaseReducerInitialState } from "../../reducer/buyBook.reducer"
import LoadingComponent from "@main/components/Loading/LoadingComponent"
import { AppState } from "@main/redux-store/appStore"
import { ICompaniesStoreSlice } from "@main/redux-store/companiesSlice/companies.slice.dto"
import { useSelector } from "react-redux"
import buySellBookRoutes from "@main/api/routes/buySellBook.routes"
import { displayToastErrorMessages } from "@main/utils/generalConfigsToast"
import { BUY_BOOK_ACTIONS } from "../../reducer/buyBook.actions"

const theadOrdinaryTable = ['Fecha','empresa','Factura','Total','Compras sin derecho a credito']

const BuyBookDesktopComponent = () => {

    const companySelector : ICompaniesStoreSlice = useSelector((state: AppState) => state.companyReducer);


    const [statePurchase, dispatchPurchase] = useReducer(BookPurchaseReducer,BookPurchaseReducerInitialState);

    const fetchData = async (idPeriod: number) => {
        try {
            const result = await buySellBookRoutes.getPurchases(idPeriod);
            dispatchPurchase({
                type: BUY_BOOK_ACTIONS.FETCHED_PURCHASES,
                payload: {
                    isLoading: false,
                    purchases: result.data
                }
            })
        } catch (error) {
            displayToastErrorMessages('Ha ocurrido un error buscando las compras, contacte con el administrador');
        }
    }

    useEffect(() => {
        fetchData(companySelector.currentCompany.idPeriod);
    },[companySelector.currentCompany.idPeriod])

    return (
        <>
            {statePurchase.isLoading && <LoadingComponent />}
            <CustomTable
                theads={theadOrdinaryTable}
            >
                {statePurchase.purchases.map((purchase, index: number) => (
                    <tr key={`${purchase.nro_invoice_purchase}-purchase-${index}`}>
                        <td>
                            {purchase.invoice_date}
                        </td>
                        <td>
                            <p>{purchase.razon_social}</p>
                            <p>{purchase.nro_rif}</p>
                        </td>
                        <td>
                            <p>{purchase.nro_invoice_purchase}</p>
                            <p>{purchase.nro_control}</p>
                        </td>
                        <td>
                            <p>base :{purchase.base}</p>
                            <p>Iva: {purchase.tax_iva} - {purchase.alicuota}%</p>
                            <p>Total: {purchase.total_purchases_with_iva}</p>
                        </td>
                        <td>
                            <p>{purchase.purchases_without_credits_right}</p>
                        </td>
                    </tr>
                ))}
            </CustomTable>
        </>
    )
}

export default BuyBookDesktopComponent