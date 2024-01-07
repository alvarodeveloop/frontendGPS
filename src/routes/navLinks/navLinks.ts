import resourceCodes from "./resourceCodes"

export interface RoutesNavbarLink{
    nombre: string;
    codigo: string;
    path: string;
    children? : RoutesNavbarLink[]
} 

export const MAIN_LINKS: RoutesNavbarLink[] = [{
    nombre: 'Inicio',
    codigo: resourceCodes.DASHBOARD,
    path: '/internal'
},{
    nombre: 'Empresas',
    codigo: resourceCodes.EMPRESAS,
    path: '/internal/companies'
}]

export const CONFIG_LINKS: RoutesNavbarLink[] = [{
    nombre: 'Planes',
    codigo: resourceCodes.PLANES,
    path: '/internal/planes'
},{
    nombre: 'Usuarios',
    codigo: resourceCodes.PLANES,
    path: '/internal/usuarios   '
}]