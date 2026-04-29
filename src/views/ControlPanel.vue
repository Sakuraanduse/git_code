<template>
  <div class="control-panel">
    <h2>设备控制</h2>
    <el-row :gutter="20">
      <!-- 灌溉水泵控制 -->
      <el-col :span="12">
        <el-card>
          <template #header>灌溉水泵</template>
          <div class="control-item">
            <el-switch
              v-model="store.irrigationStatus"
              active-text="开启"
              inactive-text="关闭"
              @change="handleWatering"
              :loading="wateringLoading"
            />
            <div class="status-text">
              当前状态：{{ store.irrigationStatus ? '灌溉中' : '已关闭' }}
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 报警 LED 状态（只读） -->
      <el-col :span="12">
        <el-card>
          <template #header>报警 LED</template>
          <div class="control-item">
            <el-tag :type="store.alertLed ? 'danger' : 'info'">
              {{ store.alertLed ? '● 点亮' : '○ 熄灭' }}
            </el-tag>
            <div class="auto-tip">（湿度 &lt; 50% 自动点亮）</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useSensorStore } from '../stores/sensor'
import { ElMessage } from 'element-plus'

const store = useSensorStore()
const wateringLoading = ref(false)

async function handleWatering(on) {
  wateringLoading.value = true
  try {
    await store.setIrrigation(on)
    ElMessage.success(`灌溉已${on ? '开启' : '关闭'}`)
  } catch {
    // 如果出错，将开关状态回退到之前的值
    store.irrigationStatus = !on
    ElMessage.error('指令发送失败，请稍后重试')
  } finally {
    wateringLoading.value = false
  }
}
</script>

<style scoped>
.control-item {
  text-align: center;
  padding: 20px 0;
}
.status-text {
  margin-top: 10px;
  color: #606266;
}
.auto-tip {
  margin-top: 10px;
  color: #909399;
  font-size: 12px;
}
</style>
