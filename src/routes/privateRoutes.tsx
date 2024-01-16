import { RouteObject } from "react-router-dom";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import DashboardPage from "@main/pages/Dashboard/DashboardPage";
import AccessValidation from "@main/layouts/mainLayout/components/AccessValidation/AccessValidation";
import Configuracion from "@main/pages/Configuracion/Configuracion";
import Companies from "@main/pages/Companies/Companies";
import BuySellBook from "@main/pages/BuySellBook/BuySellBook";
import { BuySellBookZ } from "@main/pages/BuySellBookZ/BuySellBookZ";

const PRIVATE_ROUTES : RouteObject[] =  [
    {
        path: '/internal',
        element : <AccessValidation />,
        errorElement: <ErrorPage />,
        children : [
            {
                index: true,
                element: <DashboardPage />,
            },
            {
                path: 'config',
                element: <Configuracion />
            },
            {
                path: 'companies',
                element: <Companies />
            },
            {
                path: 'contaduria',
                children:[{
                    element: <BuySellBook />,
                    path: 'compra_venta'
                },{
                    element: <BuySellBookZ />,
                    path: 'compra_venta_z'
                }]
            }
        ]
    }
]

export default PRIVATE_ROUTES;