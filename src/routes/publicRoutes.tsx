import LoginPage from "../pages/loginPage/LoginPage";
import LoginLayout from "../layouts/loginLayout/LoginLayout";
import { RouteObject } from "react-router-dom";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import SignupPage from "../pages/SignupPage/SignupPage";

const PUBLIC_ROUTES : RouteObject[] =  [
    {
        path: '/login',
        element : <LoginLayout />,
        errorElement: <ErrorPage />,
        children : [
            {
                index: true,
                element: <LoginPage />,
            },
            {
                path: 'signup',
                element: <SignupPage />
            }
        ]
    }
]

export default PUBLIC_ROUTES;