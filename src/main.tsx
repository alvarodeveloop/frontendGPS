import React from 'react'
import ReactDOM from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import PUBLIC_ROUTES from './routes/publicRoutes.tsx';
import PRIVATE_ROUTES from './routes/privateRoutes.tsx';
import { ToastContainer } from 'react-toastify';
import { Provider } from 'react-redux'

import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.scss';
import './assets/css/Modal.scss'
import { AppStore } from './redux-store/appStore.ts';

const finalRoutes = PUBLIC_ROUTES.concat(PRIVATE_ROUTES);

const router = createBrowserRouter(finalRoutes); 

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={AppStore}>
      <RouterProvider router={router} />
    </Provider>
    <ToastContainer />
  </React.StrictMode>,
)
