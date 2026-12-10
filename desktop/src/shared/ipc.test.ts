import { describe, expect, it } from 'vitest'
import { IpcChannel } from './ipc'

describe('IpcChannel', () => {
  it('defines GetAppInfo channel', () => {
    expect(IpcChannel.GetAppInfo).toBe('app:get-info')
  })
})
