import { RouteObject } from 'react-router-dom'
import ErrorPage from '../pages/ErrorPage/ErrorPage'
import DashboardPage from '@main/pages/Dashboard/DashboardPage'
import AccessValidation from '@main/layouts/mainLayout/components/AccessValidation/AccessValidation'
const PRIVATE_ROUTES: RouteObject[] = [
  {
    path: '/internal',
    element: <AccessValidation />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      }
    ],
  },
]

export default PRIVATE_ROUTES
