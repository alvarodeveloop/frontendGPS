/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  readonly VITE_PORT: number
  readonly VITE_HOST_API: string
  readonly VITE_ENV: 'development' | 'staging' | 'production' | 'test'
  readonly VITE_DIFF_TIME_VNZLA: number
  readonly VITE_ID_PERIOD_COMPANY_KEY: string
  readonly VITE_ISLR_LOCALSTORAGE: string
  readonly VITE_UNIDAD_TRIBUTARIA: number
  // more env variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
