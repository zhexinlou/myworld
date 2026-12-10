import { contextBridge, ipcRenderer } from 'electron'
import { IpcChannel, type Api } from '../shared/ipc'

const api: Api = {
  getAppInfo: () => ipcRenderer.invoke(IpcChannel.GetAppInfo)
}

contextBridge.exposeInMainWorld('api', api)
