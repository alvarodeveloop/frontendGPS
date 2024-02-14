/* eslint-disable @typescript-eslint/no-explicit-any */
import { IEstadosResult } from "@main/common/estados.dto";
import { CompaniesActions } from "../reducer/company.actions";
import { FieldErrors, FieldValues, UseFormRegister, UseFormWatch } from "react-hook-form";
import { ChangeEvent } from "react";
import { ISelectOptions } from "@main/components/SelectInput/css/types/SelectInput.dto";

export interface IDrawerCompanies{
    isOpen : boolean;
    toggleDrawer: () => void;
    estados: IEstadosResult[];
    dispatch:  (value: IActionReducer) => void
    editCompany: ICompaniesTable
    isOpenDrawer: boolean
}

export interface IDrawerCompaniesFilters{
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
    contribuyente_especial: number;
    fecha_impositiva: string;
    rrll?: IRepresentantesLegal[] 
    periodFiscal?: ICompanyPeriod[]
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
    fecha_impositiva: string;
    contribuyente_especial: number;
    rrll: IRepresentantesLegal[]
}

export interface IFilterCompaniesParams{
    estados: IEstadosResult[],
    dispatch: (value: IActionReducer) => void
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
    editCompany: ICompaniesTable
    isOpenDrawer: boolean
}

export interface ICompaniesMobileView{
    toggleDrawer: () => void
    toggleDrawerFilter: () => void
    dispatch: (value: IActionReducer) => void
    openModalDeleteHandler: (company: IDeleteCompanyData) => void
    state: IInitialStateReducer
    handleChangePagination: (offset: number) => void
}

export interface ICompaniesDesktopView{
    toggleDrawer?: () => void
    estados: IEstadosResult[]
    companies: ICompaniesTable[]
    dispatch: (value: IActionReducer) => void
    openModalDeleteHandler: (company: IDeleteCompanyData) => void
    state: IInitialStateReducer
    handleChangePagination: (offset: number) => void
}

export interface IDeleteCompanyData {
    id: number;
    razon_social: string
}

export interface ICompanyFilters{
    razon_social: string;
    rif: string;
    id_estado: number;
    id_municipio: number;
    limit?: number;
    offset?: number;
    shouldFetchAll: boolean
}

export interface IInitialStateReducer {
    isOpenDrawer: boolean;
    isOpenDrawerFilter: boolean;
    estados: IEstadosResult[];
    companies: ICompaniesTable[];
    isLoading: boolean;
    fetchCompanies: boolean;
    editCompany: ICompaniesTable;
    isOpenModalDelete: boolean;
    deleteCompanyData: IDeleteCompanyData
    companyFilters: ICompanyFilters
    totalCompanies: number;
}

export interface IActionReducer {
    type: CompaniesActions;
    payload?: Partial<IInitialStateReducer>;
}
export interface IModalDeleteCompany{
    deleteCompany: IDeleteCompanyData,
    isOpenModal: boolean;
    deleteCompanyFunction: () => void;
    onCloseModal: () => void;
}

export interface IGetCompaniesResult {
  companies: ICompaniesTable[];
  total: number;
}

export interface IRepresentantesLegal{
    rif: string;
    nombre: string;
}

export interface IRepresentantesLegalForm{
    rif_rrll: string;
    nombre_rrll: string;
}

export interface IFormCompanyInfo <T extends FieldValues>{
    register: UseFormRegister<T>;
    watch: UseFormWatch<T>
    errors: FieldErrors<T>;
    estados: IEstadosResult[]
    handleStateChange: (event: ChangeEvent<HTMLSelectElement>) => void
    municipiosSelect: ISelectOptions[]
    stepFormHandler: (param: number) => void 
    isValidPrincipalForm: boolean
    cancelToggleDrawer: () => void
}

export interface IFormCompanyRRLL{
    setRepresentanteLegal: (param: IRepresentantesLegal) => void
    representantesLegales: IRepresentantesLegal[]
    removeRRLLHandler: (rrll: IRepresentantesLegal) => void
    stepFormHandler: (param: number) => void
    cancelToggleDrawer: () => void 
}

export interface ICompanyPeriod{
    period: string;
    id?: number;
    id_empresa? : number;   
}

export interface ICompanyFormPeriod{
    setPeriodFiscalHandler: (param: ICompanyPeriod, isUpdate?: boolean, index?: number) => void
    periodFiscal: ICompanyPeriod[]
    removePeriodFiscalHandler: (period: ICompanyPeriod) => void
    stepFormHandler: (param: number) => void
    isValidPrincipalForm: boolean
    isSubmittingPrincipalForm: boolean
    cancelToggleDrawer: () => void
}

export type IFormCompanyDesktop<T extends FieldValues> = 
        Omit<IFormCompanyInfo<T>,'stepFormHandler' | 'isValidPrincipalForm'> & 
        Omit<ICompanyFormPeriod,'stepFormHandler' | 'isValidPrincipalForm' | 'isSubmittingPrincipalForm'> & 
        Omit<IFormCompanyRRLL,'stepFormHandler'> &
    {
    activeKey: string;
    handleTabActiveKey: (tabActive : string | null) => void
    setRepresentanteLegal: (param: IRepresentantesLegal) => void
    representantesLegales: IRepresentantesLegal[]
    setPeriodFiscalHandler: (param: ICompanyPeriod, isUpdate?: boolean, index?: number) => void
    periodFiscal: ICompanyPeriod[]
    removePeriodFiscalHandler: (period: ICompanyPeriod) => void
    isValid: boolean;
    isSubmitting: boolean;
    cancelToggleDrawer: () => void;
}

export type IFormCompanyMobile<T extends FieldValues> = 
        Omit<IFormCompanyInfo<T>,'stepFormHandler' | 'isValidPrincipalForm'> & 
        Omit<ICompanyFormPeriod,'stepFormHandler' | 'isValidPrincipalForm' | 'isSubmittingPrincipalForm'> &  
        Omit<IFormCompanyRRLL,'stepFormHandler'> &
    {
    setRepresentanteLegal: (param: IRepresentantesLegal) => void
    representantesLegales: IRepresentantesLegal[]
    setPeriodFiscalHandler: (param: ICompanyPeriod, isUpdate?: boolean, index?: number) => void
    periodFiscal: ICompanyPeriod[]
    removePeriodFiscalHandler: (period: ICompanyPeriod) => void
    isValid: boolean;
    isSubmitting: boolean;
    cancelToggleDrawer: () => void;
    isOpenDrawer: boolean
}