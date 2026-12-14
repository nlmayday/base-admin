<script setup lang="ts">
defineProps<{ text?: string }>();
</script>
<template>
  <el-empty :description="text ?? '暂无数据'" :image-size="70">
    <slot />
  </el-empty>
</template>
