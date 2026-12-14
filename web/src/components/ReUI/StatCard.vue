<script setup lang="ts">
import type { Metric } from "./metric";
import NumberDisplay from "./NumberDisplay.vue";
import TrendTag from "./TrendTag.vue";
defineProps<Metric & { compact?: boolean }>();
</script>
<template>
  <article :class="compact ? 'compact' : 'ba-surface'">
    <div class="ba-row">
      {{ title }}
      <slot name="icon">
        <component :is="icon" v-if="icon" class="metric-icon" />
      </slot>
    </div>
    <NumberDisplay class="amount" :value :precision :unit />
    <slot name="footer">
      <footer
        v-if="trend != null && Number.isFinite(trend) && Number.isFinite(value)"
      >
        <TrendTag :value="trend" :reverse />
        {{ trendLabel }}
      </footer>
    </slot>
  </article>
</template>
<style scoped>
article {
  min-width: 0;
  font-size: 14px;
  color: var(--ba-muted);
}

.metric-icon {
  font-size: 19px;
  color: var(--ba-accent);
}

.amount {
  display: block;
  margin-top: 8px;
  font-size: var(--ba-number);
  font-weight: 600;
  line-height: 1.25;
  color: var(--ba-ink);
}

.compact .amount {
  font-size: 19px;
}

footer {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-top: 12px;
  font-size: 12px;
}
</style>
