declare module '*.svg'
declare module '*.png'

declare namespace NodeJS {
  interface ProcessEnv {
    VITE_API_BASE?: string
  }
}

interface ImportMeta {
  readonly env: {
    VITE_API_BASE?: string
    [key: string]: string | undefined
  }
}
