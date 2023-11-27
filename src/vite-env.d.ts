/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  readonly VITE_PORT: number
  readonly VITE_HOST_API : string;
  readonly VITE_ENV: 'development' | 'staging' | 'production' | 'test'
  // more env variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}