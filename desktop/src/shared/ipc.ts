export const IpcChannel = {
  GetAppInfo: 'app:get-info'
} as const

export type AppInfo = {
  name: string
  version: string
  platform: string
}

export interface Api {
  getAppInfo(): Promise<AppInfo>
}
