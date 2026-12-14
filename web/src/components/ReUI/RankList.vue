<script setup lang="ts">
import NumberDisplay from "./NumberDisplay.vue";
import EmptyState from "./EmptyState.vue";
defineProps<{ items: { label: string; value: number; unit?: string }[] }>();
</script>
<template>
  <ol v-if="items.length">
    <li v-for="(item, i) in items" :key="item.label">
      <b>{{ i + 1 }}</b>
      <span>{{ item.label }}</span>
      <slot name="value" :item>
        <NumberDisplay :value="item.value" :unit="item.unit" />
      </slot>
    </li>
  </ol>
  <EmptyState v-else />
</template>
<style scoped>
ol {
  padding: 0;
  margin: 0;
  list-style: none;
}

li {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr) auto;
  gap: 10px;
  align-items: center;
  min-height: var(--ba-row);
  font-size: 14px;
  overflow-wrap: anywhere;
}

b {
  color: var(--ba-muted);
  text-align: center;
}

li:nth-child(-n + 3) b {
  color: var(--ba-accent);
  background: var(--el-color-primary-light-9);
  border-radius: 5px;
}
</style>
