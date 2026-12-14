<script setup lang="ts">
import { ref, computed, watchEffect } from "vue";
import { copy as vCopy } from "@/directives/copy";
import Dashboard from "./Dashboard.vue";
import Listing from "./Listing.vue";
import Editor from "./Editor.vue";
import Navigation from "./Navigation.vue";
import dashboard from "./Dashboard.vue?raw";
import listing from "./Listing.vue?raw";
import editor from "./Editor.vue?raw";
import navigation from "./Navigation.vue?raw";
import Layers from "~icons/ri/stack-line";
import Moon from "~icons/ri/moon-line";
import Sun from "~icons/ri/sun-line";
import { BaseCard } from "@/components/ReUI";
import guide from "./guide";
const demos = [
  { title: "工作台", component: Dashboard, source: dashboard },
  { title: "列表与详情", component: Listing, source: listing },
  { title: "表单与弹窗", component: Editor, source: editor },
  { title: "菜单与空状态", component: Navigation, source: navigation }
];
const selected = ref(0),
  dark = ref(false),
  code = ref(false);
const demo = computed(() => demos[selected.value]);
watchEffect(() =>
  document.documentElement.classList.toggle("dark", dark.value)
);
</script>
<template>
  <header class="mast">
    <div class="wrap ba-row">
      <div class="brand">
        <Layers />
        Base Admin
        <span>组件示例</span>
      </div>
      <el-button
        circle
        :aria-label="dark ? '浅色模式' : '深色模式'"
        @click="dark = !dark"
      >
        <component :is="dark ? Sun : Moon" />
      </el-button>
    </div>
  </header>
  <main class="wrap">
    <nav class="ba-row">
      <div class="choices">
        <button
          v-for="(item, i) in demos"
          :key="item.title"
          :aria-pressed="selected === i"
          @click="selected = i"
        >
          {{ item.title }}
        </button>
      </div>
      <div>
        <el-button @click="code = !code">
          {{ code ? "返回预览" : "查看代码" }}
        </el-button>
        <el-button v-copy:click="demo.source" type="primary">
          复制代码
        </el-button>
      </div>
    </nav>
    <pre v-if="code"><code>{{demo.source}}</code></pre>
    <div v-show="!code"><component :is="demo.component" /></div>
    <BaseCard title="使用说明" class="guide">
      <dl>
        <div v-for="[name, desc] in guide[selected]" :key="name">
          <dt>{{ name }}</dt>
          <dd>{{ desc }}</dd>
        </div>
      </dl>
    </BaseCard>
  </main>
</template>
<style scoped>
:global(body) {
  background: var(--ba-canvas);
}

.wrap {
  width: min(1220px, 94%);
  margin: auto;
  color: var(--ba-ink);
}

.mast {
  padding: 16px 0;
  background: var(--ba-surface);
  border-bottom: 1px solid var(--ba-border);
}

.brand,
.choices {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.brand {
  font-size: 18px;
  font-weight: 600;
}

.brand svg {
  padding: 6px;
  font-size: 32px;
  color: white;
  background: var(--ba-accent);
  border-radius: 9px;
}

.brand span {
  padding-left: 12px;
  font-size: 14px;
  font-weight: 400;
  color: var(--ba-muted);
  border-left: 1px solid var(--ba-border);
}

nav {
  gap: 16px;
  padding: 24px 0;
}

.choices {
  gap: 4px;
}

button[aria-pressed] {
  padding: 8px 12px;
  font-size: 14px;
  color: var(--ba-muted);
  cursor: pointer;
  background: none;
  border: none;
  border-radius: 7px;
  transition: background var(--ba-motion);
}

button[aria-pressed="true"],
button[aria-pressed]:hover {
  color: var(--ba-accent);
  background: var(--ba-surface);
  box-shadow: var(--ba-shadow);
}

pre {
  max-height: 65vh;
  padding: 20px;
  overflow: auto;
  font-size: 14px;
  line-height: 1.7;
  color: #d2e5fa;
  background: #142238;
  border-radius: var(--ba-radius);
}

.guide {
  margin: var(--ba-gap) 0 40px;
}

dl,
dd {
  margin: 0;
}

dl div {
  display: grid;
  grid-template-columns: 190px 1fr;
  gap: 8px;
  padding: 13px 0;
  font-size: 14px;
  overflow-wrap: anywhere;
  border-top: 1px solid var(--ba-border);
}

dt {
  font-family: monospace;
  color: var(--ba-accent);
}

dd {
  color: var(--ba-muted);
}

@media (width < 680px) {
  dl div {
    grid-template-columns: 1fr;
  }
}
</style>
