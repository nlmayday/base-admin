<script setup lang="ts">
import { ref } from "vue";
import type { FormInstance } from "element-plus";
import { BaseCard, ActivityList, GridLayout } from "@/components/ReUI";
import { copy as vCopy } from "@/directives/copy";
const name = ref("文档索引");
const form = ref<FormInstance>();
const draft = ref({ name: "" });
const open = ref(false);
const history = ref([
  { id: 1, time: "2026-06-12T08:30:00Z", text: "创建文档索引" }
]);
async function save() {
  if (!(await form.value?.validate().catch(() => false))) return;
  name.value = draft.value.name.trim();
  history.value.unshift({
    id: history.value.length + 1,
    time: new Date().toISOString(),
    text: "保存 " + name.value
  });
  open.value = false;
}
</script>
<template>
  <div>
    <GridLayout ratio="1:1">
      <BaseCard title="基本信息">
        <template #actions>
          <el-button
            type="primary"
            @click="
              draft = { name };
              open = true;
            "
          >
            编辑
          </el-button>
        </template>
        <div class="ba-row">
          {{ name }}
          <el-button v-copy:click="name" link type="primary"
            >复制名称</el-button
          >
        </div>
      </BaseCard>
      <BaseCard title="操作记录"><ActivityList :items="history" /></BaseCard>
    </GridLayout>
    <el-dialog
      v-model="open"
      title="编辑名称"
      width="min(440px,92%)"
      destroy-on-close
    >
      <el-form ref="form" :model="draft" @submit.prevent="save">
        <el-form-item
          label="名称"
          prop="name"
          :rules="[{ required: true, whitespace: true, message: '请填写名称' }]"
        >
          <el-input v-model="draft.name" maxlength="32" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="open = false">取消</el-button>
        <el-button type="primary" @click="save">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>
