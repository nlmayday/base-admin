<script setup lang="ts">
import SectionTitle from "./SectionTitle.vue";
defineProps<{ title?: string; description?: string }>();
</script>
<template>
  <section class="page-stack">
    <SectionTitle v-if="title" :title :description>
      <template #actions><slot name="actions" /></template>
    </SectionTitle>
    <slot />
  </section>
</template>
<style scoped>
.page-stack {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--ba-gap);
  min-width: 0;
}
</style>
