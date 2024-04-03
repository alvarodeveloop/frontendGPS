export enum ISLR_TYPES {
  NATURALES_RESIDENTES = 'NATURALES_RESIDENTES',
  NATURALES_NO_RESIDENTES = 'NATURALES_NO_RESIDENTES',
  JURIDICAS_DOMICILIADAS = 'JURIDICAS_DOMICILIADAS',
  JURIDICAS_NO_DOMICILIADAS = 'JURIDICAS_NO_DOMICILIADAS',
}

export interface IIslrAmountCalculate {
  islrTotal: number
  islrSustrahend: number
  islrPercentage: number
  islrBase: number
}

export interface IValuesISLR {
  type: ISLR_TYPES
  title: string
  percentage: number
  value_extra: number
  base: number
  is_accumulated: boolean
  paymentGreaterThan?: number
}

export interface IIslrTarifasNoAcumulativas {
  lower: IIslrTarifasNoAcumulativasDetails
  medium: IIslrTarifasNoAcumulativasDetails
  high: IIslrTarifasNoAcumulativasDetails
}

export interface IIslrTarifasNoAcumulativasDetails {
  amount_payment: number
  tax_percentage: number
  sustrahend: number
}

export const ISLR_TARIFAS_NO_ACUMULATIVAS: IIslrTarifasNoAcumulativas = {
  high: {
    amount_payment: Number(import.meta.env.VITE_UNIDAD_TRIBUTARIA) * 3001,
    sustrahend: 500 * Number(import.meta.env.VITE_UNIDAD_TRIBUTARIA),
    tax_percentage: 34,
  },
  medium: {
    amount_payment: Number(import.meta.env.VITE_UNIDAD_TRIBUTARIA) * 3000,
    sustrahend: 140 * Number(import.meta.env.VITE_UNIDAD_TRIBUTARIA),
    tax_percentage: 22,
  },
  lower: {
    amount_payment: Number(import.meta.env.VITE_UNIDAD_TRIBUTARIA) * 2000,
    sustrahend: 0,
    tax_percentage: 15,
  },
}

export const VALUES_ISLR_NATURALES_RESIDENTES: IValuesISLR[] = [
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title: 'Honorarios Profesionales',
    percentage: 3,
    value_extra: 22.5,
    base: 100,
    is_accumulated: false,
    paymentGreaterThan: 750,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title: 'Comisiones pagadas por la venta de bienes inmuebles',
    percentage: 3,
    value_extra: 22.5,
    base: 100,
    is_accumulated: false,
    paymentGreaterThan: 750,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title:
      'Cualquier comisión distinta a Remuneraciones accesorias de los sueldos, salarios y demás remuneraciones similares',
    percentage: 3,
    value_extra: 22.5,
    base: 100,
    is_accumulated: false,
    paymentGreaterThan: 750,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title:
      'Intereses pagados por las personas jurídicas o comunidades a cualquier otra persona natural, jurídica o comunidad',
    percentage: 3,
    value_extra: 22.5,
    base: 100,
    is_accumulated: false,
    paymentGreaterThan: 750,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title: 'Ganancias Obtenidas por Juegos y Apuestas',
    percentage: 34,
    value_extra: 0,
    base: 100,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title: 'Ganancias Obtenidas por Premios de Loterías y de Hipódromos',
    percentage: 16,
    value_extra: 0,
    base: 100,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title:
      'Pagos a Propietarios de Animales de Carrera por concepto de Premios',
    percentage: 3,
    value_extra: 22.5,
    base: 100,
    is_accumulated: false,
    paymentGreaterThan: 750,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title:
      'Contratistas o Subcontratistas por prestación de servicios en Venezuela',
    percentage: 1,
    value_extra: 7.5,
    base: 100,
    is_accumulated: false,
    paymentGreaterThan: 750,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title: 'Arrendamiento de bienes inmuebles',
    percentage: 3,
    value_extra: 22.5,
    base: 100,
    is_accumulated: false,
    paymentGreaterThan: 750,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title: 'Cánones de Arrendamientos de Bienes Muebles situados en el país ',
    percentage: 3,
    value_extra: 22.5,
    base: 100,
    is_accumulated: false,
    paymentGreaterThan: 750,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title: 'Empresas Emisoras de Tarjetas de Crédito o Consumo (**)',
    percentage: 3,
    value_extra: 0,
    base: 100,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title: 'Venta de gasolina en las Estaciones de Servicios',
    percentage: 1,
    value_extra: 0,
    base: 100,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title: 'Gastos de Transporte conformados por Fletes',
    percentage: 1,
    value_extra: 7.5,
    base: 100,
    is_accumulated: false,
    paymentGreaterThan: 750,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title:
      'Pagos hechos por Empresas de Seguro, Sociedades de Corretaje de Seguros y Reaseguros a corredores y agentes de seguro',
    percentage: 1,
    base: 100,
    value_extra: 7.5,
    is_accumulated: false,
    paymentGreaterThan: 750,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title:
      'Compañías de seguros a prestadores de servicios por la atención de sus asegurados',
    percentage: 3,
    base: 100,
    value_extra: 22.5,
    is_accumulated: false,
    paymentGreaterThan: 750,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title: 'Adquisición de Fondos de Comercio situados en el país',
    percentage: 3,
    base: 100,
    value_extra: 22.5,
    is_accumulated: false,
    paymentGreaterThan: 750,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title:
      'Servicios de Publicidad y Propaganda y la Cesión de la Venta de Espacios para tales fines',
    percentage: 3,
    base: 100,
    value_extra: 22.5,
    is_accumulated: false,
    paymentGreaterThan: 750,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title:
      'Enejación de acciones a través de Bolsas de Valores domiciliadas en el país',
    percentage: 1,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_RESIDENTES,
    title:
      'Enejación de acciones de sociedades mercantiles venezolanas fuera de Bolsas de Valores',
    percentage: 3,
    base: 100,
    value_extra: 22.5,
    is_accumulated: false,
    paymentGreaterThan: 750,
  },
]

