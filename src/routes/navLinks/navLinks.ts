import resourceCodes from './resourceCodes'

export interface RoutesNavbarLink {
  nombre: string
  codigo: string
  path?: string
  children?: RoutesNavbarLink[]
}

export const MAIN_LINKS: RoutesNavbarLink[] = [
  {
    nombre: 'Inicio',
    codigo: resourceCodes.DASHBOARD,
    path: '/internal',
  },
  {
    nombre: 'Empresas',
    codigo: resourceCodes.EMPRESAS,
    path: '/internal/companies',
  },
  {
    nombre: 'Contaduria',
    codigo: resourceCodes.CONTADURIA,
    children: [
      {
        nombre: 'Libro compra y ventas',
        codigo: resourceCodes.LIBRO_COMPRA_VENTA,
        path: '/internal/contaduria/compra_venta',
      },
      {
        nombre: 'Libro compra y ventas z',
        codigo: resourceCodes.LIBRO_COMPRA_VENTA_Z,
        path: '/internal/contaduria/compra_venta_z',
      },
    ],
  },
]

export const CONFIG_LINKS: RoutesNavbarLink[] = [
  {
    nombre: 'Planes',
    codigo: resourceCodes.PLANES,
    path: '/internal/planes',
  },
  {
    nombre: 'Usuarios',
    codigo: resourceCodes.PLANES,
    path: '/internal/usuarios',
  },
  {
    nombre: 'Alicuota',
    codigo: resourceCodes.ALICUOTA,
    path: '/internal/alicuota',
  },
]
