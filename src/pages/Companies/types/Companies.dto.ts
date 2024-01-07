/* eslint-disable @typescript-eslint/no-explicit-any */
import { IEstadosResult } from "@main/common/estados.dto";
import { CompaniesActions } from "../reducer/company.actions";

export interface IDrawerCompanies{
    isOpen : boolean;
    toggleDrawer: () => void;
    estados: IEstadosResult[];
    dispatch:  (value: IActionReducer) => void
}

export interface ICompaniesForm{
    razon_social: string;
    direccion: string;
    rif: string;
    id_estado: number;
    id_municipio: number;
}

export interface ICompaniesTable{
    id: number;
    razon_social: string;
    direccion: string;
    rif: string;
    id_estado: number;
    id_municipio: number;
    cedula: number;
    estado: string;
    municipio: string;
}

export interface IFilterCompaniesParams{
    estados: IEstadosResult[]
}

export interface IFilterCompaniesValues{
    razon_social_filter: string;
    rif_filter: string;
    id_estado_filter: number;
    id_municipio_filter: number;
}

export interface ICompaniesFormComponent{
    
    estados: IEstadosResult[]
    dispatch: (value: IActionReducer) => void
}

export interface ICompaniesMobileView{
    toggleDrawer: () => void
    toggleDrawerFilter: () => void
}

export interface ICompaniesDesktopView{
    toggleDrawer?: () => void,
    estados: IEstadosResult[],
    companies: ICompaniesTable[]
}

export interface IInitialStateReducer {
    isOpenDrawer: boolean;
    isOpenDrawerFilter: boolean;
    estados: IEstadosResult[];
    companies: ICompaniesTable[];
    isLoading: boolean;
    fetchCompanies: boolean;
}

export interface IActionReducer {
    type: CompaniesActions;
    payload?: IInitialStateReducer;
}