export const VALUES_ISLR_NATURALES_NO_RESIDENTES: IValuesISLR[] = [
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title: 'Honorarios Profesionales no mercantiles',
    percentage: 34,
    base: 90,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title:
      'Honorarios Profesionales pagados a Jinetes, Veterinarios, Preparadores o Entrenadores',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title:
      'Honorarios Profesionales pagados por Clínicas, Hospitales, Centros de Salud, Bufetes, Escritorios, Oficinas, Colegios Profesionales u otra Institución Profesionales No Mercantiles a Profesionales sin relación de dependencia',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title: 'Comisiones pagadas por la venta de bienes inmuebles',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title:
      'Cualquier comisión distintas a Remuneraciones accesorias de los sueldos, salarios y demás remuneraciones similares',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title:
      'Intereses de Capitales tomados en préstamo e invertidos en la producción de la renta',
    percentage: 34,
    base: 95,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title:
      'Intereses pagados por las personas jurídicas o comunidades a cualquier otra persona natural, jurídica o comunidad',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title:
      'Enriquecimientos Netos de Exhibición de Películas, Cine o la Televisión',
    percentage: 34,
    base: 25,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title: 'Regalías y demás participaciones análogas',
    percentage: 34,
    base: 90,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title: 'Asistencia Técnica',
    percentage: 34,
    base: 30,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title: 'Servicios Tecnológicos utilizados en el país o cedidos a Terceros',
    percentage: 34,
    base: 50,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title: 'Ganancias Obtenidas por Juegos y Apuestas',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title: 'Ganancias Obtenidas por Premios de Loterías y de Hipódromos',
    percentage: 16,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title:
      'Pagos a Propietarios de Animales de Carrera por concepto de Premios',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title:
      'Contratistas o Subcontratistas por prestacion de servicios en Venezuela',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title: 'Arrendamiento de bienes inmuebles',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title: 'Cánones de Arrendamientos de Bienes Muebles situados en el país',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title: 'Empresas Emisoras de Tarjetas de Crédito o Consumo (**)',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title:
      'Cantidades que se paguen por adquisición de Fondos de Comercio situados en el país',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title:
      'Enejación de acciones a través de Bolsas de Valores domiciliadas en el país',
    percentage: 1,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.NATURALES_NO_RESIDENTES,
    title:
      'Enejación de acciones de sociedades mercantiles venezolanas fuera de Bolsas de Valores ',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
]

export const VALUES_ISLR_JURIDICAS_DOMICILIADAS: IValuesISLR[] = [
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title: 'Honorarios Profesionales No Mercantiles',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title: 'Comisiones pagadas por la venta de bienes inmuebles',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title:
      'Cualquier comisión distintas a Remuneraciones accesorias de los sueldos, salarios y demás remuneraciones similares',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title:
      'Intereses pagados por las personas jurídicas o comunidades a cualquier otra persona natural, jurídica o comunidad',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title: 'Ganancias Obtenidas por Juegos y Apuestas',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title: 'Ganancias Obtenidas por Premios de Loterías y de Hipódromos',
    percentage: 16,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title:
      'Pagos a Propietarios de Animales de Carrera por concepto de Premios',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title:
      'Contratistas o Subcontratistas por prestacion de servicios en Venezuela',
    percentage: 2,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title: 'Arrendamiento de bienes inmuebles',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title: 'Cánones de Arrendamientos de Bienes Muebles situados en el país',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title: 'Empresas Emisoras de Tarjetas de Crédito o Consumo (**)',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title:
      'Pagos de las Empresas por la venta de gasolina en las Estaciones de Servicios',
    percentage: 1,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title: 'Pagos por Gastos de Transporte conformados por Flete',
    percentage: 3,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title:
      'Pagos hechos por Empresas de Seguro, Sociedades de Corretaje de Seguros y Reaseguros a corredores y agentes',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title:
      'Compañías de seguros a prestadores de servicios por la atención de sus asegurados',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title:
      'Cantidades que se paguen por adquisición de Fondos de Comercio situados en el país',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title:
      'Compañías de seguros a prestadores de servicios por la atención de sus asegurados',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title:
      'Servicios de Publicidad y Propaganda y la Cesión de la Venta de Espacios para tales fines',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title:
      'Publicidad y Propaganda y la Cesión de la Venta de Espacios para tales fines a Emisoras de Radio',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title:
      'Enejación de acciones a través de Bolsas de Valores domiciliadas en el país',
    percentage: 1,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_DOMICILIADAS,
    title:
      'Enejación de acciones de sociedades mercantiles venezolanas fuera de Bolsas de Valores ',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
]

