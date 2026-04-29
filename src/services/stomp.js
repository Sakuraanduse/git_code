import { Client } from '@stomp/stompjs'
import SockJS from 'sockjs-client'

let stompClient = null

/**
 * 连接 STOMP 服务器，成功后调用 callback，并传入 stompClient
 * @param {Function} callback - 连接成功回调 (stompClient) => {}
 */
export function connectStomp(callback) {
  // 如果已经连接，直接回调
  if (stompClient && stompClient.connected) {
    callback(stompClient)
    return
  }

  // 创建 SockJS 连接（自动走 Vite 代理 /ws -> ws://localhost:8080/ws）
  const socket = new SockJS('/ws')

  // 创建 STOMP 客户端
  stompClient = new Client({
    webSocketFactory: () => socket,
    debug: (msg) => console.log('[STOMP]', msg),
    onConnect: () => {
      console.log('[STOMP] 连接成功')
      callback(stompClient)
    },
    onStompError: (frame) => {
      console.error('[STOMP] 错误:', frame.headers['message'])
    },
  })

  stompClient.activate()
}

/**
 * 断开连接
 */
export function disconnectStomp() {
  if (stompClient) {
    stompClient.deactivate()
    stompClient = null
  }
}
