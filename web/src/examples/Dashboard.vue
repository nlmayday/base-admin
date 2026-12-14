<script setup lang="ts">
import { ref, computed } from "vue";
import {
  PageContainer,
  GridLayout,
  StatCard,
  StatGroup,
  BaseCard,
  BaseChart,
  RankList
} from "@/components/ReUI";
import Eye from "~icons/ri/eye-line";
import User from "~icons/ri/user-line";
import Timer from "~icons/ri/time-line";
import Check from "~icons/ri/checkbox-circle-line";
const days = ref(14);
const values = [
  1320, 1470, 1210, 1670, 1580, 1890, 1750, 1920, 1540, 1880, 2150, 2010, 2380,
  2610
];
const chart = computed(() => ({
  tooltip: { trigger: "axis" },
  grid: { top: 18, right: 20, bottom: 30, left: 48 },
  xAxis: {
    type: "category",
    boundaryGap: false,
    data: values
      .map((_, i) => "06/" + String(i + 1).padStart(2, "0"))
      .slice(-days.value)
  },
  yAxis: {
    type: "value",
    splitLine: { lineStyle: { type: "dashed", color: "#8899aa35" } }
  },
  series: [
    {
      name: "访问量",
      type: "line",
      smooth: 0.25,
      showSymbol: false,
      lineStyle: { width: 3 },
      areaStyle: { opacity: 0.08 },
      data: values.slice(-days.value)
    }
  ]
}));
</script>
<template>
  <PageContainer title="访问概览" description="6 月 14 日 · 模拟数据">
    <GridLayout>
      <StatCard
        title="累计访问"
        :value="128640"
        :trend="12.5"
        trend-label="较上周"
        :icon="Eye"
      />
      <StatCard
        title="独立访客"
        :value="24618"
        :trend="-3.2"
        trend-label="较上周"
        :icon="User"
      />
      <StatCard
        title="完成率"
        :value="96.4"
        unit="%"
        :trend="2.1"
        trend-label="较上周"
        :icon="Check"
      />
      <StatCard
        title="平均响应"
        :value="186"
        unit="ms"
        :trend="-8.6"
        reverse
        trend-label="较上周"
        :icon="Timer"
      />
    </GridLayout>
    <StatGroup
      :items="[
        { title: '页面数量', value: 48 },
        { title: '新增页面', value: 6 },
        { title: '平均停留', value: 82, unit: '秒' },
        { title: '报告数量', value: 12 }
      ]"
    />
    <GridLayout ratio="2:1">
      <BaseCard title="访问趋势">
        <template #actions>
          <el-button size="small" @click="days = days === 14 ? 7 : 14">
            近 {{ days }} 天 ⇄
          </el-button>
        </template>
        <BaseChart :option="chart" label="每日访问量" :height="238" />
      </BaseCard>
      <BaseCard title="页面排行">
        <RankList
          :items="[
            { label: '首页', value: 28640 },
            { label: '文档', value: 21820 },
            { label: '示例', value: 15460 },
            { label: '更新记录', value: 8192 },
            { label: '帮助中心', value: 4216 },
            { label: '关于', value: 3098 }
          ]"
        />
      </BaseCard>
    </GridLayout>
  </PageContainer>
</template>
