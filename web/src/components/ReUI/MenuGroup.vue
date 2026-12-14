<script setup lang="ts">
defineProps<{ title: string; collapsed?: boolean }>();
</script>
<template>
  <li
    role="presentation"
    class="group-label"
    :class="{ collapsed }"
    :aria-label="title"
  >
    <span v-if="!collapsed">{{ title }}</span>
  </li>
</template>
<style scoped>
.group-label {
  padding: 16px 20px 6px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--pure-theme-menu-text, var(--ba-muted));
  overflow-wrap: anywhere;
  opacity: 0.78;
}

.collapsed {
  width: 20px;
  padding: 0;
  margin: 12px auto;
  border-top: 1px solid currentcolor;
  opacity: 0.32;
}
</style>
