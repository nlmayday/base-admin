<script setup lang="ts">
import { ref, computed } from "vue";
import { BaseCard, SearchForm, PageContainer } from "@/components/ReUI";
import ReStatusTag from "@/components/ReStatusTag/index.vue";
import { PureTableBar } from "@/components/RePureTableBar";
const query = ref(""),
  enabled = ref(false),
  page = ref(1);
const rows = Array.from({ length: 12 }, (_, i) => ({
  name: "示例 " + (i + 1),
  status: i % 2 ? (2 as const) : (1 as const)
}));
const results = ref(rows);
function search() {
  page.value = 1;
  results.value = rows.filter(
    row =>
      row.name.includes(query.value.trim()) &&
      (!enabled.value || row.status === 1)
  );
}
function reset() {
  enabled.value = false;
  query.value = "";
  search();
}
const visible = computed(() =>
  results.value.slice((page.value - 1) * 5, page.value * 5)
);
const columns = [
  { prop: "name", label: "名称" },
  { prop: "status", label: "状态" }
];
const detail = ref<(typeof rows)[number]>();
const open = ref(false);
</script>
<template>
  <PageContainer>
    <BaseCard>
      <SearchForm @search="search" @reset="reset">
        <el-form-item label="名称">
          <el-input v-model="query" clearable />
        </el-form-item>
        <template #extra>
          <el-checkbox v-model="enabled">仅启用</el-checkbox>
        </template>
      </SearchForm>
    </BaseCard>
    <BaseCard>
      <PureTableBar title="示例列表" :columns="columns" @refresh="search">
        <template #default="{ size, dynamicColumns }">
          <el-table :data="visible" :size>
            <template v-for="column in dynamicColumns" :key="column.prop">
              <el-table-column
                v-if="!column.hide"
                :label="column.label"
                :prop="column.prop"
              >
                <template #default="{ row, $index }">
                  <ReStatusTag
                    v-if="column.prop === 'status'"
                    :status="row.status"
                  />
                  <el-button
                    v-else
                    link
                    type="primary"
                    @click="
                      detail = visible[$index];
                      open = true;
                    "
                  >
                    {{ row.name }}
                  </el-button>
                </template>
              </el-table-column>
            </template>
          </el-table>
        </template>
      </PureTableBar>
      <el-pagination
        v-model:current-page="page"
        :total="results.length"
        :page-size="5"
        layout="prev,pager,next"
      />
    </BaseCard>
    <el-drawer v-model="open" title="详情" size="min(420px,100%)">
      <el-descriptions v-if="detail" :column="1">
        <el-descriptions-item label="名称">
          {{ detail.name }}
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <ReStatusTag :status="detail.status" />
        </el-descriptions-item>
      </el-descriptions>
    </el-drawer>
  </PageContainer>
</template>
