<script setup lang="ts">
import ReDateTime from "@/components/ReDateTime/index.vue";
import EmptyState from "./EmptyState.vue";
defineProps<{ items: { id: string | number; time: string; text: string }[] }>();
</script>
<template>
  <ul v-if="items.length">
    <li v-for="item in items" :key="item.id">
      <slot :item>{{ item.text }}</slot>
      <ReDateTime :value="item.time" />
    </li>
  </ul>
  <EmptyState v-else />
</template>
<style scoped>
ul {
  padding: 0;
  margin: 0;
  list-style: none;
}

li {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  min-height: var(--ba-row);
  font-size: 14px;
  overflow-wrap: anywhere;
}

li :deep(span:last-child) {
  font-size: 12px;
  color: var(--ba-muted);
}
</style>
