import { RouteObject } from 'react-router-dom'
import ErrorPage from '../pages/ErrorPage/ErrorPage'
import DashboardPage from '@main/pages/Dashboard/DashboardPage'
import AccessValidation from '@main/layouts/mainLayout/components/AccessValidation/AccessValidation'
import Companies from '@main/pages/Companies/Companies'
import BuySellBook from '@main/pages/BuySellBook/BuySellBook'
import { ReportZ } from '@main/pages/ReportZ/ReportZ'
import Alicuota from '@main/pages/Alicuota/Alicuota'

const PRIVATE_ROUTES: RouteObject[] = [
  {
    path: '/internal',
    element: <AccessValidation />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: 'alicuota',
        element: <Alicuota />,
      },
      {
        path: 'companies',
        element: <Companies />,
      },
      {
        path: 'contaduria',
        children: [
          {
            element: <BuySellBook />,
            path: 'compra_venta',
          },
          {
            element: <ReportZ />,
            path: 'compra_venta_z',
          },
        ],
      },
    ],
  },
]

export default PRIVATE_ROUTES
