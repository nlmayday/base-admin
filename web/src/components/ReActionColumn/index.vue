<script setup lang="ts">
import {
  getCurrentInstance,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref
} from "vue";
import { fitActionWidth, type ActionCellSample } from "./fit";

/**
 * 表格的「操作」列：按钮不换行，列宽按当前页最宽那行按钮自动撑开或收窄。
 * 数据刷新、按权限或行状态显示 / 隐藏按钮后都会重新量一次。
 *
 *   <ReActionColumn v-slot="{ row }">
 *     <el-button link type="primary" @click="edit(row)">编辑</el-button>
 *   </ReActionColumn>
 *
 * width 只是量出来之前的初始宽度；一行露出的按钮超过 3 个时，
 * 把次要的收进「更多」下拉，不要靠撑宽列来放。
 */
defineOptions({ name: "ReActionColumn" });

const props = withDefaults(
  defineProps<{
    label?: string;
    fixed?: "left" | "right" | boolean;
    align?: "left" | "center" | "right";
    /** 量出来之前的初始宽度 */
    width?: number | string;
    /** 自动宽度的下限，至少放得下表头 */
    min?: number;
    /** 自动宽度的上限，超出的内容会被裁掉 */
    max?: number;
  }>(),
  {
    label: "操作",
    fixed: "right",
    align: undefined,
    width: 120,
    min: 80,
    max: 400
  }
);

const instance = getCurrentInstance();
const uid = instance?.uid ?? 0;
const cellClass = `re-action-col re-action-col-${uid}`;
const width = ref(Number(props.width) || props.min);
const root = ref<HTMLElement>();

let observer: MutationObserver | undefined;
let frame = 0;

function sample(td: HTMLElement): ActionCellSample | null {
  const cell = td.querySelector<HTMLElement>(":scope > .cell");
  const inner = cell?.querySelector<HTMLElement>(".re-action-col__inner");
  if (!cell || !inner) return null;
  const style = getComputedStyle(cell);
  const padding =
    parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
  return {
    content: inner.getBoundingClientRect().width,
    outer: td.getBoundingClientRect().width,
    available: cell.clientWidth - padding
  };
}

function measure() {
  frame = 0;
  const table = root.value?.closest<HTMLElement>(".el-table");
  if (!table) return;
  const cells = table.querySelectorAll<HTMLElement>(`td.re-action-col-${uid}`);
  const samples = Array.from(cells, sample).filter(
    (s): s is ActionCellSample => s !== null
  );
  const next = fitActionWidth(samples, { min: props.min, max: props.max });
  if (next !== null && Math.abs(next - width.value) > 1) width.value = next;
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(measure);
}

onMounted(() => {
  // el-table-column 渲染的根节点就在表格内部的隐藏列容器里，借它找到表格
  root.value = instance?.proxy?.$el as HTMLElement | undefined;
  const table = root.value?.closest<HTMLElement>(".el-table");
  if (!table) return;
  observer = new MutationObserver(schedule);
  observer.observe(table, {
    childList: true,
    subtree: true,
    characterData: true
  });
  nextTick(schedule);
  // 字体加载完字宽会变
  document.fonts?.ready.then(schedule).catch(() => undefined);
});

onBeforeUnmount(() => {
  observer?.disconnect();
  if (frame) cancelAnimationFrame(frame);
});
</script>

<template>
  <el-table-column
    :label="label"
    :fixed="fixed"
    :align="align"
    :width="width"
    :class-name="cellClass"
  >
    <template #default="scope">
      <span class="re-action-col__inner"><slot v-bind="scope" /></span>
    </template>
  </el-table-column>
</template>

<style scoped>
/* 不换行、按内容收缩的一行，量它的宽度就是按钮实际要占的宽度 */
.re-action-col__inner {
  display: inline-block;

  /* top 才不会把行高撑高，和普通列的按钮位置一致 */
  vertical-align: top;
  white-space: nowrap;
}
</style>
