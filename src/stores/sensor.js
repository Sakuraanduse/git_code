import { defineStore } from 'pinia'
import { ref } from 'vue'
import { sendCommand } from '../services/index'

export const useSensorStore = defineStore('sensor', () => {
  // ==================== 状态 ====================
  const temperature = ref(null)
  const humidity = ref(null)
  const soilMoisture = ref(null)
  const soilTemperature = ref(null)
  const lightIntensity = ref(null)
  const alertLed = ref(false) // LED 报警状态（湿度 > 50% 自动点亮）
  const irrigationStatus = ref(false) // 灌溉水泵状态

  // ==================== 数据更新方法 ====================
  function updateFromSensorData(data) {
    temperature.value = data.temperature
    humidity.value = data.humidity
    soilMoisture.value = data.soilMoisture
    soilTemperature.value = data.soilTemperature
    lightIntensity.value = data.lightIntensity

    // 自动报警逻辑：土壤湿度 < 50% 时 LED 点亮
    if (data.soilMoisture !== null && data.soilMoisture !== undefined) {
      alertLed.value = data.soilMoisture < 50
    }
  }

  // ==================== 灌溉控制 ====================
  async function setIrrigation(on) {
    try {
      // 调用后端 API，device='relay'，action='on' 或 'off'
      await sendCommand('relay', on ? 'on' : 'off')
      irrigationStatus.value = on
      return true
    } catch (err) {
      console.error('灌溉指令发送失败', err)
      throw err
    }
  }

  // ==================== 手动设置报警 LED（保留但不推荐使用） ====================
  // 前端不能直接控制 LED，这里仅用作 API 占位，实际调用会返回失败
  async function setAlertLed(status) {
    // LED 由湿度自动控制，不支持手动切换，直接抛出错误
    throw new Error('LED 由系统自动控制，不支持手动操作')
  }

  return {
    temperature,
    humidity,
    soilMoisture,
    soilTemperature,
    lightIntensity,
    alertLed,
    irrigationStatus,
    updateFromSensorData,
    setIrrigation,
    setAlertLed, // 保留以兼容旧代码，但会报错提醒
  }
})
