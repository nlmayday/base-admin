<script setup lang="ts">
import type { Metric } from "./metric";
import StatCard from "./StatCard.vue";
defineProps<{ items: Metric[] }>();
</script>
<template>
  <section class="ba-surface">
    <StatCard v-for="item in items" :key="item.title" v-bind="item" compact />
  </section>
</template>
<style scoped>
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(155px, 100%), 1fr));
  gap: var(--ba-gap);
}
</style>
