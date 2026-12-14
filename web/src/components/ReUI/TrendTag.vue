<script setup lang="ts">
import { formatNumber } from "./metric";
defineProps<{ value: number; reverse?: boolean }>();
</script>
<template>
  <span
    v-if="Number.isFinite(value)"
    class="trend"
    :class="
      value === 0 ? 'flat' : value > 0 !== !!reverse ? 'positive' : 'negative'
    "
  >
    {{ value > 0 ? "↑ +" : value < 0 ? "↓ " : "" }}{{ formatNumber(value) }}%
  </span>
</template>
<style scoped>
.trend {
  display: inline-block;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 500;
  color: var(--tone, var(--ba-muted));
  white-space: nowrap;
  background: color-mix(in srgb, currentcolor 10%, transparent);
  border-radius: 99px;
}

.positive {
  --tone: var(--ba-positive);
}

.negative {
  --tone: var(--ba-negative);
}
</style>
