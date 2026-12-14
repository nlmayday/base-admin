<script setup lang="ts">
import { ref } from "vue";
defineEmits<{ search: []; reset: [] }>();
const expanded = ref(false);
</script>
<template>
  <el-form inline class="search" @submit.prevent="$emit('search')">
    <slot />
    <div v-if="$slots.extra" v-show="expanded" class="extra">
      <slot name="extra" />
    </div>
    <el-form-item>
      <el-button type="primary" native-type="submit">查询</el-button>
      <el-button @click="$emit('reset')">重置</el-button>
      <el-button
        v-if="$slots.extra"
        link
        :aria-expanded="expanded"
        @click="expanded = !expanded"
      >
        {{ expanded ? "收起" : "展开" }}
      </el-button>
    </el-form-item>
  </el-form>
</template>
<style scoped>
.search {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ba-gap);
}

.search :deep(.el-form-item) {
  max-width: 100%;
  margin: 0;
}

.extra {
  display: contents;
}
</style>
