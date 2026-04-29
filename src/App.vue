<template>
  <div id="app">
    <el-container>
      <el-header>
        <el-menu mode="horizontal" router>
          <el-menu-item index="/dashboard">仪表盘</el-menu-item>
          <el-menu-item index="/control">控制面板</el-menu-item>
        </el-menu>
      </el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useSensorStore } from '@/stores/sensor'
import { connectStomp, disconnectStomp } from '@/services/stomp'

const sensorStore = useSensorStore()

onMounted(() => {
  // 建立 STOMP 连接
  connectStomp((stompClient) => {
    console.log('[STOMP] 连接成功，开始订阅 /topic/sensor')

    // 订阅传感器数据推送
    stompClient.subscribe('/topic/sensor', (message) => {
      try {
        const data = JSON.parse(message.body)
        // 注意：使用 store 中实际存在的方法 updateFromSensorData
        sensorStore.updateFromSensorData(data)
        console.log('[STOMP] 数据已更新到 Store', data)
      } catch (e) {
        console.error('[STOMP] 数据解析失败', e)
      }
    })
  })
})

// 组件卸载时断开连接（可选）
import { onUnmounted } from 'vue'
onUnmounted(() => {
  disconnectStomp()
})
</script>

<style>
/* 全局样式（如有需要可保留） */
body {
  margin: 0;
}
</style>
