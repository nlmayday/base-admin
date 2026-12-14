<script setup lang="ts">
import { type Numeric, formatNumber } from "./metric";
defineProps<Numeric>();
</script>
<template>
  <span class="numeric">
    {{ formatNumber(value, precision) }}
    <small v-if="unit && Number.isFinite(value)">{{ unit }}</small>
  </span>
</template>
<style scoped>
.numeric {
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

small {
  margin-left: 4px;
  font-size: 13px;
  font-weight: 400;
  color: var(--ba-muted);
}
</style>
