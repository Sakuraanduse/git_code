import axios from 'axios'

// 获取历史数据
export function getSensorHistory(limit = 50) {
  return axios.get('/api/sensor/history', { params: { limit } })
}

// 发送控制指令
export function sendCommand(device, action) {
  return axios.post('/api/control/send', null, { params: { device, action } })
}
