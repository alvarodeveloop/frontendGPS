/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  readonly VITE_PORT: number
  readonly VITE_HOST_API: string
  readonly VITE_ENV: 'development' | 'staging' | 'production' | 'test'
  readonly VITE_DIFF_TIME_VNZLA: number
  readonly VITE_ID_PERIOD_COMPANY_KEY: string
  readonly VITE_UNIDAD_TRIBUTARIA: number
  readonly VITE_IGTF_PERCENTAGE: number
  readonly VITE_COMPANIES_LOCALSTORAGE: string
  readonly VITE_ISLR_LOCALSTORAGE: string
  readonly VITE_ALICUOTA_LOCALSTORAGE: string
  // more env variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module 'pdfmake/build/pdfmake.js'
declare module 'pdfmake/build/vfs_fonts.js'
