import { RouteObject } from "react-router-dom";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import DashboardPage from "@main/pages/Dashboard/DashboardPage";
import AccessValidation from "@main/layouts/mainLayout/components/AccessValidation/AccessValidation";
import Configuracion from "@main/pages/Configuracion/Configuracion";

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
            }
        ]
    }
]

export default PRIVATE_ROUTES;