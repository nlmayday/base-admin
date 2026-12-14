<script setup lang="ts">
import { ref } from "vue";
import {
  BaseCard,
  MenuGroup,
  menuSections,
  GridLayout,
  BaseChart,
  StatCard
} from "@/components/ReUI";
const collapsed = ref(false);
const empty = ref(true);
const sections = menuSections(
  [
    { path: "/intro", name: "简介" },
    { path: "/guide", name: "指南" },
    { path: "/changes", name: "更新记录" }
  ],
  { "/intro": "入门", "/guide": "入门", "/changes": "参考" }
);
</script>
<template>
  <GridLayout ratio="1:1">
    <BaseCard title="菜单分组">
      <template #actions>
        <el-button @click="collapsed = !collapsed">
          {{ collapsed ? "展开" : "折叠" }}
        </el-button>
      </template>
      <ul
        :style="{
          width: collapsed ? '60px' : '100%',
          listStyle: 'none',
          padding: 0
        }"
      >
        <template v-for="section in sections" :key="section.title">
          <MenuGroup :title="section.title" :collapsed />
          <li
            v-for="item in section.items"
            :key="item.path"
            style="padding: 8px 20px"
            :title="item.name"
          >
            {{ collapsed ? item.name[0] : item.name }}
          </li>
        </template>
      </ul>
    </BaseCard>
    <BaseCard title="空状态">
      <template #actions>
        <el-button @click="empty = !empty">切换数据</el-button>
      </template>
      <BaseChart
        :option="
          empty
            ? null
            : {
                series: [
                  {
                    type: 'pie',
                    radius: ['50%', '75%'],
                    data: [
                      { name: 'A', value: 68 },
                      { name: 'B', value: 32 }
                    ]
                  }
                ]
              }
        "
        :height="200"
      >
        <template #empty>
          <el-button @click="empty = false">载入示例</el-button>
        </template>
      </BaseChart>
    </BaseCard>
    <StatCard title="缺失值" :value="null" unit="次" />
    <StatCard
      title="零值"
      :value="0"
      :precision="2"
      :trend="0"
      trend-label="持平"
    />
  </GridLayout>
</template>
