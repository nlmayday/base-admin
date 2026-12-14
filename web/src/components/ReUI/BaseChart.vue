<script setup lang="ts">
import { ref, watch, onBeforeUnmount, onActivated } from "vue";
import { useResizeObserver, useMutationObserver } from "@vueuse/core";
import type { EChartsCoreOption, ECharts } from "echarts/core";
import echarts from "@/plugins/echarts";
import EmptyState from "./EmptyState.vue";
const props = withDefaults(
  defineProps<{
    option: EChartsCoreOption | null;
    height?: number;
    label?: string;
  }>(),
  { height: 280, label: "图表" }
);
const host = ref<HTMLDivElement>();
let chart: ECharts | undefined;
function draw() {
  const el = host.value;
  if (!el || !props.option) return;
  if (!el.clientWidth || !el.clientHeight) {
    chart?.dispose();
    chart = undefined;
    return;
  }
  const style = getComputedStyle(el);
  const color = style.getPropertyValue("--ba-accent").trim();
  chart ??= echarts.init(
    el,
    document.documentElement.classList.contains("dark") ? "dark" : undefined
  );

  chart.setOption(
    {
      backgroundColor: "transparent",
      ...(color && !props.option.color
        ? { color: [color, "#24a68d", "#e1a245", "#8576cf", "#ce6276"] }
        : {}),
      ...props.option
    },
    true
  );
}
function reset() {
  chart?.dispose();
  chart = undefined;
  draw();
}
useMutationObserver(document.documentElement, reset, {
  attributes: true,
  attributeFilter: ["class", "style"]
});
useResizeObserver(host, () => (chart ? chart.resize() : draw()));
watch(
  () => props.option,
  () => (props.option ? draw() : reset()),
  { deep: true, flush: "post" }
);
onActivated(() => chart?.resize());
onBeforeUnmount(() => chart?.dispose());
</script>
<template>
  <div>
    <div
      v-show="option"
      ref="host"
      role="img"
      :aria-label="label"
      :style="{ height: height + 'px' }"
    />
    <EmptyState v-if="!option"><slot name="empty" /></EmptyState>
  </div>
</template>
