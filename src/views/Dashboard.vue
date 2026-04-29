<template>
  <div class="dashboard">
    <!-- 第一行：4个数据卡片 -->
    <el-row :gutter="20" class="card-row">
      <!-- 空气温度 -->
      <el-col :span="6">
        <el-card class="data-card">
          <div class="card-title">
            <el-icon><Sunny /></el-icon> 空气温度
          </div>
          <div class="card-value">{{ displayValue(sensorStore.temperature) }} °C</div>
        </el-card>
      </el-col>

      <!-- 空气湿度 -->
      <el-col :span="6">
        <el-card class="data-card">
          <div class="card-title">
            <el-icon><Drizzling /></el-icon> 空气湿度
          </div>
          <div class="card-value">{{ displayValue(sensorStore.humidity) }} %</div>
        </el-card>
      </el-col>

      <!-- 土壤湿度 -->
      <el-col :span="6">
        <el-card class="data-card">
          <div class="card-title">
            <el-icon><Grape /></el-icon> 土壤湿度
          </div>
          <div class="card-value">{{ displayValue(sensorStore.soilMoisture) }} %</div>
        </el-card>
      </el-col>

      <!-- 土壤温度（字段名已统一为 soilTemperature） -->
      <el-col :span="6">
        <el-card class="data-card">
          <div class="card-title">
            <el-icon><Sunny /></el-icon> 土壤温度
          </div>
          <div class="card-value">{{ displayValue(sensorStore.soilTemperature) }} °C</div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 第二行：光照 + 报警 + 状态 -->
    <el-row :gutter="20" class="card-row">
      <el-col :span="6">
        <el-card class="data-card">
          <div class="card-title">
            <el-icon><Sunrise /></el-icon> 光照强度
          </div>
          <div class="card-value">{{ displayValue(sensorStore.lightIntensity) }} Lux</div>
        </el-card>
      </el-col>

      <el-col :span="10">
        <el-card class="data-card alert-card" :class="{ alert: sensorStore.alertLed }">
          <div class="card-title">
            <el-icon><WarningFilled /></el-icon> 系统报警
          </div>
          <div class="card-value alert-status">
            {{ sensorStore.alertLed ? '⚠ 报警中 (土壤过干)' : '正常' }}
          </div>
        </el-card>
      </el-col>

      <el-col :span="8">
        <el-card class="data-card status-card">
          <div class="card-title">
            <el-icon><Connection /></el-icon> 系统状态
          </div>
          <div class="status-list">
            <div>
              水泵：<span :class="{ active: sensorStore.irrigationStatus }">{{
                sensorStore.irrigationStatus ? '运行中' : '关闭'
              }}</span>
            </div>
            <div>
              LED：<span :class="{ active: sensorStore.alertLed }">{{
                sensorStore.alertLed ? '点亮' : '熄灭'
              }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { useSensorStore } from '@/stores/sensor'
// 仅导入实际存在且已安装的图标
import {
  Sunny,
  Drizzling,
  Grape,
  Sunrise,
  WarningFilled,
  Connection,
} from '@element-plus/icons-vue'

const sensorStore = useSensorStore()

function displayValue(value) {
  return value !== null && value !== undefined ? value : '--'
}
</script>

<style scoped>
.dashboard {
  padding: 20px;
}
.card-row {
  margin-bottom: 20px;
}
.data-card {
  height: 150px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.card-title {
  font-size: 14px;
  color: #8c8c8c;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.card-value {
  font-size: 32px;
  font-weight: bold;
  color: #303133;
}
.alert-card.alert {
  animation: blink 0.8s infinite;
  border-color: #f56c6c;
}
@keyframes blink {
  50% {
    background-color: #fef0f0;
  }
}
.alert-status {
  font-size: 24px;
  color: #f56c6c;
}
.status-card .card-value {
  font-size: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.active {
  color: #67c23a;
  font-weight: bold;
}
</style>