export const VALUES_ISLR_JURIDICAS_NO_DOMICILIADAS: IValuesISLR[] = [
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title: 'Honorarios Profesionales No Mercantiles (*)',
    percentage: 0,
    base: 90,
    value_extra: 0,
    is_accumulated: true,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title: 'Comisiones pagadas por la venta de bienes inmuebles',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Cualquier comisión distintas a Remuneraciones accesorias de los sueldos, salarios y demás remuneraciones similares',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Intereses de Capitales tomados en préstamo e invertidos en la producción de la renta (*)',
    percentage: 0,
    base: 95,
    value_extra: 0,
    is_accumulated: true,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Intereses pagados por las personas jurídicas a cualquier otra persona natural, jurídica o comunidad (*)',
    percentage: 0,
    base: 100,
    value_extra: 0,
    is_accumulated: true,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Intereses de préstamos y otros créditos (instituciones financieras del exterior)',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title: 'Pagos a agencias de noticias internacionales',
    percentage: 0,
    base: 15,
    value_extra: 0,
    is_accumulated: true,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Fletes a empresas de transporte internacional (fletes Venezuela - exterior) (*)',
    percentage: 0,
    base: 5,
    value_extra: 0,
    is_accumulated: true,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Fletes a empresas de transporte internacional (operaciones solo en Venezuela) (*)',
    percentage: 0,
    base: 10,
    value_extra: 0,
    is_accumulated: true,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Enriquecimientos Netos de Exhibición de Películas, Cine o la Televisión (*)',
    percentage: 0,
    base: 25,
    value_extra: 0,
    is_accumulated: true,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title: 'Regalías y demás participaciones análogas (*)',
    percentage: 0,
    base: 90,
    value_extra: 0,
    is_accumulated: true,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title: 'Asistencia Técnica (*)',
    percentage: 0,
    base: 30,
    value_extra: 0,
    is_accumulated: true,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Servicios Tecnológicos utilizados en el país o cedidos a Terceros (*)',
    percentage: 0,
    base: 50,
    value_extra: 0,
    is_accumulated: true,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Enriquecimientos Netos derivados de las Primas de Seguros y Reaseguros ',
    percentage: 10,
    base: 30,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title: 'Ganancias Obtenidas por Juegos y Apuestas',
    percentage: 34,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title: 'Ganancias Obtenidas por Premios de Loterías y de Hipódromos',
    percentage: 16,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Pagos a Propietarios de Animales de Carrera por concepto de Premios',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Contratistas o Subcontratistas por prestacion de servicios en Venezuela (*)',
    percentage: 0,
    base: 100,
    value_extra: 0,
    is_accumulated: true,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title: 'Arrendamiento de bienes inmuebles (*)',
    percentage: 0,
    base: 100,
    value_extra: 0,
    is_accumulated: true,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title: 'Cánones de Arrendamientos de Bienes Muebles situados en el país',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title: 'Empresas Emisoras de Tarjetas de Crédito o Consumo (**)',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Cantidades que se paguen por adquisición de Fondos de Comercio situados en el país',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Pagos por Servicios de Publicidad y Propaganda y la Cesión de la Venta de Espacios para tales fines',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Enejación de acciones a través de Bolsas de Valores domiciliadas en el país',
    percentage: 1,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
  {
    type: ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS,
    title:
      'Enejación de acciones de sociedades mercantiles venezolanas fuera de Bolsas de Valores',
    percentage: 5,
    base: 100,
    value_extra: 0,
    is_accumulated: false,
  },
]

export const getTypeIslrConcept = (type_payment: string) => {
  switch (type_payment) {
    case ISLR_TYPES.NATURALES_RESIDENTES:
      return VALUES_ISLR_NATURALES_RESIDENTES
    case ISLR_TYPES.NATURALES_NO_RESIDENTES:
      return VALUES_ISLR_NATURALES_NO_RESIDENTES
    case ISLR_TYPES.JURIDICAS_DOMICILIADAS:
      return VALUES_ISLR_JURIDICAS_DOMICILIADAS
    case ISLR_TYPES.JURIDICAS_NO_DOMICILIADAS:
      return VALUES_ISLR_JURIDICAS_NO_DOMICILIADAS
    default:
      return []
  }
}
